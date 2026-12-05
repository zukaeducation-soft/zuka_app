// Ejercicios de idioma para Inglés del Preicfes (spec 2026-12-05-ingles-idiomas): lecciones de muchos ejercicios cortos,
// fichas de palabras, audio en cada frase y repetición del vocabulario. Juegos HTML con el contrato de siempre; estilos en
// css/idioma.css (raíz .en), dibujos de las tarjetas en js/games/idioma-dibujos.js (ENI). Sin colores en este archivo.
//   en-arma     { modo: 'es-en' | 'en-es' | 'escucha', dice, frase, otras?, extra, glosas? }   state { palabras: [texto] }
//   en-parejas  { pares: [[inglés, español | 'dib:<icono>']] }                                 state { hechos: [i], fallos }
//   en-imagen   { palabra, voz?, opciones: ['<icono>'], nombres?, answer }                     state { pick }
//   en-hueco    { lines: ['I [[am]] a student.'], extra, es? }                                 state { fill: [texto | null] }
//   en-dialogo  { lugar?, turnos: [[quién, texto]], opciones, answer }                         state { pick }
//   en-lee      { texto: { tipo, titulo?, t }, q, opciones, answer, glosas? }                  state { pick }
//   en-habla    { frase, es }                                                                  state { dicho, salto }
const EN = (() => {
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  // Para comparar: minúsculas, sin signos, apóstrofos rectos y espacios simples. «I'm» y «I am» son respuestas distintas
  // (la que no esté se pone en `otras`).
  const norm = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[.,!?¿¡;:"“”()]/g, ' ').replace(/\s+/g, ' ').trim();
  const fichas = s => norm(s).split(' ').filter(Boolean);
  const vale = (dicho, p) => [p.frase, ...(p.otras || [])].some(f => norm(f) === norm(dicho));
  // Orden revuelto pero fijo (la misma lección siempre igual).
  const mezcla = (lista, semilla) => {
    const h = s => { let x = 2166136261 ^ semilla; for (const ch of s) x = Math.imul(x ^ ch.charCodeAt(0), 16777619); return x >>> 0; };
    return lista.map((t, i) => [h(`${t}#${i}`), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  };
  const semilla = s => { let h = 7; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) | 0; return h >>> 0; };

  // ── voz del navegador en inglés ─────────────────────────────────────────────────────────────────────────────────────
  let vozEn = null;
  const buscaVoz = () => {
    if (typeof speechSynthesis === 'undefined') return null;
    const vs = speechSynthesis.getVoices();
    return vs.find(v => /^en[-_]US/i.test(v.lang) && /natural|online|google/i.test(v.name)) || vs.find(v => /^en[-_]US/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null;
  };
  if (typeof speechSynthesis !== 'undefined' && speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', () => { vozEn = buscaVoz(); });
  function di(texto, lento) {
    if (typeof speechSynthesis === 'undefined' || typeof SpeechSynthesisUtterance === 'undefined' || !texto) return false;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(texto));
    vozEn = vozEn || buscaVoz();
    if (vozEn) u.voice = vozEn;
    u.lang = vozEn ? vozEn.lang : 'en-US'; u.rate = lento ? 0.62 : 0.95;
    speechSynthesis.speak(u);
    return true;
  }
  const calla = () => { if (typeof speechSynthesis !== 'undefined') speechSynthesis.cancel(); };
  const audio = (texto, grande) => `<span class="en-oye${grande ? ' grande' : ''}"><button type="button" class="en-voz" data-voz="${esc(texto)}" aria-label="Escuchar en inglés"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path class="o" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg></button>${grande ? `<button type="button" class="en-voz lento" data-voz="${esc(texto)}" data-lento="1" aria-label="Escuchar más despacio"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 15c0-4 3-7 8-7 3 0 5 1.5 6 4l3 .5-1 2.5H3z"/><circle cx="16.5" cy="9" r="1"/></svg></button>` : ''}</span>`;
  // Un texto en inglés con palabras que se tocan para ver su traducción (las de `glosas`).
  function conGlosas(t, glosas) {
    if (!glosas) return esc(t);
    const claves = Object.keys(glosas).sort((a, b) => b.length - a.length);
    if (!claves.length) return esc(t);
    const re = new RegExp(`\\b(${claves.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`, 'gi');
    let out = '', i = 0;
    for (const m of t.matchAll(re)) {
      const k = claves.find(c => c.toLowerCase() === m[0].toLowerCase());
      out += esc(t.slice(i, m.index)) + `<button type="button" class="en-glosa" data-es="${esc(glosas[k])}">${esc(m[0])}</button>`;
      i = m.index + m[0].length;
    }
    return out + esc(t.slice(i));
  }
  const dib = (nombre, extra = '') => {
    const d = typeof ENI !== 'undefined' && ENI[nombre];
    return d ? `<svg class="eni ${extra}" viewBox="0 0 64 64" role="img" aria-label="${esc(nombre)}">${d}</svg>` : `<span class="eni-falta">${esc(nombre)}</span>`;
  };
  const caja = (host, cls) => { const b = document.createElement('div'); b.className = `en ${cls}`; host.appendChild(b); return b; };
  // Los toques comunes: audio y glosas. Devuelve la función que quita los oyentes.
  function comunes(b) {
    const f = e => {
      const v = e.target.closest('.en-voz');
      if (v) { e.preventDefault(); di(v.dataset.voz, !!v.dataset.lento); v.classList.remove('suena'); void v.offsetWidth; v.classList.add('suena'); return; }
      const g = e.target.closest('.en-glosa');
      if (g) { e.preventDefault(); b.querySelectorAll('.en-glosa.abre').forEach(x => x !== g && x.classList.remove('abre')); g.classList.toggle('abre'); }
    };
    b.addEventListener('click', f);
    return () => b.removeEventListener('click', f);
  }

  // ── en-arma ─────────────────────────────────────────────────────────────────────────────────────────────────────────
  const arma = {
    errores: [
      { si: (s, p) => { const d = (s?.palabras || []).slice().sort().join(' '); return !vale((s?.palabras || []).join(' '), p) && d === fichas(p.frase).slice().sort().join(' '); },
        dice: p => 'Tienes las palabras que van, pero no en ese orden. Fíjate en quién hace la acción y dónde va el verbo.',
        ej: p => ({ palabras: fichas(p.frase).slice().reverse() }) },
      { si: (s, p) => (s?.palabras || []).length > fichas(p.frase).length,
        dice: () => 'Sobra al menos una palabra: entre las fichas hay algunas que no van en esta frase.',
        ej: p => ({ palabras: [...fichas(p.frase), (p.extra || ['the'])[0]] }) },
      { si: (s, p) => (s?.palabras || []).length < fichas(p.frase).length,
        dice: () => 'Falta al menos una palabra: en inglés cada parte de la idea lleva la suya (también el verbo).',
        ej: p => ({ palabras: fichas(p.frase).slice(1) }) },
    ],
    grade: (state, p) => ({ ok: vale((state?.palabras || []).join(' '), p), solution: p.frase }),
    solve: p => ({ palabras: fichas(p.frase) }),
    create(host, p, api) {
      const todas = [...fichas(p.frase), ...(p.extra || []).map(norm)], orden = mezcla(todas, semilla(p.frase));
      const puestas = [];   // índices de `todas` en el renglón
      let locked = false;
      const b = caja(host, `en-arma m-${p.modo || 'es-en'}`), quita = comunes(b);
      const cabeza = () => {
        if (p.modo === 'escucha') return `<div class="en-pide escucha">${audio(p.frase, true)}<p>Escucha y arma lo que oíste.</p></div>`;
        if (p.modo === 'en-es') return `<div class="en-pide"><div class="en-burbuja">${audio(p.dice || p.frase)}<span lang="en">${conGlosas(p.dice || p.frase, p.glosas)}</span></div></div>`;
        return `<div class="en-pide"><div class="en-burbuja es">${esc(p.dice)}</div></div>`;
      };
      function render() {
        const lin = puestas.map(i => `<button type="button" class="en-ficha puesta" data-i="${i}"${p.modo !== 'en-es' ? ' lang="en"' : ''}>${esc(todas[i])}</button>`).join('');
        const band = orden.map(i => `<button type="button" class="en-ficha${puestas.includes(i) ? ' hueca' : ''}" data-i="${i}" ${puestas.includes(i) ? 'tabindex="-1" aria-hidden="true"' : ''}${p.modo !== 'en-es' ? ' lang="en"' : ''}>${esc(todas[i])}</button>`).join('');
        const fin = locked ? `<p class="en-sol" lang="en">${audio(p.frase)} ${esc(p.frase)}</p>` : '';
        b.innerHTML = `${cabeza()}<div class="en-renglon" aria-label="Tu respuesta">${lin || '<span class="en-vacio">Toca las fichas en orden</span>'}</div>${fin}<div class="en-bandeja" aria-label="Fichas">${band}</div>`;
      }
      b.addEventListener('click', e => {
        const f = e.target.closest('.en-ficha');
        if (!f || locked) return;
        const i = +f.dataset.i;
        if (f.classList.contains('puesta')) puestas.splice(puestas.indexOf(i), 1);
        else if (!puestas.includes(i)) { puestas.push(i); if (p.modo !== 'en-es') di(todas[i]); }
        api.sfx?.tap?.(); render(); api.ready(puestas.length > 0);
      });
      render();
      if (p.modo === 'escucha' || p.modo === 'en-es') setTimeout(() => !locked && di(p.modo === 'escucha' ? p.frase : (p.dice || p.frase)), 350);
      return {
        loaded: Promise.resolve(),
        getState: () => ({ palabras: puestas.map(i => todas[i]) }),
        lock() { locked = true; render(); di(p.modo === 'en-es' ? (p.dice || p.frase) : p.frase); },
        destroy() { quita(); calla(); b.remove(); },
        peek: () => ({ todas, puestas, solve: fichas(p.frase) }),
      };
    },
  };

  // ── en-parejas ──────────────────────────────────────────────────────────────────────────────────────────────────────
  const parejas = {
    errores: [{ si: (s, p) => (s?.fallos || 0) > 2, dice: () => 'Hubo varios intentos fallidos: escucha cada palabra antes de buscar su pareja.', ej: p => ({ hechos: p.pares.map((_, i) => i), fallos: 3 }) }],
    grade: (s, p) => ({ ok: (s?.hechos || []).length === p.pares.length && (s?.fallos || 0) <= 2, solution: p.pares.map(([a, c]) => `${a} = ${String(c).replace(/^dib:/, '')}`).join(' · ') }),
    solve: p => ({ hechos: p.pares.map((_, i) => i), fallos: 0 }),
    create(host, p, api) {
      const n = p.pares.length, izq = mezcla(p.pares.map(x => x[0]), 11), der = mezcla(p.pares.map(x => String(x[1])), 29);
      const st = { hechos: [], fallos: 0 }; let sel = null, mal = null, locked = false;
      const b = caja(host, 'en-parejas'), quita = comunes(b);
      const cara = c => (String(c).startsWith('dib:') ? dib(String(c).slice(4)) : esc(c));
      function render() {
        const col = (lista, lado) => lista.map(i => {
          const hecho = st.hechos.includes(i), es = sel && sel.lado === lado && sel.i === i, err = mal && mal.some(m => m.lado === lado && m.i === i);
          const txt = lado === 'a' ? esc(p.pares[i][0]) : cara(p.pares[i][1]);
          return `<button type="button" class="en-par${hecho ? ' hecho' : ''}${es ? ' sel' : ''}${err ? ' mal' : ''}${lado === 'b' && String(p.pares[i][1]).startsWith('dib:') ? ' con-dib' : ''}" data-lado="${lado}" data-i="${i}" ${hecho ? 'disabled' : ''}${lado === 'a' ? ' lang="en"' : ''}>${txt}</button>`;
        }).join('');
        b.innerHTML = `<div class="en-cols"><div class="en-col">${col(izq, 'a')}</div><div class="en-col">${col(der, 'b')}</div></div>`;
      }
      b.addEventListener('click', e => {
        const t = e.target.closest('.en-par');
        if (!t || locked || t.disabled) return;
        const lado = t.dataset.lado, i = +t.dataset.i;
        if (lado === 'a') di(p.pares[i][0]);
        if (!sel || sel.lado === lado) { sel = { lado, i }; api.sfx?.tap?.(); render(); return; }
        if (sel.i === i) { st.hechos.push(i); api.sfx?.ok?.(); if (lado === 'b') di(p.pares[i][0]); }
        else { st.fallos++; mal = [sel, { lado, i }]; api.sfx?.bad?.(); setTimeout(() => { mal = null; if (!locked) render(); }, 500); }
        sel = null; render(); api.ready(st.hechos.length === n);
      });
      render();
      return {
        loaded: Promise.resolve(),
        getState: () => ({ hechos: [...st.hechos], fallos: st.fallos }),
        lock() { locked = true; st.hechos = p.pares.map((_, i) => i); render(); },
        destroy() { quita(); calla(); b.remove(); },
        peek: () => ({ state: st, solve: p.pares.map((_, i) => i) }),
      };
    },
  };

  // ── elegir una opción (en-imagen, en-dialogo, en-lee comparten esto) ─────────────────────────────────────────────────
  function elige(cls, cuerpo, opcion, alElegir) {
    return {
      errores: [{ si: (s, p) => s?.pick !== p.answer, dice: (s, p) => p.porque?.[s?.pick] || 'Esa no encaja: vuelve a leer (o a escuchar) con calma y busca la palabra que lo decide.', ej: p => ({ pick: (p.answer + 1) % p.opciones.length }) }],
      grade: (s, p) => ({ ok: s?.pick === p.answer, solution: String(p.nombres?.[p.answer] ?? p.opciones[p.answer]) }),
      solve: p => ({ pick: p.answer }),
      create(host, p, api) {
        const st = { pick: null }; let locked = false;
        const b = caja(host, cls), quita = comunes(b);
        function render() {
          b.innerHTML = `${cuerpo(p, locked)}<div class="en-opts" role="radiogroup">${p.opciones.map((o, i) => {
            const c = locked ? (i === p.answer ? ' bien' : i === st.pick ? ' mal' : '') : i === st.pick ? ' sel' : '';
            return `<button type="button" class="en-opt${c}" role="radio" aria-checked="${i === st.pick}" data-i="${i}">${opcion(o, i, p)}</button>`;
          }).join('')}</div>`;
        }
        b.addEventListener('click', e => {
          const o = e.target.closest('.en-opt');
          if (!o || locked) return;
          st.pick = +o.dataset.i; api.sfx?.tap?.(); alElegir?.(p, st.pick); render(); api.ready(true);
        });
        render();
        if (cls === 'en-imagen' && p.voz !== false) setTimeout(() => !locked && di(p.palabra), 350);
        return {
          loaded: Promise.resolve(),
          getState: () => ({ ...st }),
          lock() { locked = true; render(); if (cls === 'en-dialogo') di(p.opciones[p.answer]); },
          destroy() { quita(); calla(); b.remove(); },
          peek: () => ({ state: st, solve: p.answer }),
        };
      },
    };
  }
  const imagen = elige('en-imagen',
    p => `<div class="en-pide"><div class="en-burbuja">${audio(p.palabra)}<span lang="en">${esc(p.palabra)}</span></div></div>`,
    (o, i, p) => `${p.nombres ? '' : `<span class="sr-only">Dibujo ${i + 1}</span>`}${dib(o)}${p.nombres ? `<span class="en-nom" lang="en">${esc(p.nombres[i])}</span>` : ''}`,
    (p, i) => p.nombres && di(p.nombres[i]));
  const dialogo = elige('en-dialogo',
    (p, locked) => `${p.lugar ? `<p class="en-lugar">${esc(p.lugar)}</p>` : ''}<div class="en-chat">${p.turnos.map(([q, t], k) => `<div class="en-msj ${k % 2 ? 'b' : 'a'}"><b>${esc(q)}</b><span lang="en">${audio(t)}${esc(t)}</span></div>`).join('')}<div class="en-msj ${p.turnos.length % 2 ? 'b' : 'a'} hueco"><b>${esc(p.yo || 'Tú')}</b><span lang="en">${locked ? esc(p.opciones[p.answer]) : '…'}</span></div></div>`,
    o => `<span lang="en">${esc(o)}</span>`,
    (p, i) => di(p.opciones[i]));
  const lee = elige('en-lee',
    p => `<figure class="en-doc t-${esc(p.texto.tipo || 'aviso')}">${p.texto.titulo ? `<b class="en-doc-t" lang="en">${esc(p.texto.titulo)}</b>` : ''}<div lang="en">${String(p.texto.t).split('\n').map(r => `<p>${conGlosas(r, p.glosas)}</p>`).join('')}</div></figure><p class="en-q">${esc(p.q)}</p>`,
    o => `<span>${esc(o)}</span>`);

  // ── en-hueco ────────────────────────────────────────────────────────────────────────────────────────────────────────
  const BL = /\[\[(.+?)\]\]/g;
  const huecos = p => p.lines.flatMap(l => [...l.matchAll(BL)].map(m => m[1]));
  const entera = p => p.lines.map(l => l.replace(BL, '$1')).join(' ');
  const hueco = {
    errores: [{ si: (s, p) => huecos(p).some((h, i) => s?.fill?.[i] !== h),
      dice: (s, p) => { const h = huecos(p), mal = h.map((x, i) => (s?.fill?.[i] !== x ? i + 1 : 0)).filter(Boolean); return `${mal.length === 1 && h.length > 1 ? `El hueco ${mal[0]} no` : 'Eso no'} encaja: mira las palabras de alrededor (quién, cuándo, cuántos) y lo que exige la gramática ahí.`; },
      ej: p => ({ fill: huecos(p).map((h, i) => (i ? h : (p.extra || ['is'])[0])) }) }],
    grade: (s, p) => ({ ok: huecos(p).every((h, i) => s?.fill?.[i] === h), solution: entera(p) }),
    solve: p => ({ fill: huecos(p) }),
    create(host, p, api) {
      const bl = huecos(p), chips = [...bl, ...(p.extra || [])], orden = mezcla(chips, semilla(p.lines.join('|')));
      const fill = bl.map(() => -1); let locked = false;
      const b = caja(host, 'en-hueco'), quita = comunes(b);
      function render() {
        let n = 0;
        const linea = l => l.split(BL).map((s, i) => {
          if (i % 2 === 0) return esc(s);
          const k = n++, c = fill[k], cls = locked ? (chips[c] === bl[k] ? ' bien' : ' mal') : c >= 0 ? ' lleno' : '';
          return `<button type="button" class="en-hue${cls}" data-b="${k}" aria-label="hueco ${k + 1}${c >= 0 ? `: ${esc(chips[c])}` : ', vacío'}">${locked ? esc(bl[k]) : c >= 0 ? esc(chips[c]) : ''}</button>`;
        }).join('');
        const band = locked ? '' : `<div class="en-bandeja">${orden.map(c => `<button type="button" class="en-ficha${fill.includes(c) ? ' hueca' : ''}" data-c="${c}" lang="en" ${fill.includes(c) ? 'tabindex="-1" aria-hidden="true"' : ''}>${esc(chips[c])}</button>`).join('')}</div>`;
        b.innerHTML = `<div class="en-frase" lang="en">${audio(entera(p))}<div>${p.lines.map(l => `<p>${linea(l)}</p>`).join('')}</div></div>${p.es && locked ? `<p class="en-es">${esc(p.es)}</p>` : ''}${band}`;
        if (!locked) b.querySelector('.en-frase .en-voz').hidden = true;   // el audio de la frase entera, solo al final
      }
      b.addEventListener('click', e => {
        if (locked) return;
        const f = e.target.closest('.en-ficha'), h = e.target.closest('.en-hue');
        if (f && !f.classList.contains('hueca')) { const k = fill.indexOf(-1); if (k >= 0) fill[k] = +f.dataset.c; }
        else if (h && fill[+h.dataset.b] >= 0) fill[+h.dataset.b] = -1;
        else return;
        api.sfx?.tap?.(); render(); api.ready(fill.every(c => c >= 0));
      });
      render();
      return {
        loaded: Promise.resolve(),
        getState: () => ({ fill: fill.map(c => (c >= 0 ? chips[c] : null)) }),
        lock() { locked = true; render(); di(entera(p)); },
        destroy() { quita(); calla(); b.remove(); },
        peek: () => ({ chips, fill, solve: bl }),
      };
    },
  };

  // ── en-habla ────────────────────────────────────────────────────────────────────────────────────────────────────────
  // Cuántas palabras de la frase aparecen en lo que se dijo, en orden (la parte común más larga), de 0 a 1.
  const parecido = (dicho, frase) => {
    const a = fichas(frase), d = fichas(dicho);
    if (!a.length) return 0;
    const t = Array.from({ length: a.length + 1 }, () => Array(d.length + 1).fill(0));
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= d.length; j++) t[i][j] = a[i - 1] === d[j - 1] ? t[i - 1][j - 1] + 1 : Math.max(t[i - 1][j], t[i][j - 1]);
    return t[a.length][d.length] / a.length;
  };
  const Reconoce = () => (typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition)) || null;
  const habla = {
    errores: [{ si: (s, p) => !s?.salto && parecido(s?.dicho || '', p.frase) < 0.7, dice: () => 'Todavía no se entendió toda la frase. Escúchala despacio, fíjate en cada palabra y dila otra vez con calma.', ej: () => ({ dicho: '', salto: false }) }],
    grade: (s, p) => ({ ok: !!s?.salto || parecido(s?.dicho || '', p.frase) >= 0.7, solution: p.frase }),
    solve: p => ({ dicho: p.frase, salto: false }),
    parecido,
    create(host, p, api) {
      const st = { dicho: '', salto: false }; let locked = false, oyendo = false, rec = null;
      const R = Reconoce(), b = caja(host, 'en-habla'), quita = comunes(b);
      function render() {
        const marca = st.dicho ? fichas(p.frase).map(w => `<span class="${fichas(st.dicho).includes(w) ? 'oido' : 'no'}">${esc(w)}</span>`).join(' ') : '';
        b.innerHTML = `<div class="en-pide"><div class="en-burbuja">${audio(p.frase, true)}<span lang="en">${esc(p.frase)}</span></div>${p.es ? `<p class="en-es">${esc(p.es)}</p>` : ''}</div>
          ${R ? `<button type="button" class="en-mic${oyendo ? ' oye' : ''}" ${locked ? 'disabled' : ''} aria-label="${oyendo ? 'Te estoy escuchando' : 'Toca y habla'}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path class="o" d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg><span>${oyendo ? 'Te escucho…' : 'Toca y habla'}</span></button>` : '<p class="en-aviso">Este navegador no puede escucharte. Repite la frase en voz alta y toca «Ahora no puedo hablar».</p>'}
          ${marca ? `<p class="en-oido" lang="en">${marca}</p>` : ''}
          ${locked ? '' : `<button type="button" class="en-salta">${st.salto ? 'Saltado' : 'Ahora no puedo hablar'}</button>`}`;
      }
      b.addEventListener('click', e => {
        if (locked) return;
        if (e.target.closest('.en-salta')) { st.salto = true; rec?.abort?.(); oyendo = false; render(); api.ready(true); return; }
        if (!e.target.closest('.en-mic') || !R || oyendo) return;
        calla();
        try {
          rec = new R(); rec.lang = 'en-US'; rec.interimResults = false; rec.maxAlternatives = 3;
          rec.onresult = ev => { const alts = [...ev.results[0]].map(r => r.transcript); st.dicho = alts.sort((x, y) => parecido(y, p.frase) - parecido(x, p.frase))[0] || ''; };
          rec.onend = () => { oyendo = false; render(); api.ready(!!st.dicho || st.salto); };
          rec.onerror = () => { oyendo = false; render(); };
          rec.start(); oyendo = true; render();
        } catch (_) { oyendo = false; render(); }
      });
      render();
      return {
        loaded: Promise.resolve(),
        getState: () => ({ ...st }),
        lock() { locked = true; rec?.abort?.(); render(); },
        destroy() { quita(); calla(); rec?.abort?.(); b.remove(); },
        peek: () => ({ state: st, solve: p.frase }),
      };
    },
  };

  return { arma, parejas, imagen, dialogo, lee, hueco, habla, norm, fichas, vale, huecos, parecido, di, dib };
})();

GAMES['en-arma'] = EN.arma;
GAMES['en-parejas'] = EN.parejas;
GAMES['en-imagen'] = EN.imagen;
GAMES['en-dialogo'] = EN.dialogo;
GAMES['en-lee'] = EN.lee;
GAMES['en-hueco'] = EN.hueco;
GAMES['en-habla'] = EN.habla;
