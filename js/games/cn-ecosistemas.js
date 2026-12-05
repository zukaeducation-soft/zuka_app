// Preicfes · Ciencias · juegos del mundo «icf-cn-ecosistemas» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`). Los seres vivos se dibujan con BIO
// (js/explora-bio.js), solo dentro de `dib`. Ningún color escrito: clases del tema.
const CNECO = (() => {
  const R = Math.round;
  const mil = x => String(R(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const milT = x => mil(x).replace(/ /g, '\\,');
  const num = x => String(R(x * 10000) / 10000);
  const tope = (x, a, b) => Math.max(a, Math.min(b, x));
  const bio = (x, y, s, nom, o) => (typeof BIO !== 'undefined' && BIO[nom] ? BIO.en(x, y, s, nom, o) : `<circle class="xf fa" cx="${R(x)}" cy="${R(y)}" r="${R(12 * s)}"/>`);
  const aro = r => (x, y) => `<circle class="xl la d" cx="${R(x * 10) / 10}" cy="${R(y * 10) / 10}" r="${r}"/>`;
  const marca = (K, x, y, r, ok) => `<circle class="xf ${ok ? 'bien' : 'mal'}" cx="${K.n(x)}" cy="${K.n(y)}" r="${r}"/>`;
  const G1 = (escena, texto) => [[escena, texto, { tile: '●', slot: 'ahí' }]];
  // Flecha de a hacia b, recortada para no pisar las figuras.
  const flecha = (K, a, b, cls, m = 22) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d < m * 2 + 6) return ''; const ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d; return K.ar(a[0] + ux * m, a[1] + uy * m, b[0] - ux * m, b[1] - uy * m, cls); };
  // Asas sobre un riel horizontal o vertical (y0: donde queda el mínimo; y1: el máximo).
  const rh = (k, x0, x1, y, min, max, paso) => ({ k, min, max, paso, teclaH: true, cara: XG.asa.h, en: v => [x0 + (v[k] - min) / (max - min) * (x1 - x0), y], de: x => min + (x - x0) / (x1 - x0) * (max - min) });
  const rv = (k, x, y0, y1, min, max, paso, cara) => ({ k, min, max, paso, cara: cara || XG.asa.v, en: v => [x, y0 + (v[k] - min) / (max - min) * (y1 - y0)], de: (px, py) => min + (py - y0) / (y1 - y0) * (max - min) });
  const riel = (K, x0, x1, y, n) => { let s = K.l(x0, y, x1, y, 'lm'); for (let i = 0; i <= n; i++) s += K.l(x0 + (x1 - x0) * i / n, y - 3, x0 + (x1 - x0) * i / n, y + 3, 'lm'); return s; };

  // ══ icf-cn-ecosistemas-1 · Cadenas y pirámides tróficas ══

  // Los pisos de la cadena: cada ser vivo se sube al piso que ocupa. El descomponedor no ocupa ninguno: se queda abajo.
  const PX = i => 34 + i * 52, PY = k => (k < 1 ? 216 - 62 * Math.max(0, k) : 196 - 42 * k);
  XG.tacto('ecosistemas-pisos', {
    guia: G1('drag', 'Sube cada ser vivo al piso que ocupa en la cadena. El que no ocupa ningún piso se queda abajo.'),
    pie: 'Arrastra cada ser vivo a su piso.', alto: () => 244,
    ini: p => Object.fromEntries(p.seres.map((_, i) => ['s' + i, 0])),
    asas: p => p.seres.map((_, i) => ({ k: 's' + i, min: 0, max: 4, paso: 1, r: 18, cara: aro(19), en: v => [PX(i), PY(v['s' + i])], de: (x, y) => (y > 154 ? (216 - y) / 62 : (196 - y) / 42) })),
    ok: (v, p) => p.seres.every((q, i) => v['s' + i] === q.niv),
    sol: p => Object.fromEntries(p.seres.map((q, i) => ['s' + i, q.niv])),
    texto: p => p.seres.filter(q => q.niv).sort((a, b) => a.niv - b.niv).map(q => q.n).join(' → '),
    dib(v, K, p, f) {
      const N = ['', 'productor', 'primario', 'secundario', 'terciario'], pos = i => [PX(i), PY(v['s' + i])];
      let s = '';
      for (let k = 1; k <= 4; k++) s += K.r(8, PY(k) - 20, 324, 40, k % 2 ? 'fc' : 'fz', 4) + K.t(328, PY(k) + 4, N[k], 's tm', 'end');
      const ord = p.seres.map((q, i) => [q.niv, i]).filter(a => a[0] > 0 && v['s' + a[1]] > 0.5).sort((a, b) => a[0] - b[0]);
      for (let j = 0; j + 1 < ord.length; j++) s += K.f(f, flecha(K, pos(ord[j][1]), pos(ord[j + 1][1]), 'lg', 20));
      p.seres.forEach((q, i) => { const [x, y] = pos(i); s += K.f(f, marca(K, x, y, 19, R(v['s' + i]) === q.niv)) + bio(x, y - 2, 0.7, q.b, q.o) + K.t(x, y + 19, q.n, 's'); });
      return s;
    },
    aviso(v, p) {
      const h = p.seres.findIndex(q => !q.niv);
      if (h >= 0 && v['s' + h] > 0) return `${p.seres[h].n[0].toUpperCase()}${p.seres[h].n.slice(1)} no ocupa un piso de la fila: recibe los restos de todos los niveles y los devuelve al suelo.`;
      return 'Empieza por quien fabrica su comida con luz y cuenta las flechas desde ahí: cada «es comido por» sube un piso.';
    },
    bien: (v, p) => `${p.seres.filter(q => q.niv).sort((a, b) => a.niv - b.niv).map(q => q.n).join(' → ')}: cada flecha sube un piso, y el descomponedor recibe de todos.`,
    lee: (v, p) => p.seres.filter(q => q.niv).sort((a, b) => a.niv - b.niv).map(q => q.n).join(' → '),
  });

  // La punta de la flecha: en una red, cada lazo se convierte en flecha llevando su punta hacia quien come.
  const lazo = (p, i) => { const [a, b, d] = p.lazos[i], A = p.nodos[a], B = p.nodos[b]; return { A, B, d, mx: (A.x + B.x) / 2, my: (A.y + B.y) / 2, dx: B.x - A.x, dy: B.y - A.y }; };
  XG.tacto('ecosistemas-flechas', {
    guia: G1('drag', 'Lleva el punto de cada lazo hacia uno de sus dos extremos: ahí queda la punta de la flecha.'),
    pie: 'Arrastra la punta de cada flecha.', alto: () => 232,
    ini: p => Object.fromEntries(p.lazos.map((_, i) => ['l' + i, 0])),
    asas: p => p.lazos.map((_, i) => { const L = lazo(p, i), k = 'l' + i; return { k, min: -1, max: 1, paso: 1, cara: XG.asa.punto, en: v => [L.mx + v[k] * 0.26 * L.dx, L.my + v[k] * 0.26 * L.dy], de: (x, y) => ((x - L.mx) * L.dx + (y - L.my) * L.dy) / (L.dx * L.dx + L.dy * L.dy) / 0.26 }; }),
    ok: (v, p) => p.lazos.every((l, i) => v['l' + i] === l[2]),
    sol: p => Object.fromEntries(p.lazos.map((l, i) => ['l' + i, l[2]])),
    texto: p => p.lazos.map(([a, b, d]) => (d > 0 ? `${p.nodos[a].n} → ${p.nodos[b].n}` : `${p.nodos[b].n} → ${p.nodos[a].n}`)).join(', '),
    dib(v, K, p, f) {
      let s = '';
      p.lazos.forEach((l, i) => {
        const L = lazo(p, i), x = v['l' + i], a = [L.A.x, L.A.y], b = [L.B.x, L.B.y], cola = x > 0 ? a : b, punta = x > 0 ? b : a, bueno = R(x) === l[2];
        if (Math.abs(x) < 0.5) { s += K.l(L.mx - L.dx * 0.3, L.my - L.dy * 0.3, L.mx + L.dx * 0.3, L.my + L.dy * 0.3, 'lm d'); return; }
        s += flecha(K, cola, punta, f >= 1 ? (bueno ? 'lo' : 'lf') : 'la', 24);
        if (f > 0 && f < 1) s += K.c(cola[0] + (punta[0] - cola[0]) * (0.2 + 0.6 * f), cola[1] + (punta[1] - cola[1]) * (0.2 + 0.6 * f), 4, 'fG');
      });
      p.nodos.forEach(q => { s += bio(q.x, q.y - 2, 0.7, q.b, q.o) + K.t(q.x, q.y + 20, q.n, 's'); });
      return s + K.f(f, K.t(170, 14, 'la energía viaja de la comida hacia quien se la come', 's tg'));
    },
    aviso: (v, p) => (p.lazos.some((_, i) => !v['l' + i]) ? 'Quedó un lazo sin punta: decide en cada uno quién es la comida y quién se la come.'
      : 'La flecha no es una lanza que señala a la víctima: muestra hacia dónde pasa la energía. Léela como «es comido por».'),
    bien: () => 'Cada flecha sale de la comida y llega a quien se la come: ese es el camino de la energía.',
    lee: (v, p) => p.lazos.map(([a, b, d]) => (d > 0 ? `${p.nodos[a].n} → ${p.nodos[b].n}` : `${p.nodos[b].n} → ${p.nodos[a].n}`)).slice(0, 3).join(' · '),
  });

  // El potrero del gavilán: se escoge cuántas hectáreas de pasto y se deja subir la energía por la pirámide (la décima parte en
  // cada paso). Se logra con el potrero más pequeño que todavía alimenta al cazador de arriba.
  const ptLlega = (p, h) => h * p.porHa / 1000, ptMin = p => Math.ceil(p.pide * 1000 / p.porHa - 1e-9);
  XG.ensayo('ecosistemas-potrero', {
    guia: G1('drag', 'Escoge las hectáreas de pasto y toca ▶: la energía sube por la pirámide hasta el cazador.'),
    pie: 'Escoge las hectáreas y deja subir la energía.', alto: () => 236, ms: 2600, vive: true,
    lanza: () => [306, 206],
    ini: () => ({ h: 1 }),
    asas: p => [rh('h', 30, 230, 206, 1, p.max, 1)],
    logra: (v, p) => v.h === ptMin(p),
    resultado: (v, p) => { const ll = mil(ptLlega(p, v.h)); return v.h < ptMin(p) ? `Con ${num(v.h)} ha, al ${p.caza} le llegan ${ll} kJ y necesita ${p.pide}: no alcanza.` : v.h > ptMin(p) ? `Le llegan ${ll} kJ: alcanza, pero con menos potrero también alcanzaba.` : `Le llegan ${ll} kJ: alcanza, y con una hectárea menos ya no.`; },
    sol: p => ({ h: ptMin(p) }), texto: p => `${ptMin(p)} hectáreas`,
    aviso: (v, p) => 'De cada piso al siguiente pasa cerca de la décima parte. Cuenta los pasos que hay entre el pasto y el cazador y mira cuánto le llega de una sola hectárea.',
    bien: (v, p) => `Cada hectárea le deja ${num(p.porHa / 1000)} kJ al último nivel (tres pasos: entre 1 000). Con ${ptMin(p)} ha llegan ${mil(ptLlega(p, ptMin(p)))} kJ, y pide ${p.pide}.`,
    lee: (v, p) => `$${milT(v.h * p.porHa)} \\to ${milT(v.h * p.porHa / 10)} \\to ${milT(v.h * p.porHa / 100)} \\to ${num(ptLlega(p, v.h))}$`,
    dib(v, K, p, t, mem) {
      const h = R(v.h), ola = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 2) * 1.5;
      let s = K.t(16, 24, `${h} ha de potrero`, 's', 'start') + K.t(160, 24, `el ${p.caza} pide ${p.pide} kJ`, 's tg', 'start') + bio(308, 26 + ola, 0.6, p.bio[3], p.o);
      for (let i = 0; i < 16; i++) s += K.r(16 + (i % 4) * 28, 36 + Math.floor(i / 4) * 28, 26, 26, i < h ? 'su' : 'fc', 3);
      p.cadena.forEach((nom, i) => {
        const y = 122 - i * 30, w = 164 - i * 36, x = 160 + i * 18, ya = t > 0 && t >= i * 0.24 + 0.05;
        s += K.r(x, y, w, 26, ya ? 'fa' : 'fc', 4) + K.t(x + w / 2, y + 17, ya ? `${mil(h * p.porHa / 10 ** i)} kJ` : nom, 's');
      });
      if (t >= 1) { const ok = ptLlega(p, h) >= p.pide; s += K.r(160, 156, 164, 22, ok ? 'bien' : 'mal', 4) + K.t(242, 171, ok ? 'le alcanza' : 'pasa hambre', 's'); }
      s += riel(K, 30, 230, 206, p.max - 1);
      mem.rastros.forEach(q => { s += K.r(30 + (q.v.h - 1) / (p.max - 1) * 200 - 2, 190, 4, 10, 'fM rastro', 1); });
      return s + K.t(30, 230, `cada hectárea guarda ${mil(p.porHa)} kJ en pasto`, 's tm', 'start');
    },
  });

  // Redes: dibujo común de «quitar una especie» (lazos de la comida a quien come, la que falta tachada, y el efecto real al correr).
  const red = (K, p, t) => {
    let s = '';
    p.lazos.forEach(([i, j]) => { s += flecha(K, [p.nodos[i].x, p.nodos[i].y], [p.nodos[j].x, p.nodos[j].y], i === p.fuera || j === p.fuera ? 'lm d' : 'lm', 24); });
    p.nodos.forEach((q, i) => {
      const e = tope(p.efecto[i] || 0, -1.5, 1), sc = 0.7 * (1 + 0.28 * e * t);
      s += i === p.fuera ? `<g opacity="0.3">${bio(q.x, q.y - 2, 0.7, q.b, q.o)}</g>` + K.l(q.x - 14, q.y - 14, q.x + 14, q.y + 12, 'lf') + K.l(q.x - 14, q.y + 12, q.x + 14, q.y - 14, 'lf') : bio(q.x, q.y - 2, sc, q.b, q.o);
      s += K.t(q.x, q.y + 22, q.n, 's');
    });
    return s;
  };
  const efectos = p => { const de = e => p.nodos.filter((_, i) => i !== p.fuera && (p.efecto[i] || 0) * e > 0).map(q => q.n).join(' y '); return `Suben: ${de(1) || 'nadie'}. Bajan: ${de(-1) || 'nadie'}.`; };

  // Quitar una especie de la laguna: se predice quién sube y quién baja, y se pone a correr la red.
  XG.ensayo('ecosistemas-quita', {
    guia: G1('drag', 'Sube o baja el punto de cada especie para decir qué le pasará, y toca ▶ para ver la laguna.'),
    pie: 'Predice qué le pasa a cada especie y pon a correr la red.', alto: () => 240, ms: 2600,
    lanza: () => [306, 214],
    ini: p => Object.fromEntries(p.pide.map(i => ['e' + i, 0])),
    asas: p => p.pide.map(i => { const q = p.nodos[i]; return rv('e' + i, q.x + 32, q.y, q.y - 16, 0, 1, 1); }).map(m => ({ ...m, min: -1 })),
    logra: (v, p) => p.pide.every(i => v['e' + i] === p.efecto[i]),
    resultado: (v, p) => `${efectos(p)} Acertaste ${p.pide.filter(i => R(v['e' + i]) === p.efecto[i]).length} de ${p.pide.length}.`,
    sol: p => Object.fromEntries(p.pide.map(i => ['e' + i, p.efecto[i]])), texto: p => efectos(p),
    aviso: () => 'Mira primero a los vecinos directos: a quién se comía la especie que falta (queda sin quien la frene) y quién se la comía (pierde comida). Después sigue un lazo más.',
    bien: (v, p) => `${efectos(p)} ${p.porque}`,
    lee: (v, p) => efectos(p),
    dib(v, K, p, t, mem) {
      let s = red(K, p, t);
      p.pide.forEach(i => {
        const q = p.nodos[i], x = q.x + 32, y = q.y - v['e' + i] * 16;
        s += K.l(x, q.y - 16, x, q.y + 16, 'lm') + K.t(x + 12, q.y - 12, '▲', 's tm') + K.t(x + 12, q.y + 20, '▼', 's tm');
        mem.rastros.forEach(r => { s += K.c(x - 7, q.y - r.v['e' + i] * 16, 3, 'fM rastro'); });
        s += (t >= 1 ? marca(K, x, y, 11, R(v['e' + i]) === p.efecto[i]) : '') + K.c(x, y, 5, 'fG');
      });
      return s + K.t(12, 16, p.rotulo, 's tm', 'start');
    },
  });

  // El mercurio de la ciénaga: lo que no se degrada se concentra diez veces en cada paso. Con lo medido en el pez de arriba se
  // reconstruye cuánto tienen las algas, y se pesca el nivel más alto que todavía cumple la norma.
  const hgC = (p, v, i) => R(p.algas[tope(R(v.a), 0, p.algas.length - 1)] * 10 ** i * 1e6) / 1e6;
  const hgMejor = (p, v) => { let m = -1; p.niveles.forEach((_, i) => { if (hgC(p, v, i) <= p.norma) m = i; }); return m; };
  XG.ensayo('ecosistemas-mercurio', {
    guia: G1('drag', 'Escoge cuánto mercurio tienen las algas, sube la canasta al nivel que vas a pescar y toca ▶.'),
    pie: 'Escoge el mercurio de las algas y el nivel que se pesca.', alto: () => 244, ms: 2600,
    lanza: () => [300, 160],
    ini: () => ({ a: 0, n: 0 }),
    asas: p => [rh('a', 40, 40 + 56 * (p.algas.length - 1), 214, 0, p.algas.length - 1, 1), rv('n', 172, 176, 44, 0, 3, 1)],
    logra: (v, p) => hgC(p, v, 3) === p.medido && v.n === hgMejor(p, v),
    resultado(v, p) {
      const top = hgC(p, v, 3), c = hgC(p, v, R(v.n));
      return top !== p.medido ? `Con ${num(hgC(p, v, 0))} en las algas, el ${p.niveles[3]} tendría ${num(top)} mg/kg, y se midieron ${p.medido}.`
        : c > p.norma ? `Las algas sí cuadran, pero lo que pescaste tiene ${num(c)} mg/kg: pasa la norma.`
          : R(v.n) < hgMejor(p, v) ? 'Lo que pescaste es seguro, pero hay un nivel más alto que también cumple la norma.' : `Cuadra con lo medido y pescaste lo más alto que cumple: ${num(c)} mg/kg.`;
    },
    sol: p => { const a = p.algas.findIndex(x => R(x * 1000 * 1e6) / 1e6 === p.medido), v = { a, n: 0 }; return { a, n: hgMejor(p, v) }; },
    texto: p => { const a = p.algas.findIndex(x => R(x * 1000 * 1e6) / 1e6 === p.medido); return `algas con ${num(p.algas[a])} mg/kg; se pesca ${p.niveles[hgMejor(p, { a })]}`; },
    aviso: (v, p) => 'Cada nivel junta lo de todo lo que come: la concentración se multiplica por diez en cada paso. Devuélvete desde lo medido arriba, paso por paso, y compara cada nivel con la norma.',
    bien: (v, p) => `${p.niveles.map((n, i) => `${n} ${num(hgC(p, v, i))}`).join(' → ')} mg/kg. Solo hasta el nivel de ${p.niveles[hgMejor(p, v)]} se cumple la norma de ${p.norma}.`,
    lee: (v, p) => `$${[0, 1, 2, 3].map(i => num(hgC(p, v, i))).join(' \\to ')}$`,
    dib(v, K, p, t, mem) {
      const n = R(v.n), ok1 = hgC(p, v, 3) === p.medido;
      let s = '';
      p.niveles.forEach((nom, i) => {
        const y = 176 - i * 44, ya = t > 0 && t >= i * 0.22 + 0.1;
        s += K.r(14, y - 18, 136, 36, ya ? 'fa' : 'fc', 5) + bio(36, y, 0.5, p.bio[i], p.o && p.o[i]) + K.t(60, y + (ya ? -3 : 4), nom, 's', 'start') + (ya ? K.t(60, y + 12, `${num(hgC(p, v, i))} mg/kg`, 's tg', 'start') : '');
      });
      s += K.l(172, 176, 172, 44, 'lm') + K.t(172, 30, 'pesca', 's tm');
      mem.rastros.forEach(q => { s += K.r(162, 176 - q.v.n * 44 - 3, 6, 6, 'fM rastro', 1); });
      s += K.r(160, 176 - v.n * 44 - 9, 24, 18, t >= 1 ? (ok1 && hgC(p, v, n) <= p.norma && n === hgMejor(p, v) ? 'bien' : 'mal') : 'fg', 4);
      s += K.r(196, 20, 134, 50, t >= 1 ? (ok1 ? 'bien' : 'mal') : 'fc', 6) + K.t(263, 38, `medido en ${p.niveles[3]}`, 's tm') + K.t(263, 58, `${p.medido} mg/kg`, 's')
        + K.r(196, 80, 134, 50, 'fc', 6) + K.t(263, 98, 'norma para comer', 's tm') + K.t(263, 118, `máximo ${p.norma} mg/kg`, 's');
      s += K.l(40, 214, 40 + 56 * (p.algas.length - 1), 214, 'lm') + K.t(40 + 56 * (p.algas.length - 1) + 22, 218, 'mg/kg en algas', 's tm', 'start');
      p.algas.forEach((x, i) => { s += K.l(40 + i * 56, 210, 40 + i * 56, 218, 'lm') + K.t(40 + i * 56, 238, num(x), 's tm'); });
      return s;
    },
  });

  // Dos mesas con el mismo maíz: unos comen el maíz y otros la carne del animal que lo comió. Se sientan las personas que cada
  // mesa alcanza a alimentar; al comprobar se ve la energía que de verdad llega a cada una.
  const mesas = p => [p.campo / 10 / p.pide, p.campo / 100 / p.pide];
  XG.tacto('ecosistemas-plato', {
    guia: G1('drag', 'Arrastra el final de cada fila: sienta a las personas que ese alimento alcanza a sostener.'),
    pie: 'Arrastra el final de cada fila de personas.', alto: () => 232,
    ini: () => ({ a: 0, b: 0 }),
    asas: p => [rh('a', 118, 118 + p.max * 15, 104, 0, p.max, 1), rh('b', 118, 118 + p.max * 15, 188, 0, p.max, 1)],
    ok: (v, p) => v.a === mesas(p)[0] && v.b === mesas(p)[1],
    sol: p => ({ a: mesas(p)[0], b: mesas(p)[1] }), texto: p => `${mesas(p)[0]} personas con el maíz y ${mesas(p)[1]} con la carne`,
    vivo: v => `Mesa del maíz: ${num(v.a)} · mesa de la carne: ${num(v.b)}`,
    dib(v, K, p, f) {
      const [A, B] = mesas(p);
      let s = K.r(12, 8, 316, 38, 'su', 6) + [0, 1, 2, 3, 4].map(i => bio(34 + i * 28, 28, 0.5, 'mata')).join('') + K.t(320, 32, `${mil(p.campo)} kJ en maíz`, 's', 'end');
      [['a', 104, 'comen el maíz', A, p.campo / 10], ['b', 188, `comen ${p.animal} que comió ese maíz`, B, p.campo / 100]].forEach(([k, y, rot, cabe, llega]) => {
        s += K.t(14, y - 28, rot, 's tm', 'start') + bio(34, y, 0.6, 'mata') + (k === 'b' ? K.ar(52, y, 62, y, 'lm') + bio(84, y, 0.55, p.bio) : '') + K.l(118, y + 16, 118 + p.max * 15, y + 16, 'ls');
        for (let i = 1; i <= R(v[k]); i++) s += (f >= 1 && i > cabe ? marca(K, 118 + (i - 0.5) * 15, y, 8, false) : '') + bio(118 + (i - 0.5) * 15, y, 0.4, 'persona');
        s += K.f(f, K.t(118, y + 32, `llegan ${mil(llega)} kJ: alcanza para ${cabe}`, 's tg', 'start'));
      });
      return s;
    },
    aviso: (v, p) => (v.a === v.b ? 'Las dos mesas no pueden quedar iguales: la carne pasó por un nivel más, y en ese paso el animal gastó casi toda la energía.'
      : v.a !== mesas(p)[0] ? 'A quien come el maíz le llega cerca de la décima parte de lo que guardó la planta: reparte eso entre lo que pide cada persona.'
        : 'El animal se queda con la décima parte del maíz, y quien se lo come, con la décima parte de eso: son dos pasos.'),
    bien: (v, p) => `Con el maíz llegan ${mil(p.campo / 10)} kJ: ${mesas(p)[0]} personas. Con la carne, ${mil(p.campo / 100)} kJ: ${mesas(p)[1]}. Comer un nivel más abajo rinde diez veces más.`,
    lee: (v, p) => `$${milT(p.campo)} \\div 10 = ${milT(p.campo / 10)}$; $${milT(p.campo / 10)} \\div 10 = ${milT(p.campo / 100)}$`,
  });

  // En movimiento: se sube al animal por la pirámide y, al soltarlo, la energía sube: come o pasa hambre.
  const snE = (t, i) => t.base / 10 ** i, snY = i => 190 - i * 46;
  XG.suelta('ecosistemas-sube-nivel', {
    guia: G1('drag', 'Sube al animal hasta el piso más alto en que todavía le alcanza la energía, y suéltalo.'),
    alto: 232, ms: 2000, pie: 'Sube al animal y suéltalo.',
    asa: () => ({ min: 0, max: 3, paso: 1, ini: 0, cara: aro(20), en: x => [296, snY(x)], de: (px, py) => (190 - py) / 46 }),
    meta: t => { let m = 1; for (let i = 1; i <= 3; i++) if (snE(t, i) >= t.pide) m = i; return m; },
    dib(t, x, K, p, f) {
      const N = ['productores', '1.er consumidor', '2.º consumidor', '3.º'];
      let s = '';
      for (let i = 0; i < 4; i++) {
        const y = snY(i), w = 240 - i * 60, ya = i === 0 || (f > 0 && f >= i * 0.25);
        s += K.r(20 + i * 30, y - 19, w, 38, ya ? 'fa' : 'fc', 4) + K.t(140, y - (ya ? 3 : -4), N[i], 's') + (ya ? K.t(140, y + 13, `${mil(snE(t, i))} kJ`, 's tg') : '');
      }
      const y = snY(x), ok = snE(t, R(x)) >= t.pide && (R(x) === 3 || snE(t, R(x) + 1) < t.pide) && x >= 1;
      return s + (f >= 1 ? marca(K, 296, y, 21, ok) : '') + bio(296, y - 2, 0.6, t.b, t.o) + K.t(296, y + 24 > 222 ? y - 24 : y + 24, `pide ${mil(t.pide)}`, 's tm');
    },
    falla: (t, x) => (x < 1 ? 'Ese piso es de quienes fabrican su comida con luz: un animal va más arriba.' : snE(t, x) < t.pide ? `Ahí solo llegan ${mil(snE(t, x))} kJ y necesita ${mil(t.pide)}: pasa hambre.` : 'Ahí le sobra energía: todavía puede vivir un piso más arriba.'),
    cuenta(t, p) { const m = GAMES['ecosistemas-sube-nivel'].meta(t, p); return `$${Array.from({ length: m + 2 > 4 ? 4 : m + 2 }, (_, i) => milT(snE(t, i))).join(' \\to ')}$`; },
  });

  // ══ icf-cn-ecosistemas-2 · Ciclos de la materia ══

  // El viaje de un átomo de carbono: en cada paso se escoge a dónde pasa (aire, pasto, cuy, suelo). Solo valen los pasos reales.
  const AT = { x: i => 104 + i * 54, y: k => 40 + k * 50, nom: ['aire', 'pasto', 'cuy', 'suelo'], bio: ['nube', 'pasto', 'cuy', 'hongo'] };
  const atVale = (a, b) => (a === b ? false : a === 0 ? b === 1 : a === 1 ? true : a === 2 ? b !== 1 : b === 0);
  const atRuta = v => [0, R(v.c1), R(v.c2), R(v.c3), R(v.c4)];
  const atPaso = (a, b) => (b === 0 ? 'respiración' : a === 0 ? 'fotosíntesis' : b === 2 ? 'lo comen' : 'restos');
  XG.tacto('ecosistemas-atomo', {
    guia: G1('drag', 'Sube o baja el átomo en cada paso para decir a dónde pasa: aire, pasto, cuy o suelo.'),
    pie: 'Arrastra el átomo en cada paso.', alto: () => 226,
    ini: () => ({ c1: 0, c2: 0, c3: 0, c4: 0 }),
    asas: () => [1, 2, 3, 4].map(i => rv('c' + i, AT.x(i), 40, 190, 0, 3, 1)).map(m => ({ ...m, inv: true })),
    ok(v) { const r = atRuta(v); return r.every((a, i) => i === 0 || atVale(r[i - 1], a)) && r.includes(2) && r.includes(3) && r[4] === 0; },
    sol: () => ({ c1: 1, c2: 2, c3: 3, c4: 0 }), texto: () => 'aire → pasto → cuy → suelo → aire',
    vivo: v => atRuta(v).map(k => AT.nom[k]).join(' → '),
    dib(v, K, p, f) {
      const pts = [[AT.x(0), AT.y(0)], ...[1, 2, 3, 4].map(i => [AT.x(i), AT.y(v['c' + i])])], r = atRuta(v);
      let s = '';
      AT.nom.forEach((nom, k) => { s += bio(26, AT.y(k), 0.5, AT.bio[k]) + K.t(50, AT.y(k) + 4, nom, 's tm', 'start') + K.l(96, AT.y(k), 330, AT.y(k), 'ls'); });
      for (let i = 1; i <= 4; i++) s += K.t(AT.x(i), 16, `paso ${i}`, 's tm');
      s += K.pl(pts, 'la') + K.c(pts[0][0], pts[0][1], 9, 'fG') + K.t(pts[0][0], pts[0][1] + 4, 'C', 's');
      for (let i = 1; i <= 4; i++) {
        const ok = atVale(r[i - 1], r[i]), mx = (pts[i - 1][0] + pts[i][0]) / 2, my = (pts[i - 1][1] + pts[i][1]) / 2;
        s += K.c(pts[i][0], pts[i][1], 7, 'fa') + K.f(f, ok ? K.t(mx, my - 7, atPaso(r[i - 1], r[i]), 's tg') : marca(K, mx, my, 9, false) + K.t(mx, my + 4, '✗', 's'));
      }
      if (f > 0 && f < 1) { const u = f * 4, i = Math.min(3, Math.floor(u)), w = u - i; s += K.c(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * w, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * w, 6, 'fG'); }
      return s;
    },
    aviso(v) {
      const r = atRuta(v), i = [1, 2, 3, 4].find(j => !atVale(r[j - 1], r[j]));
      if (!i) return 'Todos tus pasos son posibles, pero el enunciado pide que el átomo pase por el cuy, llegue al suelo y termine otra vez en el aire.';
      const a = r[i - 1];
      return r[i] === a ? 'En cada paso el átomo tiene que cambiar de lugar: mira el tramo en que se quedó quieto.' : a === 0 ? 'Del aire el carbono solo sale por una puerta: alguien que lo atrape con la luz.'
        : a === 2 ? 'Un animal no le entrega su carbono a la planta: lo respira hacia el aire o lo deja en sus restos.' : 'Del suelo el carbono sale cuando hongos y bacterias respiran: de ahí solo hay un destino.';
    },
    bien: () => 'Entra por la fotosíntesis, pasa al cuy cuando se come el pasto, llega al suelo con sus restos y vuelve al aire cuando hongos y bacterias respiran.',
    lee: v => atRuta(v).map(k => AT.nom[k]).join(' → '),
  });

  // El terrario sellado: las matas, con luz, retiran más CO₂ del que devuelven al respirar; los caracoles solo devuelven. Se arma
  // el frasco para que el CO₂ del aire no suba ni baje.
  const teNeto = (p, v) => R(v.c) * p.animal - R(v.p) * (p.toma - p.resp);
  const teSol = p => { for (let a = 0; a <= p.max; a++) if (p.total - a <= p.max && p.total - a >= 0 && teNeto(p, { p: a, c: p.total - a }) === 0) return { p: a, c: p.total - a }; return { p: 0, c: 0 }; };
  XG.ensayo('ecosistemas-terrario', {
    guia: G1('drag', 'Escoge cuántas matas y cuántos caracoles van en el frasco y toca ▶: mira el medidor de CO₂.'),
    pie: 'Arma el terrario y ponlo a correr.', alto: () => 244, ms: 2600, vive: true,
    lanza: () => [306, 210],
    ini: () => ({ p: 0, c: 0 }),
    asas: p => [rh('p', 40, 40 + p.max * 20, 198, 0, p.max, 1), rh('c', 40, 40 + p.max * 20, 226, 0, p.max, 1)],
    logra: (v, p) => teNeto(p, v) === 0 && v.p + v.c === p.total,
    resultado(v, p) {
      const n = teNeto(p, v), tot = R(v.p + v.c);
      return (tot !== p.total ? `Hay ${tot} seres vivos y deben ser ${p.total}. ` : '') + (n > 0 ? `El CO₂ del frasco sube ${n} moléculas cada hora.` : n < 0 ? `El CO₂ del frasco baja ${-n} moléculas cada hora.` : 'El CO₂ del frasco ni sube ni baja.');
    },
    sol: p => teSol(p), texto(p) { const s = teSol(p); return `${s.p} matas y ${s.c} caracoles`; },
    aviso: (v, p) => `Cada mata también respira: de las ${p.toma} que retira hay que descontar la que devuelve. Compara lo que quita una mata con lo que pone un caracol y busca la mezcla que empata.`,
    bien: (v, p) => `Cada mata quita ${p.toma} − ${p.resp} = ${p.toma - p.resp} y cada caracol pone ${p.animal}: ${R(v.p)} · ${p.toma - p.resp} = ${R(v.c)} · ${p.animal}. Lo que la fotosíntesis retira es justo lo que todos devuelven.`,
    lee: (v, p) => `$${R(v.c)} \\cdot ${p.animal} - ${R(v.p)} \\cdot (${p.toma} - ${p.resp}) = ${teNeto(p, v)}$`,
    dib(v, K, p, t, mem) {
      const P = R(v.p), C = R(v.c), n = teNeto(p, v), yv = 100 - tope(n * t * 5, -66, 66), w = t > 0 ? 0 : (mem.reloj || 0);
      let s = K.r(20, 24, 212, 150, 'fc', 18) + K.r(20, 148, 212, 26, 'su', 10);
      for (let i = 0; i < P; i++) s += bio(42 + i * 24, 130, 0.6, 'mata');
      for (let i = 0; i < C; i++) s += bio(46 + i * 23 + Math.sin(w * 0.8 + i) * 2, 162, 0.38, 'caracol', i % 2 ? 'dorado' : 'pardo');
      s += K.t(277, 20, 'CO₂ del aire', 's tm') + K.r(262, 30, 30, 140, 'fc', 6) + K.r(264, Math.min(yv, 100), 26, Math.abs(yv - 100), n > 0 ? 'ff' : 'fo', 2) + K.l(254, 100, 300, 100, 'lg') + K.t(250, 104, 'hoy', 's tg', 'end');
      mem.rastros.forEach(q => { s += K.l(292, 100 - tope(teNeto(p, q.v) * 5, -66, 66), 300, 100 - tope(teNeto(p, q.v) * 5, -66, 66), 'lm rastro'); });
      if (t >= 1) s += K.r(250, 174, 54, 18, n === 0 && P + C === p.total ? 'bien' : 'mal', 4) + K.t(277, 187, n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0', 's');
      s += riel(K, 40, 40 + p.max * 20, 198, p.max) + riel(K, 40, 40 + p.max * 20, 226, p.max) + K.t(48 + p.max * 20 + 12, 202, `${P} matas`, 's', 'start') + K.t(48 + p.max * 20 + 12, 230, `${C} caracoles`, 's', 'start');
      return s;
    },
  });

  // Rotar el cultivo: cuatro temporadas en un lote. El maíz gasta nitrógeno del suelo; el fríjol, con las bacterias de sus
  // nódulos, lo repone. Se planean las siembras y se dejan correr las temporadas.
  const roCorre = (p, v) => {
    let N = p.n0, buenas = 0, fallo = 0, repite = false; const pasos = [];
    [1, 2, 3, 4].forEach((i, j, a) => {
      const c = R(v['t' + i]); if (j && c === R(v['t' + a[j - 1]])) repite = true;
      let ok = null;
      if (c === 1) N += p.fija; else if (c === 2) { ok = N >= p.pide; if (ok) { N -= p.gasta; buenas++; } else if (!fallo) fallo = i; }
      pasos.push({ c, N, ok });
    });
    return { buenas, fallo, repite, pasos, falta: fallo ? pasos[fallo - 1].N : 0 };
  };
  XG.ensayo('ecosistemas-rotacion', {
    guia: G1('drag', 'Sube o baja cada punto para escoger la siembra de cada temporada y toca ▶ para ver las cosechas.'),
    pie: 'Escoge qué se siembra en cada temporada y deja correr el año.', alto: () => 240, ms: 3000,
    lanza: () => [312, 30],
    ini: () => ({ t1: 0, t2: 0, t3: 0, t4: 0 }),
    asas: () => [1, 2, 3, 4].map(i => rv('t' + i, 15 + i * 65, 214, 170, 0, 2, 1)),
    logra(v, p) { const r = roCorre(p, v); return r.buenas >= p.meta && !r.repite; },
    resultado(v, p) { const r = roCorre(p, v); return `Cosechas buenas de maíz: ${r.buenas}.${r.fallo ? ` En la temporada ${r.fallo} el suelo solo tenía ${r.falta} de nitrógeno.` : ''}${r.repite ? ' Repetiste siembra dos temporadas seguidas.' : ''}`; },
    sol: () => ({ t1: 1, t2: 2, t3: 1, t4: 2 }), texto: () => 'fríjol, maíz, fríjol, maíz',
    aviso: (v, p) => `El maíz no puede tomar el nitrógeno del aire: gasta el del suelo, y hoy solo hay ${p.n0}. Piensa qué planta, con sus bacterias, lo repone antes de cada siembra de maíz.`,
    bien: (v, p) => `El fríjol sube el suelo de ${p.n0} a ${p.n0 + p.fija}, el maíz lo gasta y queda en ${p.n0 + p.fija - p.gasta}; otro fríjol lo repone y el segundo maíz vuelve a darse. Las bacterias de los nódulos hicieron de abono.`,
    lee: (v, p) => `$${p.n0} \\to ${roCorre(p, v).pasos.map(q => q.N).join(' \\to ')}$`,
    dib(v, K, p, t, mem) {
      const r = roCorre(p, v), ya = t > 0 ? Math.floor(t * 4 + 1e-9) : 0;
      let s = K.t(14, 22, `nitrógeno del suelo al empezar: ${p.n0}`, 's', 'start') + K.t(8, 174, 'maíz', 's tm', 'start') + K.t(8, 196, 'fríjol', 's tm', 'start') + K.t(8, 218, 'descanso', 's tm', 'start');
      [1, 2, 3, 4].forEach((i, j) => {
        const X = 15 + i * 65, q = r.pasos[j], c = q.c, visto = t > 0 && j < ya;
        s += K.t(X, 44, `${i}.ª`, 's tm') + K.r(X - 28, 124, 56, 14, 'su', 3) + K.l(X, 170, X, 214, 'lm');
        s += c === 2 ? bio(X, 106 + (visto && !q.ok ? 6 : 0), visto && !q.ok ? 0.45 : 0.85, 'pasto') : c === 1 ? bio(X, 106, 0.7, 'mata') : '';
        if (visto) s += K.t(X, 64, `suelo: ${q.N}`, 's tg') + (c === 2 ? K.r(X + 12, 70, 18, 18, q.ok ? 'bien' : 'mal', 4) + K.t(X + 21, 84, q.ok ? '✓' : '✗', 's') : '');
        mem.rastros.forEach(z => { s += K.c(X - 9, 214 - z.v['t' + i] * 22, 3, 'fM rastro'); });
        s += K.c(X, 214 - v['t' + i] * 22, 5, 'fG') + K.t(X, 152, ['descanso', 'fríjol', 'maíz'][c], 's');
      });
      return s;
    },
  });

  // La laguna que se puso verde: se reconstruye la cadena de causas después de que escurre demasiado abono.
  const LV = { x: i => 40 + i * 65 };
  XG.tacto('ecosistemas-laguna-verde', {
    guia: G1('drag', 'Sube o baja cada punto: di qué aumenta y qué disminuye en la laguna cuando le llega el abono.'),
    pie: 'Sube o baja cada medidor.', alto: () => 240, vive: true, ms: 1800,
    ini: p => Object.fromEntries(p.pide.map((_, i) => ['m' + i, 0])),
    asas: p => p.pide.map((_, i) => rv('m' + i, LV.x(i), 190, 168, 0, 1, 1)).map(m => ({ ...m, min: -1 })),
    ok: (v, p) => p.pide.every((q, i) => v['m' + i] === q[1]),
    sol: p => Object.fromEntries(p.pide.map((q, i) => ['m' + i, q[1]])),
    texto: p => p.pide.map(q => `${q[0]} ${q[1] > 0 ? 'suben' : 'bajan'}`).join(', '),
    dib(v, K, p, f, mem) {
      const w = mem.reloj || 0;
      let s = K.r(14, 12, 312, 112, 'ag', 12) + K.f(f, K.r(14, 12, 312, 112, 'su', 12)) + K.t(24, 30, 'escurre abono del cultivo', 's', 'start');
      for (let i = 0; i < 5; i++) s += bio(44 + i * 62, 104, 0.55 + 0.25 * f, 'alga');
      [[96, 62, 'azul'], [190, 80, 'dorado'], [262, 54, 'gris']].forEach(([x, y, o], i) => { const xx = x + (f > 0 ? 0 : Math.sin(w * 1.2 + i * 2) * 8); s += `<g transform="rotate(${K.n(180 * f)} ${K.n(xx)} ${y})">${bio(xx, y - 22 * f, 0.55, 'pez', o)}</g>`; });
      p.pide.forEach((q, i) => {
        const x = LV.x(i), y = 190 - v['m' + i] * 22;
        s += K.t(x, 148, q[0], 's') + K.l(x, 168, x, 212, 'lm') + K.t(x + 20, 172, '▲', 's tm') + K.t(x + 20, 216, '▼', 's tm') + K.f(f, marca(K, x, y, 11, R(v['m' + i]) === q[1])) + K.c(x, y, 5, 'fG');
        if (i) s += K.f(f, K.ar(x - 44, 232, x - 22, 232, 'lg'));
      });
      return s;
    },
    aviso(v, p) {
      const i = p.pide.findIndex((q, j) => v['m' + j] !== q[1]), nom = i < 0 ? '' : p.pide[i][0];
      return nom === 'oxígeno' ? 'Las algas vivas sueltan oxígeno, pero aquí mueren por montones: quienes las descomponen respiran, y al respirar se gasta.'
        : nom === 'bacterias' ? 'Con tanta alga muerta, quienes la descomponen tienen comida de sobra: piensa qué le pasa a una población con mucha comida.'
          : nom === 'peces' ? 'A los peces no los envenena el abono: mira qué pasó con lo que necesitan para respirar.' : 'El abono que escurre no se pierde: en el agua es alimento para lo que hace fotosíntesis.';
    },
    bien: () => 'Más nitratos, más algas; mueren, y las bacterias que las descomponen respiran tanto que agotan el oxígeno: por eso mueren los peces.',
    lee: p => 'nitratos ↑ → algas ↑ → bacterias ↑ → oxígeno ↓ → peces ↓',
  });

  // La prueba justa de la huerta: la cama A ya está sembrada. Se arma la cama B para saber si el fríjol ayuda al maíz: solo
  // puede cambiar lo que se quiere probar.
  XG.tacto('ecosistemas-camas', {
    guia: G1('drag', 'Arma la cama B: sube o baja su agua y su sol, y escoge abajo qué se siembra junto al maíz.'),
    pie: 'Arma la cama B con sus tres asas.', alto: () => 240,
    ini: () => ({ a: 100, l: 2, s: 0 }),
    asas: () => [rv('a', 196, 140, 50, 100, 400, 50), rv('l', 304, 120, 30, 2, 8, 1, aro(15)), rh('s', 214, 294, 214, 0, 2, 1)],
    ok: (v, p) => v.a === p.agua && v.l === p.horas && v.s === 1,
    sol: p => ({ a: p.agua, l: p.horas, s: 1 }), texto: p => `${p.agua} mL, ${p.horas} h de sol y fríjol junto al maíz`,
    dib(v, K, p, f) {
      const ya = (p.agua - 100) / 300 * 90, yl = 120 - (p.horas - 2) / 6 * 90, yb = 140 - (v.a - 100) / 300 * 90, ys = 120 - (v.l - 2) / 6 * 90, sb = R(v.s);
      const justo = R(v.a) === p.agua && R(v.l) === p.horas, ok = justo && sb === 1;
      let s = K.t(87, 16, 'cama A: maíz solo', 's') + K.t(253, 16, 'cama B', 's') + K.r(14, 150, 146, 20, 'su', 4) + K.r(180, 150, 146, 20, 'su', 4);
      s += K.r(22, 50, 14, 90, 'fc', 4) + K.r(22, 140 - ya, 14, ya, 'ag', 3) + K.t(42, 144 - ya, `${p.agua} mL`, 's tm', 'start') + K.c(136, yl, 11, 'fG') + K.t(136, yl + 26, `${p.horas} h de sol`, 's tm') + bio(87, 130 - 6 * f, 0.9 + 0.2 * f, 'pasto');
      s += K.r(189, 50, 14, 90, 'fc', 4) + K.r(189, yb, 14, 140 - yb, 'ag', 3) + K.t(210, yb + 4, `${R(v.a)} mL`, 's', 'start') + K.c(304, ys, 11, 'fG') + K.t(296, ys + 26, `${R(v.l)} h`, 's', 'end')
        + bio(246, 130 - 6 * f, 0.9 + 0.2 * f, 'pasto') + (sb === 1 ? bio(276, 136, 0.55, 'mata') : sb === 2 ? K.r(266, 128, 20, 20, 'fg', 3) + K.t(276, 143, 'N', 's') : '');
      s += K.f(f, K.r(50, 174, 240, 18, ok ? 'bien' : 'mal', 4) + K.t(170, 187, ok ? 'solo cambia el fríjol: prueba justa' : justo ? 'no se está probando el fríjol' : 'cambia más de una cosa a la vez', 's'));
      s += K.t(14, 218, 'junto al maíz de B:', 's tm', 'start') + K.l(214, 214, 294, 214, 'lm') + ['nada', 'fríjol', 'abono'].map((n, i) => K.t(214 + i * 40, 236, n, `s${i === sb ? '' : ' tm'}`)).join('');
      return s;
    },
    aviso: (v, p) => (v.a === p.agua && v.l === p.horas ? 'Las camas quedaron iguales en agua y sol, pero lo que se quiere probar es el fríjol: eso sí tiene que ser distinto entre A y B.'
      : 'Entre las dos camas cambian varias cosas a la vez: si B crece más, no se sabrá si fue por el fríjol, por el agua o por el sol.'),
    bien: p => 'La misma agua y el mismo sol en las dos camas, y una sola diferencia: el fríjol. Si B crece más, la causa solo puede ser esa.',
    lee: (v, p) => `A: ${p.agua} mL, ${p.horas} h, sin fríjol · B: ${R(v.a)} mL, ${R(v.l)} h, ${['nada', 'fríjol', 'abono'][R(v.s)]}`,
  });

  // La tala y la lluvia: cada árbol suelta vapor por sus hojas (transpiración) y la laguna evapora. Se dejan en pie los árboles
  // justos para que al aire siga subiendo el vapor que la vereda necesita.
  const taVapor = (p, a) => R(a) * p.porArbol + p.laguna, taMin = p => Math.ceil((p.pide - p.laguna) / p.porArbol - 1e-9);
  XG.ensayo('ecosistemas-tala', {
    guia: G1('drag', 'Escoge cuántos árboles quedan en pie y toca ▶: mira cuánto vapor sube al aire.'),
    pie: 'Escoge los árboles que quedan en pie.', alto: () => 236, ms: 2400, vive: true,
    lanza: () => [306, 204],
    ini: p => ({ a: p.arboles }),
    asas: p => [rh('a', 30, 230, 204, 0, p.arboles, 1)],
    logra: (v, p) => v.a === taMin(p),
    resultado: (v, p) => { const x = mil(taVapor(p, v.a)); return taVapor(p, v.a) < p.pide ? `Suben ${x} L al día: menos de los ${mil(p.pide)} que la vereda necesita.` : v.a > taMin(p) ? `Suben ${x} L al día: alcanza, pero todavía se podían talar más árboles.` : `Suben ${x} L al día: lo necesario, y con un árbol menos ya no.`; },
    sol: p => ({ a: taMin(p) }), texto: p => `${taMin(p)} árboles en pie`,
    aviso: (v, p) => 'El vapor sube de dos partes: de la laguna, que evapora, y de las hojas de los árboles, que transpiran. Descuenta lo que pone la laguna y reparte lo que falta entre lo que suelta un árbol.',
    bien: (v, p) => `${mil(p.pide)} − ${mil(p.laguna)} de la laguna = ${mil(p.pide - p.laguna)} L, que entre ${p.porArbol} por árbol son ${taMin(p)} árboles: el bosque también hace llover.`,
    lee: (v, p) => `$${R(v.a)} \\cdot ${p.porArbol} + ${p.laguna} = ${milT(taVapor(p, v.a))}$`,
    dib(v, K, p, t, mem) {
      const a = R(v.a), mx = p.arboles * p.porArbol + p.laguna, xm = 40 + 220 * p.pide / mx, w = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 0.9) * 4;
      let s = K.r(40, 14, 220, 14, 'fc', 7) + K.r(40, 14, 220 * taVapor(p, a) / mx * t, 14, 'ag2', 7) + K.l(xm, 8, xm, 34, 'lg') + K.t(xm, 48, `mínimo ${mil(p.pide)} L`, 's tg') + bio(296 + w, 22, 0.6, 'nube');
      for (let i = 0; i < p.arboles; i++) {
        const x = 24 + (i % 10) * 26, y = i < 10 ? 100 : 148;
        s += i < a ? bio(x, y, 0.55, 'arbol') + (t > 0 && t < 1 ? K.c(x, y - 16 - t * 30, 2, 'ag2') : '') : K.r(x - 4, y + 3, 8, 6, 'fz', 2);
      }
      s += K.r(282, 96, 46, 66, 'ag', 20) + K.t(305, 90, 'laguna', 's tm') + (t > 0 && t < 1 ? K.c(305, 110 - t * 40, 3, 'ag2') : '');
      if (t >= 1) s += K.r(100, 54, 140, 20, taVapor(p, a) >= p.pide ? 'bien' : 'mal', 4) + K.t(170, 68, `suben ${mil(taVapor(p, a))} L`, 's');
      s += riel(K, 30, 230, 204, p.arboles);
      mem.rastros.forEach(q => { s += K.r(30 + q.v.a / p.arboles * 200 - 2, 188, 4, 10, 'fM rastro', 1); });
      return s + K.t(30, 230, `${a} árboles en pie`, 's', 'start');
    },
  });

  // En movimiento: la balanza de la materia. Lo que la pila perdió no se destruyó: se infla el globo con el gas que salió y,
  // al soltar, la balanza dice si falta o sobra materia.
  XG.suelta('ecosistemas-pila', {
    guia: G1('drag', 'Desliza para inflar el globo con el gas que salió y suelta: la balanza dice si la materia cuadra.'),
    alto: 230, ms: 1700, pie: 'Infla el globo y suelta.',
    asa: () => ({ min: 0, max: 25, paso: 1, ini: 0, cara: XG.asa.h, en: x => [40 + x * 10.4, 204], de: px => (px - 40) / 10.4 }),
    meta: t => t.a - t.b,
    dib(t, x, K, p, f) {
      const g = tope((t.a - t.b - x) * 3, -14, 14) * f * Math.PI / 180, c = Math.cos(g), sn = Math.sin(g), lx = 170 - 104 * c, ly = 128 + 104 * sn, rx = 170 + 104 * c, ry = 128 - 104 * sn, r = 8 + x * 0.7;
      let s = K.p([[170, 128], [156, 172], [184, 172]], 'fz') + K.l(lx, ly, rx, ry, 'la gr');
      s += K.r(lx - 28, ly - 32, 56, 32, 'fz', 6) + K.t(lx, ly - 11, `${t.a} kg`, 's') + K.t(lx, ly + 16, 'antes', 's tm');
      s += K.r(rx - 20, ry - 20, 40, 20, 'fz', 5) + K.t(rx, ry - 6, `${t.b} kg`, 's') + K.t(rx, ry + 16, 'después', 's tm');
      s += K.l(rx + 24, ry, rx + 24, ry - 24, 'lm') + K.c(rx + 24, ry - 24 - r, r, 'fa') + K.t(rx + 24, ry - 20 - r, `${x}`, 's') + K.t(334, ry - 30 - 2 * r < 14 ? 14 : ry - 30 - 2 * r, 'gas que salió (kg)', 's tm', 'end');
      if (f >= 1) s += K.r(110, 176, 120, 18, x === t.a - t.b ? 'bien' : 'mal', 4) + K.t(170, 189, x === t.a - t.b ? 'la materia cuadra' : x < t.a - t.b ? 'falta materia' : 'sobra materia', 's');
      return s + K.l(40, 204, 300, 204, 'lm');
    },
    falla: (t, x) => (x < t.a - t.b ? 'Todavía falta materia del lado de «después»: lo que se perdió no se destruyó, tuvo que irse a alguna parte.' : 'Ahora sobra materia: del resto no pudo salir más gas que lo que perdió.'),
    cuenta: t => `$${t.a} - ${t.b} = ${t.a - t.b}$ kg`,
  });

  // ══ icf-cn-ecosistemas-3 · Relaciones entre especies ══

  // Los signos de cada pareja: a cada especie se le pone +, 0 o − según le vaya. El nombre de la relación sale al comprobar.
  const SG = { y: i => 44 + i * 56, xa: 50, xb: 170 };
  const sgSig = x => (x > 0.5 ? '+' : x < -0.5 ? '−' : '0');
  XG.tacto('ecosistemas-signos', {
    guia: G1('drag', 'Sube o baja la ficha de cada especie: + si gana, − si pierde y 0 si le da igual.'),
    pie: 'Ponle su signo a cada especie.', alto: () => 248,
    ini: p => Object.fromEntries(p.parejas.flatMap((_, i) => [['a' + i, 0], ['b' + i, 0]])),
    asas: p => p.parejas.flatMap((_, i) => [rv('a' + i, SG.xa + 42, SG.y(i), SG.y(i) - 17, 0, 1, 1, aro(14)), rv('b' + i, SG.xb + 42, SG.y(i), SG.y(i) - 17, 0, 1, 1, aro(14))]).map(m => ({ ...m, min: -1 })),
    ok: (v, p) => p.parejas.every((q, i) => v['a' + i] === q.sa && v['b' + i] === q.sb),
    sol: p => Object.fromEntries(p.parejas.flatMap((q, i) => [['a' + i, q.sa], ['b' + i, q.sb]])),
    texto: p => p.parejas.map(q => `${q.a.n} ${sgSig(q.sa)} y ${q.b.n} ${sgSig(q.sb)}: ${q.rel}`).join('; '),
    dib(v, K, p, f) {
      let s = '';
      p.parejas.forEach((q, i) => {
        const y = SG.y(i), ok = R(v['a' + i]) === q.sa && R(v['b' + i]) === q.sb;
        s += K.f(f, K.r(8, y - 30, 324, 54, ok ? 'bien' : 'mal', 6)) + K.t(170, y - 19, q.nota, 's tm');
        [['a', SG.xa, q.a], ['b', SG.xb, q.b]].forEach(([k, x, o]) => {
          const yy = y - v[k + i] * 17;
          s += bio(x, y + 4, 0.62, o.b, o.o) + K.l(x + 42, y - 17, x + 42, y + 17, 'ls') + K.c(x + 42, yy, 11, 'fc') + K.t(x + 42, yy + 5, sgSig(v[k + i]), 'b');
        });
        s += K.f(f, K.t(286, y + 6, q.rel, 's tg'));
      });
      return s;
    },
    aviso(v, p) {
      const i = p.parejas.findIndex((q, j) => v['a' + j] !== q.sa || v['b' + j] !== q.sb), q = p.parejas[i < 0 ? 0 : i];
      return `Mira otra vez esta pareja: ${q.a.n} y ${q.b.n}. Pregúntale a cada uno por separado si queda mejor, peor o igual que si el otro no estuviera. ${q.ojo}`;
    },
    bien: p => 'Ganan los dos: mutualismo. Gana uno y al otro le da igual: comensalismo. Gana uno y pierde el otro: parasitismo o depredación. Pierden los dos: competencia.',
    lee: (v, p) => p.parejas.map(q => q.rel).join(' · '),
  });

  // Si falta una especie: en la red de la huerta se predice cuánto cambia cada vecino. Quien pierde su única comida cae más.
  XG.tacto('ecosistemas-vecinos', {
    guia: G1('drag', 'Sube o baja el punto de cada especie: sube, sigue igual, baja o cae mucho (el punto más bajo).'),
    pie: 'Predice qué le pasa primero a cada especie.', alto: () => 246, ms: 1800,
    ini: p => Object.fromEntries(p.pide.map(i => ['e' + i, 0])),
    asas: p => p.pide.map(i => { const q = p.nodos[i]; return rv('e' + i, q.x + 32, q.y, q.y - 13, 0, 1, 1); }).map(m => ({ ...m, min: -2 })),
    ok: (v, p) => p.pide.every(i => v['e' + i] === p.efecto[i]),
    sol: p => Object.fromEntries(p.pide.map(i => ['e' + i, p.efecto[i]])),
    texto: p => p.pide.map(i => `${p.nodos[i].n}: ${['cae mucho', 'baja', 'igual', 'sube'][p.efecto[i] + 2]}`).join(', '),
    dib(v, K, p, f) {
      let s = red(K, p, f);
      p.pide.forEach(i => {
        const q = p.nodos[i], x = q.x + 32, y = q.y - v['e' + i] * 13;
        s += K.l(x, q.y - 13, x, q.y + 26, 'lm') + [1, 0, -1, -2].map(e => K.l(x - 3, q.y - e * 13, x + 3, q.y - e * 13, 'lm')).join('') + K.t(x + 12, q.y - 9, '▲', 's tm') + K.t(x + 12, q.y + 4, '=', 's tm') + K.t(x + 12, q.y + 30, '▼', 's tm');
        s += K.f(f, marca(K, x, y, 10, R(v['e' + i]) === p.efecto[i])) + K.c(x, y, 5, 'fG');
      });
      return s + K.t(12, 16, p.rotulo, 's tm', 'start');
    },
    aviso(v, p) {
      const i = p.pide.find(j => v['e' + j] !== p.efecto[j]), e = p.efecto[i];
      return e === 0 ? `Sigue los lazos de ${p.nodos[i].n}: ¿alguno llega hasta la especie que falta? Primero cambian solo los vecinos directos.`
        : e === 1 ? 'La especie que falta también comía: piensa qué le pasa a su comida cuando ya nadie la busca.'
          : 'Compara a los que se comían a la especie que falta: mira cuántas otras comidas le quedan a cada uno. No caen igual.';
    },
    bien: (v, p) => p.porque,
    lee: (v, p) => p.pide.map(i => `${p.nodos[i].n}: ${['cae mucho', 'baja', 'igual', 'sube'][p.efecto[i] + 2]}`).join(' · '),
  });

  // Presas y depredadores: se conoce la curva de los ratones. Los gavilanes aumentan mientras les sobre comida; se marca el año
  // en que habrá más gavilanes que nunca y se deja correr la reserva.
  const PR = { X: i => 40 + i * 23, Y: r => 150 - r / 700 * 130, YG: g => 150 - g / 26 * 130 };
  const prG = p => { const G = [p.g0]; for (let i = 0; i + 1 < p.R.length; i++) G.push(Math.max(0, G[i] + p.k * ((p.R[i] + p.R[i + 1]) / 2 - p.umbral))); return G; };
  const prPico = p => { const G = prG(p); return G.indexOf(Math.max(...G)); };
  XG.ensayo('ecosistemas-presa', {
    guia: G1('drag', 'Lleva la bandera al año en que habrá más gavilanes y toca ▶: la reserva corre y se dibuja su curva.'),
    pie: 'Lleva la bandera a un año y pon a correr la reserva.', alto: () => 240, ms: 3000,
    lanza: () => [296, 216],
    ini: () => ({ a: 0 }),
    asas: p => [rh('a', PR.X(0), PR.X(p.R.length - 1), 172, 0, p.R.length - 1, 1)],
    logra: (v, p) => v.a === prPico(p),
    resultado: (v, p) => (v.a < prPico(p) ? `Después del año ${num(v.a)} los gavilanes siguieron aumentando: ese todavía no era su máximo.` : v.a > prPico(p) ? `Para el año ${num(v.a)} los gavilanes ya venían bajando: la comida faltaba desde antes.` : `En el año ${v.a} hubo más gavilanes que nunca: después ya no les alcanzó la comida.`),
    sol: p => ({ a: prPico(p) }), texto: p => `el año ${prPico(p)}`,
    aviso: (v, p) => 'Los gavilanes no llegan a su máximo cuando hay más ratones, sino mientras les siga sobrando comida. Busca hasta qué año la línea de ratones va por encima de lo que necesitan.',
    bien: (v, p) => `Los ratones tienen su pico en el año ${p.R.indexOf(Math.max(...p.R))}, pero los gavilanes siguen creciendo hasta el año ${prPico(p)}, cuando los ratones bajan a ${p.umbral}: el depredador va con retraso.`,
    lee: (v, p) => `pico de ratones: año ${p.R.indexOf(Math.max(...p.R))} · pico de gavilanes: año ${prPico(p)}`,
    dib(v, K, p, t, mem) {
      const n = p.R.length - 1, G = prG(p), T = t * n, k = Math.min(n - 1, Math.floor(T)), a = v.a;
      let s = K.l(40, 150, PR.X(n), 150, 'lm') + K.l(40, 150, 40, 20, 'lm') + K.t(44, 14, 'ratones', 's ta', 'start') + K.t(PR.X(n), 14, 'gavilanes', 's tg', 'end') + bio(110, 12, 0.4, 'raton') + bio(PR.X(n) - 66, 12, 0.4, 'rapaz', 'gris');
      [0, 300, 600].forEach(r => { s += K.t(35, PR.Y(r) + 4, r, r === p.umbral ? 's tg' : 's tm', 'end'); });
      s += K.l(40, PR.Y(p.umbral), PR.X(n), PR.Y(p.umbral), 'lg d') + K.pl(p.R.map((r, i) => [PR.X(i), PR.Y(r)]), 'la');
      for (let i = 0; i <= n; i++) s += K.l(PR.X(i), 150, PR.X(i), 154, 'lm') + (i % 2 ? '' : K.t(PR.X(i), 200, i, 's tm'));
      s += K.t(8, 200, 'año', 's tm', 'start');
      mem.rastros.forEach(q => { s += K.l(PR.X(q.v.a), 150, PR.X(q.v.a), 40, 'lm rastro'); });
      s += K.l(PR.X(a), 158, PR.X(a), 30, 'lf d') + K.p([[PR.X(a), 30], [PR.X(a) + 12, 35], [PR.X(a), 40]], 'fF');
      if (t > 0) {
        const pts = G.slice(0, k + 1).map((g, i) => [PR.X(i), PR.YG(g)]); pts.push([PR.X(T), PR.YG(G[k] + (G[k + 1] - G[k]) * (T - k))]);
        s += K.pl(pts, 'lg gr');
        if (t >= 1) s += marca(K, PR.X(prPico(p)), PR.YG(G[prPico(p)]), 8, R(a) === prPico(p));
      }
      return s;
    },
  });

  // Capacidad de carga compartida: en la sabana ya pastan vacas. Se suelta la manada de chigüiros que el pasto sostiene sin que
  // crezca ni baje, y se dejan pasar los años.
  const cgK = p => p.ha * p.por - p.vacas * p.vale;
  const cgSerie = (p, n) => { const K = cgK(p), a = [n]; for (let i = 0; i < 8; i++) a.push(Math.max(0, a[i] + 0.55 * a[i] * (1 - a[i] / K))); return a; };
  XG.ensayo('ecosistemas-carga', {
    guia: G1('drag', 'Escoge cuántos chigüiros sueltas y toca ▶: pasan los años y se ve si la manada se mantiene.'),
    pie: 'Escoge la manada y deja pasar los años.', alto: () => 238, ms: 2800,
    lanza: () => [306, 204],
    ini: () => ({ n: 0 }),
    asas: p => [rh('n', 30, 230, 204, 0, p.max, p.paso)],
    logra: (v, p) => v.n === cgK(p),
    resultado: (v, p) => (v.n < 1 ? 'Sin chigüiros no hay manada que crezca: suelta algunos y mira qué pasa.' : v.n < cgK(p) ? `Soltaste ${num(v.n)} y la manada creció: el pasto daba para más.` : v.n > cgK(p) ? `Soltaste ${num(v.n)} y el pasto no alcanzó: la manada bajó.` : `Con ${v.n} la manada se mantuvo: es lo que el pasto sostiene junto a las vacas.`),
    sol: p => ({ n: cgK(p) }), texto: p => `${cgK(p)} chigüiros`,
    aviso: (v, p) => 'Halla primero cuántos chigüiros sostendría toda la sabana. Después descuenta el pasto que ya se comen las vacas: cada una cuenta como varios chigüiros.',
    bien: (v, p) => `La sabana sostiene ${p.ha} · ${p.por} = ${p.ha * p.por} chigüiros; las ${p.vacas} vacas comen como ${p.vacas * p.vale}: quedan ${cgK(p)}. Esa es la capacidad de carga que les toca.`,
    lee: (v, p) => `$${p.ha} \\cdot ${p.por} - ${p.vacas} \\cdot ${p.vale} = ${cgK(p)}$`,
    dib(v, K, p, t, mem) {
      const S = cgSerie(p, v.n), T = t * 8, k = Math.min(7, Math.floor(T)), cur = t > 0 ? S[k] + (S[k + 1] - S[k]) * (T - k) : v.n, ic = Math.min(10, R(cur / 8)), Yp = x => 150 - tope(x, 0, 90) / 90 * 120;
      let s = K.t(14, 20, `${p.ha} ha · ${p.por} chigüiros por ha · ${p.vacas} vacas`, 's', 'start') + K.r(14, 30, 164, 120, 'su', 8) + bio(44, 54, 0.5, 'vaca') + bio(104, 50, 0.5, 'vaca') + bio(152, 60, 0.45, 'vaca');
      for (let i = 0; i < ic; i++) s += bio(36 + (i % 5) * 30, 100 + Math.floor(i / 5) * 30, 0.4, 'chiguiro');
      s += K.l(196, 150, 326, 150, 'lm') + K.l(196, 150, 196, 30, 'lm') + K.t(326, 166, 'años', 's tm', 'end');
      mem.rastros.forEach(q => { s += K.pl(cgSerie(p, q.v.n).map((x, i) => [196 + i * 16, Yp(x)]), 'lm rastro'); });
      if (t > 0) { const pts = S.slice(0, k + 1).map((x, i) => [196 + i * 16, Yp(x)]); pts.push([196 + T * 16, Yp(cur)]); s += K.pl(pts, 'la gr'); } else s += K.c(196, Yp(v.n), 4, 'fA');
      if (t >= 1) s += K.l(196, Yp(cgK(p)), 326, Yp(cgK(p)), 'lg d') + K.t(326, Yp(cgK(p)) - 5, 'lo que sostiene', 's tg', 'end');
      return s + riel(K, 30, 230, 204, 8) + K.t(30, 230, `sueltas ${R(v.n)} chigüiros${t > 0 ? ` · ahora hay ${R(cur)}` : ''}`, 's', 'start');
    },
  });

  // La rana que llegó de fuera: se duplica cada año y la charca no da para más ranas. Se predice el primer año en que serán
  // mayoría y cuántas nativas quedarán ese año.
  const ivI = (p, y) => Math.min(p.cap, p.inv * 2 ** R(y)), ivN = (p, y) => Math.min(p.nat, p.cap - ivI(p, y));
  const ivAno = p => { for (let y = 0; y <= p.max; y++) if (ivI(p, y) > ivN(p, y)) return y; return p.max; };
  const IV = { X: y => 36 + y * 30, H: x => x / 160 * 110 };
  XG.ensayo('ecosistemas-invasora', {
    guia: G1('drag', 'Lleva la bandera al año y sube el punto de la derecha hasta las nativas que quedarán; luego toca ▶.'),
    pie: 'Marca el año y las nativas que quedan, y deja pasar los años.', alto: () => 240, ms: 3000,
    lanza: () => [300, 216],
    ini: () => ({ y: 0, n: 0 }),
    asas: p => [rh('y', IV.X(0), IV.X(p.max), 172, 0, p.max, 1), rv('n', 312, 150, 150 - IV.H(p.nat), 0, p.nat, 4)],
    logra: (v, p) => v.y === ivAno(p) && v.n === ivN(p, ivAno(p)),
    resultado(v, p) {
      const y = R(v.y), A = ivAno(p);
      return y < A ? `En el año ${y} todavía eran más las nativas: ${ivN(p, y)} contra ${ivI(p, y)} invasoras.` : y > A ? `En el año ${y} ya eran más las invasoras, pero no era el primer año en que pasaba.`
        : R(v.n) !== ivN(p, A) ? `El año sí es ese, pero quedaban ${ivN(p, A)} nativas y marcaste ${R(v.n)}.` : `Año ${y}: ${ivI(p, y)} invasoras y ${ivN(p, y)} nativas. La charca no da para más de ${p.cap}.`;
    },
    sol: p => ({ y: ivAno(p), n: ivN(p, ivAno(p)) }), texto: p => `el año ${ivAno(p)}, con ${ivN(p, ivAno(p))} nativas`,
    aviso: (v, p) => 'Duplica las invasoras año por año y suma las dos poblaciones: cuando el total pasa del tope de la charca, las nativas no se quedan iguales: lo que ganan unas lo pierden las otras.',
    bien: (v, p) => `${[0, 1, 2, 3, 4].map(y => ivI(p, y)).join(', ')}: en el año ${ivAno(p)} las invasoras son ${ivI(p, ivAno(p))} y a las nativas solo les queda ${p.cap} − ${ivI(p, ivAno(p))} = ${ivN(p, ivAno(p))}. Sin quién la frene, desplaza a las de aquí.`,
    lee: (v, p) => `$${p.cap} - ${ivI(p, ivAno(p))} = ${ivN(p, ivAno(p))}$`,
    dib(v, K, p, t, mem) {
      const ya = t > 0 ? Math.floor(t * p.max + 1e-9) : 0, y = R(v.y);
      let s = K.r(36, 8, 8, 8, 'ff', 1) + K.t(48, 16, 'invasoras', 's tm', 'start') + K.r(120, 8, 8, 8, 'fa', 1) + K.t(132, 16, 'nativas', 's tm', 'start') + K.l(24, 150, 290, 150, 'lm');
      for (let i = 0; i <= p.max; i++) {
        s += K.t(IV.X(i), 200, i, 's tm');
        if (i <= ya) s += K.r(IV.X(i) - 9, 150 - IV.H(ivI(p, i)), 8, IV.H(ivI(p, i)), 'ff', 1) + K.r(IV.X(i) + 1, 150 - IV.H(ivN(p, i)), 8, IV.H(ivN(p, i)), 'fa', 1);
      }
      s += K.t(8, 200, 'año', 's tm', 'start') + K.l(312, 150, 312, 150 - IV.H(p.nat), 'lm') + K.t(312, 150 - IV.H(p.nat) - 22, 'nativas', 's tm') + K.t(312, 168, R(v.n), 's');
      mem.rastros.forEach(q => { s += K.c(IV.X(q.v.y) + 5, 150 - IV.H(q.v.n), 3, 'fM rastro'); });
      s += K.l(IV.X(v.y), 158, IV.X(v.y), 30, 'lf d') + K.c(IV.X(v.y) + 5, 150 - IV.H(v.n), 4, 'fG');
      if (t >= 1) s += K.r(IV.X(y) - 13, 34, 26, 120, y === ivAno(p) && R(v.n) === ivN(p, y) ? 'bien' : 'mal', 4) + K.l(24, 150 - IV.H(p.cap), 290, 150 - IV.H(p.cap), 'lm d') + K.t(288, 36, `tope de la charca: ${p.cap}`, 's tm', 'end');
      return s;
    },
  });

  // Solas y juntas: dos especies que comen lo mismo, cada una en su frasco y las dos en uno. Se arman las barras de «juntas» con
  // lo que da el frasco; al comprobar salen los signos y el nombre de la relación.
  const JN = { x: [56, 110, 214, 276], Y: (p, v) => 176 - v / p.sola * 130 };
  XG.tacto('ecosistemas-juntas', {
    guia: G1('drag', 'Arrastra la punta de las dos barras de la derecha hasta lo que cada especie alcanza junto a la otra.'),
    pie: 'Arrastra la punta de las dos barras de la derecha.', alto: () => 232,
    ini: p => ({ a: p.sola, b: p.sola }),
    asas: p => ['a', 'b'].map((k, i) => rv(k, JN.x[2 + i], 176, 46, 0, p.sola, p.paso)),
    ok: (v, p) => v.a + v.b === p.cap && v.a === p.veces * v.b,
    sol: p => ({ a: p.cap * p.veces / (p.veces + 1), b: p.cap / (p.veces + 1) }), texto: p => `${p.cap * p.veces / (p.veces + 1)} y ${p.cap / (p.veces + 1)}`,
    vivo: v => `Juntos: ${num(v.a)} + ${num(v.b)} = ${num(v.a + v.b)}`,
    dib(v, K, p, f) {
      const N = [p.nom[0], p.nom[1], p.nom[0], p.nom[1]], val = [p.sola, p.sola, v.a, v.b];
      let s = K.l(24, 176, 316, 176, 'lm') + K.t(245, 210, 'juntos en el mismo frasco', 's tm') + K.t(83, 210, 'cada uno en su frasco', 's tm');
      JN.x.forEach((x, i) => {
        const y = JN.Y(p, val[i]);
        s += K.r(x - 16, y, 32, 176 - y, i < 2 ? 'fz' : i === 2 ? 'fo' : 'fg', 2) + K.t(x, 192, N[i], 's') + K.t(x, Math.max(40, y - 6), num(val[i]), 's') + bio(x, 18, 0.45, p.bio, p.o[i % 2]);
      });
      return s + K.f(f, K.t(170, 228, `${p.nom[0]}: ${v.a < p.sola ? '−' : v.a > p.sola ? '+' : '0'}  ·  ${p.nom[1]}: ${v.b < p.sola ? '−' : v.b > p.sola ? '+' : '0'}  ·  si los dos bajan, compiten`, 's tg'));
    },
    aviso: (v, p) => (v.a + v.b > p.cap ? `El frasco solo da comida para ${p.cap} en total: juntos no pueden sumar más que eso, aunque cada uno, solo, llegara a ${p.sola}.`
      : v.a + v.b < p.cap ? 'Sobra comida en el frasco: entre los dos se la acaban toda, así que el total tiene que completarse.' : `El total cuadra, pero falta la otra condición: uno consigue ${p.veces} veces lo que el otro. Reparte el total en partes así.`),
    bien: (v, p) => `${p.cap} repartidos en ${p.veces + 1} partes: ${v.b} para uno y ${v.a} para el otro. Los dos quedaron por debajo de ${p.sola}: − y −, competencia.`,
    lee: (v, p) => `$${num(v.a)} + ${num(v.b)} = ${num(v.a + v.b)}$`,
  });

  // En movimiento: sobran animales. Se carga el camión con los que hay que trasladar y, al soltar, el camión se va: el pasto
  // alcanza o no alcanza para los que quedan.
  XG.suelta('ecosistemas-cupo', {
    guia: G1('drag', 'Desliza para subir al camión los animales que sobran y suelta: el camión se los lleva.'),
    alto: 226, ms: 1800, pie: 'Carga el camión y suelta.',
    asa: () => ({ min: 0, max: 30, paso: 1, ini: 0, cara: XG.asa.h, en: x => [40 + x * 9, 200], de: px => (px - 40) / 9 }),
    meta: t => t.hay - t.ha * t.por,
    dib(t, x, K, p, f) {
      const queda = t.hay - x, cabe = t.ha * t.por, tx = 256 + f * 100;
      let s = K.t(14, 24, `${t.ha} ha · cada una sostiene ${t.por} ${t.n}`, 's', 'start') + K.r(14, 36, 232, 112, 'su', 8) + bio(52, 124, 0.5, t.b) + bio(206, 66, 0.5, t.b) + bio(196, 126, 0.42, t.b) + bio(60, 62, 0.42, t.b)
        + K.t(130, 96, queda, 'B') + K.t(130, 116, `${t.n} en el potrero`, 's tm');
      s += K.r(tx, 92, 62, 36, 'fz', 5) + K.r(tx + 62, 104, 18, 24, 'fz', 4) + K.c(tx + 14, 132, 6, 'fk') + K.c(tx + 60, 132, 6, 'fk') + K.t(tx + 31, 116, x, 'b');
      if (f >= 1) s += K.r(14, 154, 232, 20, queda === cabe ? 'bien' : 'mal', 4) + K.t(130, 168, queda > cabe ? 'el pasto se agota' : queda < cabe ? 'sobró pasto: te llevaste de más' : 'justo lo que el pasto sostiene', 's');
      return s + K.l(40, 200, 310, 200, 'lm') + K.t(14, 222, 'en el camión', 's tm', 'start');
    },
    falla: (t, x) => (x < t.hay - t.ha * t.por ? 'Todavía quedan más animales de los que el pasto sostiene: se agota y la manada baja.' : 'Te llevaste de más: el pasto alcanzaba para algunos de los que subiste al camión.'),
    cuenta: t => `$${t.hay} - ${t.ha} \\cdot ${t.por} = ${t.hay - t.ha * t.por}$`,
  });

  return { ptMin, prPico, cgK, ivAno };
})();
