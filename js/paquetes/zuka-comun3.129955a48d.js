// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/games/cn-ecosistemas.js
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
;
//#archivo js/games/cn-gases.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-gases» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const CNGAS = (() => {
  const r2 = x => Math.round(x * 100) / 100;
  const casi = (a, b) => Math.abs(a - b) < 1e-6;
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const frac = (i, k) => (i * k) % 1;   // reparto parejo y fijo de puntos (sin azar)
  const ARR = { tile: '●', slot: 'ahí' };

  // Manómetro: carátula de 0 a `max` atm, con marca dorada en `meta` y aguja en `val` (sin aguja si val es null).
  const mano = (K, cx, cy, r, max, val, meta) => {
    const ang = x => 210 - Math.max(0, Math.min(max, x)) / max * 240;
    let s = K.c(cx, cy, r, 'fc');
    for (let k = 0; k <= max; k++) {
      const [a, b] = K.at(cx, cy, r - 2, ang(k)), [c, d] = K.at(cx, cy, r - 7, ang(k)), [e, f] = K.at(cx, cy, r - 15, ang(k));
      s += K.l(a, b, c, d, 'lm') + K.t(e, f + 4, k, 's tm');
    }
    if (meta != null) { const [a, b] = K.at(cx, cy, r, ang(meta)), [c, d] = K.at(cx, cy, r - 11, ang(meta)); s += K.l(a, b, c, d, 'lg gr'); }
    if (val != null) { const [a, b] = K.at(cx, cy, r - 11, ang(val)); s += K.l(cx, cy, a, b, 'la gr'); }
    return s + K.c(cx, cy, 3, 'fk') + K.t(cx, cy + r * 0.62, 'atm', 's tm');
  };
  // Riel horizontal con sus rayitas.
  const riel = (K, x0, x1, y, n) => { let s = K.l(x0, y, x1, y, 'lm gr'); for (let k = 0; k <= n; k++) s += K.l(x0 + (x1 - x0) * k / n, y - 4, x0 + (x1 - x0) * k / n, y + 4, 'lm'); return s; };
  const caja = (K, x, y, w, txt, f, ok) => K.r(x - w / 2, y - 15, w, 22, f >= 1 ? (ok ? 'bien' : 'mal') : 'fc', 4) + K.t(x, y, txt, 's');

  // ══ icf-cn-gases-1 · Leyes de los gases ══

  // El balón y los bombazos: mismo balón rígido, misma temperatura. La presión sigue al número de partículas. Se arma cuántos
  // bombazos MÁS hacen falta (no cuántos en total) y se bombea de verdad.
  const bbP = (p, x) => p.P / p.b * (p.b + x);
  const bbX = (p, x) => 40 + x / p.max * 210;
  XG.ensayo('gases-balon-bombazos', {
    guia: [['drag', 'Elige cuántos bombazos más le das y toca ▶: la bomba los mete y el manómetro responde.', ARR]],
    pie: 'Elige los bombazos de más y bombea.', alto: () => 232, ms: 2600,
    lanza: () => [306, 204],
    ini: () => ({ x: 0 }),
    asas: p => [{ k: 'x', min: 0, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [bbX(p, v.x), 204], de: px => (px - 40) / 210 * p.max }],
    logra: (v, p) => casi(bbP(p, v.x), p.meta),
    resultado: (v, p) => `Con ${r2(v.x)} bombazos más (${r2(p.b + v.x)} en total) el manómetro marcó ${r2(bbP(p, v.x))} atm.`,
    sol: p => ({ x: p.b * p.meta / p.P - p.b }), texto: p => `${p.b * p.meta / p.P - p.b} bombazos más`,
    aviso: () => 'Mismo balón y misma temperatura: la presión es proporcional a las partículas. Mira cuántos bombazos da cada atmósfera y cuenta los que faltan, no los que hay en total.',
    bien: (v, p) => { const tot = p.b * p.meta / p.P; return `${p.P} atm con ${p.b} bombazos: ${r2(p.b / p.P)} por cada atm. Para ${p.meta} atm son ${r2(tot)}: faltan ${r2(tot - p.b)}.`; },
    lee: (v, p) => `$\\dfrac{${p.P}}{${p.b}} \\cdot ${r2(p.b + v.x)} = ${r2(bbP(p, v.x))}$ atm`,
    dib(v, K, p, t, mem) {
      const x = t > 0 ? v.x * t : 0, n = p.b + x, pr = bbP(p, x), bajo = t > 0 && t < 1 ? Math.abs(Math.sin(t * Math.max(1, v.x) * Math.PI)) * 14 : 0;
      let s = K.t(104, 24, `ya tiene ${p.b} bombazos`, 's tm') + K.c(104, 100, 54, 'fc') + K.r(100, 40, 8, 8, 'fk', 2);
      for (let i = 0; i < Math.floor(n + 1e-9); i++) { const a = i * 2.4, rr = 46 * Math.sqrt((i + 0.5) / 26); s += K.c(104 + rr * Math.cos(a), 100 + rr * Math.sin(a), 2.8, 'fA'); }
      s += K.r(190, 96, 16, 60, 'fz', 3) + K.l(198, 96, 198, 72 + bajo, 'lm gr') + K.l(186, 72 + bajo, 210, 72 + bajo, 'la gr') + K.pl([[198, 156], [198, 168], [104, 168], [104, 154]], 'lm');
      s += mano(K, 272, 78, 42, 4, pr, p.meta);
      mem.rastros.forEach(q => { const [a, b] = K.at(272, 78, 42, 210 - Math.min(4, bbP(p, q.v.x)) / 4 * 240); s += K.c(a, b, 4, 'fM rastro'); });
      if (t > 0) s += caja(K, 272, 148, 72, `${r2(pr)} atm`, t, casi(pr, p.meta));
      s += K.t(40, 186, `bombazos de más: ${r2(v.x)}`, 's ta', 'start') + riel(K, 40, 250, 204, p.max);
      for (let k = 0; k <= p.max; k += 4) s += K.t(bbX(p, k), 224, k, 's tm');
      return s;
    },
  });

  // La jeringa tapada: se marca hasta dónde se empuja el émbolo y se empuja. El manómetro solo responde al empujar.
  const jeX = (p, v) => 62 + v / p.V * 190;
  const jeP = (p, v) => p.P * p.V / v;
  XG.ensayo('gases-jeringa-manometro', {
    guia: [['drag', 'Lleva la marca hasta donde empujas el émbolo y toca ▶: el manómetro mide el aire apretado.', ARR]],
    pie: 'Marca hasta dónde empujas el émbolo y empújalo.', alto: () => 216, ms: 2400,
    lanza: () => [306, 190],
    ini: p => ({ v: p.V }),
    asas: p => [{ k: 'v', min: p.min, max: p.V, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [jeX(p, v.v), 110], de: px => (px - 62) / 190 * p.V }],
    logra: (v, p) => casi(jeP(p, v.v), p.meta),
    resultado: (v, p) => `Al empujar hasta ${r2(v.v)} mL el manómetro marcó ${r2(jeP(p, v.v))} atm.`,
    sol: p => ({ v: p.P * p.V / p.meta }), texto: p => `hasta ${p.P * p.V / p.meta} mL`,
    aviso: () => 'Con la temperatura fija, presión por volumen no cambia: halla ese producto con los datos del comienzo y repártelo entre la presión que quieres.',
    bien: (v, p) => `El producto es ${p.P} · ${p.V} = ${r2(p.P * p.V)}; entre ${p.meta} atm da ${r2(p.P * p.V / p.meta)} mL: menos volumen, más presión.`,
    lee: (v, p) => `$${p.P} \\cdot ${p.V} = ${r2(jeP(p, v.v))} \\cdot ${r2(v.v)}$`,
    dib(v, K, p, t, mem) {
      const cur = t > 0 ? p.V + (v.v - p.V) * t : p.V, xp = jeX(p, cur), pr = jeP(p, cur);
      let s = mano(K, 50, 50, 38, 5, pr, p.meta) + K.pl([[50, 88], [50, 110], [62, 110]], 'lm gr');
      s += K.r(62, 92, 200, 36, 'fc', 4) + K.r(62, 94, xp - 62, 32, 'fa', 2);
      for (let i = 0; i < 14; i++) s += K.c(64 + (xp - 68) * (0.04 + 0.92 * frac(i, 0.618)), 99 + frac(i, 0.37) * 22, 2.4, 'fA');
      for (let k = 0; k <= p.V; k += 10) s += K.l(jeX(p, k), 128, jeX(p, k), 134, 'lm') + (k % 20 ? '' : K.t(jeX(p, k), 148, k, 's tm'));
      s += K.t(292, 148, 'mL', 's tm') + K.r(xp, 94, 8, 32, 'fk', 2) + K.r(xp + 8, 106, 58, 8, 'fz', 2) + K.r(xp + 66, 96, 6, 28, 'fz', 2);
      if (t === 0 && v.v !== p.V) s += K.l(jeX(p, v.v), 84, jeX(p, v.v), 136, 'la d');
      mem.rastros.forEach((q, j) => { s += K.l(jeX(p, q.v.v), 86, jeX(p, q.v.v), 92, 'lm rastro') + K.t(62, 168 + j * 14, `${r2(q.v.v)} mL: ${r2(jeP(p, q.v.v))} atm`, 's tm', 'start'); });
      if (t > 0) s += caja(K, 160, 46, 84, `${r2(pr)} atm`, t, casi(pr, p.meta));
      else s += K.t(160, 46, `ahora: ${p.V} mL a ${p.P} atm`, 's tm');
      return s;
    },
  });

  // El globo en el congelador: se pone el termostato (en °C) y se enfría. El volumen sigue a los kelvin, no a los °C.
  const gcY = (p, c) => 36 + (p.max - c) / (p.max - p.min) * 150;
  const gcV = (p, c) => p.V * (c + 273) / (p.T + 273);
  XG.ensayo('gases-globo-congelador', {
    guia: [['drag', 'Baja el termostato a la temperatura que quieres y toca ▶: el globo se enfría y se encoge.', ARR]],
    pie: 'Pon el termostato y enfría el globo.', alto: () => 228, ms: 2800,
    lanza: () => [32, 196],
    ini: p => ({ c: p.T }),
    asas: p => [{ k: 'c', min: p.min, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [292, gcY(p, v.c)], de: (x, y) => p.max - (y - 36) / 150 * (p.max - p.min) }],
    logra: (v, p) => casi(gcV(p, v.c), p.meta),
    resultado: (v, p) => `A ${r2(v.c)} °C (${r2(v.c + 273)} K) el globo quedó de ${r2(gcV(p, v.c))} L.`,
    sol: p => ({ c: r2(p.meta / p.V * (p.T + 273) - 273) }), texto: p => `a ${r2(p.meta / p.V * (p.T + 273) - 273)} °C`,
    aviso: () => 'El volumen sigue a los kelvin, no a los grados Celsius: pasa la temperatura a kelvin, mira en qué proporción debe encogerse el globo y devuélvete a Celsius.',
    bien: (v, p) => { const k = r2((p.T + 273) * p.meta / p.V); return `${p.T} °C son ${p.T + 273} K. De ${p.V} L a ${p.meta} L los kelvin bajan igual: ${k} K, que son ${k} − 273 = ${r2(k - 273)} °C.`; },
    lee: (v, p) => `$\\dfrac{${p.V}}{${p.T + 273}} = \\dfrac{${r2(gcV(p, v.c))}}{${r2(v.c + 273)}}$`,
    dib(v, K, p, t, mem) {
      const cur = t > 0 ? p.T + (v.c - p.T) * t : p.T, vol = gcV(p, cur), r = 46 * Math.cbrt(vol / p.V);
      let s = K.r(60, 20, 190, 182, 'fc', 8) + K.r(70, 56, 170, 136, 'fz', 6) + K.l(70, 44, 240, 44, 'ls') + K.t(155, 39, `${Math.round(cur)} °C`, 's');
      s += K.l(155, 124 + r, 155, 188, 'lm') + K.c(155, 124, r, 'fA') + K.c(155 - r * 0.35, 124 - r * 0.35, r * 0.16, 'fc');
      s += K.t(155, 218, `globo: ${p.V} L a ${p.T} °C`, 's tm') + K.l(292, 36, 292, 186, 'lm gr') + K.t(292, 22, '°C', 's tm');
      for (let c = Math.ceil(p.min / 25) * 25; c <= p.max; c += 25) s += K.l(286, gcY(p, c), 298, gcY(p, c), 'lm') + K.t(280, gcY(p, c) + 4, c, 's tm', 'end');
      mem.rastros.forEach(q => { s += K.l(282, gcY(p, q.v.c), 302, gcY(p, q.v.c), 'lg rastro'); });
      s += K.t(292, 206, `${r2(v.c)} °C`, 's ta');
      if (t > 0) s += caja(K, 155, 84, 80, `${r2(vol)} L`, t, casi(vol, p.meta));
      return s;
    },
  });

  // La lata y el globo: el mismo calentón en un recipiente rígido y en uno flexible. Cuatro barras (volumen y presión de cada
  // uno): hay que dejar quieto lo que queda fijo y mover lo otro en la proporción de los kelvin.
  const LG = p => [{ k: 'lv', x: 52, max: p.vmax, u: 'L', ini: p.lata.V, que: 'volumen' }, { k: 'lp', x: 118, max: p.pmax, u: 'atm', ini: p.lata.P, que: 'presión' },
    { k: 'gv', x: 222, max: p.vmax, u: 'L', ini: p.globo.V, que: 'volumen' }, { k: 'gp', x: 288, max: p.pmax, u: 'atm', ini: p.globo.P, que: 'presión' }];
  const lgY = (b, x) => 204 - x / b.max * 130;
  const lgK = p => (p.T2 + 273) / (p.T1 + 273);
  const lgSol = p => ({ lv: p.lata.V, lp: r2(p.lata.P * lgK(p)), gv: r2(p.globo.V * lgK(p)), gp: p.globo.P });
  XG.tacto('gases-lata-y-globo', {
    guia: [['drag', 'Lleva la punta de cada barra a donde quedará tras calentar. Lo que no cambia, déjalo quieto.', ARR]],
    pie: 'Arrastra la punta de las barras.', alto: () => 244,
    ini: p => Object.fromEntries(LG(p).map(b => [b.k, b.ini])),
    asas: p => LG(p).map(b => ({ k: b.k, min: 0, max: b.max, paso: b.u === 'L' ? 1 : 0.25, cara: XG.asa.v, en: v => [b.x, lgY(b, v[b.k])], de: (x, y) => (204 - y) / 130 * b.max })),
    ok: (v, p) => { const s = lgSol(p); return Object.keys(s).every(k => casi(v[k], s[k])); },
    sol: p => lgSol(p), texto: p => { const s = lgSol(p); return `lata: ${s.lv} L y ${s.lp} atm; globo: ${s.gv} L y ${s.gp} atm`; },
    aviso: (v, p) => (v.lv !== p.lata.V ? 'La lata es rígida: su volumen no puede cambiar. Lo que responde al calor es otra de sus medidas.'
      : v.gp !== p.globo.P ? 'El globo se estira hasta quedar con la presión del aire de afuera: su presión no cambia. Lo que responde es su tamaño.'
        : 'Lo que cambia sigue a los kelvin, no a los grados Celsius: pasa las dos temperaturas a kelvin y mira cuántas veces crecieron.'),
    bien: (v, p) => { const s = lgSol(p); return `De ${p.T1 + 273} K a ${p.T2 + 273} K los kelvin se multiplican por ${p.T2 + 273}/${p.T1 + 273}: la lata sube a ${s.lp} atm con sus ${s.lv} L, y el globo crece a ${s.gv} L con ${s.gp} atm.`; },
    lee: (v, p) => `$\\dfrac{${p.T2 + 273}}{${p.T1 + 273}} = ${r2(lgK(p))}$`,
    dib(v, K, p, f) {
      const S = lgSol(p);
      let s = K.l(170, 30, 170, 236, 'ls') + K.t(85, 18, 'lata rígida', 's') + K.t(255, 18, 'globo', 's') + K.t(170, 18, `${p.T1} → ${p.T2} °C`, 's tg')
        + K.r(74, 28, 22, 30, 'fz', 3) + K.l(74, 34, 96, 34, 'lm') + K.c(255, 44, 14, 'fA') + K.l(255, 58, 255, 66, 'lm');
      LG(p).forEach(b => {
        const y = lgY(b, v[b.k]);
        s += K.r(b.x - 14, y, 28, 204 - y, 'fa', 2) + K.l(b.x - 22, 204, b.x + 22, 204, 'lm') + K.l(b.x - 21, lgY(b, b.ini), b.x + 21, lgY(b, b.ini), 'lg d')
          + K.t(b.x, 221, `${r2(v[b.k])} ${b.u}`, 's') + K.t(b.x, 236, b.que, 's tm') + K.f(f, K.c(b.x, lgY(b, S[b.k]), 5, casi(v[b.k], S[b.k]) ? 'fo' : 'fF'));
      });
      return s;
    },
  });

  // La gráfica de Boyle: un punto medido y cuatro por poner. Al comprobar aparece la curva y el producto de cada punto.
  const CB = p => ({ X: v => 46 + v / p.vmax * 270, Y: q => 190 - q / p.pmax * 160 });
  XG.tacto('gases-curva-boyle', {
    guia: [['drag', 'Sube o baja cada punto hasta la presión que tendría el gas con ese volumen.', ARR]],
    pie: 'Arrastra los cuatro puntos de la gráfica.', alto: () => 226,
    ini: p => Object.fromEntries(p.vs.map((_, i) => [`k${i}`, p.P0])),
    asas: p => { const g = CB(p); return p.vs.map((vol, i) => ({ k: `k${i}`, min: 0, max: p.pmax, paso: 1, cara: XG.asa.punto, en: v => [g.X(vol), g.Y(v[`k${i}`])], de: (x, y) => (190 - y) / 160 * p.pmax })); },
    ok: (v, p) => p.vs.every((vol, i) => casi(vol * v[`k${i}`], p.V0 * p.P0)),
    sol: p => Object.fromEntries(p.vs.map((vol, i) => [`k${i}`, p.V0 * p.P0 / vol])),
    texto: p => p.vs.map(vol => `${vol} L: ${r2(p.V0 * p.P0 / vol)} atm`).join(', '),
    aviso: (v, p) => `En tu gráfica, presión por volumen da ${p.vs.map((vol, i) => r2(vol * v[`k${i}`])).join(', ')}: en la ley de Boyle ese producto es el mismo en todos los puntos, el del punto medido.`,
    bien: (v, p) => `En todos los puntos presión por volumen da ${p.V0 * p.P0}: ${p.vs.map(vol => `${vol} · ${r2(p.V0 * p.P0 / vol)}`).join(', ')}. Por eso la curva baja cada vez más despacio.`,
    lee: (v, p) => `$P \\cdot V = ${p.V0 * p.P0}$`,
    dib(v, K, p, f) {
      const g = CB(p), k = p.V0 * p.P0;
      let s = K.t(8, 18, 'presión (atm)', 's tm', 'start') + K.t(318, 222, 'volumen (L)', 's tm', 'end');
      for (let x = 0; x <= p.vmax; x++) s += K.l(g.X(x), 30, g.X(x), 190, x ? 'lr' : 'lm') + (x ? K.t(g.X(x), 205, x, 's tm') : '');
      for (let y = 0; y <= p.pmax; y += 3) s += K.l(46, g.Y(y), 316, g.Y(y), y ? 'lr' : 'lm') + K.t(40, g.Y(y) + 4, y, 's tm', 'end');
      const pts = [[p.V0, p.P0], ...p.vs.map((vol, i) => [vol, v[`k${i}`]])].sort((a, b) => a[0] - b[0]);
      s += K.pl(pts.map(([a, b]) => [g.X(a), g.Y(b)]), 'la');
      const curva = []; for (let x = k / p.pmax; x <= p.vmax + 1e-9; x += 0.25) curva.push([g.X(x), g.Y(k / x)]);
      s += K.f(f, K.pl(curva, 'lo d') + p.vs.map((vol, i) => K.c(g.X(vol), g.Y(k / vol), 4.5, casi(vol * v[`k${i}`], k) ? 'fo' : 'fF') + K.t(g.X(vol) + 9, g.Y(v[`k${i}`]) - 9, r2(vol * v[`k${i}`]), 's tg', 'start')).join(''));
      return s + K.c(g.X(p.V0), g.Y(p.P0), 5.5, 'fG');
    },
  });

  // El doble de presión: frasco rígido sobre el mechero. «El doble» vale en kelvin: el doble de grados Celsius no sirve.
  const tdX = (p, c) => 40 + (c - p.min) / (p.max - p.min) * 260;
  const tdP = (p, c) => p.P * (c + 273) / (p.T + 273);
  XG.tacto('gases-termo-doble', {
    guia: [['drag', 'Desliza el termómetro: la llama crece. El manómetro se mueve al comprobar.', ARR]],
    pie: 'Desliza el termómetro del mechero.', alto: () => 228, vive: true, ms: 1700,
    ini: p => ({ c: p.min }),
    asas: p => [{ k: 'c', min: p.min, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [tdX(p, v.c), 200], de: px => p.min + (px - 40) / 260 * (p.max - p.min) }],
    ok: (v, p) => casi(tdP(p, v.c), 2 * p.P),
    sol: p => ({ c: 2 * (p.T + 273) - 273 }), texto: p => `${2 * (p.T + 273) - 273} °C`,
    aviso: (v, p) => `De ${p.T + 273} K a ${r2(v.c + 273)} K los kelvin se multiplican por ${r2((v.c + 273) / (p.T + 273))}, y la presión igual: no es el doble. La cuenta va en kelvin.`,
    bien: (v, p) => `${p.T} °C son ${p.T + 273} K; el doble son ${2 * (p.T + 273)} K, es decir ${2 * (p.T + 273) - 273} °C: ahí la presión pasa de ${p.P} a ${r2(2 * p.P)} atm.`,
    lee: (v, p) => `$${p.P} \\cdot \\dfrac{${r2(v.c + 273)}}{${p.T + 273}} = ${r2(tdP(p, v.c))}$ atm`,
    dib(v, K, p, f, mem) {
      const w = mem.reloj || 0, calor = (v.c - p.min) / (p.max - p.min), h = 8 + calor * 20 + Math.sin(w * 9) * 1.6, pr = p.P + (tdP(p, v.c) - p.P) * f;
      let s = K.pl([[100, 24], [100, 12], [236, 12], [236, 36]], 'lm') + K.r(92, 30, 16, 32, 'fc', 2) + K.c(100, 96, 40, 'fc') + K.r(89, 22, 22, 9, 'fk', 2);
      for (let i = 0; i < 12; i++) { const a = i * 2.4 + Math.sin(w * (1.2 + calor * 3) + i) * 0.5, rr = 31 * Math.sqrt((i + 0.5) / 12); s += K.c(100 + rr * Math.cos(a), 96 + rr * Math.sin(a), 2.6, 'fA'); }
      s += K.r(88, 164, 24, 12, 'fz', 2) + K.p([[92, 164], [100, 164 - h], [108, 164]], 'fF') + K.p([[96, 164], [100, 164 - h * 0.5], [104, 164]], 'fG');
      s += mano(K, 236, 78, 42, 4, pr, 2 * p.P) + K.t(236, 140, 'marca dorada: el doble', 's tm');
      s += K.f(f, caja(K, 236, 162, 76, `${r2(pr)} atm`, f, casi(tdP(p, v.c), 2 * p.P)));
      s += K.t(170, 186, `${r2(v.c)} °C`, 's ta') + riel(K, 40, 300, 200, 8) + K.t(40, 220, p.min, 's tm') + K.t(300, 220, p.max, 's tm');
      return s;
    },
  });

  // La burbuja del buzo (en movimiento): se abre el aro de la superficie al tamaño con que llegará la burbuja y se suelta.
  const bzY = d => 58 + d * 4.6;
  const bzR = x => 6 * Math.cbrt(Math.max(0, x));
  XG.suelta('gases-burbuja-buzo', {
    guia: [['drag', 'Abre el aro al tamaño con que llegará la burbuja y suéltalo: la burbuja sube.', ARR]],
    alto: 224, ms: 2200, pie: 'Abre el aro y suéltalo.',
    asa: t => ({ min: t.paso, max: t.max, paso: t.paso, ini: t.v, cara: XG.asa.h, en: x => [60 + (x - t.paso) / (t.max - t.paso) * 240, 20], de: px => t.paso + (px - 60) / 240 * (t.max - t.paso) }),
    meta: t => t.v * (1 + t.d / 10),
    dib(t, x, K, p, f) {
      const y0 = bzY(t.d), yb = y0 + (58 - y0) * f, vol = t.v * (1 + t.d / 10) / (1 + t.d * (1 - f) / 10), rb = bzR(vol), rr = bzR(x);
      let s = K.l(60, 20, 300, 20, 'lm') + K.t(170, 46, `aro: ${r2(x)} mL`, 's ta') + K.r(10, 58, 320, 158, 'fa', 6) + K.l(10, 58, 330, 58, 'la');
      for (let d = 0; d <= 30; d += 10) s += K.l(10, bzY(d), 18, bzY(d), 'lm') + K.t(22, bzY(d) + (d ? 4 : 14), `${d} m`, 's tm', 'start');
      s += K.l(170 - rr, 50, 170 - rr, 68, 'lg gr') + K.l(170 + rr, 50, 170 + rr, 68, 'lg gr');
      s += K.c(112, y0 - 8, 6, 'fk') + K.r(104, y0 - 2, 22, 9, 'fk', 4) + K.r(101, y0 - 12, 5, 12, 'fG', 2) + K.l(126, y0 + 2, 138, y0 + 8, 'lm gr');
      s += K.c(170, yb - (f > 0 ? 0 : 6), rb, 'fc') + (f > 0 ? '' : K.t(170 + rb + 6, y0 - 2, `${t.v} mL`, 's', 'start'));
      if (f > 0) s += caja(K, 264, 92, 116, `va en ${r2(vol)} mL`, f, casi(t.v * (1 + t.d / 10), x));
      return s;
    },
    falla: (t, x) => `Con el aro de ${r2(x)} mL no pasó justo. Arriba solo aprieta el aire; abajo apretaban el aire y además el agua: compara esas dos presiones.`,
    cuenta: t => `$${t.v} \\cdot ${1 + t.d / 10} = ${r2(t.v * (1 + t.d / 10))}$ mL`,
  });

  // ══ icf-cn-gases-2 · Concentración ══

  // La salmuera en la balanza: sal y agua para una masa total y un porcentaje en masa (el porcentaje es sobre la disolución).
  const smPct = v => v.s / (v.s + v.a) * 100;
  const smSol = p => ({ s: p.total * p.pct / 100, a: p.total - p.total * p.pct / 100 });
  XG.tacto('gases-salmuera-balanza', {
    guia: [['drag', 'Desliza cuánta sal y cuánta agua pones: la balanza pesa todo. El porcentaje sale al comprobar.', ARR]],
    pie: 'Desliza la sal y el agua.', alto: () => 240,
    ini: p => ({ s: 0, a: p.amin }),
    asas: p => [{ k: 's', min: 0, max: p.smax, paso: p.spaso, teclaH: true, cara: XG.asa.h, en: v => [96 + v.s / p.smax * 174, 196], de: px => (px - 96) / 174 * p.smax },
      { k: 'a', min: p.amin, max: p.amax, paso: p.apaso, teclaH: true, cara: XG.asa.h, en: v => [96 + (v.a - p.amin) / (p.amax - p.amin) * 174, 222], de: px => p.amin + (px - 96) / 174 * (p.amax - p.amin) }],
    ok: (v, p) => casi(v.s + v.a, p.total) && casi(smPct(v), p.pct),
    sol: p => smSol(p), texto: p => `${smSol(p).s} g de sal y ${smSol(p).a} g de agua`,
    aviso: (v, p) => (!casi(v.s + v.a, p.total) ? `Sal y agua juntas pesan ${r2(v.s + v.a)} g, y la disolución debe pesar ${p.total} g: el agua no es toda la disolución.`
      : `Con ${r2(v.s)} g de sal en ${p.total} g de disolución no sale el ${p.pct} %: el porcentaje se saca sobre todo lo que hay en el vaso.`),
    bien: (v, p) => { const s = smSol(p); return `El ${p.pct} % de ${p.total} g son ${s.s} g de sal; el resto, ${s.a} g, es agua: ${s.s} entre ${p.total} da ${p.pct} %.`; },
    lee: v => `$\\dfrac{${r2(v.s)}}{${r2(v.s)} + ${r2(v.a)}} \\cdot 100 = ${r2(smPct(v))}\\,\\%$`,
    dib(v, K, p, f) {
      const hw = v.a / p.amax * 74;
      let s = K.r(40, 96, 30, 44, 'fc', 4) + K.t(55, 90, 'sal', 's tm') + K.r(270, 88, 40, 52, 'fa', 4) + K.t(290, 82, 'agua', 's tm')
        + K.r(131, 148 - hw, 78, hw, 'fa', 1) + K.pl([[130, 58], [130, 148], [210, 148], [210, 58]], 'lm gr');
      for (let i = 0; i < Math.floor(v.s / p.spaso + 1e-9); i++) s += K.c(139 + (i % 8) * 9, 143 - Math.floor(i / 8) * 6, 2.5, 'fk');
      s += K.r(90, 150, 160, 8, 'fz', 3) + K.r(120, 158, 100, 20, 'fc', 4) + K.t(170, 173, `${r2(v.s + v.a)} g`, 's');
      s += K.f(f, caja(K, 170, 44, 116, `${r2(smPct(v))} % en masa`, f, casi(v.s + v.a, p.total) && casi(smPct(v), p.pct)));
      [['s', 'sal', 196, v.s], ['a', 'agua', 222, v.a]].forEach(([, n, y, x]) => { s += K.t(14, y + 4, n, 's tm', 'start') + riel(K, 96, 270, y, 1) + K.t(288, y + 4, `${r2(x)} g`, 's ta', 'start'); });
      return s;
    },
  });

  // La soda en el matraz: se pesan gramos de un soluto con masa molar conocida para una molaridad en un matraz que NO es de 1 L.
  const mlX = (p, g) => 40 + g / p.max * 210;
  const mlM = (p, g) => g / p.M / p.V;
  XG.ensayo('gases-soda-matraz', {
    guia: [['drag', 'Elige cuántos gramos pesas y toca ▶: se disuelven y el medidor dice la molaridad.', ARR]],
    pie: 'Elige los gramos y disuélvelos.', alto: () => 232, ms: 2600,
    lanza: () => [306, 204],
    ini: () => ({ g: 0 }),
    asas: p => [{ k: 'g', min: 0, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [mlX(p, v.g), 204], de: px => (px - 40) / 210 * p.max }],
    logra: (v, p) => casi(mlM(p, v.g), p.meta),
    resultado: (v, p) => `Con ${r2(v.g)} g disueltos hasta ${p.V} L, la disolución quedó a ${r2(mlM(p, v.g))} mol/L.`,
    sol: p => ({ g: p.meta * p.V * p.M }), texto: p => `${p.meta * p.V * p.M} g`,
    aviso: () => 'La molaridad pide moles por cada litro, y el matraz no es de un litro: halla cuántos moles caben en ese volumen y pásalos a gramos con la masa molar.',
    bien: (v, p) => `${p.meta} mol/L en ${p.V} L son ${r2(p.meta * p.V)} mol; cada mol pesa ${p.M} g: ${r2(p.meta * p.V)} · ${p.M} = ${r2(p.meta * p.V * p.M)} g.`,
    lee: (v, p) => `$\\dfrac{${r2(v.g)} \\div ${p.M}}{${p.V}} = ${r2(mlM(p, v.g))}$ mol/L`,
    dib(v, K, p, t, mem) {
      const dis = t > 0 ? v.g * t : 0, n = Math.floor(v.g / p.paso + 1e-9), nd = Math.floor(dis / p.paso + 1e-9);
      let s = K.r(92, 22, 16, 62, 'fc', 2) + K.c(100, 124, 44, 'fc') + K.c(100, 124, 40, 'fa') + K.l(88, 42, 112, 42, 'lg gr') + K.t(100, 186, `matraz de ${p.V} L`, 's tm');
      for (let i = 0; i < nd; i++) { const a = i * 2.4, rr = 34 * Math.sqrt((i + 0.5) / 18); s += K.c(100 + rr * Math.cos(a), 124 + rr * Math.sin(a), 2.5, 'fk'); }
      s += K.r(176, 30, 64, 66, 'fc', 6) + K.r(194, 22, 28, 9, 'fk', 2) + K.t(208, 60, p.nombre, 's') + K.t(208, 78, `${p.M} g/mol`, 's tm');
      s += K.r(258, 76, 64, 6, 'fz', 3) + K.r(264, 82, 52, 20, 'fc', 3) + K.t(290, 96, `${r2(v.g)} g`, 's');
      for (let i = nd; i < n; i++) s += K.c(266 + (i % 8) * 7, 72 - Math.floor(i / 8) * 5, 2.5, 'fk');
      s += caja(K, 222, 142, 108, t > 0 ? `${r2(mlM(p, dis))} mol/L` : '? mol/L', t > 0 ? t : 0, casi(mlM(p, v.g), p.meta));
      mem.rastros.forEach(q => { s += K.c(mlX(p, q.v.g), 204, 4, 'fM rastro'); });
      s += riel(K, 40, 250, 204, p.max / p.paso) + K.t(40, 224, '0', 's tm') + K.t(250, 224, `${p.max} g`, 's tm');
      return s;
    },
  });

  // El cloro del tanque: partes por millón (mg por kg) con el cloro pesado en gramos. La escala con la franja permitida sale al comprobar.
  const clP = (p, g) => g * 1000 / p.kg;
  XG.tacto('gases-cloro-tanque', {
    guia: [['drag', 'Desliza los gramos de cloro que echas. La escala en partes por millón sale al comprobar.', ARR]],
    pie: 'Desliza los gramos de cloro.', alto: () => 232, vive: true,
    ini: () => ({ g: 0 }),
    asas: p => [{ k: 'g', min: 0, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [40 + v.g / p.max * 260, 204], de: px => (px - 40) / 260 * p.max }],
    ok: (v, p) => casi(clP(p, v.g), p.meta),
    sol: p => ({ g: p.meta * p.kg / 1000 }), texto: p => `${p.meta * p.kg / 1000} g de cloro`,
    aviso: (v, p) => `Tus ${r2(v.g)} g son ${mil(v.g * 1000)} mg repartidos en ${mil(p.kg)} kg: no dan ${p.meta} ppm. Una ppm es un miligramo por cada kilogramo.`,
    bien: (v, p) => `${p.meta} mg por cada kilo, por ${mil(p.kg)} kg, son ${mil(p.meta * p.kg)} mg: ${r2(p.meta * p.kg / 1000)} g de cloro.`,
    lee: (v, p) => `$\\dfrac{${r2(v.g * 1000)}\\ \\text{mg}}{${p.kg}\\ \\text{kg}} = ${r2(clP(p, v.g))}$ ppm`,
    dib(v, K, p, f, mem) {
      const w = mem.reloj || 0, ppm = clP(p, v.g), ola = [];
      for (let x = 92; x <= 248; x += 12) ola.push([x, 40 + Math.sin(w * 2 + x / 18) * 1.6]);
      let s = K.r(90, 22, 160, 88, 'fc', 8) + K.r(92, 40, 156, 68, 'fa', 6) + K.pl(ola, 'la') + K.l(104, 110, 96, 128, 'lm gr') + K.l(236, 110, 244, 128, 'lm gr') + K.l(80, 128, 260, 128, 'lm')
        + K.t(170, 80, `${mil(p.kg)} kg de agua`, 's');
      for (let i = 0; i < Math.floor(v.g / p.paso + 1e-9); i++) s += K.c(100 + frac(i, 0.618) * 140, 50 + frac(i, 0.37) * 52, 2, 'fG');
      s += K.r(272, 40, 52, 56, 'fc', 4) + K.t(298, 34, 'cloro', 's tm') + K.t(298, 73, `${r2(v.g)} g`, 's ta');
      const X = q => 60 + Math.min(5, q) / 5 * 220;
      s += K.f(f, K.r(60, 146, 220, 10, 'fc', 3) + K.r(X(p.lim[0]), 146, X(p.lim[1]) - X(p.lim[0]), 10, 'fo', 3) + K.p([[X(ppm) - 6, 136], [X(ppm) + 6, 136], [X(ppm), 146]], 'fk')
        + K.t(60, 172, '0', 's tm') + K.t(280, 172, '5 ppm', 's tm') + caja(K, 170, 176, 84, `${r2(ppm)} ppm`, f, casi(ppm, p.meta)));
      return s + riel(K, 40, 300, 204, p.max) + K.t(40, 226, '0 g', 's tm') + K.t(300, 226, `${p.max} g`, 's tm');
    },
  });

  // La salina: se marca hasta qué nivel se deja evaporar el agua de mar y el sol trabaja. La sal es la misma: se concentra.
  const svY = (p, v) => 180 - v / p.V * 110;
  const svC = (p, v) => p.C * p.V / v;
  XG.ensayo('gases-salina-evapora', {
    guia: [['drag', 'Baja la marca al nivel donde paras y toca ▶: el sol evapora el agua y el medidor lee la sal.', ARR]],
    pie: 'Marca el nivel final y deja evaporar.', alto: () => 224, ms: 3000, vive: true,
    lanza: () => [306, 40],
    ini: p => ({ v: p.V }),
    asas: p => [{ k: 'v', min: p.min, max: p.V, paso: p.paso, cara: XG.asa.v, en: v => [258, svY(p, v.v)], de: (x, y) => (180 - y) / 110 * p.V }],
    logra: (v, p) => casi(svC(p, v.v), p.meta),
    resultado: (v, p) => `Al bajar hasta ${r2(v.v)} L, el agua quedó a ${r2(svC(p, v.v))} g de sal por litro.`,
    sol: p => ({ v: p.C * p.V / p.meta }), texto: p => `hasta ${p.C * p.V / p.meta} L`,
    aviso: () => 'Al evaporar solo se va agua: la sal es la misma. Halla cuántos gramos de sal hay al comienzo y en cuántos litros deben caber para la concentración pedida.',
    bien: (v, p) => { const g = p.C * p.V, l = g / p.meta; return `Hay ${p.C} · ${p.V} = ${r2(g)} g de sal; a ${p.meta} g/L caben en ${r2(g)} ÷ ${p.meta} = ${r2(l)} L: se evaporan ${r2(p.V - l)} L.`; },
    lee: (v, p) => `$\\dfrac{${p.C} \\cdot ${p.V}}{${r2(v.v)}} = ${r2(svC(p, v.v))}$ g/L`,
    dib(v, K, p, t, mem) {
      const cur = t > 0 ? p.V + (v.v - p.V) * t : p.V, y = svY(p, cur), w = mem.reloj || 0;
      let s = K.c(34, 32, 13, 'fG');
      for (let i = 0; i < 8; i++) { const [a, b] = K.at(34, 32, 18, i * 45 + w * 20), [c, d] = K.at(34, 32, 25, i * 45 + w * 20); s += K.l(a, b, c, d, 'lg'); }
      s += K.r(71, y, 168, 180 - y, 'fa', 1) + K.pl([[70, 58], [70, 180], [240, 180], [240, 58]], 'lm gr') + K.t(62, 52, 'L', 's tm', 'end');
      for (let k = 0; k <= p.V; k += 2) s += K.l(64, svY(p, k), 70, svY(p, k), 'lm') + K.t(60, svY(p, k) + 4, k, 's tm', 'end');
      for (let i = 0; i < 28; i++) s += K.c(76 + frac(i, 0.618) * 158, y + 4 + frac(i, 0.37) * Math.max(0, 180 - y - 8), 2.2, 'fk');
      if (t > 0 && t < 1) for (let i = 0; i < 4; i++) s += K.ar(100 + i * 36, y - 6, 100 + i * 36, y - 24 - Math.sin(t * 9 + i) * 4, 'lm d');
      if (t === 0 && v.v !== p.V) s += K.l(70, svY(p, v.v), 246, svY(p, v.v), 'la d');
      mem.rastros.forEach(q => { s += K.l(240, svY(p, q.v.v), 252, svY(p, q.v.v), 'lg rastro'); });
      return s + caja(K, 155, 206, 108, `${r2(svC(p, cur))} g/L`, t > 0 ? t : 0, casi(svC(p, v.v), p.meta));
    },
  });

  // El vaso saturado: la sal que se echó se reparte entre la que queda disuelta y la que se va al fondo.
  const vsMax = p => Math.min(p.sal, p.sol * p.agua / 100);
  XG.tacto('gases-vaso-saturado', {
    guia: [['drag', 'Reparte la sal: desliza cuánta queda disuelta y cuánta se queda en el fondo del vaso.', ARR]],
    pie: 'Desliza la sal disuelta y la del fondo.', alto: () => 242,
    ini: () => ({ d: 0, f: 0 }),
    asas: p => [{ k: 'd', min: 0, max: p.dmax, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [84 + v.d / p.dmax * 186, 198], de: px => (px - 84) / 186 * p.dmax },
      { k: 'f', min: 0, max: p.fmax, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [84 + v.f / p.fmax * 186, 224], de: px => (px - 84) / 186 * p.fmax }],
    ok: (v, p) => casi(v.d, vsMax(p)) && casi(v.f, p.sal - vsMax(p)),
    sol: p => ({ d: vsMax(p), f: p.sal - vsMax(p) }), texto: p => `${vsMax(p)} g disueltos y ${p.sal - vsMax(p)} g en el fondo`,
    aviso: (v, p) => (!casi(v.d + v.f, p.sal) ? `Repartiste ${r2(v.d + v.f)} g y se echaron ${p.sal} g: toda la sal queda disuelta o en el fondo.`
      : v.d > vsMax(p) ? 'Pusiste disuelta más sal de la que esa agua puede disolver a esa temperatura: el dato de solubilidad es por cada 100 g de agua, y aquí hay más agua.'
        : 'Esa agua todavía puede disolver más sal: nada se queda en el fondo hasta que la disolución esté saturada.'),
    bien: (v, p) => `En ${p.agua} g de agua caben ${p.sol} · ${r2(p.agua / 100)} = ${r2(vsMax(p))} g; de los ${p.sal} g sobran ${r2(p.sal - vsMax(p))} g, que se quedan en el fondo: está saturada.`,
    lee: (v, p) => `$${p.sol} \\cdot \\dfrac{${p.agua}}{100} = ${r2(p.sol * p.agua / 100)}$ g`,
    dib(v, K, p, f) {
      const hp = v.f / p.fmax * 26, queda = p.sal - v.d - v.f;
      let s = K.t(170, 22, `${p.agua} g de agua a 20 °C`, 's tm') + K.r(127, 60, 86, 110, 'fa', 2) + K.pl([[122, 36], [126, 171], [214, 171], [218, 36]], 'lm gr');
      for (let i = 0; i < Math.floor(v.d / p.paso + 1e-9); i++) s += K.c(133 + frac(i, 0.618) * 74, 66 + frac(i, 0.37) * 76, 2.4, 'fA');
      if (v.f > 0) s += K.p([[132, 170], [170, 170 - hp], [208, 170]], 'fk');
      s += K.r(18, 78, 78, 62, 'fc', 6) + K.t(57, 100, 'sin repartir', 's tm') + K.t(57, 124, `${r2(queda)} g`, 's')
        + K.r(238, 78, 94, 62, 'fg', 6) + K.t(285, 97, 'se disuelven', 's tm') + K.t(285, 114, `máximo ${p.sol} g en`, 's') + K.t(285, 130, '100 g de agua', 's');
      s += K.f(f, caja(K, 170, 52, 150, `máximo disuelto: ${r2(vsMax(p))} g`, f, casi(v.d, vsMax(p)) && casi(v.f, p.sal - vsMax(p))));
      [['disuelta', 198, v.d], ['en el fondo', 224, v.f]].forEach(([n, y, x]) => { s += K.t(8, y + 4, n, 's tm', 'start') + riel(K, 84, 270, y, 1) + K.t(288, y + 4, `${r2(x)} g`, 's ta', 'start'); });
      return s;
    },
  });

  // Las dos jarras: se predice la concentración de la mezcla y se vierten. El medidor no dice el número: solo si quedó más o menos.
  const mzR = p => (p.a[0] * p.a[1] + p.b[0] * p.b[1]) / (p.a[0] + p.b[0]);
  const mzX = (p, c) => 40 + c / p.max * 216;
  XG.ensayo('gases-mezcla-jarras', {
    guia: [['drag', 'Lleva la marca a la concentración que tendrá la mezcla y toca ▶: las jarras se vierten.', ARR]],
    pie: 'Predice la concentración de la mezcla y vierte.', alto: () => 234, ms: 2600,
    lanza: () => [306, 206],
    ini: () => ({ c: 0 }),
    asas: p => [{ k: 'c', min: 0, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [mzX(p, v.c), 206], de: px => (px - 40) / 216 * p.max }],
    logra: (v, p) => casi(v.c, mzR(p)),
    resultado: (v, p) => (casi(v.c, mzR(p)) ? `La mezcla quedó justo a ${r2(v.c)} g/L, como predijiste.` : `Predijiste ${r2(v.c)} g/L y la mezcla quedó ${v.c < mzR(p) ? 'más' : 'menos'} concentrada que eso.`),
    sol: p => ({ c: mzR(p) }), texto: p => `${r2(mzR(p))} g/L`,
    aviso: () => 'Las concentraciones no se suman ni se promedian sin más: suma los gramos de las dos jarras, suma los litros y reparte. La jarra más grande pesa más en la mezcla.',
    bien: (v, p) => { const g = p.a[0] * p.a[1] + p.b[0] * p.b[1], l = p.a[0] + p.b[0]; return `${p.a[0]} · ${p.a[1]} + ${p.b[0]} · ${p.b[1]} = ${r2(g)} g en ${r2(l)} L: ${r2(g / l)} g/L, más cerca de la jarra grande.`; },
    lee: (v, p) => `$\\dfrac{${p.a[0]} \\cdot ${p.a[1]} + ${p.b[0]} \\cdot ${p.b[1]}}{${p.a[0]} + ${p.b[0]}} = ${r2(mzR(p))}$ g/L`,
    dib(v, K, p, t, mem) {
      const real = mzR(p), tot = p.a[0] + p.b[0];
      let s = '';
      [[p.a, 54], [p.b, 130]].forEach(([[l, c], x]) => {
        const h = l * (1 - t) * 30;
        s += K.t(x, 22, `${l} L`, 's') + K.t(x, 38, `${c} g/L`, 's tm') + K.r(x - 29, 150 - h, 58, h, 'fa', 1) + K.pl([[x - 30, 50], [x - 30, 150], [x + 30, 150], [x + 30, 50]], 'lm gr');
        for (let i = 0; i < Math.round(l * c * (1 - t) / 4); i++) s += K.c(x - 24 + frac(i, 0.618) * 48, 150 - 4 - frac(i, 0.37) * Math.max(0, h - 8), 2.2, 'fk');
        if (t > 0 && t < 1) s += K.ar(x + 34, 60, 196, 60 + (x > 100 ? 14 : 0), 'lm d');
      });
      const H = tot * t * 22;
      s += K.t(250, 38, 'la mezcla', 's tm') + K.r(201, 150 - H, 98, H, 'fa', 1) + K.pl([[200, 50], [200, 150], [300, 150], [300, 50]], 'lm gr');
      for (let i = 0; i < Math.round((p.a[0] * p.a[1] + p.b[0] * p.b[1]) * t / 4); i++) s += K.c(207 + frac(i, 0.618) * 86, 150 - 4 - frac(i, 0.37) * Math.max(0, H - 8), 2.2, 'fk');
      if (t >= 1) s += caja(K, 250, 174, 116, casi(v.c, real) ? `${r2(real)} g/L` : (v.c < real ? 'más concentrada' : 'menos concentrada'), 1, casi(v.c, real));
      s += K.t(40, 186, `tu predicción: ${r2(v.c)} g/L`, 's ta', 'start') + riel(K, 40, 256, 206, p.max);
      for (let k = 0; k <= p.max; k += 4) s += K.t(mzX(p, k), 227, k, 's tm');
      mem.rastros.forEach(q => { s += K.c(mzX(p, q.v.c), 206, 4, 'fM rastro') + K.t(mzX(p, q.v.c), 197, q.v.c < real ? '›' : '‹', 's tm'); });
      return s + K.t(274, 227, 'g/L', 's tm');
    },
  });

  // Diluir (en movimiento): se marca el nivel final de la jarra y se suelta; el grifo llena y el medidor baja.
  const djY = (t, x) => 196 - x / t.max * 144;
  XG.suelta('gases-diluye-jarra', {
    guia: [['drag', 'Sube la marca al nivel donde debe quedar la jarra y suéltala: el grifo echa agua hasta ahí.', ARR]],
    alto: 226, ms: 2200, pie: 'Sube la marca del nivel final y suéltala.',
    asa: t => ({ min: t.paso, max: t.max, paso: t.paso, ini: t.V, cara: XG.asa.v, en: x => [100, djY(t, x)], de: (px, py) => (196 - py) / 144 * t.max }),
    meta: t => t.V * t.C / t.C2,
    dib(t, x, K, p, f) {
      const cur = f > 0 ? t.V + (x - t.V) * f : t.V, y = djY(t, cur), c = t.C * t.V / cur;
      let s = K.r(160, 12, 20, 12, 'fz', 3) + (f > 0 && f < 1 ? K.l(170, 24, 170, y, 'la gr') : '') + K.r(115, y, 118, 196 - y, 'fa', 1) + K.pl([[114, 40], [114, 196], [234, 196], [234, 40]], 'lm gr');
      for (let k = 0; k <= 4; k++) { const q = t.max * k / 4; s += K.l(226, djY(t, q), 234, djY(t, q), 'lm') + (k ? K.t(222, djY(t, q) + 4, `${r2(q)} L`, 's tm', 'end') : ''); }
      for (let i = 0; i < 20; i++) s += K.c(120 + frac(i, 0.618) * 70, y + 4 + frac(i, 0.37) * Math.max(0, 196 - y - 8), 2.2, 'fk');
      if (f === 0 && x !== t.V) s += K.l(114, djY(t, x), 234, djY(t, x), 'la d');
      s += K.r(244, 56, 88, 64, 'fc', 6) + K.t(288, 76, `${t.V} L`, 's') + K.t(288, 93, `a ${t.C} g/L`, 's') + K.t(288, 111, `meta: ${t.C2} g/L`, 's tg');
      return s + caja(K, 288, 156, 84, `${r2(c)} g/L`, f, casi(t.V * t.C / t.C2, x)) + K.t(288, 180, f > 0 ? `nivel: ${r2(cur)} L` : `marca: ${r2(x)} L`, 's ta');
    },
    falla: (t, x) => `Con ${r2(x)} L quedaría a ${r2(t.C * t.V / x)} g/L, no a ${t.C2}: el soluto es el mismo y se reparte en todo el volumen final.`,
    cuenta: t => `$\\dfrac{${t.C} \\cdot ${t.V}}{${t.C2}} = ${r2(t.V * t.C / t.C2)}$ L`,
  });

  return { mano };
})();
;
//#archivo js/games/cn-herencia.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-herencia» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`). Los seres vivos salen de BIO.
const CNHER = (() => {
  const ri = (x, a, b) => Math.max(a, Math.min(b, Math.round(x)));
  const r1 = x => Math.round(x * 10) / 10;
  const bio = (x, y, s, nombre, o) => (typeof BIO === 'undefined' ? '' : BIO.en(x, y, s, nombre, o));
  const AHI = { tile: '●', slot: 'ahí' };
  // Genética de un gen con dos alelos: el genotipo es cuántos alelos recesivos lleva (0 = AA, 1 = Aa, 2 = aa).
  const alelos = g => [g > 1 ? 1 : 0, g > 0 ? 1 : 0];
  const cruce = (a, b) => { const c = [0, 0, 0]; alelos(a).forEach(x => alelos(b).forEach(y => { c[x + y]++; })); return c; };
  const gen = (p, g) => [p.D + p.D, p.D + p.r, p.r + p.r][g];
  const letra = (p, x) => (x ? p.r : p.D);
  // Una ficha que se desliza por paradas: k va de 0 a n − 1.
  const stop = (k, x0, dx, y, n, o = {}) => ({ k, min: 0, max: n - 1, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [x0 + dx * v[k], y], de: x => (x - x0) / dx, ...o });
  const riel = (K, x0, dx, y, n) => K.l(x0, y, x0 + dx * (n - 1), y, 'lm gr') + Array.from({ length: n }, (_, i) => K.l(x0 + dx * i, y - 4, x0 + dx * i, y + 4, 'lm')).join('');
  const rielV = (K, x, y0, dy, n) => K.l(x, y0, x, y0 + dy * (n - 1), 'lm gr') + Array.from({ length: n }, (_, i) => K.l(x - 4, y0 + dy * i, x + 4, y0 + dy * i, 'lm')).join('');
  // Reparte m marcados entre n puestos, bien mezclados (para dibujar camadas y poblaciones).
  const toca = (i, m, n) => Math.floor((i + 1) * m / n) > Math.floor(i * m / n);
  const KEYS = ['a', 'b', 'c', 'd'];

  // ══ icf-cn-herencia-1 · Genes y cruces ══

  // El cuadro mal llenado: cada casilla junta el alelo de su columna con el de su fila. Hay casillas con alelos que nadie trae.
  const CQ = { x: [158, 254], y: [92, 152] };
  const debe = (p, i) => alelos(p.a)[i % 2] + alelos(p.b)[i >> 1];
  XG.tacto('herencia-cuadro-reparar', {
    guia: [['drag', 'Desliza la ficha de cada casilla mala hasta que muestre los dos alelos que le tocan.', AHI]],
    pie: 'Desliza la ficha de cada casilla.', alto: () => 226,
    ini: p => Object.fromEntries(p.ini.map((g, i) => [`c${i}`, g])),
    asas: () => [0, 1, 2, 3].map(i => stop(`c${i}`, CQ.x[i % 2] - 24, 24, CQ.y[i >> 1] + 18, 3)),
    ok: (v, p) => [0, 1, 2, 3].every(i => v[`c${i}`] === debe(p, i)),
    sol: p => Object.fromEntries([0, 1, 2, 3].map(i => [`c${i}`, debe(p, i)])),
    texto: p => [0, 1, 2, 3].map(i => gen(p, debe(p, i))).join(', '),
    dib(v, K, p, f) {
      let s = K.t(206, 24, `Planta 1: ${gen(p, p.a)}`, 's tm') + K.t(14, 98, 'Planta 2:', 's tm', 'start') + K.t(14, 116, gen(p, p.b), 's tm', 'start');
      [0, 1].forEach(j => { s += K.t(CQ.x[j], 52, letra(p, alelos(p.a)[j]), 'b ta') + K.t(92, CQ.y[j] + 6, letra(p, alelos(p.b)[j]), 'b ta'); });
      let dom = 0;
      [0, 1, 2, 3].forEach(i => {
        const g = ri(v[`c${i}`], 0, 2), x = CQ.x[i % 2], y = CQ.y[i >> 1];
        if (g < 2) dom++;
        s += K.r(x - 48, y - 30, 96, 60, f >= 1 ? (g === debe(p, i) ? 'bien' : 'mal') : 'fc', 4) + K.t(x, y - 4, gen(p, g), 'b') + riel(K, x - 24, 24, y + 18, 3);
      });
      return s + K.f(f, K.t(206, 208, `${dom} de 4 casillas dan ${p.dom}`, 's'));
    },
    aviso: () => 'Cada casilla junta la letra de su columna con la de su fila: revisa las que tengan un alelo que ninguna de esas dos trae.',
    bien: p0 => 'Cada casilla recibe un alelo de cada planta. Si una planta solo trae el dominante, ninguna hija puede quedar con dos recesivos.',
    lee: (v, p) => { const c = cruce(p.a, p.b); return `$${gen(p, p.a)} \\times ${gen(p, p.b)}$: ${c[0]} ${gen(p, 0)}, ${c[1]} ${gen(p, 1)} y ${c[2]} ${gen(p, 2)}`; },
  });

  // La pareja de conejos: se escoge el genotipo de la mamá y del papá y nace la camada. Se logra con la proporción pedida.
  const blancas = (v, p) => cruce(ri(v.a, 0, 2), ri(v.b, 0, 2))[2] * 2;
  XG.ensayo('herencia-cruce-conejos', {
    guia: [['drag', 'Escoge el genotipo de la mamá y del papá y toca ▶: nace la camada de 8 crías.', AHI]],
    pie: 'Escoge los dos progenitores y lanza el cruce.', alto: () => 236, ms: 2400,
    lanza: () => [170, 100],
    ini: () => ({ a: 0, b: 0 }),
    asas: () => [stop('a', 30, 40, 124, 3), stop('b', 230, 40, 124, 3)],
    logra: (v, p) => blancas(v, p) === p.blancas,
    resultado: (v, p) => `De ${gen(p, ri(v.a, 0, 2))} × ${gen(p, ri(v.b, 0, 2))} se esperan ${blancas(v, p)} blancas de cada 8 crías.`,
    sol: () => ({ a: 1, b: 2 }), texto: p => `${gen(p, 1)} × ${gen(p, 2)}`,
    aviso: p0 => 'Una cría blanca necesita un alelo recesivo de cada progenitor. Busca la pareja que lo reparte justo en la mitad de las casillas.',
    bien: () => 'El progenitor recesivo siempre da el alelo recesivo y el heterocigoto lo da la mitad de las veces: la mitad de las crías sale blanca.',
    lee: (v, p) => { const c = cruce(ri(v.a, 0, 2), ri(v.b, 0, 2)); return `$${gen(p, ri(v.a, 0, 2))} \\times ${gen(p, ri(v.b, 0, 2))}$: ${c[0]} ${gen(p, 0)}, ${c[1]} ${gen(p, 1)}, ${c[2]} ${gen(p, 2)}`; },
    dib(v, K, p, t, mem) {
      const a = ri(v.a, 0, 2), b = ri(v.b, 0, 2), nb = blancas(v, p);
      let s = K.t(70, 16, 'mamá', 's tm') + K.t(270, 16, 'papá', 's tm') + bio(70, 54, 1.3, 'liebre', a < 2 ? 'parda' : 'blanca') + bio(270, 54, 1.3, 'liebre', b < 2 ? 'parda' : 'blanca')
        + K.t(70, 100, gen(p, a), 'b') + K.t(270, 100, gen(p, b), 'b') + riel(K, 30, 40, 124, 3) + riel(K, 230, 40, 124, 3);
      mem.rastros.forEach((r, j) => { s += K.t(170, 22 + j * 13, `${gen(p, ri(r.v.a, 0, 2))} × ${gen(p, ri(r.v.b, 0, 2))}: ${blancas(r.v, p)} de 8`, 's tm rastro'); });
      s += K.r(14, 150, 312, 78, 'fz', 10);
      if (t <= 0) return s + K.t(170, 194, 'aquí nacerán 8 crías', 's tm');
      for (let i = 0; i < Math.min(8, Math.ceil(t * 8)); i++) s += bio(34 + i * 39, 188, 0.75, 'liebre', toca(i, nb, 8) ? 'blanca' : 'parda');
      return s + (t >= 1 ? K.t(170, 222, `${nb} blancas y ${8 - nb} pardas`, 's') : '');
    },
  });

  // Dominancia incompleta: dos materas con flores rojas, rosadas o blancas. El error típico (rosada con rosada) es el arranque.
  const FL = ['roja', 'rosada', 'blanca'];
  const flores = v => cruce(ri(v.a, 0, 2), ri(v.b, 0, 2)).map(x => x * 2);
  XG.ensayo('herencia-flores-rosadas', {
    guia: [['drag', 'Sube o baja la ficha de cada matera para cambiar el color de la planta y toca ▶.', AHI]],
    pie: 'Cambia el color de las dos plantas y lanza el cruce.', alto: () => 236, ms: 2400,
    lanza: () => [170, 108],
    ini: () => ({ a: 1, b: 1 }),
    asas: () => [['a', 24], ['b', 316]].map(([k, x]) => ({ k, min: 0, max: 2, paso: 1, inv: true, cara: XG.asa.v, en: v => [x, 60 + 30 * v[k]], de: (px, py) => (py - 60) / 30 })),
    logra: (v, p) => flores(v)[1] === p.rosadas,
    resultado: v => { const c = flores(v); return `De 8 hijas salieron ${c[0]} rojas, ${c[1]} rosadas y ${c[2]} blancas.`; },
    sol: () => ({ a: 0, b: 2 }), texto: () => 'una roja con una blanca',
    aviso: () => 'Una rosada lleva un alelo de cada color y puede dar cualquiera de los dos: con ella siempre se cuela alguna hija de otro color.',
    bien: () => 'La roja solo da el alelo rojo y la blanca solo el blanco: todas las hijas reciben uno de cada uno y salen rosadas.',
    lee: v => `${FL[ri(v.a, 0, 2)]} $\\times$ ${FL[ri(v.b, 0, 2)]}`,
    dib(v, K, p, t, mem) {
      const g = [ri(v.a, 0, 2), ri(v.b, 0, 2)], c = flores(v), orden = [...Array(c[0]).fill(0), ...Array(c[1]).fill(1), ...Array(c[2]).fill(2)];
      let s = '';
      [[60, 24], [280, 316]].forEach(([x, rx], i) => {
        s += rielV(K, rx, 60, 30, 3) + bio(x, 66, 1.3, 'flor', { v: FL[g[i]], tallo: 26 }) + K.p([[x - 17, 112], [x + 17, 112], [x + 12, 142], [x - 12, 142]], 'fz') + K.t(x, 160, FL[g[i]], 's');
      });
      mem.rastros.forEach((r, j) => { s += K.t(170, 24 + j * 13, `${FL[ri(r.v.a, 0, 2)]} × ${FL[ri(r.v.b, 0, 2)]}: ${flores(r.v)[1]} rosadas`, 's tm rastro'); });
      s += K.r(14, 170, 312, 60, 'fz', 8);
      if (t <= 0) return s + K.t(170, 204, 'aquí crecerán 8 hijas', 's tm');
      for (let i = 0; i < Math.min(8, Math.ceil(t * 8)); i++) s += bio(34 + i * 39, 192, 0.75, 'flor', { v: FL[orden[i]], tallo: 16 });
      return s;
    },
  });

  // Ligado al X: la mamá (sana, portadora o daltónica) y el papá (ve bien o daltónico). Los hijos se destapan al comprobar.
  const MA = ['ve bien', 'portadora', 'daltónica'], PA = ['ve bien', 'daltónico'];
  const cromo = (K, x, y, tipo, d) => (tipo === 'Y' ? K.r(x - 4, y - 14, 8, 17, 'fg', 4) : K.r(x - 4, y - 14, 8, 28, 'fa', 4) + (d ? K.r(x - 4, y - 5, 8, 8, 'fF', 1) : ''));
  const hijosX = v => { const m = alelos(ri(v.m, 0, 2)), q = ri(v.p, 0, 1); return [m[0] + q, m[1] + q, m[0], m[1]]; };   // dos hijas y dos hijos
  XG.tacto('herencia-daltonismo-familia', {
    guia: [['drag', 'Desliza las fichas de la mamá y del papá: cambian los cromosomas X que cada uno puede pasar.', AHI]],
    pie: 'Desliza las fichas de la mamá y del papá.', alto: () => 240,
    ini: () => ({ m: 2, p: 0 }),
    asas: () => [stop('m', 44, 40, 106, 3), stop('p', 240, 40, 106, 2)],
    ok: v => { const h = hijosX(v); return h[0] === 1 && h[1] === 1 && h[2] === 0 && h[3] === 0; },
    sol: () => ({ m: 0, p: 1 }), texto: () => 'mamá que ve bien (sin el alelo) y papá daltónico',
    dib(v, K, p, f) {
      const m = ri(v.m, 0, 2), q = ri(v.p, 0, 1), am = alelos(m), h = hijosX(v);
      let s = bio(56, 46, 1.1, 'persona') + cromo(K, 100, 46, 'X', am[0]) + cromo(K, 114, 46, 'X', am[1]) + K.t(84, 88, `mamá · ${MA[m]}`, 's') + riel(K, 44, 40, 106, 3)
        + bio(236, 46, 1.1, 'persona') + cromo(K, 280, 46, 'X', q) + cromo(K, 294, 46, 'Y') + K.t(260, 88, `papá · ${PA[q]}`, 's') + riel(K, 240, 40, 106, 2)
        + K.t(170, 136, 'la franja marca el alelo del daltonismo', 's tm');
      [50, 130, 210, 290].forEach((x, i) => {
        const hija = i < 2, bien = hija ? h[i] === 1 : h[i] === 0;
        s += K.r(x - 36, 146, 72, 86, f >= 1 ? (bien ? 'bien' : 'mal') : 'fc', 6) + bio(x - 12, 172, 0.8, 'persona') + K.t(x, 210, hija ? 'hija' : 'hijo', 's tm');
        s += f > 0.01 ? K.f(f, cromo(K, x + 14, 172, 'X', am[i % 2]) + cromo(K, x + 26, 172, hija ? 'X' : 'Y', hija && q) + K.t(x, 226, hija ? MA[h[i]] : PA[h[i]], 's')) : K.t(x + 20, 178, '?', 'b tm');
      });
      return s;
    },
    aviso: v => (ri(v.p, 0, 1) === 0 ? 'Con un papá que ve bien, las hijas solo serían portadoras por el X de la mamá, y ese mismo X les puede llegar a los hijos varones.'
      : 'El varón recibe su único X de la mamá: si ella lleva el alelo en algún X, puede pasárselo a un hijo.'),
    bien: () => 'El papá da su X a todas las hijas (portadoras) y el Y a los varones; ellos reciben el X de la mamá, que no lleva el alelo.',
    lee: () => 'Hijas: X de mamá + X de papá. Hijos: X de mamá + Y de papá.',
  });

  // Cruce de prueba en tres acuarios: se ven las crías y la hembra; se destapa el genotipo del macho.
  const AQ = [12, 120, 228];
  const doradas = (m, g) => { const c = cruce(m, g); return (c[0] + c[1]) * 2; };
  const pez = g => (g < 2 ? 'dorado' : 'plata');
  XG.tacto('herencia-prueba-acuario', {
    guia: [['drag', 'En cada acuario desliza la ficha del macho hasta el genotipo que explica las crías que nacieron.', AHI]],
    pie: 'Desliza la ficha del macho de cada acuario.', alto: () => 232,
    ini: p => Object.fromEntries(p.tanques.map((_, i) => [KEYS[i], 0])),
    asas: p => p.tanques.map((_, i) => stop(KEYS[i], AQ[i] + 22, 28, 78, 3)),
    ok: (v, p) => p.tanques.every((q, i) => doradas(q.m, v[KEYS[i]]) === q.obs),
    sol: p => Object.fromEntries(p.tanques.map((q, i) => [KEYS[i], [0, 1, 2].find(g => doradas(q.m, g) === q.obs)])),
    texto: p => p.tanques.map((q, i) => `macho ${i + 1}: ${gen(p, [0, 1, 2].find(g => doradas(q.m, g) === q.obs))}`).join('; '),
    dib(v, K, p, f) {
      let s = '';
      p.tanques.forEach((q, i) => {
        const x0 = AQ[i], g = ri(v[KEYS[i]], 0, 2), da = doradas(q.m, g);
        s += K.r(x0, 12, 100, 212, 'fc', 8) + bio(x0 + 26, 32, 0.6, 'pez', pez(q.m)) + K.t(x0 + 26, 58, `♀ ${gen(p, q.m)}`, 's tm')
          + bio(x0 + 74, 32, 0.6, 'pez', pez(g)) + K.t(x0 + 74, 58, `♂ ${gen(p, g)}`, 's') + riel(K, x0 + 22, 28, 78, 3) + K.t(x0 + 50, 106, 'nacieron', 's tm');
        for (let k = 0; k < 8; k++) s += bio(x0 + 17 + (k % 4) * 22, 120 + (k >> 2) * 17, 0.42, 'pez', k < q.obs ? 'dorado' : 'plata');
        if (f > 0.01) {
          let h = K.r(x0 + 6, 148, 88, 70, f >= 1 ? (da === q.obs ? 'bien' : 'mal') : 'fz', 6) + K.t(x0 + 50, 163, 'tu cruce da', 's tm');
          for (let k = 0; k < 8; k++) h += bio(x0 + 17 + (k % 4) * 22, 178 + (k >> 2) * 17, 0.42, 'pez', k < da ? 'dorado' : 'plata');
          s += K.f(f, h);
        }
      });
      return s;
    },
    aviso(v, p) { const i = p.tanques.findIndex((q, k) => doradas(q.m, ri(v[KEYS[k]], 0, 2)) !== q.obs), q = p.tanques[Math.max(0, i)]; return `En el acuario ${Math.max(0, i) + 1}, tu macho daría ${doradas(q.m, ri(v[KEYS[Math.max(0, i)]], 0, 2))} doradas de 8 y nacieron ${q.obs}: arma el cuadro con la hembra.`; },
    bien: () => 'Con la hembra plata, todas doradas delata a un macho de dos alelos dominantes y mitad y mitad a un heterocigoto; tres a uno pide dos heterocigotos.',
    lee: (v, p) => p.tanques.map((q, i) => `$${gen(p, q.m)} \\times ${gen(p, ri(v[KEYS[i]], 0, 2))}$`).join(', '),
  });

  // Grupos de sangre: cuatro alelos (dos de cada progenitor) para que una mamá A y un papá B puedan tener un bebé O.
  const ABO = 'ABO', SG = [['m1', 118], ['m2', 148], ['p1', 192], ['p2', 222]];
  const grupo = (a, b) => (a === 2 && b === 2 ? 'O' : (a === 0 || b === 0) && (a === 1 || b === 1) ? 'AB' : a === 0 || b === 0 ? 'A' : 'B');
  const sg = v => SG.map(([k]) => ri(v[k], 0, 2));
  const ficha = (x, y, L) => `<g class="xp-tok"><circle cx="${x}" cy="${XPK.n(y)}" r="13"/></g>` + XPK.t(x, y + 5, L, 'tc');
  XG.tacto('herencia-sangre-bebe', {
    guia: [['drag', 'Sube o baja cada ficha para cambiar ese alelo: A, B u O. Cada progenitor lleva dos.', AHI]],
    pie: 'Sube o baja las cuatro fichas de alelos.', alto: () => 230,
    ini: () => ({ m1: 0, m2: 0, p1: 0, p2: 0 }),
    asas: () => SG.map(([k, x]) => ({ k, min: 0, max: 2, paso: 1, inv: true, cara: (px, py, v) => ficha(x, py, ABO[ri(v[k], 0, 2)]), en: v => [x, 44 + 30 * v[k]], de: (px, py) => (py - 44) / 30 })),
    ok(v) { const [a, b, c, d] = sg(v); return grupo(a, b) === 'A' && grupo(c, d) === 'B' && (a === 2 || b === 2) && (c === 2 || d === 2); },
    sol: () => ({ m1: 0, m2: 2, p1: 1, p2: 2 }), texto: () => 'mamá AO y papá BO',
    dib(v, K, p, f) {
      const q = sg(v), hijos = [grupo(q[0], q[2]), grupo(q[0], q[3]), grupo(q[1], q[2]), grupo(q[1], q[3])];
      let s = K.t(50, 22, 'mamá', 's tm') + bio(50, 66, 1.5, 'persona') + K.t(50, 124, `grupo ${grupo(q[0], q[1])}`, 's')
        + K.t(290, 22, 'papá', 's tm') + bio(290, 66, 1.5, 'persona') + K.t(290, 124, `grupo ${grupo(q[2], q[3])}`, 's');
      SG.forEach(([k, x], i) => { s += rielV(K, x, 44, 30, 3) + ficha(x, 44 + 30 * Math.max(0, Math.min(2, v[k])), ABO[q[i]]); });
      s += K.r(100, 142, 140, 78, f >= 1 ? (hijos.includes('O') && grupo(q[0], q[1]) === 'A' && grupo(q[2], q[3]) === 'B' ? 'bien' : 'mal') : 'fz', 10) + K.t(170, 162, 'el bebé es del grupo O', 's tm');
      if (f <= 0.01) return s + K.t(170, 198, '¿puede nacer de ellos?', 's tm');
      let h = K.t(170, 180, 'hijos posibles', 's tm');
      hijos.forEach((g, i) => { h += K.r(116 + i * 28, 188, 24, 22, g === 'O' ? 'fo' : 'fc', 4) + K.t(128 + i * 28, 204, g, 's'); });
      return s + K.f(f, h);
    },
    aviso(v) { const [a, b, c, d] = sg(v); return grupo(a, b) !== 'A' || grupo(c, d) !== 'B' ? 'Primero logra que cada uno muestre su grupo: la mamá A y el papá B. Mira qué alelo se nota cuando van dos distintos.' : 'Un bebé O necesita dos alelos O, uno de cada progenitor: el O puede ir escondido detrás de un A o de un B.'; },
    bien: () => 'La mamá es AO y el papá BO: el O no se nota junto a A ni junto a B, pero cada uno puede pasarlo, y O con O da un bebé O.',
    lee: v => { const q = sg(v); return `mamá ${ABO[q[0]]}${ABO[q[1]]} $\\times$ papá ${ABO[q[2]]}${ABO[q[3]]}`; },
  });

  // En movimiento · La cosecha esperada: se parte el costal de semillas según el cuadro del cruce y, al soltar, germinan.
  const parte = t => { const c = cruce(t.a, t.b); return t.pide === 'rec' ? c[2] : c[0] + c[1]; };
  XG.suelta('herencia-cosecha-esperada', {
    guia: [['drag', 'Arrastra la marca hasta la parte del costal que saldrá como se pide y suéltala: germinan.', AHI]],
    alto: 204, ms: 1900, pie: 'Arrastra la marca del costal y suéltala.',
    asa: t => ({ min: 0, max: t.n, paso: 5, ini: 0, cara: XG.asa.h, en: x => [30 + 280 * x / t.n, 112], de: px => (px - 30) / 280 * t.n }),
    meta: t => t.n * parte(t) / 4,
    dib(t, x, K, p, f) {
      const X = 30 + 280 * x / t.n, m = t.n * parte(t) / 4, ok = x === m, k = parte(t);
      let s = (f >= 1 ? K.r(22, 90, 296, 44, ok ? 'bien' : 'mal', 8) : '') + K.t(170, 32, `${gen(p, t.a)} × ${gen(p, t.b)}`, 'b') + K.t(170, 54, `${t.n} semillas sembradas`, 's tm')
        + K.r(30, 98, 280, 28, 'fc', 6) + K.r(30, 98, X - 30, 28, 'fa', 6) + K.t(Math.max(60, Math.min(280, X)), 86, `${x} ${t.nom}`, 's ta') + K.l(20, 190, 320, 190, 'lm');
      if (f > 0) for (let i = 0; i < Math.min(8, Math.ceil(f * 8)); i++) { const si = toca(i, k * 2, 8), alta = t.pide === 'rec' ? !si : si; s += bio(48 + i * 35, alta ? 172 : 180, alta ? 0.75 : 0.42, 'mata'); }
      return s + (f >= 1 ? K.t(170, 152, `en el cuadro, ${k} de cada 4 salen ${t.nom}`, 's tm') : '');
    },
    falla: (t, x, p) => `Arma el cuadro de ${gen(p, t.a)} × ${gen(p, t.b)}: mira en cuántas de sus 4 casillas sale lo que se pide y toma esa parte de las ${t.n} semillas.`,
    cuenta: t => `$${t.n} \\cdot \\tfrac{${parte(t)}}{4} = ${t.n * parte(t) / 4}$ ${t.nom}`,
  });

  // ══ icf-cn-herencia-2 · Reproducción ══

  // El ciclo de la cebolla: raíz → (meiosis) gameto → (se unen dos) cigoto → (tres mitosis) cada célula de la plantita.
  const CC = [['g', 128, 150, 'gameto'], ['z', 210, 178, 'cigoto'], ['m', 292, 206, 'cada célula']];
  const palitos = (K, cx, cy, n) => { let s = ''; for (let i = 0; i < Math.min(32, n); i++) s += K.l(cx - 21 + (i % 8) * 6, cy - 14 + Math.floor(i / 8) * 8, cx - 21 + (i % 8) * 6, cy - 9 + Math.floor(i / 8) * 8, 'la'); return s; };
  const ciclo = p => ({ g: p.n / 2, z: p.n, m: p.n });
  XG.tacto('herencia-ciclo-cebolla', {
    guia: [['drag', 'Desliza cada ficha para poner cuántos cromosomas lleva esa célula del ciclo.', AHI]],
    pie: 'Desliza las tres fichas de cromosomas.', alto: () => 232,
    ini: () => ({ g: 0, z: 0, m: 0 }),
    asas: p => CC.map(([k, , y]) => ({ k, min: 0, max: 2 * p.n, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [100 + 208 * v[k] / (2 * p.n), y], de: x => (x - 100) / 208 * 2 * p.n })),
    ok: (v, p) => { const c = ciclo(p); return v.g === c.g && v.z === c.z && v.m === c.m; },
    sol: p => ciclo(p), texto: p => `gameto ${p.n / 2}, cigoto ${p.n} y cada célula ${p.n}`,
    dib(v, K, p, f) {
      const c = ciclo(p);
      let s = K.c(46, 64, 30, 'fc') + palitos(K, 46, 64, p.n) + K.t(46, 24, 'raíz', 's tm') + K.t(46, 112, p.n, 'b')
        + K.t(87, 112, 'meiosis', 's tm') + K.t(169, 112, 'se unen 2', 's tm') + K.t(251, 112, '3 mitosis', 's tm');
      CC.forEach(([k, x, y, nom], i) => {
        const n = ri(v[k], 0, 2 * p.n);
        s += K.ar(x - 50, 64, x - 34, 64, 'lm') + K.c(x, 64, 30, f >= 1 ? (n === c[k] ? 'bien' : 'mal') : 'fc') + palitos(K, x, 64, n) + K.t(x, 24, nom, 's tm') + K.t(x, 112, n, 'b')
          + K.t(12, y + 4, nom, 's tm', 'start') + K.l(100, y, 308, y, 'lm gr') + K.l(100, y - 4, 100, y + 4, 'lm') + K.l(204, y - 4, 204, y + 4, 'lm') + K.l(308, y - 4, 308, y + 4, 'lm');
      });
      return s;
    },
    aviso: (v, p) => (ri(v.g, 0, 99) !== p.n / 2 ? 'La meiosis reparte los pares: cada gameto se lleva un cromosoma de cada par, no el juego completo.'
      : ri(v.z, 0, 99) !== p.n ? 'El cigoto junta lo que trae un gameto con lo que trae el otro: súmalos.' : 'La mitosis copia los cromosomas antes de repartirlos: las células hijas no ganan ni pierden ninguno, por muchas divisiones que haya.'),
    bien: (v, p) => `La meiosis deja ${p.n / 2} en cada gameto; dos gametos suman ${p.n} en el cigoto y la mitosis copia: cada célula sigue con ${p.n}.`,
    lee: (v, p) => `$${p.n} \\div 2 = ${p.n / 2}$; $${p.n / 2} + ${p.n / 2} = ${p.n}$; la mitosis conserva ${p.n}`,
  });

  // La fábrica de gametos: tantas mitosis seguidas y, al final, meiosis o no. Las células se dividen de verdad.
  const fab = (v, p, k) => { const m = ri(v.m, 0, 4), e = ri(v.e, 0, 1), S = m + 2 * e, q = k == null ? S : Math.min(S, k); return { m, e, S, n: 2 ** Math.min(q, m) * (q > m ? 2 ** (q - m) : 1), c: q > m ? p.n / 2 : p.n, fin: q >= S }; };
  XG.ensayo('herencia-fabrica-gametos', {
    guia: [['drag', 'Escoge cuántas mitosis seguidas y si al final hay meiosis; toca ▶ y mira dividirse las células.', AHI]],
    pie: 'Programa las divisiones y lánzalas.', alto: () => 236, ms: 2600,
    lanza: () => [306, 198],
    ini: () => ({ m: 0, e: 0 }),
    asas: () => [stop('m', 100, 40, 182, 5), stop('e', 100, 40, 214, 2)],
    logra: (v, p) => { const r = fab(v, p); return r.e === 1 && r.n === p.meta; },
    resultado: (v, p) => { const r = fab(v, p); return `Salieron ${r.n} células con ${r.c} cromosomas cada una: ${r.e ? 'son gametos' : 'no son gametos, son copias de la primera'}.`; },
    sol: () => ({ m: 1, e: 1 }), texto: () => 'una mitosis y, al final, meiosis',
    aviso: () => 'Solo la meiosis hace gametos, y de cada célula saca cuatro. Calcula cuántas células deben entrar a la meiosis y llega a ese número con mitosis.',
    bien: (v, p) => `Una mitosis deja 2 células de ${p.n}; cada una hace meiosis y da 4 gametos de ${p.n / 2}: 2 × 4 = 8 gametos.`,
    lee: (v, p) => { const r = fab(v, p); return `$2^{${r.m}}${r.e ? ' \\cdot 4' : ''} = ${r.n}$ células de ${r.c} cromosomas`; },
    dib(v, K, p, t, mem) {
      const r0 = fab(v, p), r = t > 0 ? fab(v, p, t >= 1 ? r0.S : Math.floor(t * r0.S + 1e-6)) : fab(v, p, 0);
      const cols = Math.min(r.n, r.n > 16 ? 16 : 8), filas = Math.ceil(r.n / cols), lado = Math.min(186 / cols, 116 / filas), rad = Math.min(34, lado * 0.42);
      let s = '';
      for (let i = 0; i < r.n; i++) {
        const x = 107 + (i % cols - (cols - 1) / 2) * lado, y = 76 + (Math.floor(i / cols) - (filas - 1) / 2) * lado;
        s += K.c(x, y, rad, r.c < p.n ? 'fg' : 'fa') + (rad >= 8 ? K.t(x, y + 4, r.c, 's') : '');
      }
      if (t > 0) s += K.t(107, 152, `${r.n} ${r.n === 1 ? 'célula' : 'células'} · ${r.c} cromosomas cada una`, 's tm');
      mem.rastros.forEach((q, j) => { const a = fab(q.v, p); s += K.t(326, 26 + j * 13, `${a.m} mitosis${a.e ? ' + meiosis' : ''}: ${a.n} de ${a.c}`, 's tm rastro', 'end'); });
      s += K.t(12, 186, 'mitosis', 's tm', 'start') + riel(K, 100, 40, 182, 5) + [0, 1, 2, 3, 4].map(i => K.t(100 + i * 40, 168, i, 's tm')).join('')
        + K.t(12, 218, 'meiosis', 's tm', 'start') + riel(K, 100, 40, 214, 2) + K.t(166, 218, r0.e ? 'sí, al final' : 'no', 's ta', 'start');
      return s;
    },
  });

  // Barajar: de cada par, el gameto se lleva UN cromosoma. El polen del otro progenitor solo trae recesivos.
  const BX = i => 56 + i * 70;
  const hija = (v, p) => p.rasgos.map((q, i) => (ri(v[KEYS[i]], 0, 1) === 0 ? q.dom : q.rec));
  XG.ensayo('herencia-baraja-gameto', {
    guia: [['drag', 'En cada par, lleva la ficha al cromosoma que se irá en el gameto y toca ▶: nace la hija.', AHI]],
    pie: 'Escoge un cromosoma de cada par y lanza la fecundación.', alto: () => 236, ms: 2000,
    lanza: () => [292, 150],
    ini: () => ({ a: 1, b: 1, c: 1 }),
    asas: () => [0, 1, 2].map(i => stop(KEYS[i], BX(i) - 15, 30, 100, 2)),
    logra: (v, p) => p.meta.every((m, i) => ri(v[KEYS[i]], 0, 1) === m),
    resultado: (v, p) => { const h = hija(v, p); return `La hija salió ${h[0]}, de flor ${h[1]} y semilla ${h[2]}.`; },
    sol: p => Object.fromEntries(p.meta.map((m, i) => [KEYS[i], m])), texto: p => `el gameto ${p.rasgos.map((q, i) => (p.meta[i] ? q.r : q.D)).join(' ')}`,
    aviso: () => 'El polen solo trae alelos recesivos: la hija muestra lo dominante únicamente en los pares donde tu gameto lleva la mayúscula.',
    bien: () => 'El gameto lleva un cromosoma de cada par. Con 3 pares hay 2 × 2 × 2 = 8 gametos distintos, y solo uno daba esa hija.',
    lee: (v, p) => `gameto ${p.rasgos.map((q, i) => (ri(v[KEYS[i]], 0, 1) ? q.r : q.D)).join(' ')} + polen ${p.rasgos.map(q => q.r).join(' ')}`,
    dib(v, K, p, t, mem) {
      const g = [0, 1, 2].map(i => ri(v[KEYS[i]], 0, 1)), h = hija(v, p);
      let s = '';
      p.rasgos.forEach((q, i) => {
        const cx = BX(i);
        s += K.t(cx, 20, q.nom, 's tm') + K.r(cx - 22, 30, 14, 46, g[i] ? 'fc' : 'fA', 6) + K.t(cx - 15, 58, q.D, g[i] ? 's' : 's tc') + K.r(cx + 8, 30, 14, 46, g[i] ? 'fA' : 'fc', 6) + K.t(cx + 15, 58, q.r, g[i] ? 's tc' : 's') + riel(K, cx - 15, 30, 100, 2);
      });
      s += K.r(252, 26, 76, 58, 'fz', 8) + K.t(290, 46, 'polen', 's tm') + K.t(290, 70, p.rasgos.map(q => q.r).join(' '), 'b') + K.r(14, 126, 230, 102, 'fz', 10);
      mem.rastros.forEach((q, j) => { s += K.t(326, 196 + j * 13, p.rasgos.map((x, i) => (ri(q.v[KEYS[i]], 0, 1) ? x.r : x.D)).join(' '), 's tm rastro', 'end'); });
      if (t <= 0) return s + K.t(129, 182, 'aquí crecerá la hija', 's tm');
      const alta = h[0] === p.rasgos[0].dom;
      return s + K.f(t, bio(60, alta ? 152 : 184, 1.1, 'flor', { v: h[1], tallo: alta ? 44 : 14 }) + p.rasgos.map((q, i) => K.t(112, 158 + i * 22, `${q.nom}: ${h[i]}`, 's', 'start')).join(''));
    },
  });

  // Dos parcelas de fresa y un hongo: las de estolón son copias de una mata sensible; de las de semilla cae una de cada cuatro.
  const PH = [30, 190];
  XG.tacto('herencia-parcela-hongo', {
    guia: [['drag', 'Desliza la ficha de cada parcela hasta dejar las matas que seguirán vivas cuando pase el hongo.', AHI]],
    pie: 'Desliza la ficha de cada parcela.', alto: () => 232, vive: true,
    ini: p => ({ a: p.n, b: p.n }),
    asas: p => [stop('a', 24, 132 / p.n, 208, p.n + 1), stop('b', 184, 132 / p.n, 208, p.n + 1)],
    ok: (v, p) => v.a === 0 && v.b === p.n - p.n / p.cae,
    sol: p => ({ a: 0, b: p.n - p.n / p.cae }), texto: p => `ninguna en A y ${p.n - p.n / p.cae} en B`,
    dib(v, K, p, f, mem) {
      const n = [ri(v.a, 0, p.n), ri(v.b, 0, p.n)], real = [0, p.n - p.n / p.cae];
      let s = K.t(90, 22, 'A · de estolón', 's tm') + K.t(250, 22, 'B · de semilla', 's tm');
      [0, 1].forEach(j => {
        s += K.r(PH[j] - 22, 30, 158, 128, f >= 1 ? (n[j] === real[j] ? 'bien' : 'mal') : 'fz', 8);
        for (let i = 0; i < p.n; i++) {
          const x = PH[j] + (i % 4) * 40 + (f > 0 ? 0 : Math.sin((mem.reloj || 0) * 1.6 + i) * 0.8), y = 56 + Math.floor(i / 4) * 40, cae = j === 0 || p.caen.includes(i);
          s += `<g opacity="${i < n[j] ? 1 : 0.22}">${bio(x, y, 0.7, 'mata')}</g>` + (cae ? K.f(f, K.c(x, y, 13, 'fv')) : '');
        }
        s += K.t(PH[j] + 60, 180, `vivas: ${n[j]}`, 's ta') + K.l(PH[j] - 6, 208, PH[j] + 126, 208, 'lm gr') + K.f(f, K.t(PH[j] + 60, 150, `el hongo deja ${real[j]}`, 's'));
      });
      return s;
    },
    aviso: (v, p) => (ri(v.a, 0, p.n) > 0 ? 'Las matas de estolón son copias de su madre: lo que el hongo le hace a una se lo hace a todas.' : `En la parcela de semilla cae una de cada ${p.cae}: reparte las ${p.n} matas en grupos de ${p.cae}.`),
    bien: (v, p) => `Las ${p.n} de estolón son iguales a la madre sensible: caen todas. De las de semilla caen ${p.n / p.cae} y quedan ${p.n - p.n / p.cae}: la variedad las protege.`,
    lee: (v, p) => `$${p.n} - ${p.n} \\div ${p.cae} = ${p.n - p.n / p.cae}$`,
  });

  // La prueba justa: el grupo de comparación debe ser igual al de prueba en todo, menos en la malla.
  const MJ = [['malla', 148, 0, 1, 1, 60], ['sol', 172, 0, 1, 1, 60], ['riego', 196, 1, 3, 1, 40], ['flores', 220, 10, 40, 10, 4]];
  const mj = v => ({ malla: ri(v.malla, 0, 1), sol: ri(v.sol, 0, 1), riego: ri(v.riego, 1, 3), flores: ri(v.flores / 10, 1, 4) * 10 });
  const cantero = (K, x0, g, titulo) => {
    let s = K.r(x0, 10, 155, 112, 'fz', 8) + bio(x0 + 24, 30, 0.7, g.sol ? 'sol' : 'nube');
    for (let i = 0; i < g.riego; i++) s += bio(x0 + 62 + i * 16, 28, 0.5, 'gota');
    for (let i = 0; i < g.flores / 10; i++) s += bio(x0 + 40 + i * 26, 74, 0.55, 'flor', { v: 'blanca', tallo: 16 });
    s += g.malla ? K.pl([[x0 + 22, 100], [x0 + 22, 62], [x0 + 44, 50], [x0 + 124, 50], [x0 + 146, 62], [x0 + 146, 100]], 'lm d') : bio(x0 + 136, 42, 0.5, 'abeja');
    return s + K.t(x0 + 77, 116, titulo, 's tm');
  };
  XG.tacto('herencia-malla-justa', {
    guia: [['drag', 'Desliza las cuatro fichas para armar el grupo de comparación: malla, luz, riegos y flores.', AHI]],
    pie: 'Desliza las cuatro fichas del grupo de comparación.', alto: () => 240,
    ini: () => ({ malla: 1, sol: 0, riego: 1, flores: 10 }),
    asas: () => MJ.map(([k, y, mn, mx, ps, dx]) => ({ k, min: mn, max: mx, paso: ps, teclaH: true, cara: XG.asa.h, en: v => [150 + (v[k] - mn) * dx, y], de: x => mn + (x - 150) / dx })),
    ok: (v, p) => v.malla === 0 && v.sol === p.g.sol && v.riego === p.g.riego && v.flores === p.g.flores,
    sol: p => ({ malla: 0, sol: p.g.sol, riego: p.g.riego, flores: p.g.flores }), texto: p => `sin malla, ${p.g.sol ? 'al sol' : 'a la sombra'}, ${p.g.riego} riegos y ${p.g.flores} flores`,
    dib(v, K, p, f) {
      const g = mj(v), bien = { malla: g.malla === 0, sol: g.sol === p.g.sol, riego: g.riego === p.g.riego, flores: g.flores === p.g.flores };
      const dice = { malla: `malla: ${g.malla ? 'con' : 'sin'}`, sol: `luz: ${g.sol ? 'sol' : 'sombra'}`, riego: `riegos al día: ${g.riego}`, flores: `flores: ${g.flores}` };
      let s = cantero(K, 10, p.g, `prueba: ${p.g.flores} flores`) + cantero(K, 175, g, `comparación: ${g.flores} flores`);
      MJ.forEach(([k, y, mn, mx, ps, dx]) => { s += K.t(12, y + 4, dice[k], 's tm', 'start') + riel(K, 150, dx * ps, y, (mx - mn) / ps + 1) + K.f(f, K.c(312, y, 7, bien[k] ? 'fo' : 'ff')); });
      return s;
    },
    aviso: v => (ri(v.malla, 0, 1) ? 'Si los dos grupos llevan malla, no hay con qué comparar: lo que se quiere probar es lo único que debe cambiar.'
      : 'Algo más que la malla quedó distinto: así no se sabría si la diferencia en las fresas viene de los insectos o de eso otro.'),
    bien: () => 'Los dos grupos reciben la misma luz, la misma agua y tienen las mismas flores: si salen fresas distintas, solo puede ser por la malla.',
    lee: () => 'Se cambia una sola cosa (la malla); lo demás se deja igual.',
  });

  // Crecer al mismo ritmo: las levaduras de B deben ganar la misma parte de lo que había, no las mismas células.
  const MR = { y0: 196 };
  const levas = (K, x, n) => { let s = ''; for (let i = 0; i < n; i++) s += K.c(x + 8 + (i % 2) * 14, MR.y0 - 5 - Math.floor(i / 2) * 10, 4, 'fo'); return s; };
  XG.tacto('herencia-mismo-ritmo', {
    guia: [['drag', 'Sube la punta de la última barra: son las levaduras que tendrá la colonia B al final.', AHI]],
    pie: 'Sube la punta de la barra de B.', alto: () => 220,
    ini: p => ({ b: p.b0 }),
    asas: p => [{ k: 'b', min: p.b0, max: p.max, paso: 5, cara: XG.asa.v, en: v => [265, MR.y0 - v.b * 0.5], de: (x, y) => (MR.y0 - y) / 0.5 }],
    ok: (v, p) => v.b === p.b0 * p.a1 / p.a0,
    sol: p => ({ b: p.b0 * p.a1 / p.a0 }), texto: p => `${p.b0 * p.a1 / p.a0} levaduras`,
    vivo: (v, p) => `$\\text{B: } ${p.b0} \\to ${Math.round(v.b)}$`,
    dib(v, K, p, f) {
      const b = Math.round(v.b), pa = r1((p.a1 - p.a0) / p.a0 * 100), pb = r1((b - p.b0) / p.b0 * 100);
      let s = K.t(71, 24, 'colonia A', 's') + K.t(205, 24, 'colonia B', 's') + K.l(20, MR.y0, 320, MR.y0, 'lm');
      [[36, p.a0, 'antes'], [76, p.a1, 'después'], [200, p.b0, 'antes'], [250, b, 'después']].forEach(([x, n, et]) => {
        s += K.r(x, MR.y0 - n * 0.5, 30, n * 0.5, 'fc', 2) + levas(K, x, Math.round(n / 10)) + K.t(x + 15, MR.y0 - n * 0.5 - 18, n, 's ta') + K.t(x + 15, MR.y0 + 15, et, 's tm');
      });
      return s + K.f(f, K.t(71, 122, `creció ${pa} %`, 's tg') + K.t(148, 80, `creció ${pb} %`, pb === pa ? 's to' : 's tf'));
    },
    aviso: (v, p) => (Math.round(v.b) - p.b0 === p.a1 - p.a0 ? 'Le sumaste a B las mismas células que ganó A. Crecer al mismo ritmo es ganar la misma parte de lo que había, y B tenía muchas más.'
      : `A ganó ${p.a1 - p.a0} sobre las ${p.a0} que tenía: halla qué parte es y dale a B esa misma parte de sus ${p.b0}.`),
    bien: (v, p) => `A ganó ${p.a1 - p.a0} de ${p.a0}: creció ${r1((p.a1 - p.a0) / p.a0 * 100)} %. Esa misma parte de ${p.b0} son ${p.b0 * (p.a1 - p.a0) / p.a0} células más.`,
    lee: (v, p) => `$\\dfrac{${p.a1 - p.a0}}{${p.a0}} = \\dfrac{${Math.round(v.b) - p.b0}}{${p.b0}}$`,
  });

  // En movimiento · El reloj de las bacterias: cada tanto se parten en dos. Se lleva el reloj y, al soltar, la caja se llena.
  const divs = t => Math.round(Math.log2(t.hasta / t.n0));
  XG.suelta('herencia-reloj-bacterias', {
    guia: [['drag', 'Lleva el reloj hasta el momento que se pide y suéltalo: las bacterias se parten de verdad.', AHI]],
    alto: 214, ms: 2200, pie: 'Lleva el reloj y suéltalo.',
    asa: t => ({ min: 0, max: 8 * t.cada, paso: t.cada, ini: 0, cara: XG.asa.h, en: x => [30 + 280 * x / (8 * t.cada), 178], de: px => (px - 30) / 280 * 8 * t.cada }),
    meta: t => t.cada * divs(t),
    dib(t, x, K, p, f) {
      const n = f > 0 ? t.n0 * 2 ** Math.floor(x * f / t.cada + 1e-9) : t.n0, X = 30 + 280 * x / (8 * t.cada), ok = x === t.cada * divs(t);
      let s = K.c(170, 82, 66, f >= 1 ? (ok ? 'bien' : 'mal') : 'fc') + K.c(170, 82, 59, 'fz');
      for (let i = 0; i < Math.min(n, 120); i++) { const r = 55 * Math.sqrt((i + 0.5) / 120), a = i * 2.39996; s += K.r(170 + r * Math.cos(a) - 3, 82 + r * Math.sin(a) - 1.5, 6, 3, 'fo', 1.5); }
      s += K.l(30, 178, 310, 178, 'lm');
      for (let i = 0; i <= 8; i++) s += K.l(30 + i * 35, 174, 30 + i * 35, 182, 'lm') + (i % 2 ? '' : K.t(30 + i * 35, 204, i * t.cada, 's tm'));
      s += K.t(326, 204, 'min', 's tm', 'end') + K.t(Math.max(50, Math.min(290, X)), 162, `${x} min`, 's ta');
      return s + (f > 0 ? K.r(14, 12, 96, 24, 'fc', 4) + K.t(62, 29, `${n} bacterias`, 's') : '');
    },
    falla: (t, x) => `A los ${x} minutos van ${Math.floor(x / t.cada)} divisiones: hay ${t.n0 * 2 ** Math.floor(x / t.cada)} bacterias, no ${t.hasta}. Cada división las duplica.`,
    cuenta: t => `$${t.n0} \\cdot 2^{${divs(t)}} = ${t.hasta}$: ${divs(t)} divisiones de ${t.cada} min`,
  });

  // ══ icf-cn-herencia-3 · Selección natural ══

  // Caracoles claros y oscuros en dos playas: la garza se come la mitad de los que resaltan y cada sobreviviente deja dos crías.
  const pob = (p, f, k) => ({ o: f ? p.osc * 2 ** k : p.osc, c: f ? p.cla : p.cla * 2 ** k });
  const cp = (v, p) => { const f = ri(v.f, 0, 1), g = ri(v.g, 0, 5); return { f, g, ...pob(p, f, g) }; };
  XG.ensayo('herencia-caracoles-playa', {
    guia: [['drag', 'Escoge la playa y cuántas generaciones pasan; toca ▶ y mira cómo cambia la población.', AHI]],
    pie: 'Escoge la playa y las generaciones, y lanza.', alto: () => 236, ms: 2600, vive: true,
    lanza: () => [306, 194],
    ini: () => ({ f: 0, g: 0 }),
    asas: () => [stop('f', 130, 50, 176, 2), stop('g', 130, 26, 210, 6)],
    logra: (v, p) => { const r = cp(v, p); return r.o === r.c; },
    resultado: (v, p) => { const r = cp(v, p); return `Tras ${r.g} generaciones hay ${r.o} oscuros y ${r.c} claros: los oscuros son el ${Math.round(100 * r.o / (r.o + r.c))} %.`; },
    sol: p => ({ f: 1, g: Math.round(Math.log2(p.cla / p.osc)) }), texto: p => `roca oscura y ${Math.round(Math.log2(p.cla / p.osc))} generaciones`,
    aviso: () => 'La garza ve mejor al caracol que resalta sobre el fondo: ese grupo se queda igual mientras el otro se duplica en cada generación.',
    bien: (v, p) => `Sobre roca oscura la garza se come a los claros, que no pasan de ${p.cla}; los oscuros se duplican: ${p.osc}, ${p.osc * 2}, ${p.osc * 4}. Ninguno cambió de color: cambió la proporción.`,
    lee: (v, p) => { const r = cp(v, p); return `$\\dfrac{${r.o}}{${r.o} + ${r.c}} = ${Math.round(100 * r.o / (r.o + r.c))}\\%$ de oscuros`; },
    dib(v, K, p, t, mem) {
      const f = ri(v.f, 0, 1), g = ri(v.g, 0, 5), k = t > 0 ? (t >= 1 ? g : Math.floor(t * g + 1e-6)) : 0, q = pob(p, f, k), fr = q.o / (q.o + q.c), no = Math.round(10 * fr);
      let s = K.r(10, 14, 246, 118, f ? 'fz' : 'fg', 10);
      for (let i = 0; i < 10; i++) s += bio(38 + (i % 5) * 46, i < 5 ? 48 : 98, 0.8, 'caracol', toca(i, no, 10) ? 'morado' : 'dorado');
      s += bio(296, 58 + (t > 0 ? 0 : Math.sin((mem.reloj || 0) * 2) * 1.5), 1.3, 'garza') + K.r(10, 138, 246, 10, 'fc', 3) + K.r(10, 138, 246 * fr, 10, 'fk', 3) + K.t(133, 162, t > 0 ? `generación ${k}: oscuros (barra llena) y claros` : `al comienzo: ${p.osc} oscuros y ${p.cla} claros`, 's tm');
      mem.rastros.forEach((r, j) => { const a = cp(r.v, p); s += K.t(326, 110 + j * 13, `${a.f ? 'roca' : 'arena'}, ${a.g}: ${Math.round(100 * a.o / (a.o + a.c))} %`, 's tm rastro', 'end'); });
      return s + K.t(12, 180, f ? 'roca oscura' : 'arena clara', 's tm', 'start') + riel(K, 130, 50, 176, 2) + K.t(12, 214, `generaciones: ${g}`, 's tm', 'start') + riel(K, 130, 26, 210, 6);
    },
  });

  // El antibiótico: mata rápido a las sensibles y despacio a las resistentes. Si se para antes, quedan las resistentes.
  const vivas = (p, d) => ({ s: Math.max(0, p.sens - p.ms * d), r: Math.max(0, p.res - p.mr * d) });
  const primer = p => Math.max(Math.ceil(p.sens / p.ms), Math.ceil(p.res / p.mr));
  XG.ensayo('herencia-antibiotico-dias', {
    guia: [['drag', 'Lleva la ficha al día en que se deja el antibiótico y toca ▶: los días pasan de verdad.', AHI]],
    pie: 'Escoge el día en que se para el antibiótico y lanza.', alto: () => 226, ms: 2800, vive: true,
    lanza: () => [306, 196],
    ini: () => ({ d: 1 }),
    asas: () => [{ k: 'd', min: 1, max: 10, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [40 + 24 * (v.d - 1), 196], de: x => 1 + (x - 40) / 24 }],
    logra: (v, p) => ri(v.d, 1, 10) === primer(p),
    resultado(v, p) {
      const d = ri(v.d, 1, 10), q = vivas(p, d);
      return q.s > 0 ? `El día ${d} quedaban ${q.s} sensibles y ${q.r} resistentes vivas: la infección sigue.`
        : q.r > 0 ? `El día ${d} quedaban ${q.r} resistentes vivas: se multiplican y la infección vuelve, ahora resistente.`
          : d === primer(p) ? `El día ${d} muere la última resistente: no queda ninguna bacteria.` : `No quedó ninguna, pero la última había muerto antes del día ${d}: no era el primero.`;
    },
    sol: p => ({ d: primer(p) }), texto: p => `el día ${primer(p)}`,
    aviso: () => 'Que se quite la fiebre no dice que murieron todas: las últimas en caer son las resistentes. Cuenta cuántos días tardan ellas.',
    bien: (v, p) => `Las ${p.sens} sensibles caen en ${Math.ceil(p.sens / p.ms)} días, pero las ${p.res} resistentes mueren de a ${p.mr}: hacen falta ${Math.ceil(p.res / p.mr)} días. El antibiótico no las crea: ya estaban.`,
    lee: (v, p) => `$${p.res} \\div ${p.mr} = ${Math.ceil(p.res / p.mr)}$ días para las resistentes`,
    dib(v, K, p, t, mem) {
      const d = ri(v.d, 1, 10), dia = t > 0 ? (t >= 1 ? d : Math.floor(t * d + 1e-6)) : 0, q = vivas(p, dia), ns = Math.ceil(q.s / 5), vuelve = t >= 1 && q.s === 0 && q.r > 0;
      let s = K.c(104, 88, 76, 'fz');
      for (let i = 0; i < 23; i++) {
        const r = 64 * Math.sqrt((i + 0.5) / 23), a = i * 2.39996, w = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 3 + i) * 1.2, x = 104 + r * Math.cos(a) + w, y = 88 + r * Math.sin(a), res = i % 3 === 1 && i < 21;   // 7 resistentes repartidas
        const k = res ? (i - 1) / 3 : i - Math.min(7, Math.floor((i + 1) / 3));
        if (res ? k < q.r : k < ns) s += K.r(x - 6, y - 3, 12, 6, res ? 'fF' : 'fa', 3);
        else if (vuelve) s += `<g opacity="0.45">${K.r(x - 6, y - 3, 12, 6, 'fF', 3)}</g>`;
      }
      s += K.r(196, 14, 134, 100, 'fc', 8) + K.t(263, 38, `día ${dia}`, 'b') + K.t(263, 62, `${q.s} sensibles`, 's') + K.t(263, 80, `${q.r} resistentes`, 's tf') + K.t(263, 102, dia >= p.fiebre ? 'ya sin fiebre' : 'con fiebre', 's tm')
        + K.l(40, 196, 256, 196, 'lm gr');
      for (let i = 1; i <= 10; i++) s += K.l(40 + 24 * (i - 1), 192, 40 + 24 * (i - 1), 200, 'lm') + K.t(40 + 24 * (i - 1), 178, i, 's tm');
      mem.rastros.forEach(r => { s += K.c(40 + 24 * (ri(r.v.d, 1, 10) - 1), 196, 4, 'fM rastro'); });
      return s + K.t(148, 221, 'último día de antibiótico', 's tm');
    },
  });

  // Selección artificial: se escogen dos matas para cruzar. El tamaño que dio el abono no pasa a las semillas.
  const TX = i => 40 + i * 52;
  const par = v => [ri(v.a, 0, 5), ri(v.b, 0, 5)];
  const mejores = p => p.gen.map((g, i) => [g, i]).sort((x, y) => y[0] - x[0]).slice(0, 2).map(x => x[1]).sort((x, y) => x - y);
  XG.tacto('herencia-seleccion-tomates', {
    guia: [['drag', 'Lleva cada ficha debajo de una de las dos matas que quieres cruzar.', AHI]],
    pie: 'Lleva las dos fichas a las matas que se cruzan.', alto: () => 236,
    ini: () => ({ a: 0, b: 1 }),
    asas: () => [stop('a', 40, 52, 138, 6), stop('b', 40, 52, 174, 6)],
    ok: (v, p) => { const m = mejores(p), q = [v.a, v.b].sort((x, y) => x - y); return q[0] === m[0] && q[1] === m[1]; },
    sol: p => { const m = mejores(p); return { a: m[0], b: m[1] }; }, texto: p => mejores(p).map(i => `la de ${p.pesos[i]} g`).join(' con '),
    dib(v, K, p, f) {
      const q = par(v), m = mejores(p), bien = q[0] !== q[1] && q.every(i => m.includes(i)), hijas = Math.round((p.gen[q[0]] + p.gen[q[1]]) / 2);
      let s = '';
      p.pesos.forEach((w, i) => {
        s += (q.includes(i) ? K.r(TX(i) - 24, 30, 48, 82, 'fa', 6) : '') + (i === p.abono ? K.r(TX(i) - 24, 8, 48, 18, 'fg', 4) + K.t(TX(i), 21, 'abono ×2', 's') : '')
          + bio(TX(i), 62, 0.8, 'mata') + bio(TX(i) + 3, 60, w / 130 * 0.7, 'tomate', 'rojo') + K.t(TX(i), 104, `${w} g`, 's');
      });
      s += riel(K, 40, 52, 138, 6) + riel(K, 40, 52, 174, 6);
      return s + K.f(f, K.r(40, 196, 260, 32, bien ? 'bien' : 'mal', 6) + K.t(170, 217, q[0] === q[1] ? 'una sola mata no es una pareja' : `las hijas darán tomates de unos ${hijas} g`, 's'));
    },
    aviso: (v, p) => { const q = par(v); return q[0] === q[1] ? 'Para cruzar hacen falta dos matas distintas: separa las fichas.' : q.includes(p.abono) ? 'El tamaño que dio el abono no va en las semillas: las hijas de esa mata no heredan el abono que recibió su madre.' : 'Hay matas que dan tomates más grandes sin ayuda: esa diferencia sí va en los genes y pasa a las hijas.'; },
    bien: p0 => 'Solo se hereda la variación que va en los genes. Sin contar el abono, esas dos matas son las de tomates más grandes: sus hijas saldrán así.',
    lee: (v, p) => { const q = par(v); return `$\\dfrac{${p.gen[q[0]]} + ${p.gen[q[1]]}}{2} = ${(p.gen[q[0]] + p.gen[q[1]]) / 2}$ g, lo que va en los genes`; },
  });

  // La barranca: cuatro capas de roca y cuatro conchas fósiles. Lo de abajo es más antiguo; la de hoy tiene cinco vueltas.
  const FO = [['a', 230, 1], ['b', 110, 2], ['c', 290, 3], ['d', 170, 4]];
  const concha = (x, y, n) => { let s = XPK.c(x, y, 14, 'fc'); for (let i = 0; i < n; i++) s += `<circle class="xl la" cx="${XPK.n(x)}" cy="${XPK.n(y)}" r="${XPK.n(12.5 - i * 2.6)}"/>`; return s + XPK.l(x + 12, y + 2, x + 17, y + 7, 'la'); };
  XG.tacto('herencia-capas-fosiles', {
    guia: [['drag', 'Sube o baja cada concha fósil hasta la capa de roca donde debió quedar enterrada.', AHI]],
    pie: 'Sube o baja cada concha hasta su capa.', alto: () => 236,
    ini: () => ({ a: 3, b: 1, c: 4, d: 2 }),
    asas: () => FO.map(([k, x, n]) => ({ k, min: 1, max: 4, paso: 1, r: 15, cara: (px, py) => concha(x, py, n), en: v => [x, 230 - 40 * v[k]], de: (px, py) => (230 - py) / 40 })),
    ok: v => FO.every(([k, , n]) => v[k] === n),
    sol: () => Object.fromEntries(FO.map(([k, , n]) => [k, n])), texto: () => 'de abajo hacia arriba: 1, 2, 3 y 4 vueltas',
    dib(v, K, p, f) {
      let s = K.r(10, 16, 320, 34, 'fo', 0) + concha(34, 33, 5) + K.t(56, 38, 'hoy: 5 vueltas', 's', 'start');
      for (let l = 1; l <= 4; l++) s += K.r(10, 210 - 40 * l, 320, 40, l % 2 ? 'fz' : 'fc', 0) + K.t(16, 234 - 40 * l, `capa ${l}`, 's tm', 'start');
      FO.forEach(([k, x, n]) => { const y = 230 - 40 * Math.max(1, Math.min(4, v[k])); s += K.f(f, K.c(x, y, 19, ri(v[k], 1, 4) === n ? 'bien' : 'mal')) + concha(x, y, n); });
      return s + K.f(f, K.t(326, 226, 'abajo: lo más antiguo', 's tm', 'end'));
    },
    aviso: () => 'En una barranca, lo que está más abajo se depositó primero. La concha más distinta de la de hoy es la que lleva más tiempo enterrada.',
    bien: () => 'Abajo queda lo más antiguo: la concha de 1 vuelta. Hacia arriba aparecen las formas intermedias, de 2, 3 y 4 vueltas, hasta la de hoy.',
    lee: () => 'De abajo hacia arriba: 1, 2, 3 y 4 vueltas; en la superficie, 5.',
  });

  // ADN: cuatro secuencias. Menos letras distintas frente a la especie 1 = rama que se separó hace menos tiempo.
  const difs = p => p.seqs.slice(1).map(q => [...q].filter((c, i) => c !== p.seqs[0][i]).length);
  const rangos = p => { const d = difs(p); return d.map(x => 1 + d.filter(y => y < x).length); };
  const AD = [126, 152, 178];
  XG.tacto('herencia-adn-parentesco', {
    guia: [['drag', 'Desliza la ficha de cada especie hasta el momento en que su rama se separó de la especie 1.', AHI]],
    pie: 'Desliza la ficha de cada especie.', alto: () => 236,
    ini: () => ({ b: 1, c: 2, d: 1 }),
    asas: () => [0, 1, 2].map(i => ({ k: KEYS[i + 1], min: 1, max: 3, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [320 - 80 * v[KEYS[i + 1]], AD[i]], de: x => (320 - x) / 80 })),
    ok: (v, p) => rangos(p).every((r, i) => v[KEYS[i + 1]] === r),
    sol: p => Object.fromEntries(rangos(p).map((r, i) => [KEYS[i + 1], r])),
    texto: p => { const d = difs(p); return d.map((x, i) => `la especie ${i + 2} difiere en ${x} letras`).join('; '); },
    dib(v, K, p, f) {
      const d = difs(p), rg = rangos(p);
      let s = '';
      p.seqs.forEach((q, r) => {
        s += K.t(12, 30 + r * 20, `especie ${r + 1}`, 's tm', 'start');
        [...q].forEach((c, i) => { s += K.t(112 + i * 16, 30 + r * 20, c, f >= 0.5 && r && c !== p.seqs[0][i] ? 's tf' : 's'); });
        if (r) s += K.f(f, K.t(326, 30 + r * 20, d[r - 1], 's tg', 'end'));
      });
      s += K.l(60, 212, 286, 212, 'la gr') + K.t(326, 216, 'esp. 1', 's', 'end') + K.t(80, 232, 'hace mucho', 's tm') + K.t(240, 232, 'hace poco', 's tm');
      [0, 1, 2].forEach(i => {
        const x = 320 - 80 * Math.max(1, Math.min(3, v[KEYS[i + 1]]));
        s += K.t(12, AD[i] + 4, `esp. ${i + 2}`, 's tm', 'start') + riel(K, 80, 80, AD[i], 3) + K.l(x, AD[i], x, 212, 'lm d') + K.c(x, 212, 3, 'fk') + K.f(f, K.c(56, AD[i], 6, ri(v[KEYS[i + 1]], 1, 3) === rg[i] ? 'fo' : 'ff'));
      });
      return s;
    },
    aviso: () => 'Cuenta letra por letra frente a la especie 1: mientras más letras cambiaron, más tiempo llevan separadas las dos ramas.',
    bien: p0 => 'Menos letras distintas, antepasado común más reciente: la que menos difiere se separó hace poco y la que más difiere, hace mucho.',
    lee: (v, p) => difs(p).map((x, i) => `esp. ${i + 2}: ${x} letras`).join(', '),
  });

  // El porcentaje se saca con los que quedan: se dejan vivos los verdes necesarios para que los pardos sean la parte pedida.
  XG.tacto('herencia-mitad-pardos', {
    guia: [['drag', 'Desliza la ficha para dejar vivos más o menos saltamontes verdes después de la quema.', AHI]],
    pie: 'Desliza la ficha de los verdes que quedan vivos.', alto: () => 236,
    ini: p => ({ n: p.max }),
    asas: p => [stop('n', 30, 288 / p.max, 200, p.max + 1)],
    ok: (v, p) => 100 * p.vivos === p.meta * (p.vivos + v.n),
    sol: p => ({ n: p.vivos * 100 / p.meta - p.vivos }), texto: p => `${p.vivos * 100 / p.meta - p.vivos} verdes`,
    dib(v, K, p, f) {
      const n = ri(v.n, 0, p.max), pct = r1(100 * p.vivos / (p.vivos + n));
      let s = K.t(12, 20, `antes: ${p.antes} saltamontes (cada dibujo son 4)`, 's tm', 'start');
      for (let i = 0; i < p.antes / 4; i++) s += bio(30 + i * 30, 40, 0.55, 'saltamontes', i < p.pardos / 4 ? 'pardo' : 'verde');
      s += K.l(10, 60, 330, 60, 'ls') + K.t(12, 78, 'vivos después de la quema', 's tm', 'start');
      for (let i = 0; i < p.vivos; i++) s += bio(30 + i * 26, 96, 0.5, 'saltamontes', 'pardo');
      for (let i = 0; i < n; i++) s += bio(24 + (i % 12) * 26, 124 + Math.floor(i / 12) * 22, 0.5, 'saltamontes', 'verde');
      s += K.t(170, 180, `verdes vivos: ${n}`, 's ta') + K.l(30, 200, 318, 200, 'lm gr');
      return s + K.f(f, K.r(60, 214, 220, 20, pct === p.meta ? 'bien' : 'mal', 5) + K.t(170, 229, `pardos: ${p.vivos} de ${p.vivos + n} = ${pct} %`, 's'));
    },
    aviso: (v, p) => { const n = ri(v.n, 0, p.max); return `El porcentaje se saca con los que quedan vivos, no con los ${p.antes} de antes: en tu potrero los pardos son ${p.vivos} de ${p.vivos + n}.`; },
    bien: (v, p) => `Para que ${p.vivos} pardos sean el ${p.meta} %, el total debe ser ${p.vivos * 100 / p.meta}. Ningún saltamontes cambió de color: murieron más verdes.`,
    lee: (v, p) => `$\\dfrac{${p.vivos}}{${p.vivos} + ${ri(v.n, 0, p.max)}} = ${r1(100 * p.vivos / (p.vivos + ri(v.n, 0, p.max)))}\\%$`,
  });

  // En movimiento · El censo de después: se lleva la barra al porcentaje del rasgo entre los que quedaron vivos.
  XG.suelta('herencia-censo-despues', {
    guia: [['drag', 'Arrastra la barra hasta el porcentaje que tiene el rasgo entre los que quedaron y suéltala.', AHI]],
    alto: 200, ms: 1500, pie: 'Arrastra la barra del porcentaje y suéltala.',
    asa: () => ({ min: 0, max: 100, paso: 5, ini: 0, cara: XG.asa.h, en: x => [30 + 2.8 * x, 150], de: px => (px - 30) / 2.8 }),
    meta: t => 100 * t.a / (t.a + t.b),
    dib(t, x, K, p, f) {
      const m = 100 * t.a / (t.a + t.b), ok = x === m;
      let s = f >= 1 ? K.r(22, 132, 296, 56, ok ? 'bien' : 'mal', 8) : '';
      for (let i = 0; i < t.a + t.b; i++) s += K.c(93 + (i % 12) * 14, 22 + Math.floor(i / 12) * 14, 5, i < t.a ? 'fF' : 'fa');
      s += K.c(40, 92, 5, 'fF') + K.t(50, 96, t.na, 's', 'start') + K.c(190, 92, 5, 'fa') + K.t(200, 96, t.nb, 's', 'start')
        + K.r(30, 138, 280, 24, 'fc', 6) + K.r(30, 138, 2.8 * x, 24, 'ff', 6) + K.t(Math.max(46, Math.min(294, 30 + 2.8 * x)), 126, `${x} %`, 's ta');
      return s + (f > 0 ? K.r(30, 170, 2.8 * m * f, 10, 'fF', 3) : '');
    },
    falla: (t, x) => `El ${x} % de los ${t.a + t.b} que quedan serían ${r1(x * (t.a + t.b) / 100)}, y con el rasgo hay ${t.a}. Compara con el total de ahora.`,
    cuenta: t => `$${t.a} \\div ${t.a + t.b} = ${100 * t.a / (t.a + t.b)}\\%$`,
  });

  return {};
})();
;
//#archivo js/games/cn-ondas.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-ondas» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const CNOND = (() => {
  const r2 = x => Math.round(x * 100) / 100;
  const igual = (a, b) => Math.abs(a - b) < 1e-6;
  const TAU = Math.PI * 2, RAD = Math.PI / 180;
  // Una curva y = fy(x) entre x0 y x1, punto a punto.
  const curva = (K, x0, x1, fy, cls) => {
    const pts = [];
    for (let x = x0; x < x1; x += 3) pts.push([x, fy(x)]);
    pts.push([x1, fy(x1)]);
    return pts.length > 1 ? K.pl(pts, cls) : '';
  };
  // Un riel horizontal con su rótulo y el valor que armó el estudiante.
  const riel = (K, y, a, b, rot, val) => K.l(a, y, b, y, 'lm gr') + K.t(a, y - 12, rot, 's tm', 'start') + K.t(b, y - 12, val, 's ta', 'end');
  const enRiel = (a, b, mn, mx, x) => a + (x - mn) / (mx - mn) * (b - a);
  const deRiel = (a, b, mn, mx, px) => mn + (px - a) / (b - a) * (mx - mn);

  // ══ icf-cn-ondas-1 · Frecuencia y longitud ══

  // La foto de la cuerda: dos reglas. La de arriba sale de un valle y debe abarcar una longitud de onda (hasta el valle
  // siguiente, no hasta la cresta); la vertical sale de una cresta y debe marcar la amplitud (hasta el centro, no hasta el valle).
  const MC = { x0: 20, u: 25, yc: 124, q: 20, yr: 40 };
  const mcX = m => MC.x0 + m * MC.u;
  const mcCresta = p => p.v0 + p.lam * 1.5;
  XG.tacto('ondas-mide-cuerda', {
    guia: [['drag', 'Estira la regla de arriba y baja la regla vertical hasta marcar lo que pide cada una.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el extremo de cada regla.', alto: () => 218,
    ini: p => ({ e: p.v0 + 0.5, b: 0.5 }),
    asas: p => [
      { k: 'e', min: p.v0 + 0.5, max: 12, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [mcX(v.e), MC.yr], de: x => (x - MC.x0) / MC.u },
      { k: 'b', min: 0.5, max: 2 * p.amp + 0.5, paso: 0.5, inv: true, cara: XG.asa.v, en: v => [mcX(mcCresta(p)), MC.yc - p.amp * MC.q + v.b * MC.q], de: (x, y) => (y - MC.yc + p.amp * MC.q) / MC.q },
    ],
    ok: (v, p) => v.e === p.v0 + p.lam && v.b === p.amp,
    sol: p => ({ e: p.v0 + p.lam, b: p.amp }),
    texto: p => `longitud de onda ${p.lam} m y amplitud ${p.amp} m`,
    dib(v, K, p, f) {
      const yA = MC.yc - p.amp * MC.q, xc = mcX(mcCresta(p));
      let s = '';
      for (let m = 0; m <= 12; m++) s += K.l(mcX(m), 58, mcX(m), 190, 'lr') + (m % 2 ? '' : K.t(mcX(m), 206, m, 's tm'));
      for (let q = -3; q <= 3; q++) s += K.l(mcX(0), MC.yc + q * MC.q, mcX(12), MC.yc + q * MC.q, q ? 'lr' : 'lm d');
      s += K.t(mcX(12) + 4, 206, 'm', 's tm', 'start');
      s += curva(K, mcX(0), mcX(12), x => MC.yc + p.amp * MC.q * Math.cos(TAU * ((x - MC.x0) / MC.u - p.v0) / p.lam), 'la gr');
      // La regla de arriba: del valle fijo al extremo que se arrastra.
      s += K.l(mcX(p.v0), MC.yr, mcX(p.v0), MC.yc + p.amp * MC.q, 'lg d') + K.l(mcX(v.e), MC.yr, mcX(v.e), MC.yc, 'lg d')
        + K.l(mcX(p.v0), MC.yr, mcX(v.e), MC.yr, 'lg gr') + K.t(mcX(p.v0), MC.yr - 22, 'una longitud de onda', 's tg', 'start');
      // La regla vertical: de la cresta fija hacia abajo.
      s += K.l(xc, yA, xc, yA + v.b * MC.q, 'lf gr') + K.l(xc - 7, yA, xc + 7, yA, 'lf') + K.t(xc + 12, yA - 6, f > 0.5 ? `amplitud: ${p.amp} m` : 'amplitud', 's tf', 'start');
      return s + K.f(f, K.t(mcX(p.v0 + p.lam / 2), MC.yr + 16, `de valle a valle: ${p.lam} m`, 's tg'));
    },
    aviso: (v, p) => (v.e !== p.v0 + p.lam
      ? (igual(v.e - p.v0, p.lam / 2) ? 'De un valle a la cresta que sigue hay solo media onda: la longitud va hasta el punto donde la forma se repite.'
        : 'La longitud de onda va de un punto al siguiente que está igual: aquí, del valle al valle que sigue.')
      : (v.b === 2 * p.amp ? 'De la cresta al valle hay dos veces la amplitud: la amplitud se mide desde el centro.' : 'La amplitud es lo que se aparta la cuerda del centro: de la línea de equilibrio a la cresta.')),
    bien: (v, p) => `Del valle al valle siguiente hay ${p.lam} m: esa es la longitud de onda. Del centro a la cresta hay ${p.amp} m: la amplitud.`,
    lee: (v, p) => `$\\lambda = ${p.lam}\\text{ m}$`,
  });

  // La lámpara que destella: el registro de un corcho muestra n vibraciones en t segundos. Se ajusta cada cuánto destella la
  // lámpara para que alumbre una vez por vibración, con el corcho arriba: el periodo sale de contar y repartir el tiempo.
  const DC = { x0: 34, w: 276, yc: 104, a: 26, yr: 196, ra: 40, rb: 250 };
  const dcT = p => p.t / p.n;
  const dcArriba = (p, s) => igual(s / dcT(p), Math.round(s / dcT(p)));
  const dcCuenta = (v, p) => { let tot = 0, bien = 0; for (let k = 0; k * v.T <= p.t + 1e-9; k++) { tot++; if (dcArriba(p, k * v.T)) bien++; } return [tot, bien]; };
  XG.ensayo('ondas-destello-corcho', {
    guia: [['drag', 'Ajusta cada cuánto destella la lámpara y toca ▶: los destellos caen sobre el registro.', { tile: '●', slot: 'ahí' }]],
    pie: 'Ajusta el tiempo entre destellos y lanza.', alto: () => 222, ms: 2600, vive: true,
    lanza: () => [306, 196],
    ini: p => ({ T: p.max }),
    asas: p => [{ k: 'T', min: p.paso, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [enRiel(DC.ra, DC.rb, p.paso, p.max, v.T), DC.yr], de: x => deRiel(DC.ra, DC.rb, p.paso, p.max, x) }],
    logra: (v, p) => igual(v.T, dcT(p)),
    resultado(v, p) {
      const [tot, bien] = dcCuenta(v, p);
      return bien < tot ? `De ${tot} destellos, solo ${bien} alumbraron el corcho arriba.` : tot < p.n + 1 ? `Los ${tot} destellos lo alumbraron arriba, pero se saltó vibraciones.` : 'Un destello por cada vibración, siempre con el corcho arriba.';
    },
    sol: p => ({ T: dcT(p) }), texto: p => `un destello cada ${dcT(p)} s`,
    aviso: (v, p) => 'Cuenta las vibraciones completas del registro y reparte entre ellas los segundos: eso es lo que tarda una, su periodo.',
    bien: (v, p) => `Son ${p.n} vibraciones en ${p.t} s: ${r2(p.n / p.t)} cada segundo, así que cada una tarda ${dcT(p)} s. Ese es el periodo.`,
    lee: (v, p) => `$T = ${p.t} \\div ${p.n} = ${dcT(p)}\\text{ s}$`,
    dib(v, K, p, t, mem) {
      const X = s => DC.x0 + s / p.t * DC.w, alt = s => Math.cos(TAU * s / dcT(p)), ya = t > 0 ? p.t * t : 0;
      const bob = t > 0 ? alt(ya) : Math.cos((mem.reloj || 0) * 3);
      // El estanque con el corcho y la lámpara.
      let s = K.r(34, 34, 110, 26, 'ag', 4) + K.c(89, 34 - bob * 7, 7, 'fg') + K.r(196, 12, 34, 16, 'fz', 4) + K.t(213, 46, 'lámpara', 's tm');
      // El registro: altura del corcho contra el tiempo.
      s += K.r(DC.x0 - 6, DC.yc - 38, DC.w + 12, 92, 'fc', 6) + K.l(DC.x0, DC.yc, DC.x0 + DC.w, DC.yc, 'lm d');
      for (let q = 0; q <= p.t; q++) s += K.l(X(q), DC.yc + 34, X(q), DC.yc + 40, 'lm') + K.t(X(q), DC.yc + 52, q, 's tm');
      s += K.t(DC.x0 + DC.w, DC.yc - 44, 'segundos', 's tm', 'end') + curva(K, X(0), X(p.t), x => DC.yc - DC.a * alt((x - DC.x0) / DC.w * p.t), 'la gr');
      mem.rastros.forEach((r, j) => { for (let k = 0; k * r.v.T <= p.t + 1e-9; k++) s += K.c(X(k * r.v.T), DC.yc + 28 - j * 5, 2, 'fM rastro'); });
      if (t > 0) {
        let dest = false;
        for (let k = 0; k * v.T <= ya + 1e-9; k++) {
          const q = k * v.T, arr = dcArriba(p, q);
          s += K.l(X(q), DC.yc - 34, X(q), DC.yc + 30, arr ? 'lo' : 'lf') + K.c(X(q), DC.yc - DC.a * alt(q), 4, arr ? 'fo' : 'fF');
          if (ya - q < p.t * 0.04) dest = true;
        }
        s += K.l(X(ya), DC.yc - 36, X(ya), DC.yc + 32, 'lm');
        if (dest) s += K.c(213, 20, 15, 'fG') + K.l(205, 28, 110, 30, 'lg d');
      }
      return s + riel(K, DC.yr, DC.ra, DC.rb, 'un destello cada', `${r2(v.T)} s`);
    },
  });

  // La cresta que llega a la orilla: la regla deja leer la longitud de onda y el enunciado dice cuántas veces sube la boya.
  // Con eso sale la rapidez y, con la distancia, el tiempo: se programa la alarma y se lanza. La boya no viaja.
  const CO = { x0: 22, ys: 96, yr: 206, ra: 40, rb: 250 };
  const coV = p => p.lam * p.f, coT = p => p.d / coV(p);
  const coX = (p, m) => CO.x0 + m * 262 / p.d;
  XG.ensayo('ondas-cresta-orilla', {
    guia: [['drag', 'Programa la alarma con la palanca y toca ▶: las olas avanzan hasta que suene.', { tile: '●', slot: 'ahí' }]],
    pie: 'Programa la alarma y lanza las olas.', alto: () => 230, ms: 2800, vive: true,
    lanza: () => [306, 206],
    ini: p => ({ s: p.paso }),
    asas: p => [{ k: 's', min: p.paso, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [enRiel(CO.ra, CO.rb, p.paso, p.max, v.s), CO.yr], de: x => deRiel(CO.ra, CO.rb, p.paso, p.max, x) }],
    logra: (v, p) => igual(v.s, coT(p)),
    resultado: (v, p) => (v.s < coT(p) ? `Sonó la alarma y la cresta apenas iba por los ${r2(coV(p) * v.s)} m.` : igual(v.s, coT(p)) ? 'La alarma sonó justo cuando la cresta tocó la orilla.' : `La cresta había llegado ${r2(v.s - coT(p))} s antes de que sonara la alarma.`),
    sol: p => ({ s: coT(p) }), texto: p => `la alarma a los ${coT(p)} s`,
    aviso: (v, p) => 'Primero la rapidez: lo que mide cada onda por las que pasan en un segundo. Después reparte la distancia entre esa rapidez.',
    bien: (v, p) => `Cada onda mide ${p.lam} m y pasan ${p.f} por segundo: va a ${coV(p)} m/s. Los ${p.d} m los recorre en ${coT(p)} s.`,
    lee: (v, p) => `$v = ${p.lam} \\cdot ${p.f} = ${coV(p)}\\text{ m/s}$`,
    dib(v, K, p, t, mem) {
      const ya = t > 0 ? v.s * t : 0, av = coV(p) * ya, xo = coX(p, p.d), cresta = Math.min(av, p.d);
      const ola = m => CO.ys - 9 * Math.cos(TAU * (m - av) / p.lam);
      // El mar, la playa y la regla.
      let s = `<path class="xf ag" d="M${CO.x0} ${CO.ys + 60} ${Array.from({ length: 89 }, (_, i) => { const m = i / 88 * p.d; return `L${K.n(coX(p, m))} ${K.n(ola(m))}`; }).join(' ')} L${K.n(xo)} ${CO.ys + 60} Z"/>`
        + K.p([[xo, CO.ys - 10], [334, CO.ys - 22], [334, CO.ys + 60], [xo - 30, CO.ys + 60]], 'fg') + K.t(312, CO.ys - 28, 'orilla', 's tm');
      for (let m = 0; m <= p.d; m += 2) s += K.l(coX(p, m), CO.ys + 60, coX(p, m), CO.ys + (m % 4 ? 65 : 68), 'lm') + (m % 4 ? '' : K.t(coX(p, m), CO.ys + 81, m, 's tm'));
      s += K.t(coX(p, p.d) + 10, CO.ys + 81, 'm', 's tm', 'start');
      mem.rastros.forEach(r => { s += K.c(coX(p, Math.min(coV(p) * r.v.s, p.d)), CO.ys - 22, 3, 'fM rastro'); });
      // La boya sube y baja en su sitio; la cresta marcada es la que viaja.
      const by = t > 0 ? ola(0) : CO.ys - 9 * Math.cos((mem.reloj || 0) * 2.2);
      s += K.l(coX(p, 0), by, coX(p, 0), by - 20, 'lf') + K.c(coX(p, 0), by, 6, 'fF') + K.t(coX(p, 0) + 10, 52, 'boya', 's tm', 'start');
      s += K.p([[coX(p, cresta) - 6, CO.ys - 24], [coX(p, cresta) + 6, CO.ys - 24], [coX(p, cresta), CO.ys - 13]], 'fG');
      // El reloj de la alarma.
      s += K.r(230, 12, 96, 26, t >= 1 ? (igual(v.s, coT(p)) ? 'bien' : 'mal') : 'fc', 6) + K.t(278, 30, t > 0 ? `${ya.toFixed(1)} s` : 'alarma lista', 's');
      return s + riel(K, CO.yr, CO.ra, CO.rb, 'la alarma suena a los', `${r2(v.s)} s`);
    },
  });

  // La pantalla del micrófono: el eje horizontal es el tiempo. Se arma el sonido de otro pito arrastrando su primera cresta:
  // más agudo (más vibraciones en el mismo tiempo: la onda se aprieta) y más suave (menos altura). Dos mandos que no dependen.
  const PP = { x0: 36, u: 28, yc: 104, q: 22 };
  const ppX = d => PP.x0 + d * PP.u;
  XG.tacto('ondas-pito-pantalla', {
    guia: [['drag', 'Arrastra la cresta marcada: hacia los lados cambia el tono; hacia arriba o abajo, el volumen.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la cresta de tu onda.', alto: () => 212, vive: true,
    ini: p => ({ T: p.T0, A: p.A0 }),
    asas: p => [{ k: ['T', 'A'], min: [1, 0.5], max: [8, 3], paso: 0.5, cara: XG.asa.xy, en: v => [ppX(v.T), PP.yc - v.A * PP.q], de: (x, y) => [(x - PP.x0) / PP.u, (PP.yc - y) / PP.q] }],
    ok: (v, p) => igual(v.T, p.T0 / p.kf) && igual(v.A, p.A0 * p.ka),
    sol: p => ({ T: p.T0 / p.kf, A: p.A0 * p.ka }),
    texto: p => `cada vibración en ${p.T0 / p.kf} divisiones y ${p.A0 * p.ka} de alto`,
    dib(v, K, p, f, mem) {
      const pul = ((mem.reloj || 0) * 0.8) % 1;
      let s = K.r(PP.x0 - 8, 26, 10 * PP.u + 16, 156, 'fc', 8);
      for (let d = 0; d <= 10; d++) s += K.l(ppX(d), 34, ppX(d), 174, 'lr');
      for (let q = -3; q <= 3; q++) s += K.l(ppX(0), PP.yc + q * PP.q, ppX(10), PP.yc + q * PP.q, q ? 'lr' : 'lm d');
      s += K.t(ppX(10), 198, 'tiempo →', 's tm', 'end') + K.t(ppX(0), 198, 'gris: el primer pito', 's tm', 'start');
      s += curva(K, ppX(0), ppX(10), x => PP.yc - p.A0 * PP.q * Math.cos(TAU * (x - PP.x0) / PP.u / p.T0), 'lm')
        + curva(K, ppX(0), ppX(10), x => PP.yc - v.A * PP.q * Math.cos(TAU * (x - PP.x0) / PP.u / v.T), 'la gr');
      // El pito que suena (vive).
      s += K.r(8, 6, 22, 12, 'fz', 3) + [0, 1].map(i => K.arc(30, 12, 6 + ((pul + i / 2) % 1) * 12, -40, 40, 'lg')).join('');
      return s + K.f(f, K.cota(ppX(0), 22, ppX(p.T0 / p.kf), 22, '', 'tg') + K.t(ppX(p.T0 / p.kf) + 8, 20, 'una vibración del pito agudo', 's tg', 'start'));
    },
    aviso: (v, p) => (!igual(v.T, p.T0 / p.kf)
      ? (v.T > p.T0 ? 'Estiraste la onda: cada vibración tarda más, hay menos por segundo y eso suena más grave.' : v.T === p.T0 ? 'El tono quedó igual: para que sea más agudo deben caber más vibraciones en el mismo tiempo.' : 'Más agudo sí, pero no el doble: deben caber dos vibraciones tuyas donde el primer pito hace una.')
      : (v.A > p.A0 ? 'Subiste las crestas: eso es más amplitud, un sonido más fuerte, no más suave.' : 'El tono ya está. Falta el volumen: es la altura de las crestas, y debe ser la mitad de la del primer pito.')),
    bien: (v, p) => `Caben ${p.kf} vibraciones donde antes cabía una: el doble de frecuencia, más agudo. Y crestas a la mitad de altura: más suave.`,
    lee: (v, p) => `$f_2 = ${p.kf}\\,f_1$`,
  });

  // Dos cuerdas amarradas: la onda pasa de la gruesa (lenta) a la delgada (rápida). La frecuencia no cambia, así que la
  // longitud de onda crece en la misma proporción que la rapidez. Se estira la regla de la delgada hasta su longitud de onda.
  const DQ = { x0: 16, u: 17, yc: 96, a: 20, j: 6 };
  const dqX = m => DQ.x0 + m * DQ.u;
  const dqL = p => p.lam1 * p.v2 / p.v1;
  XG.tacto('ondas-dos-cuerdas', {
    guia: [['drag', 'Estira la regla de la cuerda delgada hasta que mida una longitud de onda de ese lado.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el extremo de la regla de la cuerda delgada.', alto: () => 208, vive: true,
    ini: () => ({ L: 1 }),
    asas: () => [{ k: 'L', min: 1, max: 11, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [dqX(DQ.j + v.L), 150], de: x => (x - DQ.x0) / DQ.u - DQ.j }],
    ok: (v, p) => igual(v.L, dqL(p)),
    sol: p => ({ L: dqL(p) }), texto: p => `${dqL(p)} m de longitud de onda en la delgada`,
    dib(v, K, p, f, mem) {
      const fr = p.v1 / p.lam1, tau = (mem.reloj || 0) * 0.35;
      let s = '';
      for (let m = 0; m <= 18; m++) s += K.l(dqX(m), 168, dqX(m), m % 2 ? 172 : 175, 'lm') + (m % 2 ? '' : K.t(dqX(m), 189, m, 's tm'));
      s += K.t(dqX(18) + 2, 204, 'metros', 's tm', 'end') + K.l(dqX(DQ.j), 40, dqX(DQ.j), 164, 'lm d')
        + K.t(dqX(3), 30, `gruesa: ${p.v1} m/s`, 's tm') + K.t(dqX(12), 30, `delgada: ${p.v2} m/s`, 's tm');
      s += curva(K, dqX(0), dqX(DQ.j), x => DQ.yc - DQ.a * Math.cos(TAU * (((x - DQ.x0) / DQ.u - DQ.j) / p.lam1 - fr * tau)), 'la gr')
        + curva(K, dqX(DQ.j), dqX(18), x => DQ.yc - DQ.a * Math.cos(TAU * (((x - DQ.x0) / DQ.u - DQ.j) / v.L - fr * tau)), 'la')
        + K.c(dqX(DQ.j), DQ.yc - DQ.a * Math.cos(TAU * fr * tau), 4, 'fk');
      s += K.l(dqX(DQ.j), 150, dqX(DQ.j + v.L), 150, 'lg gr') + K.l(dqX(DQ.j), 143, dqX(DQ.j), 157, 'lg') + K.t(dqX(DQ.j) - 6, 154, 'una onda', 's tg', 'end');
      return s + K.f(f, K.t(dqX(3), 52, `${r2(fr)} por segundo`, 's tg') + K.t(dqX(12), 52, `${r2(p.v2 / v.L)} por segundo`, igual(v.L, dqL(p)) ? 's to' : 's tf'));
    },
    aviso: (v, p) => (v.L <= p.lam1 ? 'Con ondas tan cortas en la cuerda rápida pasarían por segundo más de las que entrega la gruesa: la frecuencia no puede cambiar en el nudo.'
      : 'Por el nudo pasan las mismas ondas por segundo a los dos lados. Si la delgada las lleva más rápido, cada una se estira en esa misma proporción.'),
    bien: (v, p) => `La frecuencia se queda en ${r2(p.v1 / p.lam1)} por segundo. La delgada va ${r2(p.v2 / p.v1)} veces más rápido: cada onda mide ${p.lam1} × ${r2(p.v2 / p.v1)} = ${dqL(p)} m.`,
    lee: (v, p) => `$\\lambda_2 = ${p.v2} \\div ${r2(p.v1 / p.lam1)} = ${dqL(p)}\\text{ m}$`,
  });

  // El trueno: se pone la nube donde cayó el rayo; al lanzar se ve el relámpago y el trueno viaja hasta la finca con el reloj
  // corriendo. Se logra cuando tarda justo lo que se contó. Aquí no hay ida y vuelta.
  const TN = { x0: 34, w: 276 };
  const tnX = (p, m) => TN.x0 + m / p.max * TN.w;
  XG.ensayo('ondas-trueno-nube', {
    guia: [['drag', 'Lleva la nube hasta donde cayó el rayo y toca ▶: el trueno viaja hasta la finca.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve la nube y lanza el rayo.', alto: () => 216, ms: 2600,
    lanza: () => [306, 192],
    ini: p => ({ d: p.paso }),
    asas: p => [{ k: 'd', min: p.paso, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [tnX(p, v.d), 44], de: x => (x - TN.x0) / TN.w * p.max }],
    logra: (v, p) => igual(v.d, p.v * p.t),
    resultado: (v, p) => `Desde ahí el trueno tardó ${r2(v.d / p.v)} s en llegar a la finca.`,
    sol: p => ({ d: p.v * p.t }), texto: p => `el rayo cayó a ${p.v * p.t} m`,
    aviso: (v, p) => `El relámpago se ve casi al instante. El trueno recorre ${p.v} m en cada segundo de espera, y solo hace el viaje de ida.`,
    bien: (v, p) => `${p.v} m por cada segundo, durante ${p.t} s: $${p.v} \\cdot ${p.t} = ${p.v * p.t}$ m, o ${r2(p.v * p.t / 1000)} km.`,
    lee: (v, p) => `$${p.v} \\cdot ${r2(v.d / p.v)} = ${r2(v.d)}\\text{ m}$`,
    dib(v, K, p, t, mem) {
      const xn = tnX(p, v.d), ya = v.d / p.v * t, fr = tnX(p, v.d * (1 - t));
      let s = K.l(16, 150, 326, 150, 'lm') + K.p([[20, 150], [20, 132], [34, 120], [48, 132], [48, 150]], 'fz') + K.t(34, 112, 'finca', 's tm');
      for (let m = 0; m <= p.max; m += 500) s += K.l(tnX(p, m), 150, tnX(p, m), 156, 'lm') + (m % 1000 ? '' : K.t(tnX(p, m), 170, m, 's tm'));
      s += K.t(TN.x0, 186, 'metros desde la finca', 's tm', 'start');
      mem.rastros.forEach(r => { s += K.l(tnX(p, r.v.d), 142, tnX(p, r.v.d), 150, 'lm rastro') + K.t(tnX(p, r.v.d), 138, `${r2(r.v.d / p.v)} s`, 's tm rastro'); });
      s += K.c(xn - 10, 46, 10, 'fz') + K.c(xn + 2, 40, 13, 'fz') + K.c(xn + 14, 47, 9, 'fz');
      if (t > 0 && t < 0.22) s += K.pl([[xn, 56], [xn - 7, 92], [xn + 5, 96], [xn - 3, 148]], 'lg gr');
      if (t > 0 && t < 1) s += [0, 8, 16].map(q => K.arc(fr + q, 132, 18, 110, 250, 'la')).join('');
      s += K.r(160, 180, 100, 24, t >= 1 ? (igual(v.d, p.v * p.t) ? 'bien' : 'mal') : 'fc', 6) + K.t(210, 197, t > 0 ? `${ya.toFixed(1)} s` : `contaste ${p.t} s`, 's');
      return s;
    },
  });

  // En movimiento (va al gimnasio): la paleta del estanque. Se arrastra la palanca de la frecuencia y, al soltarla, la paleta
  // hace olas: deben quedar con una cresta en cada boya (una longitud de onda justa entre las dos).
  const PB = { x0: 30, u: 280 / 12, ys: 92, b0: 4 };
  const pbX = m => PB.x0 + m * PB.u;
  XG.suelta('ondas-paleta-boyas', {
    guia: [['drag', 'Lleva la palanca a las ondas por segundo que hacen falta y suéltala: la paleta hace las olas.', { tile: '●', slot: 'ahí' }]],
    alto: 212, ms: 2200, pie: 'Mueve la palanca y suéltala.',
    asa: () => ({ min: 0.5, max: 8, paso: 0.5, ini: 0.5, cara: XG.asa.h, en: x => [enRiel(40, 300, 0.5, 8, x), 194], de: px => deRiel(40, 300, 0.5, 8, px) }),
    meta: t => t.v / t.d,
    dib(t, x, K, p, f) {
      const lam = t.v / x, fin = 12 * f, b1 = PB.b0 + t.d;
      const alt = m => (m <= fin ? PB.ys - 9 * Math.cos(TAU * (m - fin) / lam) * Math.min(1, (fin - m) * 2 + 0.2) : PB.ys);
      let s = `<path class="xf ag" d="M${PB.x0} ${PB.ys + 46} ${Array.from({ length: 113 }, (_, i) => `L${K.n(pbX(i * 12 / 112))} ${K.n(alt(i * 12 / 112))}`).join(' ')} L${pbX(12)} ${PB.ys + 46} Z"/>`
        + K.r(PB.x0 - 8, PB.ys - 30 + Math.sin(f * 40) * 4, 6, 50, 'fz', 2);
      [PB.b0, b1].forEach(m => { const y = alt(m); s += K.l(pbX(m), y, pbX(m), y - 18, 'lf') + K.c(pbX(m), y, 5, 'fF'); });
      s += K.cota(pbX(PB.b0), PB.ys + 58, pbX(b1), PB.ys + 58, `${t.d} m`) + K.r(214, 10, 112, 24, 'fc', 6) + K.t(270, 27, `el agua: ${t.v} m/s`, 's');
      if (f >= 1) s += K.r(14, 10, 150, 24, x === t.v / t.d ? 'bien' : 'mal', 6) + K.t(89, 27, `cada onda: ${r2(lam)} m`, 's');
      return s + riel(K, 194, 40, 300, 'ondas por segundo', `${x} Hz`);
    },
    falla: (t, x) => (x > t.v / t.d ? 'Con tantas ondas por segundo quedaron más cortas que la separación de las boyas.' : 'Con tan pocas ondas por segundo quedaron más largas que la separación de las boyas.'),
    cuenta: t => `$${t.v} \\div ${t.d} = ${r2(t.v / t.d)}\\text{ Hz}$`,
  });

  // ══ icf-cn-ondas-2 · Reflexión y refracción ══

  // El láser y el espejo del piso: se elige el punto del espejo al que apunta el láser; al lanzar, el rayo rebota con el mismo
  // ángulo. Como sale con la misma inclinación con que llega, lo que avanza antes y después va como las alturas.
  const LE = { x0: 30, u: 25, ym: 172, q: 20 };
  const leX = u => LE.x0 + u * LE.u, leY = h => LE.ym - h * LE.q;
  const leSol = p => p.xl + (p.xt - p.xl) * p.hl / (p.hl + p.ht);
  const leAlto = (v, p) => (v.x - p.xl < 1e-9 ? 99 : (p.xt - v.x) * p.hl / (v.x - p.xl));
  XG.ensayo('ondas-laser-espejo', {
    guia: [['drag', 'Lleva la mira a un punto del espejo y toca ▶: el láser dispara y rebota.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve la mira por el espejo y dispara.', alto: () => 204, ms: 2000,
    lanza: () => [306, 28],
    ini: p => ({ x: p.xl }),
    asas: p => [{ k: 'x', min: p.xl, max: p.xt, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [leX(v.x), LE.ym], de: x => (x - LE.x0) / LE.u }],
    logra: (v, p) => igual(v.x, leSol(p)),
    resultado: (v, p) => (v.x - p.xl < 1e-9 ? 'El rayo bajó derecho por la normal y rebotó de vuelta al láser.' : igual(v.x, leSol(p)) ? 'El rebote dio en el centro del blanco.' : `El rebote pasó ${leAlto(v, p) > p.ht ? 'por encima' : 'por debajo'} del blanco.`),
    sol: p => ({ x: leSol(p) }), texto: p => `apuntar a ${r2(leSol(p) - p.xl)} cuadros del pie del láser`,
    aviso: (v, p) => 'El rayo sale con el mismo ángulo con que llega, medido desde la normal: baja y sube con la misma inclinación.',
    bien: (v, p) => `Misma inclinación al bajar y al subir: baja ${p.hl} cuadros avanzando ${r2(leSol(p) - p.xl)} y sube ${p.ht} avanzando ${r2(p.xt - leSol(p))}. Los dos ángulos son iguales.`,
    lee: () => '$\\text{ángulo que llega} = \\text{ángulo que sale}$',
    dib(v, K, p, t, mem) {
      const P = [leX(v.x), LE.ym], Lz = [leX(p.xl), leY(p.hl)], h = leAlto(v, p), tope = 7.4;
      const fin = h > tope ? [leX(v.x - p.xl < 1e-9 ? v.x : v.x + tope * (v.x - p.xl) / p.hl), leY(tope)] : [leX(p.xt), leY(h)];
      let s = '';
      for (let u = 0; u <= 11; u++) s += K.l(leX(u), leY(7.4), leX(u), LE.ym, 'lr');
      for (let q = 1; q <= 7; q++) s += K.l(leX(0), leY(q), leX(11), leY(q), 'lr');
      s += K.r(leX(0), LE.ym, 11 * LE.u, 7, 'fz', 2) + K.t(leX(0), LE.ym + 24, 'espejo', 's tm', 'start') + K.l(leX(p.xt), leY(7.4), leX(p.xt), LE.ym, 'lm gr')
        + K.c(leX(p.xt), leY(p.ht), 9, 'fn') + K.c(leX(p.xt), leY(p.ht), 4, 'fF') + K.r(Lz[0] - 14, Lz[1] - 7, 24, 14, 'fz', 3) + K.t(Lz[0] - 2, Lz[1] - 13, 'láser', 's tm');
      mem.rastros.forEach(r => { s += K.c(leX(r.v.x), LE.ym - 3, 3, 'fM rastro'); });
      if (t <= 0) return s + K.l(Lz[0], Lz[1], Lz[0] + (P[0] - Lz[0]) * 0.18, Lz[1] + (P[1] - Lz[1]) * 0.18, 'lf d');
      const a = Math.min(1, t * 2), b = Math.max(0, t * 2 - 1);
      s += K.l(Lz[0], Lz[1], Lz[0] + (P[0] - Lz[0]) * a, Lz[1] + (P[1] - Lz[1]) * a, 'lf gr');
      if (b > 0) s += K.l(P[0], P[1], P[0] + (fin[0] - P[0]) * b, P[1] + (fin[1] - P[1]) * b, 'lf gr') + K.l(P[0], P[1], P[0], P[1] - 70, 'lm d');
      if (t >= 1 && v.x - p.xl > 1e-9) s += K.ang(P, [P[0], P[1] - 50], Lz, 26, '', 'fg') + K.ang(P, [P[0], P[1] - 50], fin, 26, '', 'fg');
      return s;
    },
  });

  // El cañón de los dos ecos: Lía grita entre dos paredes y oye dos ecos. Cada uno hizo ida y vuelta: con cada tiempo sale la
  // distancia a una pared. Se la para donde gritó y se lanza el grito; los relojes marcan cuándo vuelve cada eco.
  const EC = { x0: 30, w: 280, ys: 140 };
  const ecX = (p, m) => EC.x0 + m / p.w * EC.w;
  const ecT = (v, p) => [2 * v.d / p.v, 2 * (p.w - v.d) / p.v];
  XG.ensayo('ondas-eco-canon', {
    guia: [['drag', 'Para a Lía en el sitio desde donde gritó y toca ▶: el grito va a las dos paredes y vuelve.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve a Lía y lanza el grito.', alto: () => 216, ms: 3000,
    lanza: () => [170, 194],
    ini: p => ({ d: p.ini }),
    asas: p => [{ k: 'd', min: p.paso, max: p.w - p.paso, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [ecX(p, v.d), EC.ys], de: x => (x - EC.x0) / EC.w * p.w }],
    logra(v, p) { const [a, b] = ecT(v, p); return (igual(a, p.t1) && igual(b, p.t2)) || (igual(a, p.t2) && igual(b, p.t1)); },
    resultado(v, p) { const [a, b] = ecT(v, p).sort((x, y) => x - y); return igual(a, b) ? `Los dos ecos volvieron juntos, a los ${r2(a)} s.` : `Oyó un eco a los ${r2(a)} s y el otro a los ${r2(b)} s.`; },
    sol: p => ({ d: p.v * p.t1 / 2 }), texto: p => `a ${p.v * p.t1 / 2} m de una pared y ${p.v * p.t2 / 2} m de la otra`,
    aviso: (v, p) => 'Cada eco hizo dos viajes, de ida y de vuelta: la pared queda a la mitad de lo que el sonido recorrió en ese tiempo.',
    bien: (v, p) => `En ${p.t1} s el sonido recorre ${p.v * p.t1} m: la pared cercana está a ${p.v * p.t1 / 2} m. En ${p.t2} s, ${p.v * p.t2} m: la otra, a ${p.v * p.t2 / 2} m.`,
    lee: (v, p) => `$${p.v} \\cdot ${p.t1} \\div 2 = ${p.v * p.t1 / 2}\\text{ m}$`,
    dib(v, K, p, t, mem) {
      const [ta, tb] = ecT(v, p), tm = Math.max(ta, tb), ya = tm * t, xl = ecX(p, v.d);
      let s = K.r(8, 40, 22, 116, 'fz', 3) + K.r(310, 40, 22, 116, 'fz', 3) + K.l(30, 156, 310, 156, 'lm');
      for (let m = 0; m <= p.w; m += 50) s += K.l(ecX(p, m), 156, ecX(p, m), m % 100 ? 160 : 163, 'lm') + (m % 200 ? '' : K.t(ecX(p, m), 176, m, 's tm'));
      s += K.t(170, 22, `${p.w} m de ancho`, 's tm');
      mem.rastros.forEach(r => { s += K.l(ecX(p, r.v.d), 150, ecX(p, r.v.d), 156, 'lm rastro'); });
      s += K.c(xl, EC.ys - 34, 6, 'fg') + K.l(xl, EC.ys - 28, xl, EC.ys - 8, 'la gr');
      // Los dos frentes del grito: van a su pared y vuelven.
      [[v.d, -1, ta], [p.w - v.d, 1, tb]].forEach(([dist, dir, tt], i) => {
        const rec = p.v * ya, pos = rec <= dist ? rec : Math.max(0, 2 * dist - rec), llego = t > 0 && ya >= tt - 1e-9, vuelve = rec > dist;
        if (t > 0 && !llego) s += K.arc(xl + dir * pos, EC.ys - 34, 14, vuelve === (dir < 0) ? -55 : 125, vuelve === (dir < 0) ? 55 : 235, vuelve ? 'lg' : 'la');
        s += K.r(i ? 232 : 30, 8, 78, 20, llego && t >= 1 ? 'fg' : 'fc', 5) + K.t(i ? 271 : 69, 22, llego ? `eco: ${r2(tt)} s` : t > 0 ? `${ya.toFixed(1)} s` : 'eco: ?', 's');
      });
      return s;
    },
  });

  // Tres rayos mal dibujados: del aire al agua inclinado (debe acercarse a la normal), del agua al aire inclinado (debe
  // alejarse) y de frente (no se desvía). Importa hacia dónde se dobla, no el ángulo exacto; al comprobar sale el rayo de verdad.
  const TR = { cx: [58, 170, 282], y: 100, r: 48, n: 1.33 };
  const trInc = p => [p.a, p.b, 0];
  const trEn = (k, a) => [TR.cx[k] + TR.r * Math.sin(a * RAD), TR.y + (k === 1 ? -1 : 1) * TR.r * Math.cos(a * RAD)];
  const trReal = p => [Math.asin(Math.sin(p.a * RAD) / TR.n) / RAD, Math.asin(Math.min(1, Math.sin(p.b * RAD) * TR.n)) / RAD, 0];
  const trBien = (v, p) => [v.a0 > 0 && v.a0 < p.a, v.a1 > p.b, v.a2 === 0];
  XG.tacto('ondas-tres-rayos', {
    guia: [['drag', 'Arrastra la punta de cada rayo que ya cruzó la superficie hasta dejarlo como debe seguir.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la punta de los tres rayos.', alto: () => 204,
    ini: p => ({ a0: p.a, a1: p.b, a2: 20 }),
    asas: () => [0, 1, 2].map(k => ({ k: `a${k}`, min: 0, max: 80, paso: 10, teclaH: true, cara: XG.asa.punto, r: 10, en: v => trEn(k, v[`a${k}`]), de: (x, y) => Math.atan2(x - TR.cx[k], k === 1 ? TR.y - y : y - TR.y) / RAD })),
    ok: (v, p) => trBien(v, p).every(Boolean),
    sol: p => { const r = trReal(p); return { a0: Math.round(r[0] / 10) * 10, a1: Math.round(r[1] / 10) * 10, a2: 0 }; },
    texto: () => 'al agua se acerca a la normal, al aire se aleja y de frente sigue derecho',
    dib(v, K, p, f) {
      const inc = trInc(p), real = trReal(p), ok = trBien(v, p);
      let s = K.r(6, TR.y, 328, 78, 'ag', 0) + K.l(6, TR.y, 334, TR.y, 'la') + K.t(12, TR.y - 8, 'aire', 's tm', 'start') + K.t(12, TR.y + 70, 'agua', 's tm', 'start');
      ['aire → agua', 'agua → aire', 'de frente'].forEach((rot, k) => {
        const cx = TR.cx[k], arriba = k !== 1, a0 = inc[k] * RAD, e = trEn(k, v[`a${k}`]);
        s += K.t(cx, 20, rot, 's') + K.l(cx, TR.y - 62, cx, TR.y + 62, 'lm d');
        // El rayo que llega (fijo) y el que sigue (se arrastra).
        s += K.ar(cx - 58 * Math.sin(a0), TR.y + (arriba ? -1 : 1) * 58 * Math.cos(a0), cx, TR.y, 'lg gr') + K.l(cx, TR.y, e[0], e[1], 'lg gr');
        if (f) { const q = trEn(k, real[k]); s += K.f(f, K.l(cx, TR.y, cx + (q[0] - cx) * 1.25, TR.y + (q[1] - TR.y) * 1.25, `${ok[k] ? 'lo' : 'lf'} d`) + K.t(cx, 194, ['se acerca', 'se aleja', 'no se desvía'][k], ok[k] ? 's to' : 's tf')); }
      });
      return s;
    },
    aviso(v, p) {
      const ok = trBien(v, p);
      return !ok[0] ? (v.a0 === 0 ? 'Del aire al agua, inclinado: se acerca a la normal, pero no queda encima de ella.' : 'Del aire al agua la luz va más despacio: el rayo no sigue derecho ni se abre, se acerca a la normal.')
        : !ok[1] ? 'Del agua al aire la luz va más rápido: al salir, el rayo se aleja de la normal.' : 'El rayo que llega de frente, sobre la normal, cambia de rapidez pero no tiene hacia dónde girar: sigue derecho.';
    },
    bien: () => 'Más despacio, se acerca a la normal; más rápido, se aleja; y de frente no se desvía. La línea punteada es el rayo real en el agua.',
    lee: () => '$\\text{más lento} \\Rightarrow \\text{más cerca de la normal}$',
  });

  // El arpón y el pez: se ve la imagen del pez (más arriba de donde está). El arpón viaja recto, la luz no: se arrastra la mira
  // por el fondo hasta donde está de verdad. La corrida solo dice si cayó antes o después; el pez real aparece al acertar.
  const AP = { x0: 24, u: 26, ys: 70, q: 22, n: 1.33 };
  const apX = u => AP.x0 + u * AP.u, apY = d => AP.ys + d * AP.q;
  const apSale = p => {   // punto de la superficie por donde sale la luz que va del pez al ojo
    let a = p.ex, b = p.fx;
    for (let i = 0; i < 40; i++) { const m = (a + b) / 2, s1 = (m - p.ex) / Math.hypot(m - p.ex, p.eh), s2 = (p.fx - m) / Math.hypot(p.fx - m, p.D); if (s1 > AP.n * s2) b = m; else a = m; }
    return (a + b) / 2;
  };
  const apImagen = p => { const sx = apSale(p); return (p.fx - sx) * p.eh / (sx - p.ex); };   // profundidad a la que se ve
  const pez = (K, x, y, cls) => `<ellipse class="xf ${cls}" cx="${K.n(x)}" cy="${K.n(y)}" rx="13" ry="6"/>` + K.p([[x + 11, y], [x + 20, y - 6], [x + 20, y + 6]], cls);
  XG.ensayo('ondas-arpon-pez', {
    guia: [['drag', 'Arrastra la mira por el fondo hasta donde está de verdad el pez y toca ▶ para lanzar el arpón.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve la mira por el fondo y lanza el arpón.', alto: () => 196, ms: 1800, vive: true,
    lanza: () => [306, 28],
    ini: () => ({ x: 2 }),
    asas: () => [{ k: 'x', min: 2, max: 11, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [apX(v.x), 158], de: x => (x - AP.x0) / AP.u }],
    logra: (v, p) => igual(v.x, p.fx),
    resultado: (v, p) => (igual(v.x, p.fx) ? 'El arpón llegó justo al pez.' : v.x > p.fx ? 'El arpón se clavó en el fondo más allá del pez.' : 'El arpón se clavó en el fondo antes de llegar al pez.'),
    sol: p => ({ x: p.fx }), texto: () => 'en el fondo, justo debajo de donde se ve el pez',
    aviso: () => 'La luz del pez se aleja de la normal al salir del agua, y el ojo la cree recta: por eso lo ve más arriba de donde está, no corrido hacia un lado.',
    bien: () => 'El pez está en el fondo, debajo de su imagen. Apuntar siguiendo la mirada en línea recta manda el arpón más lejos: la luz se quebró, el arpón no.',
    lee: () => '$\\text{la imagen se ve más arriba que el objeto}$',
    dib(v, K, p, t, mem) {
      const sx = apSale(p), di = apImagen(p), E = [apX(p.ex), AP.ys - p.eh * AP.q], F = [apX(p.fx), apY(p.D) - 7], M = [apX(v.x), apY(p.D)];
      const ola = Math.sin((mem.reloj || 0) * 2) * 1.5;
      let s = K.r(40, AP.ys, 290, p.D * AP.q, 'ag', 0) + K.l(40, AP.ys, 330, AP.ys, 'la') + K.r(40, apY(p.D), 290, 8, 'fz', 2)
        + K.p([[6, AP.ys - 6], [46, AP.ys - 6], [40, apY(p.D) + 8], [6, apY(p.D) + 8]], 'fg');
      for (let u = 2; u <= 11; u++) s += K.l(apX(u), apY(p.D) + 8, apX(u), apY(p.D) + 13, 'lm');
      // El ojo, la línea de la mirada y la imagen del pez.
      s += K.l(E[0] - 3, E[1] + 7, E[0] - 3, AP.ys - 6, 'la gr') + K.c(E[0], E[1], 7, 'fc') + K.c(E[0] + 2, E[1], 3, 'fk') + K.l(E[0], E[1], apX(p.fx), apY(di), 'lm d')
        + pez(K, apX(p.fx) + ola, apY(di), 'fa d') + K.t(apX(p.fx) + 26, apY(di) - 8, 'así se ve', 's tm', 'start');
      mem.rastros.forEach(r => { s += K.l(apX(r.v.x) - 4, apY(p.D) - 4, apX(r.v.x) + 4, apY(p.D) + 4, 'lm rastro') + K.l(apX(r.v.x) - 4, apY(p.D) + 4, apX(r.v.x) + 4, apY(p.D) - 4, 'lm rastro'); });
      if (t <= 0) return s + K.l(E[0], E[1] + 8, E[0] + (M[0] - E[0]) * 0.2, E[1] + 8 + (M[1] - E[1] - 8) * 0.2, 'lf');
      s += K.l(E[0], E[1] + 8, E[0] + (M[0] - E[0]) * t, E[1] + 8 + (M[1] - E[1] - 8) * t, 'lf gr');
      if (t >= 1 && igual(v.x, p.fx)) s += pez(K, F[0], F[1], 'fG') + K.pl([F, [apX(sx), AP.ys], E], 'lg') + K.l(apX(sx), AP.ys - 26, apX(sx), AP.ys + 26, 'lm d');
      return s;
    },
  });

  // El prisma: entra luz blanca y salen los colores. Se lleva cada color a su lugar de la pantalla: todos se desvían, el rojo
  // el que menos y el violeta el que más. No importa la separación exacta: importa el orden.
  const PR = { ys: 44, q: 32 };
  const prY = k => PR.ys + k * PR.q;
  const PRC = [['r', 'rojo', 'lf', 'ff', 258], ['g', 'verde', 'lo', 'fo', 286], ['v', 'viol.', 'la', 'fv', 316]];
  XG.tacto('ondas-prisma-pantalla', {
    guia: [['drag', 'Sube o baja cada color por la pantalla hasta el lugar donde cae al salir del prisma.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra cada color por la pantalla.', alto: () => 204,
    ini: () => ({ r: 0, g: 0, v: 0 }),
    asas: () => PRC.map(([k, , , , x]) => ({ k, min: 0, max: 4, paso: 1, inv: true, cara: XG.asa.v, en: v => [x, prY(v[k])], de: (px, y) => (y - PR.ys) / PR.q })),
    ok: v => v.r > 0 && v.r < v.g && v.g < v.v,
    sol: () => ({ r: 1, g: 2, v: 3 }), texto: () => 'todos se desvían: el rojo menos, el verde en medio y el violeta más',
    dib(v, K, p, f) {
      const S = [150, 96];
      let s = K.r(246, 26, 84, 164, 'fc', 6) + K.t(288, 20, 'pantalla', 's tm') + K.l(246, PR.ys, 330, PR.ys, 'lm d') + K.t(240, PR.ys + 4, 'sin desviar', 's tm', 'end');
      s += K.p([[112, 120], [164, 120], [138, 66]], 'fa') + K.t(138, 138, 'prisma', 's tm') + K.ar(14, 124, 124, 98, 'lm gr') + K.t(20, 146, 'luz blanca', 's tm', 'start') + K.l(124, 98, S[0], S[1], 'lm');
      PRC.forEach(([k, nom, li, fi, x]) => { s += K.l(S[0], S[1], x, prY(v[k]), li) + K.t(x, 200, nom, 's tm'); });
      return s + K.f(f, K.t(240, prY(1) + 4, 'menos desvío', 's tm', 'end') + K.t(240, prY(4) + 4, 'más desvío', 's tm', 'end'));
    },
    aviso: v => ([v.r, v.g, v.v].includes(0) ? 'Ningún color sigue derecho: al entrar y al salir del vidrio todos cambian de rapidez y se doblan.'
      : v.r === v.g || v.g === v.v || v.r === v.v ? 'Cada color se refracta un poco distinto: por eso no pueden caer dos en el mismo punto.' : 'Se separan, pero en otro orden: el rojo es el que menos se desvía y el violeta, el que más.'),
    bien: () => 'Los colores ya venían mezclados en la luz blanca. El vidrio los dobla a todos, cada uno distinto: el rojo menos y el violeta más.',
    lee: () => '$\\text{rojo} < \\text{verde} < \\text{violeta}$',
  });

  // Gira el espejo: entra un rayo de sol y hay que mandarlo a la mata. Se gira el espejo arrastrando la punta de su normal;
  // el reflejo solo se ve al comprobar. La normal tiene que quedar a mitad de camino entre el rayo y la mata.
  const GE = { m: [170, 138], r: 62 };
  const geFin = (K, g) => {   // hasta dónde llega el reflejo sin salirse del lienzo
    const dx = Math.cos(g * RAD), dy = -Math.sin(g * RAD);
    let L = 150;
    if (dx > 1e-6) L = Math.min(L, (326 - GE.m[0]) / dx); if (dx < -1e-6) L = Math.min(L, (14 - GE.m[0]) / dx);
    if (dy > 1e-6) L = Math.min(L, (196 - GE.m[1]) / dy); if (dy < -1e-6) L = Math.min(L, (14 - GE.m[1]) / dy);
    return [GE.m[0] + dx * L, GE.m[1] + dy * L];
  };
  XG.tacto('ondas-gira-espejo', {
    guia: [['turn', 'Gira el espejo arrastrando la punta de su normal, la línea punteada que sale de él.', {}]],
    pie: 'Gira el espejo arrastrando la punta de la normal.', alto: () => 208, vive: true,
    ini: () => ({ n: 90 }),
    asas: () => [{ k: 'n', min: 10, max: 170, paso: 5, cara: XG.asa.punto, en: v => XPK.at(GE.m[0], GE.m[1], GE.r, v.n), de: (x, y) => Math.atan2(GE.m[1] - y, x - GE.m[0]) / RAD }],
    ok: (v, p) => igual(2 * v.n, p.sol + p.mata),
    sol: p => ({ n: (p.sol + p.mata) / 2 }), texto: p => `la normal a ${(p.sol - p.mata) / 2}° del rayo y de la mata`,
    dib(v, K, p, f, mem) {
      const [mx, my] = GE.m, sol = K.at(mx, my, 128, p.sol), mata = K.at(mx, my, 132, p.mata), a = K.at(mx, my, 38, v.n + 90), b = K.at(mx, my, 38, v.n - 90), nt = K.at(mx, my, GE.r, v.n);
      const ref = geFin(K, 2 * v.n - p.sol), brillo = 9 + Math.sin((mem.reloj || 0) * 2) * 1.5;
      let s = K.c(sol[0], sol[1] - 4, brillo, 'fG') + K.ar(sol[0], sol[1], mx, my, 'lg gr')
        + K.r(mata[0] - 9, mata[1] + 4, 18, 14, 'fz', 2) + K.c(mata[0] - 6, mata[1] - 4, 7, 'fo') + K.c(mata[0] + 6, mata[1] - 5, 7, 'fo') + K.c(mata[0], mata[1] - 12, 7, 'fo') + K.t(mata[0], mata[1] + 34, 'mata', 's tm');
      s += K.l(a[0], a[1], b[0], b[1], 'la gr') + K.l(mx, my, nt[0], nt[1], 'lm d') + K.t(mx, my + 54, 'espejo', 's tm');
      if (f) s += K.l(mx, my, mx + (ref[0] - mx) * f, my + (ref[1] - my) * f, 'lg gr') + K.f(f, K.ang(GE.m, nt, sol, 30, '', 'fg') + K.ang(GE.m, nt, ref, 30, '', 'fg'));
      return s;
    },
    aviso: () => 'El reflejo sale al otro lado de la normal con el mismo ángulo con que llega el sol: la normal debe quedar a mitad de camino entre el rayo y la mata.',
    bien: (v, p) => `Entre el rayo y la mata hay ${p.sol - p.mata}°. La normal quedó en la mitad: ${(p.sol - p.mata) / 2}° llega y ${(p.sol - p.mata) / 2}° sale.`,
    lee: (v, p) => `$${p.sol - p.mata}° \\div 2 = ${(p.sol - p.mata) / 2}°$`,
  });

  // En movimiento (va al gimnasio): la sonda. Se arrastra el obstáculo hasta la distancia a la que debe estar para que el eco
  // tarde lo que marcó el aparato; al soltarlo, el pulso va y vuelve con el reloj corriendo.
  const SF = { x: 110, y0: 44, h: 146 };
  const sfMeta = t => Math.round(t.v * t.t / 2 * 100) / 100;
  XG.suelta('ondas-sonda-fondo', {
    guia: [['drag', 'Lleva la marca hasta la distancia que debe haber y suéltala: el pulso va, rebota y vuelve.', { tile: '●', slot: 'ahí' }]],
    alto: 214, ms: 2000, pie: 'Baja la marca y suéltala.',
    asa: t => ({ min: 0, max: t.max, paso: t.paso, ini: 0, cara: XG.asa.v, en: x => [SF.x, SF.y0 + x / t.max * SF.h], de: (px, py) => (py - SF.y0) / SF.h * t.max }),
    meta: t => sfMeta(t),
    dib(t, x, K, p, f) {
      const yb = SF.y0 + x / t.max * SF.h, ida = Math.min(1, f * 2), vue = Math.max(0, f * 2 - 1), yp = f < 0.5 ? SF.y0 + (yb - SF.y0) * ida : yb - (yb - SF.y0) * vue, eco = 2 * x / t.v;
      let s = K.r(40, SF.y0, 150, SF.h + 14, t.agua ? 'ag' : 'fn', 4) + K.r(SF.x - 22, SF.y0 - 16, 44, 16, 'fz', 4) + K.t(SF.x, SF.y0 - 22, t.quien, 's tm');
      for (let i = 0; i <= 4; i++) s += K.l(34, SF.y0 + i / 4 * SF.h, 40, SF.y0 + i / 4 * SF.h, 'lm') + K.t(30, SF.y0 + i / 4 * SF.h + 4, r2(t.max * i / 4), 's tm', 'end');
      s += K.t(6, SF.y0 - 22, 'm', 's tm', 'start') + K.l(SF.x - 50, yb, SF.x + 50, yb, 'lf gr') + K.t(SF.x + 56, yb + 4, t.que, 's tm', 'start');
      if (f > 0 && f < 1) s += K.arc(SF.x, yp, 12, f < 0.5 ? 200 : 20, f < 0.5 ? 340 : 160, 'la gr');
      s += K.r(206, 24, 124, 62, 'fc', 6) + K.t(268, 42, `sonido: ${t.v} m/s`, 's tm') + K.t(268, 60, `el eco volvió en ${t.t} s`, 's tg');
      if (f > 0) s += K.r(206, 96, 124, 26, f >= 1 ? (x === sfMeta(t) ? 'bien' : 'mal') : 'fc', 6) + K.t(268, 114, `tu eco: ${r2(eco * f)} s`, 's');
      return s;
    },
    falla: (t, x) => (igual(x, t.v * t.t) ? 'Esa es toda la distancia que recorrió el sonido, y fue de ida y vuelta.' : x > sfMeta(t) ? 'Desde tan lejos el eco tardaría más de lo que marcó el aparato.' : 'Desde tan cerca el eco volvería antes de lo que marcó el aparato.'),
    cuenta: t => `$${t.v} \\cdot ${t.t} \\div 2 = ${sfMeta(t)}\\text{ m}$`,
  });

  return {};
})();
;
//#archivo js/games/cn-electrico.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-electrico» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const CNELEC = (() => {
  const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100;
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const ent = (x, a, b) => lim(Math.round(x), a, b);
  const igual = (a, b) => Math.abs(a - b) < 1e-9;
  const suave = t => t * t * (3 - 2 * t);
  const ARR = { tile: '●', slot: 'ahí' };
  // Piezas de circuito: la pila (dos placas), el bombillo (con brillo de 0 a 1) y el casquillo vacío.
  const pila = (K, x, y) => K.l(x - 11, y - 5, x + 11, y - 5, 'la gr') + K.l(x - 6, y + 5, x + 6, y + 5, 'la') + K.t(x - 18, y - 2, '+', 's tm');
  const foco = (K, x, y, b, r = 10) => (b > 0.05 ? K.c(x, y, r + 3 + 4 * b, 'fg sn') + K.c(x, y, r, 'fG') : K.c(x, y, r, 'fz')) + K.l(x - 4, y + 3, x, y - 4, 'lm') + K.l(x, y - 4, x + 4, y + 3, 'lm');
  const casquillo = (K, x, y) => K.c(x, y, 10, 'fn d') + K.l(x - 5, y - 5, x + 5, y + 5, 'lm') + K.l(x - 5, y + 5, x + 5, y - 5, 'lm');

  // ══ icf-cn-electrico-1 · Circuitos ══

  // Las pilas en fila: una resistencia conocida debe llevar una corriente exacta. Se apilan pilas de 1.5 V. El amperímetro está
  // tapado hasta comprobar.
  const PO = { x: 60, y0: 196, u: 18 };
  const poI = (v, p) => v.n * p.e / p.R;
  XG.tacto('electrico-pilas-ohm', {
    guia: [['drag', 'Sube la punta de la fila de pilas hasta tener las que dan la corriente pedida.', ARR]],
    pie: 'Arrastra la punta de la fila de pilas.', alto: () => 232, ms: 1400,
    ini: () => ({ n: 1 }),
    asas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, cara: XG.asa.v, en: v => [PO.x, PO.y0 - 4 - v.n * PO.u], de: (x, y) => (PO.y0 - 4 - y) / PO.u }],
    ok: (v, p) => igual(poI(v, p), p.I),
    sol: p => ({ n: Math.round(p.I * p.R / p.e) }),
    texto: p => `${Math.round(p.I * p.R / p.e)} pilas: ${r1(p.I * p.R)} V`,
    dib(v, K, p, f) {
      const n = ent(v.n, 1, p.max), top = PO.y0 - v.n * PO.u, I = poI(v, p), bien = igual(I, p.I);
      let s = K.pl([[PO.x, top], [PO.x, 24], [250, 24], [250, 60]], 'lm') + K.pl([[250, 110], [250, 140]], 'lm') + K.pl([[250, 176], [250, 214], [PO.x, 214], [PO.x, PO.y0]], 'lm');
      for (let i = 0; i < n; i++) { const y = PO.y0 - (i + 1) * PO.u; s += K.r(PO.x - 15, y + 1, 30, PO.u - 2, 'fz', 3) + K.r(PO.x - 5, y - 1, 10, 3, 'fk', 1); }
      s += K.t(84, 196, `cada pila: ${p.e} V`, 's tm', 'start') + K.t(84, 112, `${n} ${n === 1 ? 'pila' : 'pilas'}`, 's ta', 'start');
      s += K.r(230, 60, 40, 50, 'fg', 4) + K.t(250, 90, `${p.R} Ω`, 's') + K.t(224, 82, 'resistencia', 's tm', 'end') + K.t(224, 96, 'de la incubadora', 's tm', 'end');
      s += K.c(250, 158, 18, 'fc') + K.t(250, 163, f ? 'A' : '?', 's') + K.t(224, 140, `debe marcar ${p.I} A`, 's tg', 'end');
      if (f) s += K.f(f, K.t(84, 128, `${r1(n * p.e)} V`, 's', 'start') + K.t(224, 162, `marca ${r2(I)} A`, `s ${bien ? 'to' : 'tf'}`, 'end'));
      return s;
    },
    aviso: (v, p) => (igual(v.n, p.R / p.I) ? 'Dividiste la resistencia entre la corriente. El voltaje que empuja esa corriente es al revés: corriente por resistencia.'
      : poI(v, p) < p.I ? 'Con ese voltaje pasa menos corriente de la que pide la incubadora: hace falta más empuje. Halla el voltaje con corriente por resistencia.'
        : 'Con ese voltaje pasa más corriente de la pedida y la resistencia se recalienta. Halla el voltaje justo: corriente por resistencia.'),
    bien: (v, p) => `Hacen falta ${p.I} × ${p.R} = ${r1(p.I * p.R)} V. Cada pila da ${p.e} V: ${r1(p.I * p.R)} ÷ ${p.e} = ${Math.round(p.I * p.R / p.e)} pilas en fila.`,
    lee: (v, p) => `$${p.I} \\times ${p.R} = ${r1(p.I * p.R)}\\text{ V}$`,
  });

  // El alambre: debe llegar hasta el bombillo y resistir justo lo pedido. Se estira (más resistencia) y se engruesa (menos).
  const AL = { x0: 30, u: 34, y: 84, cy: 186 };
  const alR = (v, p) => p.ro * v.L / v.A;
  XG.tacto('electrico-alambre-justo', {
    guia: [['drag', 'Estira la punta del alambre y cambia su grosor en el corte de abajo.', ARR]],
    pie: 'Arrastra la punta del alambre y el borde de su corte.', alto: () => 236, ms: 1300,
    ini: () => ({ L: 1, A: 1 }),
    asas: p => [{ k: 'L', min: 1, max: p.maxL, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [AL.x0 + v.L * AL.u, AL.y], de: x => (x - AL.x0) / AL.u },
      { k: 'A', min: 1, max: p.maxA, paso: 1, cara: XG.asa.v, en: v => [60, AL.cy - 6 - v.A * 8], de: (x, y) => (AL.cy - 6 - y) / 8 }],
    ok: (v, p) => v.L >= p.minL && igual(alR(v, p), p.R),
    sol: p => { for (let L = p.minL; L <= p.maxL; L++) for (let A = 1; A <= p.maxA; A++) if (igual(p.ro * L / A, p.R)) return { L, A }; return { L: p.minL, A: 1 }; },
    texto(p) { const S = this.sol(p); return `${S.L} m de largo y ${S.A} mm² de grosor`; },
    vivo: v => `$\\text{largo: } ${r1(v.L)}\\text{ m},\\quad \\text{grosor: } ${r1(v.A)}\\text{ mm}^2$`,
    dib(v, K, p, f) {
      const th = 3 + v.A * 3, R = alR(v, p), llega = v.L >= p.minL, bien = llega && igual(R, p.R), bx = AL.x0 + p.minL * AL.u;
      let s = K.t(170, 18, `este alambre: ${p.ro} Ω por metro con 1 mm² de grosor`, 's tm');
      s += K.r(8, AL.y - 22, 22, 44, 'fc', 3) + K.l(bx, 62, bx, AL.y, 'ls d') + foco(K, bx, 52, 0, 8) + K.t(bx, 36, `el bombillo está a ${p.minL} m`, 's tm');
      s += K.r(AL.x0, AL.y - th / 2, v.L * AL.u, th, 'fg', 2);
      for (let m = 0; m <= p.maxL; m++) s += K.l(AL.x0 + m * AL.u, 108, AL.x0 + m * AL.u, 114, 'lm') + K.t(AL.x0 + m * AL.u, 128, m, 's tm');
      s += K.l(AL.x0, 111, AL.x0 + p.maxL * AL.u, 111, 'lm') + K.t(326, 128, 'm', 's tm', 'end');
      s += K.c(60, AL.cy, 6 + v.A * 8, 'fg') + K.t(112, 176, `grosor: ${r1(v.A)} mm²`, 's ta', 'start') + K.t(112, 192, '(corte del alambre)', 's tm', 'start');
      s += K.t(330, 176, `debe resistir ${p.R} Ω`, 's tg', 'end');
      if (f) s += K.f(f, K.t(330, 212, `${p.ro} × ${r1(v.L)} ÷ ${r1(v.A)} = ${r2(R)} Ω${llega ? '' : ' · no llega'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
      return s;
    },
    aviso: (v, p) => (v.L < p.minL ? 'Ese alambre no alcanza a llegar al bombillo. Estíralo primero y mira cuánto resiste con ese largo.'
      : alR(v, p) > p.R ? 'Con ese largo resiste de más. Un alambre más grueso deja más espacio a la carga: con el doble de grosor, la mitad de resistencia.'
        : 'Quedó resistiendo menos de lo pedido: lo engrosaste de más para ese largo. Cada metro suma resistencia y cada mm² de grosor la divide.'),
    bien: (v, p) => `Con 1 mm², ${v.L} m resisten ${r1(p.ro * v.L)} Ω. Al engrosarlo ${v.A} veces, la resistencia se divide entre ${v.A}: ${r2(alR(v, p))} Ω, y llega al bombillo.`,
    lee: (v, p) => `$${p.ro} \\times ${v.L} \\div ${v.A} = ${r2(alR(v, p))}\\ \\Omega$`,
  });

  // En serie el voltaje se reparte: un bombillo hecho para pocos voltios y una batería que da de más. Se escoge la resistencia
  // que va en serie. Al lanzar, el voltímetro del bombillo marca lo que le tocó.
  const SE = { x0: 60, u: 20, y: 160 };
  const seVb = (v, p) => p.V * p.Rb / (p.Rb + v.R);
  const seRuta = [[40, 124], [40, 56], [300, 56], [300, 140]];
  XG.ensayo('electrico-serie-reparto', {
    guia: [['drag', 'Desliza el contacto por la resistencia y toca ▶: el voltímetro marca lo que recibe el bombillo.', ARR]],
    pie: 'Desliza el contacto de la resistencia y cierra el circuito.', alto: () => 214, ms: 2000,
    lanza: () => [170, 104],
    ini: () => ({ R: 1 }),
    asas: p => [{ k: 'R', min: 1, max: p.max, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [SE.x0 + (v.R - 1) * SE.u, SE.y], de: x => (x - SE.x0) / SE.u + 1 }],
    logra: (v, p) => igual(seVb(v, p), p.Vb),
    resultado: (v, p) => { const u = seVb(v, p); return `Con ${r1(v.R)} Ω en serie, al bombillo le tocaron ${r2(u)} V: ${igual(u, p.Vb) ? 'brilla como debe.' : u > p.Vb ? 'se fundió.' : 'alumbra poco.'}`; },
    sol: p => ({ R: p.V * p.Rb / p.Vb - p.Rb }), texto: p => `${p.V * p.Rb / p.Vb - p.Rb} Ω en serie`,
    aviso: (v, p) => (igual(v.R, p.Rb) ? 'Con dos resistencias iguales el voltaje se reparte por mitades, y eso es más de lo que aguanta el bombillo.'
      : igual(v.R, p.V * p.Rb / p.Vb) ? 'Esa es la resistencia de TODO el camino. El bombillo ya pone la suya: la que agregas es lo que falta para completarla.'
        : 'En serie la corriente es una sola. Halla la que necesita el bombillo (su voltaje entre su resistencia) y qué resistencia total la deja pasar con esa batería.'),
    bien: (v, p) => { const I = p.Vb / p.Rb, Rt = p.V / I; return `El bombillo pide ${p.Vb} ÷ ${p.Rb} = ${r2(I)} A. Con ${p.V} V eso exige ${r1(Rt)} Ω en total: ${r1(Rt)} − ${p.Rb} = ${r1(Rt - p.Rb)} Ω. A la resistencia le tocan los otros ${p.V - p.Vb} V.`; },
    lee: (v, p) => `$\\tfrac{${p.V}}{${p.Rb} + ${r1(v.R)}} \\times ${p.Rb} = ${r2(seVb(v, p))}\\text{ V}$`,
    dib(v, K, p, t, mem) {
      const cx = SE.x0 + (v.R - 1) * SE.u, u = seVb(v, p), I = p.V / (p.Rb + v.R), bien = igual(u, p.Vb), fin = t >= 1;
      let s = K.pl([[40, 100], [40, 56], [160, 56]], 'lm') + K.pl([[180, 56], [300, 56], [300, 140], [cx, 140], [cx, SE.y]], 'lm') + K.pl([[SE.x0, SE.y], [40, SE.y], [40, 116]], 'lm');
      s += pila(K, 40, 108) + K.t(54, 112, `${p.V} V`, 's', 'start');
      s += K.l(SE.x0, SE.y, SE.x0 + (p.max - 1) * SE.u, SE.y, 'ls gr') + K.l(SE.x0, SE.y, cx, SE.y, 'la gr');
      for (let q = 1; q <= p.max; q++) s += K.l(SE.x0 + (q - 1) * SE.u, 166, SE.x0 + (q - 1) * SE.u, 172, 'lm') + K.t(SE.x0 + (q - 1) * SE.u, 186, q, 's tm');
      s += K.t(170, 206, `resistencia en serie: ${r1(v.R)} Ω`, 's ta');
      mem.rastros.forEach(q => { s += K.c(SE.x0 + (q.v.R - 1) * SE.u, 148, 3, 'fM rastro'); });
      s += foco(K, 170, 56, t > 0 ? lim(u / p.Vb, 0, 1) * (fin && u > p.Vb ? 0 : 1) * Math.min(1, t * 2) : 0) + K.t(188, 46, `bombillo: ${p.Rb} Ω, de ${p.Vb} V`, 's tm', 'start');
      if (fin && u > p.Vb + 1e-9) s += K.l(162, 48, 178, 64, 'lf gr') + K.l(162, 64, 178, 48, 'lf gr');
      s += K.r(136, 10, 68, 22, fin ? (bien ? 'bien' : 'mal') : 'fc', 4) + K.t(170, 26, t > 0 ? `${r2(u * Math.min(1, t * 1.6))} V` : '? V', 's');
      if (t > 0 && t < 1) for (let i = 0; i < 6; i++) {   // la carga que circula: más rápida cuanto mayor la corriente
        const q = ((i / 6 + t * I * 0.5) % 1) * 3, k = Math.min(2, Math.floor(q)), a = seRuta[k], b = seRuta[k + 1];
        s += K.c(a[0] + (b[0] - a[0]) * (q - k), a[1] + (b[1] - a[1]) * (q - k), 2.5, 'fA');
      }
      return s;
    },
  });

  // En paralelo: dos ramas distintas con la misma pila. Se arman las tres lecturas: la de cada rama y la que entrega la pila.
  const PA = { xs: [208, 256, 304], y0: 186, u: 17 };
  const paReal = p => ({ a: p.V / p.R1, b: p.V / p.R2, t: p.V / p.R1 + p.V / p.R2 });
  XG.tacto('electrico-paralelo-agujas', {
    guia: [['drag', 'Sube la punta de cada barra hasta la corriente de esa rama y la total de la pila.', ARR]],
    pie: 'Arrastra la punta de las tres barras.', alto: () => 226, ms: 1400,
    ini: () => ({ a: 0, b: 0, t: 0 }),
    asas: p => ['a', 'b', 't'].map((k, i) => ({ k, min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [PA.xs[i], PA.y0 - v[k] * PA.u], de: (x, y) => (PA.y0 - y) / PA.u })),
    ok: (v, p) => { const R = paReal(p); return igual(v.a, R.a) && igual(v.b, R.b) && igual(v.t, R.t); },
    sol: p => { const R = paReal(p); return { a: R.a, b: R.b, t: R.t }; },
    texto: p => { const R = paReal(p); return `${r2(R.a)} A y ${r2(R.b)} A en las ramas; ${r2(R.t)} A en total`; },
    dib(v, K, p, f) {
      const R = paReal(p);
      let s = K.pl([[24, 110], [24, 60], [150, 60], [150, 110]], 'lm') + K.pl([[150, 130], [150, 180], [24, 180], [24, 126]], 'lm') + K.l(96, 60, 96, 110, 'lm') + K.l(96, 130, 96, 180, 'lm');
      s += pila(K, 24, 118) + K.t(38, 122, `${p.V} V`, 's', 'start') + foco(K, 96, 120, 0) + foco(K, 150, 120, 0);
      s += K.t(96, 50, `${p.R1} Ω`, 's') + K.t(150, 50, `${p.R2} Ω`, 's');
      [[96, 86, '1'], [150, 86, '2'], [58, 60, 'T']].forEach(([x, y, n]) => { s += K.c(x, y, 9, 'fc') + K.t(x, y + 4, n, 's'); });
      s += K.t(87, 204, 'los medidores 1, 2 y T', 's tm') + K.l(184, PA.y0, 326, PA.y0, 'lm') + K.t(170, 40, 'A', 's tm', 'start');
      for (let e = 0; e <= p.max; e++) s += K.l(184, PA.y0 - e * PA.u, 190, PA.y0 - e * PA.u, 'lm') + (e % 2 ? '' : K.t(181, PA.y0 - e * PA.u + 4, e, 's tm', 'end'));
      [['a', 'rama 1'], ['b', 'rama 2'], ['t', 'total']].forEach(([k, n], i) => {
        const x = PA.xs[i], y = PA.y0 - v[k] * PA.u;
        s += K.r(x - 13, y, 26, PA.y0 - y, i === 2 ? 'fg' : 'fa', 2) + K.t(x, PA.y0 + 15, n, 's tm') + K.t(x, y - 18, r1(v[k]), 's');
        if (f) s += K.f(f, K.c(x, PA.y0 - R[k] * PA.u, 4, igual(v[k], R[k]) ? 'fo' : 'fF'));
      });
      return s + K.f(f, K.t(256, 220, `ramas: ${r1(v.a)} + ${r1(v.b)} = ${r1(v.a + v.b)} A`, `s ${igual(v.a + v.b, v.t) ? 'to' : 'tf'}`));
    },
    aviso: (v, p) => { const R = paReal(p); return !igual(v.a, R.a) || !igual(v.b, R.b) ? (igual(v.a, v.b) ? 'Las dos ramas reciben el mismo voltaje, pero no resisten igual: por la que resiste menos pasa más corriente.'
      : 'Cada rama está conectada sola a la batería y recibe todo su voltaje. Divide ese voltaje entre la resistencia de ESA rama.')
      : v.t < Math.max(v.a, v.b) ? 'Por la batería no puede pasar menos que por una sola rama: ella alimenta las dos a la vez.'
        : 'La carga no se pierde ni aparece en el camino: lo que sale de la batería se divide entre las ramas, así que el total es la suma de las dos.'; },
    bien: (v, p) => { const R = paReal(p); return `Cada rama recibe los ${p.V} V: ${p.V} ÷ ${p.R1} = ${r2(R.a)} A y ${p.V} ÷ ${p.R2} = ${r2(R.b)} A. La batería entrega la suma: ${r2(R.t)} A.`; },
    lee: (v, p) => { const R = paReal(p); return `$\\tfrac{${p.V}}{${p.R1}} + \\tfrac{${p.V}}{${p.R2}} = ${r2(R.a)} + ${r2(R.b)} = ${r2(R.t)}\\text{ A}$`; },
  });

  // Quitar un bombillo: A va en el cable principal; B tiene su rama; C y D comparten otra. Se lleva la mano al bombillo que se
  // puede desenroscar sin apagar a los demás. Al cerrar el interruptor se ve cuáles encienden.
  const QU = { b: [[120, 44], [220, 110], [290, 84], [290, 140]], h: [[200, 208], [120, 68], [194, 110], [264, 84], [264, 140]], n: 'ABCD' };
  const quLuz = k => [k !== 1, k !== 1 && k !== 2, k !== 1 && k < 3, k !== 1 && k < 3].map((on, i) => on && k !== i + 1);
  const quCuenta = k => quLuz(k).filter(Boolean).length;
  XG.ensayo('electrico-quita-uno', {
    guia: [['drag', 'Lleva el punto al bombillo que vas a desenroscar y toca ▶: se cierra el interruptor.', ARR]],
    pie: 'Lleva la mano a un bombillo y cierra el interruptor.', alto: () => 236, ms: 1500, intentos: 2,
    lanza: () => [100, 180],
    ini: () => ({ k: 0 }),
    asas: () => [{ k: 'k', min: 0, max: 4, paso: 1, en: v => { const a = QU.h[Math.floor(lim(v.k, 0, 4))], b = QU.h[Math.ceil(lim(v.k, 0, 4))], u = v.k - Math.floor(v.k); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; },
      de: (x, y) => QU.h.map((q, i) => [Math.hypot(q[0] - x, q[1] - y), i]).sort((a, b) => a[0] - b[0])[0][1] }],
    logra: (v, p) => v.k > 0 && quCuenta(v.k) === p.meta,
    resultado: v => { const k = ent(v.k, 0, 4), n = quCuenta(k); return k === 0 ? 'Encendieron los cuatro, pero había que desenroscar uno para revisarlo.'
      : `Sin el bombillo ${QU.n[k - 1]} ${n === 0 ? 'no encendió ninguno: se cortó el único camino.' : n === 1 ? 'encendió uno solo.' : `encendieron ${n}.`}`; },
    sol: () => ({ k: 2 }), texto: () => 'el bombillo B, que tiene una rama para él solo',
    aviso: v => ({ 1: 'El bombillo A está en el cable por donde pasa TODA la corriente antes de dividirse: sin él no queda ningún camino cerrado.',
      3: 'C y D van uno tras otro en la misma rama: entre ellos están en serie, y al quitar uno se le corta el camino al otro.',
      4: 'C y D van uno tras otro en la misma rama: entre ellos están en serie, y al quitar uno se le corta el camino al otro.' }[ent(v.k, 0, 4)]
      || 'Sigue con el dedo el camino de la carga desde la batería: busca el bombillo que tiene un camino solo para él.'),
    bien: () => 'B tiene una rama propia. Sin él, la corriente sigue por A y por la rama de C y D: los tres conservan su camino cerrado.',
    dib(v, K, p, t, mem) {
      const k = ent(v.k, 0, 4), luz = quLuz(k), b = Math.min(1, t * 2);
      let s = K.pl([[40, 104], [40, 44], [110, 44]], 'lm') + K.pl([[130, 44], [290, 44], [290, 74]], 'lm') + K.l(290, 94, 290, 130, 'lm') + K.pl([[290, 150], [290, 180], [118, 180]], 'lm')
        + K.l(220, 44, 220, 100, 'lm') + K.l(220, 120, 220, 180, 'lm') + K.pl([[82, 180], [40, 180], [40, 120]], 'lm') + pila(K, 40, 112);
      s += t > 0 ? K.l(82, 180, 118, 180, 'la gr') : K.l(82, 180, 112, 166, 'la gr');
      s += K.t(100, 204, 'interruptor', 's tm');
      QU.b.forEach(([x, y], i) => { s += k === i + 1 ? casquillo(K, x, y) : foco(K, x, y, t > 0 && luz[i] ? b : 0); });
      s += K.t(120, 26, 'A', 's') + K.t(238, 114, 'B', 's', 'start') + K.t(308, 88, 'C', 's', 'start') + K.t(308, 144, 'D', 's', 'start');
      s += K.t(200, 231, k ? `desenroscas el ${QU.n[k - 1]}` : 'sin desenroscar', 's ta');
      mem.rastros.forEach(q => { const [x, y] = QU.h[ent(q.v.k, 0, 4)]; s += K.c(x, y - 14, 3, 'fM rastro'); });
      if (t >= 1) { const n = quCuenta(k); s += K.r(52, 124, 136, 22, k > 0 && n === p.meta ? 'bien' : 'mal', 4) + K.t(120, 139, `${n === 1 ? 'encendió 1' : `encendieron ${n}`}`, 's'); }
      return s;
    },
  });

  // La balanza de energía (va al gimnasio): pocos minutos de ducha eléctrica contra horas de televisor. Se buscan las horas
  // que gastan lo mismo. La balanza está trabada hasta comprobar.
  const BK = { x0: 40, u: 20, y: 204 };
  const bkE = p => p.Pd * p.min / 60;
  XG.tacto('electrico-balanza-kwh', {
    guia: [['drag', 'Desliza las horas de televisor hasta que gasten la misma energía que el baño.', ARR]],
    pie: 'Desliza las horas de televisor.', alto: () => 236, ms: 1500,
    ini: () => ({ h: 0 }),
    asas: p => [{ k: 'h', min: 0, max: p.max, paso: p.paso, cara: XG.asa.h, teclaH: true, en: v => [BK.x0 + v.h * BK.u, BK.y], de: x => (x - BK.x0) / BK.u }],
    ok: (v, p) => igual(p.Pt * v.h, bkE(p)),
    sol: p => ({ h: bkE(p) / p.Pt }), texto: p => `${r1(bkE(p) / p.Pt)} horas de televisor`,
    dib(v, K, p, f) {
      const Ed = bkE(p), Et = p.Pt * v.h, a = lim((Et - Ed) / Ed, -1, 1) * 0.2 * f, c = Math.cos(a), sn = Math.sin(a);
      const L = [170 - 110 * c, 92 - 110 * sn], R = [170 + 110 * c, 92 + 110 * sn];
      let s = K.t(70, 20, 'ducha eléctrica', 's') + K.t(70, 36, `${mil(p.Pd)} W · ${p.min} min`, 's tm') + K.t(270, 20, 'televisor', 's') + K.t(270, 36, `${p.Pt} W · ${r1(v.h)} h`, 's ta');
      s += K.p([[170, 92], [156, 150], [184, 150]], 'fz') + K.l(L[0], L[1], R[0], R[1], 'la gr') + K.c(170, 92, 4, 'fk');
      [L, R].forEach(([x, y], i) => { s += K.l(x, y, x - 22, y + 34, 'lm') + K.l(x, y, x + 22, y + 34, 'lm') + K.r(x - 30, y + 34, 60, 8, i ? 'fa' : 'fg', 3); });
      s += K.r(L[0] - 9, L[1] + 12, 18, 22, 'fg', 4) + K.r(R[0] - 14, R[1] + 14, 28, 20, 'fa', 3);
      if (!f) s += K.t(170, 172, 'la balanza se suelta al comprobar', 's tm');
      else s += K.f(f, K.t(170, 172, `ducha: ${r2(Ed / 1000)} kWh · televisor: ${r2(Et / 1000)} kWh`, `s ${igual(Ed, Et) ? 'to' : 'tf'}`));
      s += K.l(BK.x0, BK.y, BK.x0 + p.max * BK.u, BK.y, 'lm gr');
      for (let h = 0; h <= p.max; h += 2) s += K.l(BK.x0 + h * BK.u, BK.y - 5, BK.x0 + h * BK.u, BK.y + 5, 'lm') + K.t(BK.x0 + h * BK.u, BK.y + 24, h, 's tm');
      return s + K.t(170, 188, `horas de televisor: ${r1(v.h)}`, 's ta');
    },
    aviso: (v, p) => (igual(v.h, p.min / 60) ? 'El mismo tiempo no gasta lo mismo: la ducha tiene muchos más vatios, así que en cada minuto gasta mucha más energía.'
      : p.Pt * v.h < bkE(p) ? 'El televisor todavía gasta menos. Halla la energía del baño (vatios por horas, con los minutos pasados a horas) y busca las horas que la igualan.'
        : 'Te pasaste: esas horas de televisor gastan más que el baño. Recuerda pasar los minutos de la ducha a horas antes de multiplicar.'),
    bien: (v, p) => `La ducha gasta ${mil(p.Pd)} × ${r2(p.min / 60)} h = ${mil(bkE(p))} Wh. El televisor necesita ${mil(bkE(p))} ÷ ${p.Pt} = ${r1(bkE(p) / p.Pt)} horas para gastar lo mismo.`,
    lee: (v, p) => `$${p.Pd} \\times ${r2(p.min / 60)} = ${p.Pt} \\times ${r1(bkE(p) / p.Pt)} = ${bkE(p)}\\text{ Wh}$`,
  });

  // En movimiento (va al gimnasio): se enchufan aparatos iguales en la multitoma y, al soltar, pasa la corriente. Hay que
  // dejar el mayor número que el interruptor automático aguanta sin saltar.
  const TC = { x0: 40, u: 34, y: 150 };
  const tcA = (t, x) => (t.base || 0) + x * t.a;
  XG.suelta('electrico-taco-salta', {
    guia: [['drag', 'Arrastra por la multitoma para enchufar aparatos y suelta: pasa la corriente.', ARR]],
    alto: 214, ms: 1500, pie: 'Enchufa aparatos y suelta.',
    asa: () => ({ min: 0, max: 8, paso: 1, ini: 0, cara: XG.asa.h, en: x => [TC.x0 + x * TC.u, TC.y], de: px => (px - TC.x0) / TC.u }),
    meta: t => t.n,
    dib(t, x, K, p, f) {
      const tot = tcA(t, x), salta = tot > t.taco, fin = f >= 1, bien = x === t.n;
      let s = K.r(10, 10, 96, 54, 'fc', 6) + K.t(58, 28, `taco de ${t.taco} A`, 's') + K.r(48, 36, 20, 20, fin ? (salta ? 'fF' : 'fo') : 'fz', 3) + K.l(58, 46, 58, fin && salta ? 54 : 38, 'la gr');
      s += K.t(326, 22, t.rot, 's', 'end') + K.t(326, 38, t.base ? `ya conectado: ${t.bn}, ${t.base} A` : 'no hay nada más conectado', 's tm', 'end') + K.t(326, 54, `${x} enchufados`, 's ta', 'end');
      s += K.pl([[58, 64], [58, 120], [24, 120], [24, 140]], 'lm') + K.r(24, 140, 304, 20, 'fz', 4);
      for (let i = 1; i <= 8; i++) { const sx = TC.x0 + i * TC.u; s += K.c(sx, TC.y, 4, 'fk') + (i <= x ? K.r(sx - 12, 100, 24, 28, 'fa', 4) + K.l(sx, 128, sx, 146, 'lm') : ''); }
      s += K.r(40, 180, 272, 12, 'fc', 3) + K.l(221, 174, 221, 198, 'lf');
      if (f > 0) s += K.r(40, 180, Math.min(1, tot / (t.taco * 1.5)) * 272 * f, 12, salta ? 'fF' : 'fo', 3);
      if (fin) s += K.r(116, 68, 150, 24, bien ? 'bien' : 'mal', 4) + K.t(191, 84, salta ? 'saltó el taco' : bien ? 'aguanta y no cabe otro' : 'aguanta, pero cabía otro', 's') + K.t(170, 210, `pasan ${r1(tot)} A de ${t.taco} A`, 's');
      else s += K.t(170, 210, 'corriente total', 's tm');
      return s;
    },
    falla: (t, x) => (tcA(t, x) > t.taco ? `Con ${x} enchufados se piden ${r1(tcA(t, x))} A, más de los ${t.taco} A que deja pasar el taco: saltó.`
      : `Con ${x} pasan ${r1(tcA(t, x))} A y el taco aguanta, pero todavía cabía otro sin pasar de ${t.taco} A.`),
    cuenta: t => t.cuenta,
  });

  // ══ icf-cn-electrico-2 · Cargas e imanes ══

  // Los tres péndulos: A es negativa. Con tres observaciones (A repele a B, B atrae a C, una barra positiva repele a C) se
  // decide la carga de B y de C. Atraer no prueba carga: también se atrae a lo neutro.
  const PN = { xs: [70, 170, 270], y0: 20, L: 64, n: ['negativa', 'neutra', 'positiva'], s: ['−', '', '+'] };
  const pnQ = v => [-1, ent(v.b, 0, 2) - 1, ent(v.c, 0, 2) - 1];
  const pnEntre = (a, b) => (a && b ? (a === b ? 1 : -1) : a || b ? -1 : 0);   // 1 se repelen, −1 se atraen, 0 nada
  const pnObs = v => { const [a, b, c] = pnQ(v); return [pnEntre(a, b) === 1, pnEntre(b, c) === -1, pnEntre(1, c) === 1]; };
  XG.tacto('electrico-pendulos', {
    guia: [['drag', 'Desliza la corredera de B y la de C hasta la carga que explica lo que se observó.', ARR]],
    pie: 'Desliza las correderas de B y de C.', alto: () => 236, vive: true, ms: 1200,
    ini: () => ({ b: 1, c: 1 }),
    asas: () => ['b', 'c'].map((k, i) => ({ k, min: 0, max: 2, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [PN.xs[i + 1] + (v[k] - 1) * 30, 136], de: x => (x - PN.xs[i + 1]) / 30 + 1 })),
    ok: v => v.b === 0 && v.c === 2,
    sol: () => ({ b: 0, c: 2 }), texto: () => 'B es negativa y C es positiva',
    dib(v, K, p, f, mem) {
      const q = pnQ(v), obs = pnObs(v), T = mem.reloj || 0, ab = pnEntre(q[0], q[1]), bc = pnEntre(q[1], q[2]);
      const ang = [-ab * 0.2 * f, (ab - bc) * 0.1 * f, bc * 0.2 * f].map((a, i) => a + (f ? 0 : Math.sin(T * 1.5 + i * 2) * 0.02));
      let s = K.l(30, PN.y0, 310, PN.y0, 'lm gr');
      PN.xs.forEach((x, i) => {
        const bx = x + PN.L * Math.sin(ang[i]), by = PN.y0 + PN.L * Math.cos(ang[i]);
        s += K.l(x, PN.y0, bx, by, 'lm') + K.c(bx, by, 14, q[i] < 0 ? 'fa' : q[i] > 0 ? 'ff' : 'fz') + K.t(bx, by + 5, PN.s[q[i] + 1], 's');
        s += K.t(x, 116, `${'ABC'[i]}: ${PN.n[q[i] + 1]}`, i ? 's ta' : 's tm');
        if (i) { s += K.l(x - 30, 136, x + 30, 136, 'lm gr'); [-1, 0, 1].forEach(j => { s += K.l(x + j * 30, 131, x + j * 30, 141, 'lm') + K.t(x + j * 30, 160, ['−', '0', '+'][j + 1], 's tm'); }); }
      });
      ['1. A y B se repelen', '2. B y C se atraen', '3. una barra positiva repele a C'].forEach((n, i) => {
        s += K.t(20, 184 + i * 18, n, 's', 'start') + K.f(f, K.t(326, 184 + i * 18, obs[i] ? 'se cumple' : 'no se cumple', `s ${obs[i] ? 'to' : 'tf'}`, 'end'));
      });
      return s;
    },
    aviso: v => (v.b !== 0 ? 'Solo dos cargas del mismo signo se repelen: a un cuerpo neutro o de signo contrario, A lo atraería. Mira otra vez la primera observación.'
      : v.c === 1 ? 'Que B atraiga a C no prueba que C esté cargada: un cuerpo cargado también atrae a uno neutro. La pista que decide es la barra: a un neutro no lo repele nada.'
        : 'Si C fuera negativa, B (que es negativa) la repelería y la barra positiva la atraería: al revés de lo que se observó.'),
    bien: () => 'A repele a B: mismo signo, negativa. La barra positiva repele a C: C es positiva, y por eso B la atrae. Solo la repulsión prueba la carga.',
  });

  // Coulomb con dos cambios: la esfera se aleja y, además, su carga crece para que la fuerza quede en el doble. La distancia
  // cuenta al cuadrado; la carga, una sola vez. La fuerza no se ve hasta comprobar.
  const CD = { x0: 50, u: 60, y: 92, qx: 40, qu: 24, qy: 196 };
  const cdF = (v, p) => p.F0 * v.q / (v.d * v.d);
  XG.tacto('electrico-coulomb-doble', {
    guia: [['drag', 'Aleja la esfera por la regla y desliza abajo cuántas veces crece su carga.', ARR]],
    pie: 'Arrastra la esfera y la corredera de su carga.', alto: () => 230, ms: 1400,
    ini: () => ({ d: 1, q: 1 }),
    asas: p => [{ k: 'd', min: 1, max: p.dmax, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [CD.x0 + v.d * CD.u, CD.y], de: x => (x - CD.x0) / CD.u },
      { k: 'q', min: 1, max: p.qmax, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [CD.qx + (v.q - 1) * CD.qu, CD.qy], de: x => (x - CD.qx) / CD.qu + 1 }],
    ok: (v, p) => v.d > 1 && igual(cdF(v, p), p.k * p.F0),
    sol: p => { for (let d = 2; d <= p.dmax; d++) if (p.k * d * d <= p.qmax) return { d, q: p.k * d * d }; return { d: 2, q: 1 }; },
    texto(p) { const S = this.sol(p); return `a ${S.d} cuadros y con la carga multiplicada por ${S.q}`; },
    vivo: v => `$\\text{distancia} \\times ${r1(v.d)},\\quad \\text{carga} \\times ${r1(v.q)}$`,
    dib(v, K, p, f) {
      const x = CD.x0 + v.d * CD.u, r = 10 + v.q * 0.8, F = cdF(v, p), bien = v.d > 1 && igual(F, p.k * p.F0), len = lim(F / (p.k * p.F0) * 26, 4, 38) * f;
      let s = K.t(170, 18, `antes: a 1 cuadro y con carga ×1, la fuerza era ${p.F0}`, 's tm') + K.t(170, 36, `meta: fuerza ${p.k * p.F0}, y más lejos que antes`, 's tg');
      s += K.l(CD.x0, 124, CD.x0 + p.dmax * CD.u, 124, 'lm');
      for (let d = 0; d <= p.dmax; d++) s += K.l(CD.x0 + d * CD.u, 119, CD.x0 + d * CD.u, 129, 'lm') + K.t(CD.x0 + d * CD.u, 144, d, 's tm');
      s += K.t(170, 158, 'distancia, en cuadros', 's tm') + K.c(CD.x0, CD.y, 12, 'fA') + K.t(CD.x0, CD.y + 5, '+', 's tc') + K.c(x, CD.y, r, 'ff') + K.t(x, CD.y - r - 6, `×${r1(v.q)}`, 's ta');
      if (f) s += K.ar(CD.x0 - 12, CD.y, CD.x0 - 12 - len, CD.y, 'la') + K.ar(Math.min(x + r, 326), CD.y, Math.min(x + r + len, 332), CD.y, 'la') + K.f(f, K.t(170, 54, `fuerza: ${r1(F)}`, `s ${bien ? 'to' : 'tf'}`));
      s += K.t(170, 176, `carga de la esfera móvil: ×${r1(v.q)}`, 's ta') + K.l(CD.qx, CD.qy, CD.qx + (p.qmax - 1) * CD.qu, CD.qy, 'lm gr');
      for (let q = 1; q <= p.qmax; q++) s += K.l(CD.qx + (q - 1) * CD.qu, CD.qy - 4, CD.qx + (q - 1) * CD.qu, CD.qy + 4, 'lm') + K.t(CD.qx + (q - 1) * CD.qu, CD.qy + 24, q, 's tm');
      return s;
    },
    aviso: (v, p) => (v.d === 1 ? 'La fuerza puede dar, pero la esfera sigue donde estaba: el enunciado pide dejarla más lejos y compensar con la carga.'
      : igual(v.q, p.k * v.d) ? 'Compensaste la distancia una sola vez. Al alejarla, la fuerza se divide entre la distancia multiplicada por sí misma.'
        : 'Haz un cambio a la vez: mira en cuánto queda la fuerza solo por alejarla (la distancia cuenta dos veces) y luego cuántas veces hay que agrandarla con la carga.'),
    bien: (v, p) => `A ${v.d} cuadros la fuerza cae a ${p.F0} ÷ ${v.d * v.d} = ${r2(p.F0 / (v.d * v.d))}. Para llegar a ${p.k * p.F0} hay que multiplicarla por ${v.q}: la carga, ${v.q} veces mayor.`,
    lee: (v, p) => `$${p.F0} \\times \\tfrac{${v.q}}{${v.d} \\times ${v.d}} = ${r1(cdF(v, p))}$`,
  });

  // Los anillos que flotan: imanes de anillo ensartados en un palo. El de la base está fijo con el norte arriba. Se voltean los
  // otros tres para que cada uno flote sobre el de abajo. Al soltarlos, flotan o se pegan.
  const AN = { ys: [156, 112, 68], base: 200, lx: 250 };
  const anFlota = v => { const s = [0, ent(v.a, 0, 1), ent(v.b, 0, 1), ent(v.c, 0, 1)]; return [1, 2, 3].map(i => s[i] !== s[i - 1]); };   // caras enfrentadas iguales
  const anillo = (K, y, s) => K.r(135, y - 12, 70, 12, s ? 'fa' : 'ff', 3) + K.r(135, y, 70, 12, s ? 'ff' : 'fa', 3) + K.t(170, y - 2, s ? 'S' : 'N', 's') + K.t(170, y + 10, s ? 'N' : 'S', 's');
  XG.ensayo('electrico-anillos-flotan', {
    guia: [['drag', 'Desliza la palanca de cada anillo para voltearlo y toca ▶: se sueltan los tres.', ARR]],
    pie: 'Voltea los anillos con sus palancas y suéltalos.', alto: () => 232, ms: 1500, intentos: 2,
    lanza: () => [60, 60],
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: () => ['a', 'b', 'c'].map((k, i) => ({ k, min: 0, max: 1, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [AN.lx + v[k] * 40, AN.ys[i]], de: x => (x - AN.lx) / 40 })),
    logra: v => anFlota(v).every(Boolean),
    resultado: v => { const n = anFlota(v).filter(Boolean).length; return n === 3 ? 'Los tres anillos quedaron flotando, cada uno sobre el de abajo.' : `${n === 0 ? 'No flotó ninguno' : n === 1 ? 'Flotó 1 anillo' : 'Flotaron 2 anillos'}: los demás se pegaron al de abajo.`; },
    sol: () => ({ a: 1, b: 0, c: 1 }), texto: () => 'sur arriba, norte arriba y sur arriba, contando desde abajo',
    aviso: () => 'Un anillo flota solo si su cara de abajo es del mismo polo que la cara de arriba del que tiene debajo. Y al voltearlo, su cara de arriba también cambia.',
    bien: () => 'En cada pareja quedan enfrentados polos iguales: N con N, S con S y N con N. Como cada imán tiene los dos polos, los anillos van alternados.',
    dib(v, K, p, t, mem) {
      const s3 = [ent(v.a, 0, 1), ent(v.b, 0, 1), ent(v.c, 0, 1)], fl = anFlota(v), u = suave(lim(t * 1.4, 0, 1));
      let s = K.r(166, 40, 8, 172, 'fz', 3) + K.r(120, 212, 100, 8, 'fz', 3) + anillo(K, AN.base, 0) + K.t(126, AN.base + 4, 'fijo', 's tm', 'end');
      s += K.t(170, 26, 'N y S: los polos de cada cara', 's tm');
      let y = AN.base;
      s3.forEach((q, i) => {
        y -= fl[i] ? 40 : 24;
        const ya = AN.ys[i] + (y - AN.ys[i]) * (t > 0 ? u : 0);
        s += anillo(K, ya, q);
        if (t >= 1) s += K.t(126, ya + 4, fl[i] ? 'flota' : 'se pegó', `s ${fl[i] ? 'to' : 'tf'}`, 'end');
        if (t <= 0) s += K.l(AN.lx, AN.ys[i], AN.lx + 40, AN.ys[i], 'lm gr') + K.t(AN.lx + 20, AN.ys[i] - 16, `${q ? 'S' : 'N'} arriba`, 's ta');
      });
      mem.rastros.forEach((q, j) => { const f2 = anFlota(q.v).filter(Boolean).length; s += K.t(12, 190 + j * 14, `${['a', 'b', 'c'].map(k => (ent(q.v[k], 0, 1) ? 'S' : 'N')).join(' ')}: ${f2} flotan`, 's tm', 'start'); });
      return s;
    },
  });

  // El electroimán de la feria: núcleo, vueltas y pilas para levantar un número exacto de clips. Sin hierro adentro casi no
  // atrae; vueltas y pilas multiplican. Al cerrar el interruptor, los clips suben.
  const GR = { vx: 30, vu: 24, px: 200, pu: 40, y: 178, nx: 60, ny: 218 };
  const grClips = (v, p) => (ent(v.c, 0, 1) ? Math.round(v.b * v.n / p.por) : 0);
  XG.ensayo('electrico-grua-clips', {
    guia: [['drag', 'Desliza núcleo, vueltas y pilas, y toca ▶: se cierra el interruptor y suben los clips.', ARR]],
    pie: 'Escoge núcleo, vueltas y pilas, y cierra el interruptor.', alto: () => 236, ms: 1600,
    lanza: () => [298, 214],
    ini: () => ({ n: 10, b: 1, c: 0 }),
    asas: p => [{ k: 'n', min: 10, max: p.maxN, paso: 10, cara: XG.asa.h, teclaH: true, en: v => [GR.vx + (v.n / 10 - 1) * GR.vu, GR.y], de: x => ((x - GR.vx) / GR.vu + 1) * 10 },
      { k: 'b', min: 1, max: 3, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [GR.px + (v.b - 1) * GR.pu, GR.y], de: x => (x - GR.px) / GR.pu + 1 },
      { k: 'c', min: 0, max: 1, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [GR.nx + v.c * 60, GR.ny], de: x => (x - GR.nx) / 60 }],
    logra: (v, p) => v.c === 1 && igual(v.b * v.n / p.por, p.meta),
    resultado: (v, p) => { const k = grClips(v, p); return !ent(v.c, 0, 1) ? 'Con el palo de madera no levantó ningún clip: sin hierro adentro, la bobina casi no atrae.'
      : `Levantó ${k} ${k === 1 ? 'clip' : 'clips'}: ${k === p.meta ? 'justo lo pedido.' : k > p.meta ? 'se pasó de fuerza.' : 'le faltó fuerza.'}`; },
    sol: p => ({ n: p.meta * p.por / 2, b: 2, c: 1 }), texto: p => `núcleo de hierro y, por ejemplo, 2 pilas con ${p.meta * p.por / 2} vueltas`,
    aviso: (v, p) => (!ent(v.c, 0, 1) ? 'La bobina sola atrae muy poco: el hierro de adentro es el que se vuelve un imán fuerte mientras pasa la corriente.'
      : `Con 1 pila, cada ${p.por} vueltas levantan 1 clip, y cada pila más multiplica la corriente: las vueltas entre ${p.por}, por las pilas, deben dar lo pedido.`),
    bien: (v, p) => `${v.n} vueltas ÷ ${p.por} × ${v.b} ${v.b === 1 ? 'pila' : 'pilas'} = ${p.meta} clips, con hierro adentro. Al abrir el interruptor se caen todos: es un imán que se apaga.`,
    dib(v, K, p, t, mem) {
      const c = ent(v.c, 0, 1), b = ent(v.b, 1, 3), n = Math.round(v.n), k = Math.min(18, grClips(v, p)), nl = Math.max(2, Math.round(v.n / 5)), u = suave(lim(t * 1.5, 0, 1));
      let s = K.t(326, 20, `meta: ${p.meta} clips`, 's tg', 'end') + K.r(70, 52, 170, 14, c ? 'fz' : 'fg', 4);
      for (let i = 0; i < nl; i++) { const x = 92 + i * 126 / (nl - 1); s += K.l(x, 48, x - 4, 70, 'la'); }
      s += K.pl([[92, 48], [92, 36], [256, 36]], 'lm');
      for (let i = 0; i < b; i++) s += K.r(258 + i * 22, 30, 18, 12, 'fz', 2) + K.r(276 + i * 22, 33, 3, 6, 'fk', 1);
      for (let j = 0; j < 18; j++) {
        const x = 74 + (j % 6) * 12, y0 = 132 + Math.floor(j / 6) * 8, y1 = 70 + Math.floor(j / 6) * 8;
        s += K.r(x, j < k && t > 0 ? y0 + (y1 - y0) * u : y0, 10, 5, 'fa', 2);
      }
      s += K.t(190, 144, 'clips', 's tm', 'start');
      mem.rastros.forEach((q, j) => { s += K.t(12, 20 + j * 13, `${grClips(q.v, p)} clips`, 's tm', 'start'); });
      if (t >= 1) s += K.r(196, 92, 134, 22, c && igual(v.b * v.n / p.por, p.meta) ? 'bien' : 'mal', 4) + K.t(263, 107, `levantó ${k} ${k === 1 ? 'clip' : 'clips'}`, 's');
      s += K.t(90, 164, `${n} vueltas`, 's ta') + K.l(GR.vx, GR.y, GR.vx + (p.maxN / 10 - 1) * GR.vu, GR.y, 'lm gr');
      for (let q = 0; q < p.maxN / 10; q++) s += K.l(GR.vx + q * GR.vu, GR.y - 4, GR.vx + q * GR.vu, GR.y + 4, 'lm');
      s += K.t(240, 164, `${b} ${b === 1 ? 'pila' : 'pilas'}`, 's ta') + K.l(GR.px, GR.y, GR.px + 2 * GR.pu, GR.y, 'lm gr');
      for (let q = 0; q < 3; q++) s += K.l(GR.px + q * GR.pu, GR.y - 4, GR.px + q * GR.pu, GR.y + 4, 'lm');
      s += K.t(90, 204, `núcleo: ${c ? 'puntilla de hierro' : 'palo de madera'}`, 's ta') + K.l(GR.nx, GR.ny, GR.nx + 60, GR.ny, 'lm gr') + K.l(GR.nx, GR.ny - 4, GR.nx, GR.ny + 4, 'lm') + K.l(GR.nx + 60, GR.ny - 4, GR.nx + 60, GR.ny + 4, 'lm');
      return s;
    },
  });

  // Inducción: tres montajes con imán y bobina frente al de referencia. Se predice el brillo de cada bombillo. El imán quieto
  // no induce nada, por fuerte que sea; rapidez y fuerza del imán multiplican.
  const IN = { ys: [86, 138, 190], sx: 244, su: 20 };
  const inReal = (p, i) => p.casos[i].f * p.casos[i].r;
  const montaje = (K, y, fu, r, T, b) => {
    const mx = 84 + Math.sin(T * 2.2 * r) * 12, h = fu > 1 ? 14 : 8;
    let s = (b > 0 ? K.c(10, y, 4 + b * 1.3, 'fG') : K.c(10, y, 5, 'fz')) + K.r(22, y - 12, 46, 24, 'fn', 4);
    for (let x = 28; x <= 62; x += 7) s += K.l(x, y - 12, x, y + 12, 'la');
    return s + K.r(mx - 16, y - h / 2, 32, h, fu > 1 ? 'fF' : 'ff', 2);
  };
  XG.tacto('electrico-induce-brillo', {
    guia: [['drag', 'Desliza cada corredera hasta el brillo que tendrá el bombillo de ese montaje.', ARR]],
    pie: 'Desliza las tres correderas de brillo.', alto: () => 236, vive: true, ms: 1300,
    ini: () => ({ a: 1, b: 1, c: 1 }),
    asas: p => ['a', 'b', 'c'].map((k, i) => ({ k, min: 0, max: p.max, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [IN.sx + v[k] * IN.su, IN.ys[i]], de: x => (x - IN.sx) / IN.su })),
    ok: (v, p) => ['a', 'b', 'c'].every((k, i) => v[k] === inReal(p, i)),
    sol: p => ({ a: inReal(p, 0), b: inReal(p, 1), c: inReal(p, 2) }), texto: p => `brillos ${inReal(p, 0)}, ${inReal(p, 1)} y ${inReal(p, 2)}`,
    dib(v, K, p, f, mem) {
      const T = mem.reloj || 0;
      let s = montaje(K, 34, 1, 1, T, 1) + K.t(114, 30, 'referencia:', 's tm', 'start') + K.t(114, 44, 'entra y sale a paso lento', 's tm', 'start') + K.t(326, 22, 'brillo 1', 's tg', 'end');
      ['a', 'b', 'c'].forEach((k, i) => {
        const y = IN.ys[i], cs = p.casos[i], real = inReal(p, i);
        s += montaje(K, y, cs.f, cs.r, T, f ? real * f : 0) + K.t(114, y - 3, cs.t[0], 's', 'start') + K.t(114, y + 11, cs.t[1], 's', 'start');
        s += K.l(IN.sx, y, IN.sx + p.max * IN.su, y, 'lm gr') + K.t(IN.sx + p.max * IN.su / 2, y - 18, `brillo ${r1(v[k])}`, 's ta');
        for (let q = 0; q <= p.max; q++) s += K.l(IN.sx + q * IN.su, y - 4, IN.sx + q * IN.su, y + 4, 'lm');
        if (f) s += K.f(f, K.c(IN.sx + real * IN.su, y + 12, 4, v[k] === real ? 'fo' : 'fF'));
      });
      return s;
    },
    aviso: (v, p) => { const i = ['a', 'b', 'c'].findIndex((k, j) => v[k] !== inReal(p, j)), cs = p.casos[Math.max(0, i)]; return cs.r === 0 ? 'Un imán quieto no cambia nada dentro de la bobina, por fuerte que sea: sin cambio no aparece corriente y el bombillo no prende.'
      : cs.f > 1 && cs.r > 1 ? 'Ahí cambian dos cosas a la vez, y cada una multiplica por su cuenta: aplica primero un doble y, sobre ese resultado, el otro.'
        : 'Cuanto más rápido cambia el campo dentro de la bobina, más corriente aparece, en la misma proporción.'; },
    bien: () => 'Quieto: nada cambia en la bobina y no hay corriente, aunque el imán sea fuerte. Doble de rápido: doble brillo. Doble y doble: cuatro veces.',
  });

  // Las tres brújulas (va al gimnasio): frente al polo norte, frente al polo sur y debajo del centro de un imán de barra. Se gira
  // la punta de cada aguja. Al comprobar se dibujan las líneas del campo: salen del norte y entran por el sur.
  const BR = { c: [[290, 110], [50, 110], [170, 186]], r: 22, sol: [0, 0, 4] };
  XG.tacto('electrico-brujulas-iman', {
    guia: [['turn', 'Gira la punta de cada aguja hacia donde la deja el campo del imán en ese lugar.', {}]],
    pie: 'Gira la punta de las tres agujas.', alto: () => 232, ms: 1500,
    ini: () => ({ a: 2, b: 2, c: 2 }),
    asas: () => ['a', 'b', 'c'].map((k, i) => ({ k, min: 0, max: 7, paso: 1, en: v => { const g = v[k] * Math.PI / 4; return [BR.c[i][0] + BR.r * Math.cos(g), BR.c[i][1] - BR.r * Math.sin(g)]; },
      de: (x, y) => { const g = Math.atan2(BR.c[i][1] - y, x - BR.c[i][0]) * 4 / Math.PI; return ((Math.round(g) % 8) + 8) % 8; } })),
    ok: v => v.a === 0 && v.b === 0 && v.c === 4,
    sol: () => ({ a: 0, b: 0, c: 4 }), texto: () => 'las dos de los polos apuntan a la derecha; la de abajo, a la izquierda',
    dib(v, K, p, f) {
      let s = K.t(170, 18, 'la punta de cada aguja es su polo norte', 's tm') + K.r(120, 96, 50, 28, 'fa', 3) + K.r(170, 96, 50, 28, 'ff', 3) + K.t(145, 115, 'S', 's') + K.t(195, 115, 'N', 's');
      if (f) {
        [-1, 1].forEach(q => { const pts = []; for (let g = 0; g <= 180; g += 12) pts.push([170 + 78 * Math.cos(g * Math.PI / 180), 110 + q * (14 + 50 * Math.sin(g * Math.PI / 180))]); s += K.f(f, K.pl(pts, 'lo d') + K.ar(176, 110 + q * 64, 162, 110 + q * 64, 'lo')); });
        s += K.f(f, K.ar(224, 110, 262, 110, 'lo') + K.ar(84, 110, 116, 110, 'lo'));
      }
      ['a', 'b', 'c'].forEach((k, i) => {
        const [cx, cy] = BR.c[i], g = v[k] * Math.PI / 4, dx = Math.cos(g), dy = -Math.sin(g);
        s += K.c(cx, cy, BR.r + 6, f ? (igual(v[k], BR.sol[i]) ? 'fo' : 'ff') : 'fc') + K.l(cx - dx * 16, cy - dy * 16, cx, cy, 'lm gr') + K.l(cx, cy, cx + dx * (BR.r - 2), cy + dy * (BR.r - 2), 'lf gr') + K.c(cx, cy, 3, 'fk');
      });
      return s + K.t(286, 70, 'frente al norte', 's tm') + K.t(50, 70, 'frente al sur', 's tm') + K.t(170, 228, 'debajo del centro', 's tm');
    },
    aviso: v => (v.a !== 0 ? 'Frente al polo norte del imán, el polo norte de la aguja es repelido: la punta no puede mirar hacia el imán.'
      : v.b !== 0 ? 'Frente al polo sur, la punta de la aguja (su polo norte) es atraída: mira hacia el imán, no hacia afuera.'
        : 'Por fuera del imán las líneas del campo van del polo norte al polo sur, también por debajo: la punta de la aguja sigue ese sentido.'),
    bien: () => 'El campo sale del polo norte y entra por el sur: frente al norte la punta se aleja del imán, frente al sur mira hacia él y por debajo va del norte al sur.',
  });

  // En movimiento (va al gimnasio): se arrastra la esfera móvil por la regla y, al soltarla, el medidor marca la fuerza con que
  // la repele la esfera fija. La distancia cuenta al cuadrado.
  const SQ = { x0: 30, u: 20, y: 120 };
  const sqF = (t, x) => t.F0 * (t.k || 1) * (t.d0 / x) * (t.d0 / x);
  XG.suelta('electrico-suelta-carga', {
    guia: [['drag', 'Arrastra la esfera por la regla y suéltala: el medidor marca la fuerza a esa distancia.', ARR]],
    alto: 214, ms: 1400, pie: 'Arrastra la esfera y suéltala.',
    asa: t => ({ min: 1, max: 14, paso: 1, ini: t.d0, cara: XG.asa.h, en: x => [SQ.x0 + x * SQ.u, SQ.y], de: px => (px - SQ.x0) / SQ.u }),
    meta: t => t.d,
    dib(t, x, K, p, f) {
      const F = sqF(t, x), px = SQ.x0 + x * SQ.u, r = (t.k || 1) > 1 ? 13 : 10, len = lim(Math.sqrt(F) * 3, 4, 60) * f;
      let s = K.r(96, 10, 236, 46, 'fc', 6) + K.t(104, 28, `a ${t.d0} cm se repelen con fuerza ${t.F0}`, 's', 'start') + K.t(104, 46, `meta: fuerza ${t.F}${(t.k || 1) > 1 ? ` · carga móvil ×${t.k}` : ''}`, 's tg', 'start');
      s += K.l(SQ.x0, SQ.y + 12, SQ.x0, 160, 'lm') + K.c(SQ.x0, SQ.y, 12, 'fA') + K.t(SQ.x0, SQ.y + 5, '+', 's tc') + K.l(SQ.x0, 160, SQ.x0 + 14 * SQ.u, 160, 'lm');
      for (let d = 0; d <= 14; d++) s += K.l(SQ.x0 + d * SQ.u, 156, SQ.x0 + d * SQ.u, 164, 'lm') + (d % 2 ? '' : K.t(SQ.x0 + d * SQ.u, 178, d, 's tm'));
      s += K.t(332, 194, 'cm', 's tm', 'end') + K.c(px, SQ.y, r, 'ff') + K.t(px, SQ.y + 5, '+', 's');
      if (f > 0) s += K.ar(Math.min(px + r, 322), SQ.y, Math.min(px + r + len, 332), SQ.y, 'la');
      if (f >= 1) s += K.r(100, 186, 140, 22, x === t.d ? 'bien' : 'mal', 4) + K.t(170, 201, `fuerza: ${r1(F)}`, 's');
      return s;
    },
    falla: (t, x) => `A ${x} cm la fuerza queda en ${r1(sqF(t, x))}: ${sqF(t, x) > t.F ? 'todavía es mayor' : 'quedó menor'} que la pedida. La distancia cuenta multiplicada por sí misma.`,
    cuenta: t => t.cuenta,
  });

  return {};
})();
;
//#archivo js/games/espacio-escena.js
// Ejercicios de «Movimientos y Vistas» (Preicfes, icf-ma-espacio; spec 2026-11-25-preicfes-estructura): movimientos en el plano y
// coordenadas. Armazones en figura-kit, conteo-escena y proposiciones-escena. La imagen completa aparece al comprobar.
(() => {
  const neutro = ['Se pasó. Vuelve a mirar.', 'Le faltó. Vuelve a mirar.'], M = 6, U = 17, X = x => 170 + x * U, Y = y => 112 - y * U;
  const red = K => { let h = ''; for (let i = -M; i <= M; i++) h += K.l(X(i), Y(-M), X(i), Y(M), i ? 'lr' : 'lm') + K.l(X(-M), Y(i), X(M), Y(i), i ? 'lr' : 'lm'); for (const i of [-4, -2, 2, 4]) h += K.t(X(i), Y(0) + 14, i, 's tm') + K.t(X(0) - 6, Y(i) + 4, i, 's tm', 'end'); return h; };
  const poli = (K, ps, cls) => K.p(ps.map(([x, y]) => [X(x), Y(y)]), cls);
  // Un punto de la figura y su imagen: se arrastra la imagen de A.  T(q, p) lleva cada punto a su imagen.
  const imagen = (nombre, d) => XG.figura(nombre, {
    ini: () => ({ x: 0, y: 0 }), alto: () => 224, ms: 1100, pie: 'Arrastra el punto a donde queda A.',
    manijas: () => [{ k: ['x', 'y'], min: [-M, -M], max: [M, M], paso: 1, r: 10, en: v => [X(v.x), Y(v.y)], de: (x, y) => [(x - 170) / U, (112 - y) / U] }],
    ok(v, p) { const [x, y] = d.T(p.A, p); return v.x === x && v.y === y; }, sol(p) { const [x, y] = d.T(p.A, p); return { x, y }; }, texto: p => `(${d.T(p.A, p).join(', ')})`,
    dib: (v, K, p, f) => red(K) + (d.fondo?.(K, p) || '') + poli(K, [p.A, ...p.otros], 'fa') + K.t(X(p.A[0]), Y(p.A[1]) - 8, 'A', 'b ta') + K.f(f, poli(K, [p.A, ...p.otros].map(q => d.T(q, p)), 'fg')),
    aviso: (v, p) => d.aviso?.(v, p) || 'A no queda ahí.', bien: (v, p) => `A queda en (${d.T(p.A, p).join(', ')}).`,
  });
  imagen('traslada-punto', { T: ([x, y], p) => [x + p.v[0], y + p.v[1]], aviso: (v, p) => (v.x === p.A[0] + p.v[0] ? 'El movimiento de lado está bien: mira cuánto sube o baja.' : v.y === p.A[1] + p.v[1] ? 'La altura está bien: mira cuánto va de lado.' : 'Cuenta los cuadros desde A, no desde el origen.') });
  imagen('refleja-punto', { T: ([x, y], p) => (p.eje === 'y' ? [-x, y] : p.eje === 'x' ? [x, -y] : [y, x]), fondo: (K, p) => (p.eje === 'y' ? K.l(X(0), Y(-M), X(0), Y(M), 'lg gr') : p.eje === 'x' ? K.l(X(-M), Y(0), X(M), Y(0), 'lg gr') : K.l(X(-M), Y(-M), X(M), Y(M), 'lg gr')), aviso: () => 'La imagen queda igual de lejos de la línea, justo al frente.' });
  imagen('rota-punto', { T: ([x, y], p) => (p.g === 90 ? [-y || 0, x] : p.g === 180 ? [-x, -y] : [y, -x || 0]), fondo: K => K.c(X(0), Y(0), 5, 'fF'), aviso: (v, p) => (Math.abs(v.x ** 2 + v.y ** 2 - p.A[0] ** 2 - p.A[1] ** 2) < 1e-9 ? 'Está a la misma distancia del centro, pero no es ese giro.' : 'Al girar no cambia la distancia al centro.') });
  imagen('homotecia-punto', { T: ([x, y], p) => [x * p.k, y * p.k], fondo: K => K.c(X(0), Y(0), 5, 'fF'), aviso: (v, p) => (p.k < 0 && v.x === p.A[0] * -p.k && v.y === p.A[1] * -p.k ? 'Con factor negativo pasa al otro lado del centro.' : 'Multiplica la distancia desde el centro, en la misma recta.') });
  XG.renglones('que-movimiento', { w: 108, x: 274 });
  XG.frases('que-se-conserva');
  XG.ascensor('sube-movimiento', 100, 2, neutro);

  // ---------------------------------------------------------------------------------------------------------- coordenadas
  const libre = (nombre, d) => XG.figura(nombre, {
    ini: () => ({ x: 0, y: 0 }), alto: () => 224, ms: 900, pie: d.pie, manijas: () => [{ k: ['x', 'y'], min: [-M, -M], max: [M, M], paso: 1, r: 10, en: v => [X(v.x), Y(v.y)], de: (x, y) => [(x - 170) / U, (112 - y) / U] }],
    ok(v, p) { const [x, y] = d.meta(p); return v.x === x && v.y === y; }, sol(p) { const [x, y] = d.meta(p); return { x, y }; }, texto: p => `(${d.meta(p).join(', ')})`, dib: (v, K, p, f) => red(K) + d.dib(v, K, p, f), aviso: d.aviso, bien: d.bien,
  });
  // Cuarto vértice de un paralelogramo ABCD: D = A + C − B.
  const cuarto = p => [p.A[0] + p.C[0] - p.B[0], p.A[1] + p.C[1] - p.B[1]];
  libre('cuarto-vertice', { pie: 'Arrastra el vértice D.', meta: cuarto, dib: (v, K, p, f) => K.pl([p.A, p.B, p.C].map(([x, y]) => [X(x), Y(y)]), 'la gr') + [['A', p.A], ['B', p.B], ['C', p.C]].map(([t, [x, y]]) => K.c(X(x), Y(y), 4, 'fa') + K.t(X(x) + 9, Y(y) - 7, t, 'b ta')).join('') + K.f(f, K.pl([p.C, [v.x, v.y], p.A].map(([x, y]) => [X(x), Y(y)]), 'lg gr')),
    aviso: () => 'Los lados opuestos deben ir igual: lo que se camina de B a A, se camina de C a D.', bien: (v) => `D = (${v.x}, ${v.y}).` });
  // Punto del segmento AB que lo parte en dos.
  libre('punto-medio', { pie: 'Arrastra el punto medio.', meta: p => [(p.A[0] + p.B[0]) / 2, (p.A[1] + p.B[1]) / 2], dib: (v, K, p, f) => [['A', p.A], ['B', p.B]].map(([t, [x, y]]) => K.c(X(x), Y(y), 5, 'fa') + K.t(X(x) + 9, Y(y) - 7, t, 'b ta')).join('') + K.f(f, K.l(X(p.A[0]), Y(p.A[1]), X(p.B[0]), Y(p.B[1]), 'la gr')),
    aviso: (v, p) => (2 * v.x === p.A[0] + p.B[0] ? 'La x está bien; promedia las y.' : 2 * v.y === p.A[1] + p.B[1] ? 'La y está bien; promedia las x.' : 'Promedia las x y promedia las y.'), bien: v => `(${v.x}, ${v.y}) está a igual distancia de A y de B.` });
  // Coordenadas polares de un punto sobre un eje.  params { P: [x, y], r, g }
  XG.figura('polar-gira', {
    ini: () => ({ g: 0, r: 1 }), alto: () => 312, ms: 1000, pie: 'Mueve el giro y los pasos.', manijas: () => [{ k: 'g', min: 0, max: 345, paso: 15, et: 'giro (°)' }, { k: 'r', min: 1, max: 6, paso: 1, et: 'pasos' }],
    ok: (v, p) => v.g === p.g && v.r === p.r, sol: p => ({ g: p.g, r: p.r }), texto: p => `${p.r} pasos a ${p.g}°`,
    dib(v, K, p, f) { const q = K.at(X(0), Y(0), 70, v.g); return red(K) + K.c(X(p.P[0]), Y(p.P[1]), 6, 'fa') + K.l(X(0), Y(0), ...q, 'lg gr') + K.c(X(0), Y(0), 4, 'fF') + K.f(f, K.c(...K.at(X(0), Y(0), v.r * U, v.g), 8, 'fg')); },
    aviso: (v, p) => (v.g !== p.g ? 'No mira hacia el punto: el giro empieza a la derecha y va contra el reloj.' : 'Mira bien, pero camina otra distancia.'), bien: (v, p) => `(${p.P.join(', ')}) es ${p.r} pasos a ${p.g}°.`,
  });
  XG.renglones('polar-a-cartesiana', { w: 92, x: 274 });
  XG.frases('mismo-polar');
  XG.rotula('caja-coordenadas', {
    slots: p => p.metas.map((_, i) => ({ x: 262, y: 34 + i * 48, w: 112, h: 40 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), alto: p => Math.max(190, 34 + p.metas.length * 48 - 18),
    fondo(K, p) { const o = [84, 156], u = 22, c = (x, y, z) => K.iso(o, u, x, y, z), L = (a, b) => K.l(...c(...a), ...c(...b), 'gr'), [a, b, h] = p.d, V = [[0, 0, 0], [a, 0, 0], [0, b, 0], [0, 0, h], [a, b, 0], [a, 0, h], [0, b, h], [a, b, h]]; return [[0, 1], [0, 2], [0, 3], [1, 4], [1, 5], [2, 4], [2, 6], [3, 5], [3, 6], [4, 7], [5, 7], [6, 7]].map(([i, j]) => L(V[i], V[j])).join('') + p.ver.map(([t, q], i) => { const [x, y] = c(...q); return K.c(x, y, 5, 'fF') + K.t(x + 8, y - 6, t, 'b ta', 'start'); }).join('') + K.t(c(a + 0.6, 0, 0)[0], c(a + 0.6, 0, 0)[1] + 10, 'x', 's tm') + K.t(c(0, b + 0.6, 0)[0], c(0, b + 0.6, 0)[1], 'y', 's tm') + K.t(c(0, 0, h + 0.5)[0], c(0, 0, h + 0.5)[1], 'z', 's tm') + p.ver.map(([t], i) => K.t(196, 39 + i * 48, t, 'b', 'end')).join(''); },
    aviso(q, p) { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; }, bien: p => p.ok,
  });
  XG.ascensor('sube-distancia', 60, 1, neutro);
})();
;
//#archivo js/games/medir-escena.js
// Preicfes · Ciencias · mundo base «Medir y Leer Datos» (spec 2026-11-30-preicfes-cn-medir): instrumentos de medida y gráficas de
// dos ejes sobre XG.figura. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo que se eligió.
// Va después de conteo-escena.js, proposiciones-escena.js y espacio-escena.js (usa sus armazones).
//   regla-mide       params { a, b, max, et }            v { l }  largo en cm (a y b en mm, el objeto va de a a b)
//   probeta-desplaza params { antes, despues, max, paso } v { v }  volumen de la piedra en mL
//   llena-probeta    params { meta, max, paso, pide }     v { v }  mL que se llenan
//   balanza-masa     params { pesas: [g…], max, paso }    v { g }  masa del objeto en gramos
//   peso-planeta     params { m, g, lugar, max, paso }    v { w }  peso en newtons (m en kg)
//   pon-dato         params { xm, ym, sx, sy, ex, ey, x, y, otros } v { x, y }  el punto del dato
//   caida-cuadrado   params { k, t, max, paso }           v { d }  distancia caída: k · t²
(() => {
  const N = x => String(Math.round(x * 100) / 100);
  const mil = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------------ la regla
  const RX = (mm, p) => 30 + mm / p.max * 280;
  XG.figura('regla-mide', {
    ini: () => ({ l: 0 }),
    manijas: p => [{ k: 'l', min: 0, max: p.max / 10, paso: 0.1, et: 'largo (cm)' }],
    ok: (v, p) => R(v.l * 10) === p.b - p.a, sol: p => ({ l: (p.b - p.a) / 10 }),
    texto: p => `$${N(p.b / 10)} - ${N(p.a / 10)} = ${N((p.b - p.a) / 10)}$ cm`,
    alto: () => 200, ms: 1500, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const y = 96;
      let h = K.r(RX(p.a, p), 30, RX(p.b, p) - RX(p.a, p), 22, 'fa', 6) + K.t((RX(p.a, p) + RX(p.b, p)) / 2, 22, p.et, 's ta');
      h += K.l(RX(p.a, p), 52, RX(p.a, p), y, 'lm d') + K.l(RX(p.b, p), 52, RX(p.b, p), y, 'lm d');
      h += K.r(22, y, 296, 46, 'fc', 4);
      for (let mm = 0; mm <= p.max; mm++) {
        const big = mm % 10 === 0, med = mm % 5 === 0;
        h += K.l(RX(mm, p), y, RX(mm, p), y + (big ? 18 : med ? 13 : 8), big ? 'la' : 'lm');
        if (big) h += K.t(RX(mm, p), y + 34, mm / 10, 's');
      }
      h += K.t(170, y + 62, 'cm', 's tm');
      if (f > 0) {
        const x2 = RX(p.a + R(v.l * 10) * Math.min(1, f), p), ok = R(v.l * 10) === p.b - p.a;
        h += K.l(RX(p.a, p), 70, x2, 70, `${ok && f >= 1 ? 'lo' : 'lg'} gr`);
        if (f >= 1) h += K.t((RX(p.a, p) + x2) / 2, 66, `${N(v.l)} cm`, `s ${ok ? 'to' : 'tg'}`);
      }
      return h;
    },
    lee: v => `$${N(v.l)}$ cm`,
    aviso: (v, p) => (R(v.l * 10) === p.b && p.a ? 'Esa es la marca donde termina: el objeto no empieza en el cero.' : R(v.l * 10) > p.b - p.a ? 'Quedó más largo que el objeto.' : 'Quedó más corto que el objeto.'),
    bien: (v, p) => `Mide ${N((p.b - p.a) / 10)} cm.`,
  });

  // ------------------------------------------------------------------------------------------------------ la probeta
  // Una probeta: marcas cada (max/10); nivel en mL; piedra opcional dentro.
  const probeta = (K, x, mL, p, cls, rotulo, piedra) => {
    const Y = v => 188 - v / p.max * 150;
    let h = K.r(x - 26, 36, 52, 154, 'fc', 6) + K.r(x - 24, Y(mL), 48, 188 - Y(mL), cls, 3);
    for (let i = 1; i <= 10; i++) h += K.l(x - 26, Y(p.max * i / 10), x - (i % 5 ? 18 : 12), Y(p.max * i / 10), 'lm');
    for (const i of [5, 10]) h += K.t(x - 30, Y(p.max * i / 10) + 4, mil(p.max * i / 10), 's tm', 'end');
    if (piedra) h += K.c(x, 176, 11, 'fF');
    return h + K.t(x, 206, rotulo, 's tm');
  };
  XG.figura('probeta-desplaza', {
    ini: () => ({ v: 0 }),
    manijas: p => [{ k: 'v', min: 0, max: p.max, paso: p.paso, et: 'volumen de la piedra (mL)' }],
    ok: (v, p) => v.v === p.despues - p.antes, sol: p => ({ v: p.despues - p.antes }),
    texto: p => `$${p.despues} - ${p.antes} = ${p.despues - p.antes}$ mL`,
    alto: () => 240, ms: 1500, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const Y = q => 188 - q / p.max * 150;
      let h = probeta(K, 92, p.antes, p, 'fa', 'antes') + probeta(K, 248, p.despues, p, 'fa', 'con la piedra', true);
      h += K.t(92, Y(p.antes) - 6, `${p.antes} mL`, 's ta') + K.t(248, Y(p.despues) - 6, `${p.despues} mL`, 's ta');
      if (f > 0) {
        const alto = Math.min(1, f) * v.v, ok = v.v === p.despues - p.antes;
        h += K.l(290, Y(p.antes), 290, Y(p.antes + alto), `${ok && f >= 1 ? 'lo' : 'lg'} gr`);
        if (f >= 1) h += K.t(296, Y(p.antes + v.v / 2) + 4, `${v.v}`, `s ${ok ? 'to' : 'tg'}`, 'start');
      }
      return h;
    },
    lee: v => `$${v.v}$ mL`,
    aviso: (v, p) => (v.v === p.despues ? 'Ese es el nivel con la piedra: falta quitar el agua que ya había.' : v.v > p.despues - p.antes ? 'La piedra subió menos que eso.' : 'La piedra hizo subir más el agua.'),
    bien: (v, p) => `La piedra ocupa ${v.v} mL.`,
  });
  XG.figura('llena-probeta', {
    ini: () => ({ v: 0 }),
    manijas: p => [{ k: 'v', min: 0, max: p.max, paso: p.paso, et: 'mililitros' }],
    ok: (v, p) => v.v === p.meta, sol: p => ({ v: p.meta }),
    texto: p => `${p.pide} son $${mil(p.meta)}$ mL`,
    alto: () => 240, ms: 1400, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const Y = q => 188 - q / p.max * 150;
      let h = K.r(100, 8, 140, 22, 'fc', 8) + K.t(170, 24, `Pide: ${p.pide}`, 's ta') + probeta(K, 170, v.v, p, 'fa', `${mil(v.v)} mL`);
      if (f >= 1) h += K.l(140, Y(p.meta), 200, Y(p.meta), `${v.v === p.meta ? 'lo' : 'lg'} d gr`) + K.t(208, Y(p.meta) + 4, 'la raya buena', 's tm', 'start');
      return h;
    },
    lee: v => `$${mil(v.v)}$ mL`,
    aviso: (v, p) => (v.v > p.meta ? 'Pasaste la cantidad pedida: revisa cuántos mililitros tiene un litro.' : 'Falta líquido: revisa cuántos mililitros tiene un litro.'),
    bien: (v, p) => `${p.pide}: ${mil(v.v)} mL.`,
  });

  // ------------------------------------------------------------------------------------------------------ la balanza
  XG.figura('balanza-masa', {
    ini: () => ({ g: 0 }),
    manijas: p => [{ k: 'g', min: 0, max: p.max, paso: p.paso, et: 'masa del objeto (g)' }],
    ok: (v, p) => v.g === p.pesas.reduce((a, b) => a + b, 0), sol: p => ({ g: p.pesas.reduce((a, b) => a + b, 0) }),
    texto: p => `$${p.pesas.join(' + ')} = ${mil(p.pesas.reduce((a, b) => a + b, 0))}$ g`,
    alto: () => 206, ms: 1500, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      // Mientras se responde, la balanza está derecha. Al comprobar, a la izquierda va la masa dicha: el lado pesado baja.
      const total = p.pesas.reduce((a, b) => a + b, 0), g = f >= 1 ? (v.g === total ? 0 : v.g < total ? -12 : 12) : 0, yl = 112 + g, yr = 112 - g;
      let h = K.p([[150, 188], [190, 188], [170, 130]], 'fa') + K.l(40, yl, 300, yr, 'la gr');
      h += K.r(24, yl - 46, 72, 44, 'fa', 8) + K.t(60, yl - 19, '?', 'B') + K.t(60, yl - 52, 'objeto', 's tm');
      const w = Math.min(34, 110 / p.pesas.length);
      p.pesas.forEach((m, i) => { const x = 252 - p.pesas.length * w / 2 + i * w; h += K.r(x + 1, yr - 24 - (i % 2) * 28, w - 2, 22, 'fg', 4) + K.t(x + w / 2, yr - 8 - (i % 2) * 28, m, 's'); });
      if (f >= 1) h += K.t(170, 204, v.g === total ? 'quedó derecha' : 'se inclinó', `s ${v.g === total ? 'to' : 'tg'}`);
      return h;
    },
    lee: v => `$${mil(v.g)}$ g`,
    aviso: (v, p) => (v.g > p.pesas.reduce((a, b) => a + b, 0) ? 'Ese objeto tendría más masa que las pesas: la balanza bajaría de su lado.' : 'Faltan gramos: suma todas las pesas.'),
    bien: v => `El objeto tiene ${mil(v.g)} g.`,
  });

  // ------------------------------------------------------------------------------------------------------ el dinamómetro
  XG.figura('peso-planeta', {
    ini: () => ({ w: 0 }),
    manijas: p => [{ k: 'w', min: 0, max: p.max, paso: p.paso, et: 'peso (newtons)' }],
    ok: (v, p) => Math.abs(v.w - p.m * p.g) < 1e-6, sol: p => ({ w: R(p.m * p.g * 100) / 100 }),
    texto: p => `$P = m \\cdot g = ${p.m} \\cdot ${p.g} = ${N(p.m * p.g)}$ N`,
    alto: () => 220, ms: 1600, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const total = p.m * p.g, y = 60 + (f >= 1 ? Math.min(70, 70 * v.w / p.max) : 40) * 1;
      let h = K.r(10, 8, 320, 30, 'fc', 8) + K.t(170, 28, `${p.lugar}: g = ${p.g} N por cada kg`, 's ta') + K.l(110, 44, 230, 44, 'la gr') + K.l(170, 44, 170, 56, 'lm');
      let zig = []; for (let i = 0; i <= 10; i++) zig.push([170 + (i % 2 ? 12 : -12), 56 + (y - 56) * i / 10]);
      h += K.pl(zig, 'lm') + K.r(130, y, 80, 46, 'fa', 8) + K.t(170, y + 28, `${p.m} kg`, 'b');
      if (f >= 1) h += K.t(170, 214, v.w === total ? `el resorte marca ${N(total)} N` : 'el resorte marca otra cosa', `s ${v.w === total ? 'to' : 'tg'}`);
      return h;
    },
    lee: v => `$${N(v.w)}$ N`,
    aviso: (v, p) => (v.w === p.m ? 'Esa es la masa en kilogramos: el peso es la masa multiplicada por g.' : v.w > p.m * p.g ? 'Quedó más peso del que corresponde.' : 'Quedó menos peso del que corresponde.'),
    bien: (v, p) => `${p.m} kg pesan ${N(v.w)} N allí.`,
  });

  // ------------------------------------------------------------------------------------------------------ el dato en el plano
  const PX = (x, p) => 52 + x / p.xm * 262, PY = (y, p) => 172 - y / p.ym * 142;
  XG.figura('pon-dato', {
    ini: () => ({ x: 0, y: 0 }), alto: () => 224, ms: 1200, pie: 'Arrastra el punto.',
    manijas: p => [{ k: ['x', 'y'], min: [0, 0], max: [p.xm, p.ym], paso: [p.sx, p.sy], r: 10, en: v => [PX(v.x, p), PY(v.y, p)], de: (a, b) => [(a - 52) / 262 * p.xm, (172 - b) / 142 * p.ym] }],
    ok: (v, p) => v.x === p.x && v.y === p.y, sol: p => ({ x: p.x, y: p.y }),
    texto: p => `${p.ex} $${p.x}$ y ${p.ey} $${p.y}$`,
    dib(v, K, p, f) {
      let h = '';
      for (let x = 0; x <= p.xm; x += p.sx) h += K.l(PX(x, p), 30, PX(x, p), 172, x ? 'lr' : 'lm') + K.t(PX(x, p), 188, x, 's tm');
      for (let y = 0; y <= p.ym; y += p.sy) h += K.l(52, PY(y, p), 314, PY(y, p), y ? 'lr' : 'lm') + K.t(46, PY(y, p) + 4, y, 's tm', 'end');
      h += K.t(188, 206, p.ex, 's ta') + K.t(54, 20, p.ey, 's ta', 'start');
      h += (p.otros || []).map(([a, b]) => K.c(PX(a, p), PY(b, p), 4.5, 'fa')).join('');
      if (f >= 1) h += K.l(PX(p.x, p), PY(0, p), PX(p.x, p), PY(p.y, p), 'lo d') + K.l(PX(0, p), PY(p.y, p), PX(p.x, p), PY(p.y, p), 'lo d');
      return h;
    },
    lee: (v, p) => `$(${v.x}, ${v.y})$`,
    aviso: (v, p) => (v.x === p.y && v.y === p.x ? 'Quedaron cambiados: el primer valor va en el eje de abajo.' : v.x !== p.x ? `Revisa el eje de abajo: ${p.ex}.` : `Revisa el eje de la izquierda: ${p.ey}.`),
    bien: (v, p) => `Ese dato va en ${p.ex} ${v.x} y ${p.ey} ${v.y}.`,
  });

  // ------------------------------------------------------------------------------------------------------ al cuadrado
  XG.figura('caida-cuadrado', {
    ini: () => ({ d: 0 }),
    manijas: p => [{ k: 'd', min: 0, max: p.max, paso: p.paso, et: 'metros caídos' }],
    ok: (v, p) => v.d === p.k * p.t * p.t, sol: p => ({ d: p.k * p.t * p.t }),
    texto: p => `$${p.k} \\cdot ${p.t}^2 = ${p.k * p.t * p.t}$ m`,
    alto: () => 246, ms: 1700, pie: 'Mueve la perilla. Al comprobar, la pelota cae.',
    dib(v, K, p, f) {
      const top = 34, H = 170, Y = m => top + m / p.max * H;
      let h = K.t(84, 22, 'segundos → metros', 's tm') + K.l(190, top, 190, top + H, 'lm');
      for (let t = 1; t < p.t; t++) h += K.c(190, Y(p.k * t * t), 5, 'fa') + K.t(206, Y(p.k * t * t) + 4, `${t} s: ${p.k * t * t} m`, 's', 'start');
      h += K.c(190, Y(0), 5, 'fa') + K.t(174, Y(0) + 4, '0 s: 0 m', 's', 'end') + K.t(206, top + H + 22, `${p.t} s: ¿cuántos metros?`, 's ta', 'middle');
      const d = f > 0 ? v.d * Math.min(1, f) : 0;
      h += K.c(190, Y(d), 9, 'fF');
      if (f >= 1) h += K.l(160, Y(p.k * p.t * p.t), 220, Y(p.k * p.t * p.t), `${v.d === p.k * p.t * p.t ? 'lo' : 'lg'} d gr`);
      return h;
    },
    lee: v => `$${v.d}$ m`,
    aviso: (v, p) => { const k = p.k, t = p.t; return v.d === k * (t - 1) ** 2 + k * (2 * t - 3) ? 'No suma lo mismo cada segundo: las diferencias van creciendo.' : v.d === k * t * (t - 1) || v.d === k * t ? 'No es proporcional al tiempo: crece con el tiempo al cuadrado.' : v.d > k * t * t ? 'Cayó menos que eso.' : 'Cayó más que eso.'; },
    bien: (v, p) => `En ${p.t} segundos cae ${v.d} m.`,
  });

  // ------------------------------------------------------------------------------------------------------ renglones, frases y cuenta
  XG.renglones('convierte-unidades', { w: 84, x: 270 });
  XG.renglones('que-mide', { w: 112, x: 264 });
  XG.renglones('tipo-relacion', { w: 100, x: 270 });
  XG.frases('elige-unidad', 'Toca todas las medidas razonables.');
  XG.frases('toca-ejes', 'Toca todas las oraciones correctas.');
  XG.cuenta('escalera-unidades', 108, (K, p, f) => {
    const w = 320 / p.escalones.length;
    return p.escalones.map((t, i) => K.r(10 + i * w + 3, 16 + i * 14, w - 6, 34, i === 0 ? 'fa' : 'fc', 8) + K.t(10 + (i + 0.5) * w, 38 + i * 14, t, 'b') + (i ? K.t(10 + (i + 0.5) * w, 66 + i * 14, p.por[i - 1], 's ta') : '')).join('');
  });
  XG.ascensor('sube-medida', 400, 10, ['Subió de más: revisa por cuánto se multiplica o se divide.', 'Se quedó corto: revisa por cuánto se multiplica o se divide.']);
  XG.ascensor('sube-dato', 60, 1, ['Te pasaste: vuelve a leer los datos.', 'Te quedaste corto: vuelve a leer los datos.']);
})();
;
//#archivo js/games/dispersion-escena.js
// Ejercicios de «Dispersión y Comparación», «Números y Sucesiones» y «Ciencia y Sociedad» (Preicfes; spec
// 2026-11-25-preicfes-estructura). Armazones en figura-kit, conteo-escena, logica-kit y proposiciones-escena. La escena no dice el
// resultado mientras se responde.
(() => {
  const neutro = ['Se pasó. Vuelve a mirar.', 'Le faltó. Vuelve a mirar.'], N = x => Math.round(x * 100) / 100, sum = d => d.reduce((a, b) => a + b, 0);
  const EJE = (K, hi, y, paso = 1, lo = 0) => { const X = x => 24 + (x - lo) / (hi - lo) * 292; let h = K.l(24, y, 316, y, 'lm'); for (let i = lo; i <= hi; i += paso) h += K.l(X(i), y - 4, X(i), y + 4, 'lm') + K.t(X(i), y + 18, i, 's tm'); return [X, h]; };
  const puntos = (K, d, X, y, cls = 'fa') => { const n = {}; return d.map(x => { n[x] = (n[x] || 0) + 1; return K.c(X(x), y - 4 - n[x] * 13, 6, cls); }).join(''); };
  // ---------------------------------------------------------------------------------------------- rango, varianza, desviación
  // Punto de equilibrio: las desviaciones suman 0.  params { d, hi }
  XG.figura('desvios-cero', {
    ini: () => ({ m: 0 }), alto: () => 210, ms: 1000, pie: 'Mueve el punto de apoyo.', manijas: p => [{ k: 'm', min: 0, max: p.hi, paso: 1, et: 'apoyo' }], ok: (v, p) => v.m * p.d.length === sum(p.d), sol: p => ({ m: sum(p.d) / p.d.length }), texto: p => `${sum(p.d) / p.d.length}`,
    dib(v, K, p, f) { const [X, h] = EJE(K, p.hi, 92, p.hi > 12 ? 2 : 1), s = sum(p.d.map(x => x - v.m)); return h + puntos(K, p.d, X, 92) + K.l(X(v.m), 92, X(v.m), 70, 'lg d') + K.p([[X(v.m), 115], [X(v.m) - 8, 129], [X(v.m) + 8, 129]], 'fg') + K.f(f, K.t(170, 148, `desviaciones: ${s > 0 ? '+' : ''}${N(s)}`, 'b')); },
    aviso: (v, p) => (v.m * p.d.length < sum(p.d) ? 'Las desviaciones de la derecha pesan más.' : 'Las desviaciones de la izquierda pesan más.'), bien: (v) => `Alrededor de ${v.m} las desviaciones suman 0: es el promedio.`,
  });
  // Cambia el dato mayor hasta un rango pedido.  params { d (sin el mayor), rango, hi }
  XG.figura('mueve-rango', {
    ini: p => ({ x: Math.max(...p.d) }), alto: () => 190, ms: 900, pie: 'Mueve el dato mayor.', manijas: p => [{ k: 'x', min: Math.max(...p.d), max: p.hi, paso: 1, et: 'dato mayor' }], ok: (v, p) => v.x - Math.min(...p.d) === p.rango, sol: p => ({ x: Math.min(...p.d) + p.rango }), texto: p => `${Math.min(...p.d) + p.rango}`,
    dib(v, K, p, f) { const [X, h] = EJE(K, p.hi, 92, p.hi > 12 ? 2 : 1); return h + puntos(K, p.d, X, 92) + K.c(X(v.x), 75, 6, 'ff') + K.f(f, K.l(X(Math.min(...p.d)), 120, X(v.x), 120, 'la gr') + K.t(170, 138, `${N(v.x)} − ${Math.min(...p.d)} = ${N(v.x - Math.min(...p.d))}`, 'b')); },
    aviso: (v, p) => (v.x === p.rango ? 'Ese es el rango: falta contarlo desde el dato menor.' : v.x - Math.min(...p.d) < p.rango ? 'Con ese dato el rango es menor.' : 'Con ese dato el rango es mayor.'), bien: (v, p) => `De ${Math.min(...p.d)} a ${v.x} hay ${p.rango}.`,
  });
  XG.renglones('varianza-pasos', { w: 80, x: 280 });
  XG.frases('mas-disperso');
  XG.renglones('suma-igual', { w: 84, x: 278 });
  XG.renglones('elige-regular', { w: 92, x: 276 });
  XG.ascensor('sube-varianza', 60, 1, neutro);
  // --------------------------------------------------------------------------------------------------- percentiles y cajas
  const mediana = d => (d.length % 2 ? d[(d.length - 1) / 2] : (d[d.length / 2 - 1] + d[d.length / 2]) / 2), cuart = d => { const m = Math.floor(d.length / 2); return [mediana(d.slice(0, m)), mediana(d), mediana(d.slice(-m))]; };
  // Arma la caja de unos datos ordenados.  params { d, hi }
  XG.figura('arma-caja', {
    ini: () => ({ a: 0, b: 0, c: 0 }), alto: () => 300, ms: 1000, pie: 'Mueve los tres cortes.', manijas: p => [['a', 'primer cuartil'], ['b', 'mediana'], ['c', 'tercer cuartil']].map(([k, et]) => ({ k, min: 0, max: p.hi, paso: 1, et })),
    ok(v, p) { const q = cuart(p.d); return v.a === q[0] && v.b === q[1] && v.c === q[2]; }, sol(p) { const [a, b, c] = cuart(p.d); return { a, b, c }; }, texto: p => cuart(p.d).join(', '),
    dib(v, K, p, f) { const [X, h] = EJE(K, p.hi, 84, p.hi > 12 ? 2 : 1), lo = Math.min(...p.d), hi = Math.max(...p.d); return h + puntos(K, p.d, X, 84) + K.f(f, K.l(X(lo), 124, X(hi), 124, 'gr') + K.r(X(Math.min(v.a, v.c)), 110, Math.abs(X(v.c) - X(v.a)), 28, 'fa', 2) + K.l(X(v.b), 110, X(v.b), 138, 'lg gr')); },
    aviso(v, p) { const q = cuart(p.d); return v.b !== q[1] ? 'La mediana deja la misma cantidad de datos a cada lado.' : v.a !== q[0] ? 'El primer cuartil es la mediana de la mitad de abajo.' : 'El tercer cuartil es la mediana de la mitad de arriba.'; }, bien: (v) => `Cuartiles ${v.a}, ${v.b} y ${v.c}.`,
  });
  const caja = (K, q, X, y, cls) => K.l(X(q[0]), y, X(q[4]), y, 'gr') + K.l(X(q[0]), y - 8, X(q[0]), y + 8, 'gr') + K.l(X(q[4]), y - 8, X(q[4]), y + 8, 'gr') + K.r(X(q[1]), y - 12, X(q[3]) - X(q[1]), 24, cls, 2) + K.l(X(q[2]), y - 12, X(q[2]), y + 12, 'lg gr');
  XG.renglones('lee-caja', { w: 72, x: 282, y0: 118, fondo(K, p) { const [X, h] = EJE(K, p.hi, 58, p.paso); return h + caja(K, p.q, X, 26, 'fa'); } });
  XG.renglones('compara-cajas', { w: 72, x: 282, y0: 148, fondo(K, p) { const [X, h] = EJE(K, p.hi, 92, p.paso); return h + caja(K, p.A, X, 20, 'fa') + caja(K, p.B, X, 60, 'ff') + K.t(10, 24, 'A', 'b ta', 'start') + K.t(10, 64, 'B', 'b tf', 'start'); } });
  // Cuántos quedan por debajo de un percentil.  params { n, pc, max }
  XG.figura('percentil-puesto', {
    ini: () => ({ k: 0 }), alto: () => 190, ms: 900, pie: 'Mueve cuántos quedan por debajo.', manijas: p => [{ k: 'k', min: 0, max: p.n, paso: p.paso || 1, et: 'por debajo' }], ok: (v, p) => v.k * 100 === p.n * p.pc, sol: p => ({ k: p.n * p.pc / 100 }), texto: p => `${p.n * p.pc / 100}`,
    dib(v, K, p, f) { const w = 292 * v.k / p.n; return K.r(24, 40, 292, 34, 'fc', 3) + K.r(24, 40, w, 34, 'fa', 3) + K.t(24, 30, '0', 's tm') + K.t(316, 30, `${p.n} personas`, 's tm', 'end') + K.f(f, K.t(170, 104, `${N(v.k)} de ${p.n}: ${N(v.k / p.n * 100)} %`, 'b')); },
    aviso: (v, p) => (v.k === p.pc ? 'El percentil es un porcentaje, no el número de personas.' : v.k * 100 < p.n * p.pc ? 'Son menos que ese porcentaje.' : 'Son más que ese porcentaje.'), bien: (v, p) => `${v.k} de ${p.n} es el ${p.pc} %.`,
  });
  XG.frases('dice-la-caja');
  XG.ascensor('sube-percentil', 100, 2, neutro);
  // ------------------------------------------------------------------------------------------------------------ correlación
  // Predice con la tendencia.  params { pts, m, b, x, tol, hx, hy }
  XG.figura('predice-nube', {
    ini: () => ({ y: 0 }), alto: () => 224, ms: 1000, pie: 'Mueve la predicción.', manijas: p => [{ k: 'y', min: 0, max: p.hy, paso: 1, et: 'predicción' }], ok: (v, p) => Math.abs(v.y - (p.m * p.x + p.b)) <= p.tol, sol: p => ({ y: p.m * p.x + p.b }), texto: p => `cerca de ${p.m * p.x + p.b}`,
    dib(v, K, p, f) { const X = x => 36 + x / p.hx * 280, Y = y => 140 - y / p.hy * 124; return K.l(36, 140, 320, 140, 'lm') + K.l(36, 10, 36, 140, 'lm') + p.pts.map(([x, y]) => K.c(X(x), Y(y), 5, 'fa')).join('') + K.l(X(p.x), 140, X(p.x), 12, 'lm d') + K.t(X(p.x), 156, p.x, 's tm') + K.c(X(p.x), Y(v.y), 7, 'ff') + [p.hy / 2, p.hy].map(y => K.t(30, Y(y) + 4, y, 's tm', 'end')).join('') + K.f(f, K.l(X(0), Y(p.b), X(p.hx), Y(p.m * p.hx + p.b), 'lg d')); },
    aviso: (v, p) => (v.y < p.m * p.x + p.b ? 'Queda por debajo de la tendencia.' : 'Queda por encima de la tendencia.'), bien: (v, p) => `La tendencia pasa cerca de ${p.m * p.x + p.b}.`,
  });
  // El punto que se sale de la tendencia.  params { pts: [[x, y]], raro, hx, hy }
  const PX = (p, q) => [40 + q[0] / p.hx * 264, 150 - q[1] / p.hy * 130];
  XG.marca('punto-raro', {
    sitios: p => p.pts.map(q => ({ x: PX(p, q)[0], y: PX(p, q)[1], w: 24, h: 24 })), cara: (K, p, i) => K.c(...PX(p, p.pts[i]), 5, 'fa'), alto: () => 176, nombre: (p, i) => `punto ${i + 1}`, fondo: K => K.l(30, 160, 320, 160, 'lm') + K.l(30, 8, 30, 160, 'lm'),
    sol: p => [p.raro], aviso: () => 'Ese sigue la tendencia de los demás, o falta uno: busca el que está lejos del grupo.', bien: p => p.ok, texto: p => `(${p.pts[p.raro].join(', ')})`, pie: 'Toca el punto que se sale.',
  });
  XG.renglones('signo-correlacion', { w: 92, x: 276 });
  XG.renglones('fuerza-r', { w: 116, x: 270 });
  XG.renglones('tercer-factor', { w: 130, x: 262 });
  XG.frases('causa-o-no');
  XG.ascensor('sube-nube', 60, 1, neutro);

  // ===================================================================================== Números y Sucesiones
  // Punto de una fracción en la recta.  params { n, d, hi }
  XG.figura('fraccion-recta', {
    ini: () => ({ k: 0 }), alto: () => 180, ms: 900, pie: 'Mueve el punto.', manijas: p => [{ k: 'k', min: 0, max: p.hi * p.partes, paso: 1, et: 'marcas' }], ok: (v, p) => v.k * p.d === p.n * p.partes, sol: p => ({ k: p.n * p.partes / p.d }), texto: p => `${p.n * p.partes / p.d} marcas`,
    dib(v, K, p, f) { const T = p.hi * p.partes, X = k => 30 + k / T * 280; let h = K.l(30, 60, 310, 60, 'gr'); for (let i = 0; i <= T; i++) h += K.l(X(i), i % p.partes ? 55 : 50, X(i), i % p.partes ? 65 : 70, 'lm') + (i % p.partes ? '' : K.t(X(i), 86, i / p.partes, 's')); return h + K.c(X(v.k), 60, 7, 'ff') + K.t(170, 24, p.et, 'b') + K.f(f, K.t(170, 110, `${N(v.k)} de ${p.partes}: ${N(v.k / p.partes)}`, 'b')); },
    aviso: (v, p) => (v.k * p.d < p.n * p.partes ? 'Ese punto vale menos.' : 'Ese punto vale más.'), bien: (v, p) => `${v.k} marcas de ${p.partes} por unidad.`,
  });
  // Exponente de una notación científica.  params { m, et, e, lo, hi }
  const SUP = n => [...String(n)].map(c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])).join('');
  XG.figura('coma-cientifica', {
    ini: () => ({ e: 0 }), alto: () => 170, ms: 900, pie: 'Mueve el exponente.', manijas: p => [{ k: 'e', min: p.lo, max: p.hi, paso: 1, et: 'exponente' }], ok: (v, p) => v.e === p.e, sol: p => ({ e: p.e }), texto: p => `${p.m} · 10${SUP(p.e)}`,
    dib(v, K, p, f) { const e = Math.round(v.e); return K.t(170, 40, p.et, 'B') + K.t(170, 84, `${p.m} · 10${SUP(e)}`, 'B ta') + K.f(f, K.t(170, 112, e === p.e ? 'son iguales' : 'no son iguales', 's tm')); },
    aviso: (v, p) => (Math.sign(v.e) !== Math.sign(p.e) ? 'Mira si el número es mayor que 10 o menor que 1.' : Math.abs(v.e) > Math.abs(p.e) ? 'Corriste la coma de más.' : 'A la coma le faltó correr.'), bien: (v, p) => `La coma corre ${Math.abs(p.e)} lugares.`,
  });
  XG.renglones('fraccion-decimal', { w: 76, x: 280 });
  XG.renglones('opera-cientifica', { w: 96, x: 272 });
  XG.frases('entre-los-dos');
  XG.renglones('a-que-conjunto', { w: 112, x: 270 });
  XG.ascensor('sube-fraccion', 100, 2, neutro);
  // Cuánto se cruzan dos grupos.  params { a, b, total, A, B, fuera }
  XG.figura('cruce-grupos', {
    ini: () => ({ k: 0 }), alto: () => 200, ms: 1000, pie: 'Mueve los que están en los dos.', manijas: p => [{ k: 'k', min: 0, max: Math.min(p.a, p.b), paso: 1, et: 'en los dos' }], ok: (v, p) => p.a + p.b - v.k + p.fuera === p.total, sol: p => ({ k: p.a + p.b + p.fuera - p.total }), texto: p => `${p.a + p.b + p.fuera - p.total}`,
    dib(v, K, p, f) { return K.r(20, 10, 300, 126, 'fn', 6) + K.c(130, 74, 50, 'fa') + K.c(210, 74, 50, 'fg') + K.t(28, 26, `${p.A}: ${p.a}`, 's ta', 'start') + K.t(312, 26, `${p.B}: ${p.b}`, 's tg', 'end') + K.t(170, 79, Math.round(v.k), 'b') + K.t(300, 128, p.fuera, 's tm') + K.f(f, K.t(112, 79, p.a - Math.round(v.k), 'b') + K.t(228, 79, p.b - Math.round(v.k), 'b')); },
    aviso(v, p) { const t = p.a + p.b - v.k + p.fuera; return t > p.total ? 'Así habría más personas que el total: se están contando dos veces.' : 'Así sobrarían personas sin ubicar.'; }, bien: (v, p) => `${p.a} + ${p.b} − ${v.k} + ${p.fuera} = ${p.total}.`,
  });
  // Zonas de dos conjuntos.  params { pide, zonas, mira: [por zona], ok }
  const ZN = [[104, 84, 'solo A'], [170, 84, 'A y B'], [236, 84, 'solo B'], [298, 146, 'fuera']];
  XG.marca('pinta-zona', {
    sitios: () => ZN.map(([x, y]) => ({ x, y, w: 44, h: 40 })), cara: (K, p, i, on) => K.t(ZN[i][0], ZN[i][1] + 6, on ? '✓' : '', 'b ta'), alto: () => 176, nombre: (p, i) => ZN[i][2], fondo: K => K.r(12, 8, 316, 160, 'fn', 8) + K.c(134, 84, 62, 'fa') + K.c(206, 84, 62, 'fg') + K.t(70, 30, 'A', 'b ta') + K.t(270, 30, 'B', 'b tg'),
    sol: p => p.zonas, aviso(on, p) { const i = on.findIndex((x, k) => x !== p.zonas.includes(k)); return p.mira[i]; }, bien: p => p.ok, texto: p => p.zonas.map(i => ZN[i][2]).join('; '), pie: 'Toca todas las zonas que cumplen.',
  });
  XG.rotula('llena-zonas', {
    slots: () => [{ x: 102, y: 84, w: 50, h: 38 }, { x: 170, y: 84, w: 46, h: 38 }, { x: 238, y: 84, w: 50, h: 38 }, { x: 290, y: 146, w: 50, h: 34 }], fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.map((m, i) => `${ZN[i][2]}: ${m}`).join('; '), alto: () => 176, fondo: (K, p) => K.r(12, 8, 316, 160, 'fn', 8) + K.c(134, 84, 62, 'fa') + K.c(206, 84, 62, 'fg') + K.t(66, 28, p.A, 's ta') + K.t(274, 28, p.B, 's tg'),
    aviso(q, p) { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; }, bien: p => p.ok,
  });
  XG.renglones('cuantos-conjunto', { w: 64, x: 284 });
  XG.frases('verdad-conjuntos');
  XG.ascensor('sube-conjunto', 60, 1, neutro);
  // Qué término vale lo pedido.  params { a, d (suma) | r (razón), meta, max }
  const term = (p, n) => (p.r ? p.a * p.r ** (n - 1) : p.a + p.d * (n - 1)), cual = p => { let n = 1; while (n < p.max && Math.abs(term(p, n) - p.meta) > 1e-9) n++; return n; };
  XG.figura('que-termino', {
    ini: () => ({ n: 1 }), alto: () => 176, ms: 900, pie: 'Mueve el lugar.', manijas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, et: 'lugar' }], ok: (v, p) => Math.abs(term(p, v.n) - p.meta) < 1e-9, sol: p => ({ n: cual(p) }), texto: p => `el lugar ${cual(p)}`,
    dib(v, K, p, f) { const n = Math.round(v.n); return [1, 2, 3].map(i => K.r(28 + (i - 1) * 62, 30, 54, 38, 'fa', 5) + K.t(55 + (i - 1) * 62, 55, N(term(p, i)), 'b')).join('') + K.t(224, 55, '…', 'b') + K.r(246, 30, 66, 38, 'ff', 5) + K.t(279, 55, p.meta, 'b') + K.t(279, 84, `lugar ${n}`, 's tm') + K.f(f, K.t(170, 110, `en el lugar ${n} está ${N(term(p, n))}`, 's')); },
    aviso(v, p) { return `En el lugar ${v.n} está ${N(term(p, v.n))}.`; }, bien: (v, p) => `En el lugar ${v.n} está ${p.meta}.`,
  });
  XG.renglones('suma-o-multiplica', { w: 108, x: 272 });
  XG.renglones('se-acerca-a', { w: 76, x: 280 });
  XG.renglones('lugar-lejano', { w: 76, x: 280 });
  XG.frases('tiene-limite');
  // Cuántas mitades hasta que falte a lo sumo 1/tope.  params { tope, max }
  XG.figura('mitades-faltan', {
    ini: () => ({ n: 0 }), alto: () => 176, ms: 1000, pie: 'Mueve cuántos pasos.', manijas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, et: 'pasos' }], ok: (v, p) => v.n === Math.ceil(Math.log2(p.tope)), sol: p => ({ n: Math.ceil(Math.log2(p.tope)) }), texto: p => `${Math.ceil(Math.log2(p.tope))} pasos`,
    dib(v, K, p, f) { const n = Math.round(v.n); return K.l(30, 60, 310, 60, 'lm') + K.t(30, 84, '0', 's') + K.t(310, 84, 'meta', 's') + [1, 2, 3].map(i => K.c(30 + 280 * (1 - 0.5 ** i), 60, 4, 'fa')).join('') + K.f(f, K.r(30, 54, 280 * (1 - 0.5 ** n), 12, 'fg', 2) + K.t(170, 110, n ? `falta 1/${2 ** n}` : 'falta todo', 'b')); },
    aviso: (v, p) => (2 ** v.n < p.tope ? `Con ${v.n} todavía falta ${v.n ? `1/${2 ** v.n}` : 'todo'}.` : 'Ya alcanzaba con menos pasos.'), bien: (v) => `Falta 1/${2 ** v.n}.`,
  });
  XG.ascensor('sube-sucesion', 100, 2, neutro);

  // ======================================================================================== Ciencia y Sociedad
  XG.renglones('riesgo-grupos', { w: 84, x: 278 });
  XG.renglones('solida-o-no', { w: 100, x: 276 });
  XG.frases('buena-evidencia');
  // Huella: cuántos para compensar.  params { gasta, cada, max, et, u }
  XG.figura('compensa-justo', {
    ini: () => ({ n: 0 }), alto: () => 170, ms: 900, pie: 'Mueve la cantidad.', manijas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, et: p.et }], ok: (v, p) => v.n * p.cada === p.gasta, sol: p => ({ n: p.gasta / p.cada }), texto: p => `${p.gasta / p.cada} ${p.et}`,
    dib(v, K, p, f) { const u = 270 / (p.max * p.cada), n = Math.round(v.n), w = p.cada * u; return K.r(30, 22, p.gasta * u, 26, 'ff', 2) + K.t(34, 40, `${p.gasta} ${p.u}`, 's', 'start') + Array.from({ length: n }, (_, i) => K.r(30 + i * (f ? w : 5), 58, f ? Math.max(2, w - 1) : 4, 26, 'fa', 1)).join('') + K.f(f, K.t(170, 104, `${n} · ${p.cada} = ${n * p.cada} ${p.u}`, 'b')); },
    aviso: (v, p) => (v.n * p.cada < p.gasta ? 'No alcanza.' : 'Sobra: se puede con menos.'), bien: (v, p) => `${v.n} por ${p.cada}: ${p.gasta} ${p.u}.`,
  });
  XG.ascensor('sube-evidencia', 100, 2, neutro);
})();
;
//#archivo js/games/conjuntos-escena.js
// Ejercicios de «Conjuntos» (pu-cj-1 y pu-cj-2) con las escenas de la explicación: los círculos y sus zonas, y las barras que se solapan.
// Armazones en figura-kit, logica-kit, conteo-escena (XG.cuenta, XG.ascensor) y proposiciones-escena (XG.renglones, XG.frases).
(() => {
  const R = Math.round, idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f);
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const neutro = ['Se pasó: algo se contó dos veces o de sobra.', 'Le faltó: algo quedó sin contar.'];
  // Dos círculos: a = solo A, i = los dos, b = solo B, o = afuera.  Centro (x, y), radio r, separados d a cada lado.
  const zona = (k, x, y, r, d) => { const h = Math.sqrt(r * r - d * d), u = y - h, v = y + h, A = `A${r} ${r} 0`; return k === 'a' ? `M${x} ${u} ${A} 1 0 ${x} ${v} ${A} 0 1 ${x} ${u} Z` : k === 'i' ? `M${x} ${u} ${A} 0 0 ${x} ${v} ${A} 0 0 ${x} ${u} Z` : `M${x} ${u} ${A} 1 1 ${x} ${v} ${A} 0 0 ${x} ${u} Z`; };
  const pz = (k, cls, ...g) => `<path class="xf ${cls}" d="${zona(k, ...g)}"/>`;
  const mini = (K, ks, x, y) => K.r(x - 62, y - 30, 124, 60, ks.includes('o') ? 'fa' : 'fc', 6) + ['a', 'i', 'b'].map(k => pz(k, ks.includes(k) ? 'fa' : 'fop', x, y, 23, 13)).join('') + K.c(x - 13, y, 23, 'fn') + K.c(x + 13, y, 23, 'fn') + K.t(x - 50, y - 14, 'A', 's') + K.t(x + 50, y - 14, 'B', 's');
  const venn = K => K.r(16, 8, 308, 168, 'fc', 10) + K.c(130, 92, 66, 'fa') + K.c(210, 92, 66, 'fg');

  // ----------------------------------------------------------------------------------------------------- pu-cj-1 · operaciones y Venn
  const DON = (x, y) => { if (x < 16 || x > 324 || y < 8 || y > 176) return -1; const a = Math.hypot(x - 130, y - 92) <= 66, b = Math.hypot(x - 210, y - 92) <= 66; return a && b ? 1 : a ? 0 : b ? 2 : 3; };
  const SITIO = [[[92, 68], [92, 112]], [[170, 70], [170, 114]], [[248, 68], [248, 112]], [[46, 152], [294, 152]]], NZ = ['solo en A', 'en los dos', 'solo en B', 'afuera'];
  XG.figura('ubica-cada', {
    ini: p => Object.assign({}, ...p.els.map((_, i) => ({ [`x${i}`]: 50 + i * 60, [`y${i}`]: 206 }))),
    manijas: p => p.els.map((e, i) => ({ k: [`x${i}`, `y${i}`], min: [20, 16], max: [320, 206], paso: 2, rot: () => e.t, en: v => [v[`x${i}`], v[`y${i}`]], de: (x, y) => [x, y] })),
    ok: (v, p) => p.els.every((e, i) => DON(v[`x${i}`], v[`y${i}`]) === e.z),
    sol: p => { const n = [0, 0, 0, 0]; return Object.assign({}, ...p.els.map((e, i) => { const [x, y] = SITIO[e.z][n[e.z]++]; return { [`x${i}`]: x, [`y${i}`]: y }; })); },
    texto: p => p.els.map(e => `${e.t} ${NZ[e.z]}`).join('; '), alto: () => 226, ms: 500, pie: 'Arrastra cada número a su zona.',
    dib: (v, K, p, f) => venn(K) + K.t(60, 30, p.a, 's ta') + K.t(280, 30, p.b, 's tg') + (f ? p.els.map((e, i) => { const x = v[`x${i}`], y = v[`y${i}`]; return K.f(f, K.c(x, y, 16, DON(x, y) === e.z ? 'fo' : 'ff') + K.t(x, y + 5, e.t, 'b')); }).join('') : ''),
    aviso(v, p) { const f = p.els.find((e, i) => DON(v[`x${i}`], v[`y${i}`]) < 0); if (f) return `El ${f.t} quedó fuera del recuadro: todos van en alguna zona.`; const i = p.els.findIndex((e, k) => DON(v[`x${k}`], v[`y${k}`]) !== e.z); return `El ${p.els[i].t} quedó ${NZ[DON(v[`x${i}`], v[`y${i}`])]}: ${p.pr}`; }, bien: (v, p) => 'Cada número cayó en una sola zona.',
  });
  const ORD = ['o', 'a', 'i', 'b'], PZ = { o: [46, 152], a: [100, 92], i: [170, 92], b: [240, 92] };
  XG.marca('pinta-operacion', {
    sitios: () => ORD.map(k => ({ x: PZ[k][0], y: PZ[k][1], w: 36, h: 34 })), alto: () => 184, nombre: (p, i) => ['afuera', 'solo A', 'los dos', 'solo B'][i],
    cara: (K, p, i, on) => { const k = ORD[i]; return (k === 'o' ? K.r(16, 8, 308, 168, on ? 'fa' : 'fc', 10) : pz(k, 'fop', 170, 92, 66, 40) + pz(k, on ? 'fa' : 'fn', 170, 92, 66, 40)) + (k === 'b' ? K.t(66, 34, 'A', 'b ta') + K.t(274, 34, 'B', 'b tg') : '') + `<rect class="caja" x="${PZ[k][0] - 18}" y="${PZ[k][1] - 17}" width="36" height="34" rx="10"/>` + K.t(PZ[k][0], PZ[k][1] + 6, on ? '✓' : '·', 'b'); },   // la caja va encima: la zona la taparía
    sol: p => idx(4, i => p.zonas.includes(ORD[i])), aviso(on, p) { return p.mira[ORD[on.findIndex((x, i) => x !== p.zonas.includes(ORD[i]))]]; }, bien: p => p.ok, texto: p => p.texto, pie: 'Toca las zonas.',
  });
  XG.rotula('nombra-dibujo', {
    slots: () => [0, 1, 2, 3].map(i => ({ x: 88 + (i % 2) * 164, y: 84 + Math.floor(i / 2) * 100, w: 92, h: 32 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), alto: () => 204, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => p.ks.map((ks, i) => mini(K, ks, 88 + (i % 2) * 164, 34 + Math.floor(i / 2) * 100)).join(''),
  });
  XG.cuenta('zonas-y-total', 66, K => K.c(150, 32, 30, 'fa') + K.c(190, 32, 30, 'fg') + K.t(112, 20, 'A', 's ta', 'end') + K.t(228, 20, 'B', 's tg', 'start'));
  XG.frases('ciertas-siempre');
  XG.marca('elementos-de', {
    sitios: p => p.nums.map((_, i) => ({ x: 38 + (i % 5) * 66, y: 34 + Math.floor(i / 5) * 60, w: 56, h: 48 })), cara: (K, p, i) => K.t(38 + (i % 5) * 66, 41 + Math.floor(i / 5) * 60, p.nums[i], 'b'), alto: () => 128,
    sol: p => idx(p.nums.length, i => p.si(p.nums[i])), aviso(on, p) { const i = on.findIndex((x, k) => x && !p.si(p.nums[k])); return i < 0 ? 'Falta otro: recorre los de A uno por uno.' : !p.A.includes(p.nums[i]) ? `El ${p.nums[i]} no está en A, y de A se parte.` : `El ${p.nums[i]} está en A, pero es de los que se quitan.`; }, bien: p => p.ok, texto: p => p.nums.filter(p.si).join(', '), pie: 'Toca los elementos que quedan.',
  });
  XG.frases('misma-zona');
  XG.ascensor('sube-union', 40, 1, neutro);

  // -------------------------------------------------------------------------------------------------------------- pu-cj-2 · encuestas
  XG.rotula('llena-encuesta', {
    slots: () => [{ x: 98, y: 92, w: 46 }, { x: 170, y: 92, w: 44 }, { x: 242, y: 92, w: 46 }, { x: 46, y: 154, w: 46, h: 34 }].map(s => ({ h: 40, ...s })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: () => 184, fondo: (K, p) => venn(K) + K.t(60, 28, p.a, 's ta') + K.t(280, 28, p.b, 's tg'),
    aviso: (q, p) => { const i = [1, 0, 2, 3].find(k => q[k][0] !== p.metas[k]); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; }, bien: p => p.ok,   // se llena desde el centro
  });
  XG.figura('corre-solape', {
    ini: () => ({ s: 0 }), manijas: p => [{ k: 's', min: 0, max: p.b, paso: 1, rot: v => R(v.s), en: v => [24 + (p.a + p.b - v.s) * 290 / (p.a + p.b), 118], de: x => p.a + p.b - (x - 24) * (p.a + p.b) / 290 }], ok: (v, p) => p.a + p.b - v.s + p.n === p.T, sol: p => ({ s: p.a + p.b + p.n - p.T }), texto: p => `${p.a + p.b + p.n - p.T}`, alto: () => 168, ms: 900, pie: 'Corre la barra de abajo: la ficha dice cuántos se solapan.',
    dib(v, K, p, f) { const u = 290 / (p.a + p.b), xb = 24 + (p.a - v.s) * u; return K.r(24, 40, p.a * u, 34, 'fa') + K.t(30, 62, `${p.na}: ${p.a}`, 's', 'start') + K.r(xb, 84, p.b * u, 34, 'fg') + K.t(xb + 8, 106, `${p.nb}: ${p.b}`, 's', 'start') + (v.s > 0.3 ? K.r(xb, 40, v.s * u, 78, 'ff d') : '') + K.f(f, K.l(24 + (p.T - p.n) * u, 26, 24 + (p.T - p.n) * u, 128, 'lo gr') + K.t(24 + (p.T - p.n) * u, 20, `${p.T - p.n} hacen alguna`, 's')); },
    aviso: (v, p) => `Así harían algo ${p.a + p.b - v.s}, y con los ${p.n} que no hacen ninguna serían ${p.a + p.b - v.s + p.n} personas.`, bien: (v, p) => `${p.a} + ${p.b} − ${v.s} = ${p.T - p.n}.`,
  });
  const C3 = [[138, 66], [202, 66], [170, 120]], tres = (K, p) => K.c(...C3[0], 54, 'fa') + K.c(...C3[1], 54, 'fg') + K.c(...C3[2], 54, 'ff') + K.t(76, 22, p.e[0], 's ta', 'end') + K.t(264, 22, p.e[1], 's tg', 'start') + K.t(232, 164, p.e[2], 's tf', 'start');
  const Z3 = [[170, 46], [133, 102], [207, 102], [104, 54], [236, 54], [170, 152], [170, 80], [40, 140]];
  XG.rotula('tres-circulos', {
    slots: () => Z3.slice(0, 6).map(([x, y]) => ({ x, y, w: 36, h: 32 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: () => 178, fondo: (K, p) => tres(K, p) + K.t(170, 87, p.c, 'b'), aviso: avisa, bien: p => p.ok,
  });
  XG.marca('pinta-tres', {
    sitios: () => Z3.map(([x, y]) => ({ x, y, w: 32, h: 30 })), cara: (K, p, i, on) => K.t(Z3[i][0], Z3[i][1] + 6, on ? '✓' : '·', 'b'), alto: () => 180, nombre: (p, i) => ['A y B', 'A y C', 'B y C', 'solo A', 'solo B', 'solo C', 'los tres', 'ninguno'][i], fondo: (K, p) => tres(K, p),
    sol: p => p.zonas, aviso(on, p) { return p.mira[on.findIndex((x, i) => x !== p.zonas.includes(i))]; }, bien: p => p.ok, texto: p => p.texto, pie: 'Toca todas las zonas que cumplen.',
  });
  XG.rotula('lee-encuesta', {
    slots: p => p.metas.map((_, i) => ({ x: 306, y: 26 + i * 48, w: 52, h: 38 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.map((m, i) => `${p.et[i]}: ${m}`).join('; '), alto: () => 196, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => K.r(4, 34, 156, 130, 'fc', 8) + K.c(62, 94, 42, 'fa') + K.c(102, 94, 42, 'fg') + K.t(24, 52, 'A', 's ta') + K.t(140, 52, 'B', 's tg') + [[40, 94], [82, 94], [124, 94], [24, 152]].map(([x, y], i) => K.t(x, y + (i < 3 ? 6 : 0), p.z[i], 'b')).join('') + p.et.map((t, i) => K.t(274, 31 + i * 48, t, 's', 'end')).join(''),
  });
  XG.cuenta('desde-los-totales', 62, (K, p) => K.c(150, 30, 28, 'fa') + K.c(190, 30, 28, 'fg') + K.t(112, 35, p.a, 's ta', 'end') + K.t(228, 35, p.b, 's tg', 'start'));
  XG.cuenta('porciento-comun', 62, (K, p) => K.c(150, 30, 28, 'fa') + K.c(190, 30, 28, 'fg') + K.t(112, 35, p.a, 's ta', 'end') + K.t(228, 35, p.b, 's tg', 'start'));
  XG.ascensor('sube-encuesta', 60, 1, neutro);
})();
;
//#archivo js/games/numeros-escena.js
// Ejercicios de «Teoría de números» (pu-nu-1 a pu-nu-3) con las escenas de la explicación: el árbol de primos, los criterios, los saltos que
// coinciden, las baldosas y los residuos. Armazones en figura-kit, logica-kit, conteo-escena y proposiciones-escena.
(() => {
  const R = Math.round, idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f), cifras = n => [...String(n)].reduce((a, c) => a + +c, 0);
  const divisor = n => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return d; return 0; }, primo = n => n > 1 && !divisor(n);
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const neutro = ['Se pasó. Vuelve a hacer la cuenta.', 'Le faltó. Vuelve a hacer la cuenta.'];
  const G3 = i => [62 + (i % 3) * 108, 34 + Math.floor(i / 3) * 60], G5 = i => [38 + (i % 5) * 66, 34 + Math.floor(i / 5) * 60];

  // ------------------------------------------------------------------------------------------------- pu-nu-1 · primos y divisibilidad
  XG.marca('toca-primos', {
    sitios: p => p.nums.map((_, i) => ({ x: G3(i)[0], y: G3(i)[1], w: 92, h: 48 })), cara: (K, p, i) => K.t(G3(i)[0], G3(i)[1] + 7, p.nums[i], 'b'), alto: () => 128, sol: p => idx(p.nums.length, i => primo(p.nums[i])),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !primo(p.nums[k])), n = p.nums[i]; return i < 0 ? 'Falta otro que solo se acomoda en una fila.' : n === 1 ? 'El 1 tiene un solo divisor: no es primo.' : `El ${n} se acomoda en filas: ${divisor(n)} · ${n / divisor(n)}.`; }, bien: p => p.ok, texto: p => p.nums.filter(primo).join(', '), pie: 'Toca todos los primos.',
  });
  XG.rotula('arbol-primos', {
    slots: () => [[84, 58], [178, 58], [132, 108], [226, 108], [180, 158], [274, 158]].map(([x, y]) => ({ x, y, w: 48, h: 36 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.filter((_, i) => i !== 1 && i !== 3).join(' · '), alto: () => 180, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => K.t(131, 26, p.n, 'B ta') + [[131, 30, 58], [178, 76, 108], [226, 126, 158]].map(([x, a, y]) => K.l(x - 8, a, x - 38, y - 20, 'lm') + K.l(x + 8, a, x + 38, y - 20, 'lm')).join(''),
  });
  XG.cuenta('opciones-divisor', 56, (K, p) => K.t(170, 38, p.s, 'B ta'));
  XG.marca('cifra-que-falta', {
    sitios: () => Array.from({ length: 10 }, (_, i) => ({ x: G5(i)[0], y: G5(i)[1] + 40, w: 56, h: 44 })), cara: (K, p, i) => K.t(G5(i)[0], G5(i)[1] + 46, i, 'b'), alto: () => 162, fondo: (K, p) => K.t(170, 30, `${p.a} _`, 'B ta'), nombre: (p, i) => `cifra ${i}`,
    sol: p => idx(10, d => (p.a.replace(/\D/g, '') * 10 + d) % p.by === 0), aviso(on, p) { const n = d => p.a.replace(/\D/g, '') * 10 + d, i = on.findIndex((x, d) => x && n(d) % p.by); return i < 0 ? 'Falta otra cifra que también sirve.' : i % 2 ? `Con ${i} queda impar.` : `Con ${i} las cifras suman ${cifras(n(i))}, que no es múltiplo de 3.`; }, bien: p => p.ok, texto: p => idx(10, d => (p.a.replace(/\D/g, '') * 10 + d) % p.by === 0).join(' y '), pie: 'Toca todas las cifras que sirven.',
  });
  const CX = j => 130 + j * 56, CY = i => 60 + i * 50;
  XG.marca('tabla-criterios', {
    sitios: p => p.f.flatMap((_, i) => p.c.map((_, j) => ({ x: CX(j), y: CY(i), w: 48, h: 42 }))), cara: (K, p, k, on) => K.t(CX(k % p.c.length), CY(Math.floor(k / p.c.length)) + 6, on ? '✓' : '·', 'b'), alto: p => CY(p.f.length - 1) + 28, nombre: (p, k) => `${p.f[Math.floor(k / p.c.length)]} entre ${p.c[k % p.c.length]}`,
    fondo: (K, p) => K.t(50, 22, 'entre', 's tm') + p.c.map((c, j) => K.t(CX(j), 24, c, 'b ta')).join('') + p.f.map((n, i) => K.t(84, CY(i) + 6, n, 'b', 'end')).join(''),
    sol: p => idx(p.f.length * p.c.length, k => p.f[Math.floor(k / p.c.length)] % p.c[k % p.c.length] === 0), aviso(on, p) { const m = p.c.length, k = on.findIndex((x, k) => x !== (p.f[Math.floor(k / m)] % p.c[k % m] === 0)), n = p.f[Math.floor(k / m)], d = p.c[k % m]; return d === 3 || d === 9 ? `Las cifras de ${n} suman ${cifras(n)}: ¿es múltiplo de ${d}?` : d === 4 ? `Las dos últimas cifras de ${n} son ${String(n % 100).padStart(2, '0')}: ¿es múltiplo de 4?` : `Mira en qué termina ${n}.`; }, bien: p => p.ok, texto: p => p.f.map(n => `${n} entre ${p.c.filter(d => n % d === 0).join(', ')}`).join('; '), pie: 'Toca las casillas en las que la división es exacta.',
  });
  XG.frases('siempre-multiplo'); XG.frases('basta-con');
  XG.ascensor('sube-divisores', 40, 1, neutro);

  // ------------------------------------------------------------------------------------------------------------- pu-nu-2 · MCM y MCD
  XG.figura('saltos-cada-una', {
    ini: () => ({ x: 1, y: 1 }), manijas: p => [{ k: 'x', min: 1, max: p.max, paso: 1, et: `saltos de la que avanza ${p.a}` }, { k: 'y', min: 1, max: p.max, paso: 1, et: `saltos de la que avanza ${p.b}` }], ok: (v, p) => { for (let t = p.a; ; t += p.a) if (t % p.b === 0) return v.x * p.a === t && v.y * p.b === t; }, sol(p) { for (let t = p.a; ; t += p.a) if (t % p.b === 0) return { x: t / p.a, y: t / p.b }; }, texto(p) { for (let t = p.a; ; t += p.a) if (t % p.b === 0) return `${t / p.a} y ${t / p.b} saltos, en el ${t}`; }, alto: () => 206, ms: 1100, pie: 'Mueve los saltos de cada rana.',
    dib(v, K, p, f) { const M = Math.max(p.a, p.b) * p.max, X = t => 20 + t * 300 / M; return [[p.a, v.x, 40, 'la', 'fA', 'ta'], [p.b, v.y, 86, 'lg', 'fG', 'tg']].map(([m, n, y, l, c, tc]) => { let h = K.l(X(0), y, X(M), y, 'lm') + K.c(X(0), y, 5, c) + K.t(X(M), y - 24, `de ${m} en ${m}`, `s ${tc}`, 'end'), k = f * n; for (let i = 0; i < Math.floor(k + 1e-6); i++) h += `<path class="xl ${l}" d="M${K.n(X(i * m))} ${y} Q${K.n(X((i + 0.5) * m))} ${y - 20} ${K.n(X((i + 1) * m))} ${y}"/>`; return h + (f >= 1 ? K.c(X(R(n) * m), y, 5, c) + K.t(X(R(n) * m), y + 18, R(n) * m, 's') : ''); }).join(''); },
    aviso: (v, p) => (v.x * p.a === v.y * p.b ? `Coinciden en el ${v.x * p.a}, pero ya habían coincidido antes.` : `Una llega al ${v.x * p.a} y la otra al ${v.y * p.b}: no es el mismo lugar.`), bien: (v, p) => `Las dos llegan al ${v.x * p.a}, y antes no coinciden.`,
  });
  XG.cuenta('paquetes-iguales', 56, K => Array.from({ length: 9 }, (_, i) => K.r(30 + i * 32, 4, 24, 18, 'fa', 5) + K.c(42 + i * 32, 38, 9, 'fg')).join(''));
  XG.rotula('exponentes-mcd', {
    slots: () => [[150, 118], [214, 118], [150, 178], [214, 178]].map(([x, y]) => ({ x, y: y - 14, w: 36, h: 32 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: () => 192, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => K.t(170, 28, p.n[0], 'b ta') + K.t(170, 60, p.n[1], 'b tg') + [['MCD =', 122, ''], ['MCM =', 182, p.r]].map(([t, y, r]) => K.t(96, y, t, 'b', 'end') + K.t(122, y, '2', 'b') + K.t(176, y, '·', 'b') + K.t(189, y, '3', 'b') + K.t(240, y, r, 'b', 'start')).join(''),
  });
  XG.renglones('cual-de-los-dos', { w: 60, x: 306 });
  XG.figura('baldosa-mayor', {
    ini: () => ({ s: 1 }), manijas: p => [{ k: 's', min: 1, max: p.max, paso: 1, et: 'lado de la baldosa' }], ok: (v, p) => p.a % v.s === 0 && p.b % v.s === 0 && !idx(p.a + 1, d => d > v.s && p.a % d === 0 && p.b % d === 0).length, sol(p) { let m = 1; for (let d = 1; d <= p.a; d++) if (p.a % d === 0 && p.b % d === 0) m = d; return { s: m }; }, texto(p) { let m = 1; for (let d = 1; d <= p.a; d++) if (p.a % d === 0 && p.b % d === 0) m = d; return `lado ${m}`; }, alto: () => 192, ms: 1200, pie: 'Mueve el lado.',
    dib(v, K, p, f) { const u = Math.min(260 / p.b, 112 / p.a), x0 = 170 - p.b * u / 2, y0 = 12, s = R(v.s), nx = Math.floor(p.b / s), ny = Math.floor(p.a / s); let h = K.r(x0, y0, p.b * u, p.a * u, f >= 1 && (p.a % s || p.b % s) ? 'ff' : 'fc', 0); const n = f ? Math.ceil(f * nx * ny) : 1; for (let i = 0; i < n; i++) h += K.r(x0 + (i % nx) * s * u, y0 + Math.floor(i / nx) * s * u, s * u, s * u, 'fa', 0); return h + K.t(x0 - 8, y0 + p.a * u / 2 + 5, p.a, 's', 'end') + K.t(170, y0 + p.a * u + 16, p.b, 's'); },
    aviso: (v, p) => (p.b % v.s ? `A lo largo sobran ${p.b % v.s}.` : p.a % v.s ? `A lo ancho sobran ${p.a % v.s}.` : 'Cabe exacta, pero hay otra más grande que también.'), bien: (v, p) => `${p.b / v.s} por ${p.a / v.s} baldosas, sin cortar ninguna.`,
  });
  XG.cuenta('producto-mcd', 56, (K, p) => K.t(170, 36, p.s, 'b ta'));
  XG.cuenta('hora-del-cruce', 60, (K, p) => [[110, p.a, 'fa'], [230, p.b, 'fg']].map(([x, t, c]) => K.r(x - 46, 10, 92, 34, c, 8) + K.c(x - 24, 46, 7, 'fk') + K.c(x + 24, 46, 7, 'fk') + K.t(x, 32, t, 's')).join(''));
  XG.ascensor('sube-mcm', 120, 2, neutro);

  // -------------------------------------------------------------------------------------- pu-nu-3 · paridad, residuos y última cifra
  XG.frases('siempre-par');
  XG.figura('dos-residuos', {
    ini: p => ({ n: p.min }), manijas: p => [{ k: 'n', min: p.min, max: p.max, paso: 1, et: 'número' }], ok: (v, p) => p.c.every(([d, r]) => v.n % d === r), sol(p) { for (let n = p.min; n <= p.max; n++) if (p.c.every(([d, r]) => n % d === r)) return { n }; return null; }, texto(p) { for (let n = p.min; n <= p.max; n++) if (p.c.every(([d, r]) => n % d === r)) return `${n}`; return ''; }, alto: () => 182, ms: 900, pie: 'Mueve el número.',
    dib(v, K, p, f) { const n = R(v.n); return p.c.map(([d, r], k) => { const y = 14 + k * 58, q = Math.floor(n / d), g = Math.min(8, 300 / (n + q + 2)); let h = K.t(20, y, `en grupos de ${d}`, 's tm', 'start'), x = 24; for (let i = 0; i < n; i++) { if (f && i && i % d === 0) x += g * 0.9 * Math.min(1, f); h += K.c(x, y + 18, g * 0.4, f >= 1 && i >= q * d ? 'fF' : 'fA'); x += g; } return h + (f >= 1 ? K.t(320, y + 38, `sobran ${n % d}`, n % d === r ? 's to' : 's tf', 'end') : ''); }).join(''); },
    aviso: (v, p) => `El ${v.n} deja ${v.n % p.c[0][0]} entre ${p.c[0][0]} y ${v.n % p.c[1][0]} entre ${p.c[1][0]}.`, bien: (v, p) => `${v.n} cumple las dos condiciones.`,
  });
  XG.cuenta('opera-residuos', 50, (K, p) => K.t(170, 34, p.s, 'B ta'));
  XG.rotula('ciclo-ultima', {
    slots: p => p.metas.map((_, i) => ({ x: 84 + i * 56, y: 78, w: 48, h: 40 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: () => 112, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => p.et.map((t, i) => K.t(28 + i * 56, 36, t, 'b ta')).join('') + K.t(28, 84, p.a, 'b') + K.l(6, 48, 336, 48, 'lm'),
  });
  const DIAS = ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'], ang = k => 90 - k * 360 / 7;
  XG.figura('rueda-semana', {
    ini: p => ({ k: p.hoy }), manijas: () => [{ k: 'k', min: 0, max: 6, paso: 1, r: 12, en: v => { const a = ang(v.k) * Math.PI / 180; return [170 + 46 * Math.cos(a), 104 - 46 * Math.sin(a)]; }, de: (x, y) => { const g = Math.atan2(104 - y, x - 170) * 180 / Math.PI; return Math.round(((90 - g + 360) % 360) / (360 / 7)) % 7; } }], ok: (v, p) => v.k === (p.hoy + p.n) % 7, sol: p => ({ k: (p.hoy + p.n) % 7 }), texto: p => DIAS[(p.hoy + p.n) % 7], alto: () => 208, ms: 1300, pie: 'Gira la aguja hasta el día.',
    dib(v, K, p, f) { const k = R(v.k); return K.c(170, 104, 94, 'fc') + DIAS.map((d, i) => { const [x, y] = K.at(170, 104, 74, ang(i)); return K.c(x, y, 19, i === p.hoy ? 'fg' : f >= 1 && i === k ? (k === (p.hoy + p.n) % 7 ? 'fo' : 'ff') : 'fn') + K.t(x, y + 4, d, 's'); }).join('') + K.l(170, 104, ...K.at(170, 104, 46, ang(v.k)), 'la gr') + K.c(170, 104, 6, 'fA') + K.t(20, 20, 'hoy', 's tg', 'start') + K.c(12, 16, 5, 'fG'); },
    aviso: (v, p) => `De ${DIAS[p.hoy]} a ${DIAS[v.k]} se avanzan ${(v.k - p.hoy + 7) % 7} días, además de las semanas completas.`, bien: p => 'Las semanas completas no cambian el día: solo cuenta lo que sobra.',
  });
  XG.cuenta('ultima-por-partes', 50, (K, p) => K.t(170, 34, p.s, 'B ta'));
  XG.cuenta('arma-dividendo', 50, (K, p) => K.t(170, 34, p.s, 'b ta'));
  XG.ascensor('sube-sobrante', 30, 1, neutro);
})();
;
//#archivo js/games/icf-cuentas-escena.js
// Preicfes · Matemáticas · mundo «Cuentas desde Cero» (spec 2026-12-01-preicfes-ma-cuentas): lo anterior a «Operar sin Miedo».
// Valor posicional, las cuatro operaciones por partes y múltiplos, divisores y primos. Ninguno dice el resultado mientras se
// responde; al comprobar, la escena ejecuta lo que armó el estudiante. Va después de conteo-escena.js y proposiciones-escena.js.
//   mc-bloques       params { c, d, u, et, metas, fichas, mira, ok }            (XG.cuenta: bloques de cien, de diez y sueltos)
//   mc-ruedas        params { meta, frase, n }                                  v { m?, c, d, u }
//   mc-ubica         params { min, max, paso, rotulos, meta }                   v { x }
//   mc-redondea      params { n, a, min, max }                                  v { r }  el redondeo de n a la unidad a
//   mc-canjea        params { c, d, u }                                         v { a, b }  canjes de unidades y de decenas
//   mc-vale          params { n, et, metas, fichas, mira, ok }                  (XG.renglones)
//   mc-mayores       params { ref, nums, ok }
//   mc-lanza-redondeo params { tiros: [{ q, n, a, lo, hi }] }
//   mc-areas         params { a, b, metas: [diez…, unidades, total], fichas, mira, ok }
//   mc-billetes      params { total, n }                                        v { d, u }  billetes de 10 y de 1 para cada uno
//   mc-resta         params { a, b, et, metas, fichas, mira, trampas?, ok }     (XG.cuenta)
//   mc-empaca        params { n, k, max, uno, paq }                             v { q }  paquetes llenos
//   mc-area-pedida   params { a, meta, max }                                    v { b }
//   mc-tabla         params { f, c, meta, ok }
//   mc-suma          params { a, b, metas: [llevaC, llevaD, C, D, U], fichas, mira, trampas?, ok }
//   mc-sube-reparto  params { tiros }                                           (XG.ascensor)
//   mc-rectangulos   params { n, anchos, ok }
//   mc-criba         params { nums, ok }
//   mc-cintas        params { a, b, max }                                       v { s }  largo del trozo
//   mc-primas        params { n, metas, fichas, ok }                            (en cualquier orden)
(() => {
  const R = Math.round, idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f);
  const miles = n => String(R(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const primo = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };

  // ====================================================================================== 1 · valor posicional
  // Bloques: placas de 100 (10 × 10), barras de 10 y cubitos sueltos.
  XG.cuenta('mc-bloques', 70, (K, p) => {
    let h = '';
    for (let i = 0; i < p.c; i++) { const x = 12 + i * 50; h += K.r(x, 12, 44, 44, 'fa', 2); for (let j = 1; j < 10; j++) h += K.l(x + j * 4.4, 12, x + j * 4.4, 56, 'lr') + K.l(x, 12 + j * 4.4, x + 44, 12 + j * 4.4, 'lr'); }
    for (let i = 0; i < p.d; i++) { const x = 172 + i * 10; h += K.r(x, 12, 7, 44, 'fg', 1); for (let j = 1; j < 10; j++) h += K.l(x, 12 + j * 4.4, x + 7, 12 + j * 4.4, 'lr'); }
    for (let i = 0; i < p.u; i++) h += K.r(272 + (i % 4) * 15, 14 + Math.floor(i / 4) * 15, 10, 10, 'ff', 1);
    return h;
  });

  // Ruedas de cifras: en cada columna se sube o baja la perilla de 0 a 9.
  const COL = ['m', 'c', 'd', 'u'], NOM = { m: 'millar', c: 'centena', d: 'decena', u: 'unidad' }, PLU = { m: 'miles', c: 'centenas', d: 'decenas', u: 'unidades' };
  const POT = { m: 1000, c: 100, d: 10, u: 1 };
  const cols = p => COL.slice(4 - p.n), RX = (p, i) => 170 + (i - (p.n - 1) / 2) * 76, RY = v => 198 - v * 13.4;
  const valor = (v, p) => cols(p).reduce((s, k) => s + R(v[k]) * POT[k], 0);
  const digito = (n, k) => Math.floor(n / POT[k]) % 10;
  XG.figura('mc-ruedas', {
    ini: p => Object.fromEntries(cols(p).map(k => [k, 0])),
    manijas: p => cols(p).map((k, i) => ({ k, min: 0, max: 9, paso: 1, rot: v => String(R(v[k])), en: v => [RX(p, i), RY(v[k])], de: (x, y) => (198 - y) / 13.4 })),
    ok: (v, p) => valor(v, p) === p.meta, sol: p => Object.fromEntries(cols(p).map(k => [k, digito(p.meta, k)])),
    texto: p => `El número es ${miles(p.meta)}`, alto: () => 244, ms: 900, pie: 'Sube o baja cada perilla.',
    dib(v, K, p, f) {
      let h = '';
      cols(p).forEach((k, i) => {
        const x = RX(p, i);
        h += K.t(x, 16, NOM[k], 's tm') + K.l(x, RY(9), x, RY(0), 'lm');
        for (let d = 0; d <= 9; d++) h += K.l(x - 4, RY(d), x + 4, RY(d), 'lm');
        h += K.t(x - 24, RY(9) + 4, '9', 's tm') + K.t(x - 24, RY(0) + 4, '0', 's tm') + K.r(x - 22, 24, 44, 34, 'fc', 8) + K.t(x, 49, R(v[k]), 'B');
      });
      return h + K.f(f, K.t(170, 232, `se formó ${miles(valor(v, p))}`, valor(v, p) === p.meta ? 'to' : 'tg'));
    },
    lee: (v, p) => `$\\text{se formó ${miles(valor(v, p))}}$`,
    aviso: (v, p) => { const k = cols(p).find(q => R(v[q]) !== digito(p.meta, q)) || cols(p)[0]; return `Revisa las ${PLU[k]}: ¿cuántas dice la frase? Si no las nombra, ahí va un 0.`; },
    bien: (v, p) => `${miles(p.meta)}: ${cols(p).map(k => `${digito(p.meta, k)} en ${PLU[k]}`).join(', ')}.`,
  });

  // Ubicar un número en una recta que solo tiene escritos algunos rótulos.
  const UX = (n, p) => 26 + (n - p.min) / (p.max - p.min) * 288;
  XG.figura('mc-ubica', {
    ini: p => ({ x: p.min }), manijas: p => [{ k: 'x', min: p.min, max: p.max, paso: p.paso, r: 12, en: v => [UX(v.x, p), 96], de: x => p.min + (x - 26) / 288 * (p.max - p.min) }],
    ok: (v, p) => R(v.x) === p.meta, sol: p => ({ x: p.meta }), texto: p => `${miles(p.meta)} queda ${(p.meta - p.min) / p.paso} rayitas después de ${miles(p.min)}`, alto: () => 168, ms: 1100, pie: 'Arrastra el punto por la recta.',
    dib(v, K, p, f) {
      let h = K.t(170, 28, `Ubica el ${miles(p.meta)}`, 'ta') + K.l(18, 96, 322, 96, 'lm');
      for (let n = p.min; n <= p.max; n += p.paso) { const g = p.rotulos.includes(n); h += K.l(UX(n, p), 96 - (g ? 9 : 5), UX(n, p), 96 + (g ? 9 : 5), g ? '' : 'lm') + (g ? K.t(UX(n, p), 126, miles(n), 's') : ''); }
      if (f > 0) { const x = p.min + (v.x - p.min) * f; h += K.l(UX(p.min, p), 66, UX(x, p), 66, 'la gr'); }
      return h + K.f(2 * f - 1, K.t(Math.max(40, Math.min(300, UX(v.x, p))), 56, miles(v.x), R(v.x) === p.meta ? 'to' : 'tg')) + K.t(170, 154, `cada rayita vale lo mismo`, 's tm');
    },
    aviso: (v, p) => (v.x > p.meta ? 'Quedaste a la derecha. Halla cuánto vale cada rayita: divide el tramo entre sus rayitas.' : 'Quedaste a la izquierda. Halla cuánto vale cada rayita: divide el tramo entre sus rayitas.'),
    bien: (v, p) => `Cada rayita vale ${miles(p.paso)}: ${miles(p.meta)} está en su sitio.`,
  });

  // Redondear: entre qué dos marcas grandes está el número y cuál queda más cerca.
  const redondeo = p => R(p.n / p.a) * p.a, RDX = (n, p) => 34 + (n - p.min) / (p.max - p.min) * 272;
  XG.figura('mc-redondea', {
    ini: p => ({ r: p.min }), manijas: p => [{ k: 'r', min: p.min, max: p.max, paso: p.a, r: 12, en: v => [RDX(v.r, p), 152], de: x => p.min + (x - 34) / 272 * (p.max - p.min) }],
    ok: (v, p) => R(v.r) === redondeo(p), sol: p => ({ r: redondeo(p) }), texto: p => `${miles(p.n)} se redondea a ${miles(redondeo(p))}`, alto: () => 196, ms: 1200, pie: 'Arrastra el punto de abajo hasta la marca grande.',
    dib(v, K, p, f) {
      const y = 110, lo = Math.floor(p.n / p.a) * p.a, hi = lo + p.a, xn = RDX(p.n, p);
      let h = K.l(26, y, 314, y, 'lm');
      for (let n = p.min; n <= p.max + 1e-9; n += p.a / 10) h += K.l(RDX(n, p), y - 3, RDX(n, p), y + 3, 'ls');
      for (let n = p.min; n <= p.max; n += p.a) h += K.l(RDX(n, p), y - 8, RDX(n, p), y + 8) + K.t(RDX(n, p), y + 26, miles(n), 's');
      h += K.l(xn, 40, xn, y, 'lg') + K.c(xn, y, 4.5, 'fG') + K.t(Math.max(36, Math.min(304, xn)), 30, miles(p.n), 'tg');
      if (f > 0) h += K.l(RDX(lo, p), 66, RDX(lo, p) + (xn - RDX(lo, p)) * f, 66, 'la gr') + K.l(RDX(hi, p), 80, RDX(hi, p) - (RDX(hi, p) - xn) * f, 80, 'lf gr');
      return h + K.f(2 * f - 1, K.t(Math.max(60, RDX(lo, p) - 4), 60, `a ${p.n - lo}`, 's ta') + K.t(Math.min(290, RDX(hi, p) + 4), 74, `a ${hi - p.n}`, 's tf')) + K.t(170, 188, 'tu redondeo', 's tm');
    },
    aviso: (v, p) => { const lo = Math.floor(p.n / p.a) * p.a; return v.r !== lo && v.r !== lo + p.a ? `El ${miles(v.r)} no es vecino de ${miles(p.n)}: mira entre qué dos marcas grandes está.` : `De ${miles(p.n)} a ${miles(v.r)} hay ${Math.abs(p.n - v.r)}: la otra vecina queda más cerca.`; },
    bien: (v, p) => `${miles(p.n)} queda a ${Math.abs(p.n - redondeo(p))} de ${miles(redondeo(p))}: es su marca más cercana.`,
  });

  // Canjear: diez unidades por una decena y diez decenas por una centena.
  const queda = (v, p) => [p.c + R(v.b), p.d + R(v.a) - 10 * R(v.b), p.u - 10 * R(v.a)];
  XG.figura('mc-canjea', {
    ini: () => ({ a: 0, b: 0 }),
    manijas: p => [{ k: 'a', min: 0, max: 3, paso: 1, et: '10 unidades → 1 decena' }, { k: 'b', min: 0, max: 3, paso: 1, et: '10 decenas → 1 centena' }],
    ok: (v, p) => { const [, d, u] = queda(v, p); return d >= 0 && u >= 0 && d <= 9 && u <= 9; },
    sol: p => { const a = Math.floor(p.u / 10); return { a, b: Math.floor((p.d + a) / 10) }; },
    texto: p => { const a = Math.floor(p.u / 10), b = Math.floor((p.d + a) / 10), [c, d, u] = queda({ a, b }, p); return `${c} centenas, ${d} decenas y ${u} unidades: ${miles(100 * c + 10 * d + u)}`; },
    alto: () => 246, ms: 900, pie: 'Mueve los canjes hasta que ninguna columna pase de 9.',
    dib(v, K, p, f) {
      const q = queda(v, p);
      let h = '';
      ['centenas', 'decenas', 'unidades'].forEach((t, i) => {
        const x = 8 + i * 110;
        h += K.t(x + 52, 15, f >= 1 ? `${t}: ${q[i]}` : t, 's tm') + K.r(x, 22, 104, 108, 'fc', 8);
        for (let k = 0; k < q[i]; k++) h += K.c(x + 14 + (k % 5) * 19, 36 + Math.floor(k / 5) * 19, 7.5, ['fa', 'fg', 'ff'][i]);
      });
      return h;
    },
    aviso: (v, p) => (queda(v, p).some(x => x < 0) ? 'No hay suficientes piezas para tantos canjes: baja uno.' : queda(v, p)[2] > 9 ? 'En las unidades quedan 10 o más: junta otras 10 y cámbialas por una decena.' : 'En las decenas quedan 10 o más: 10 decenas hacen una centena.'),
    bien: (v, p) => { const [c, d, u] = queda(v, p); return `Quedan ${c}, ${d} y ${u}: el número es ${miles(100 * c + 10 * d + u)}.`; },
  });

  XG.renglones('mc-vale', { w: 120, x: 250, y0: 78, fondo: (K, p) => K.t(170, 34, p.n, 'B ta') });

  const G3 = i => [62 + (i % 3) * 108, 62 + Math.floor(i / 3) * 56];
  XG.marca('mc-mayores', {
    sitios: p => p.nums.map((_, i) => ({ x: G3(i)[0], y: G3(i)[1], w: 96, h: 46 })), cara: (K, p, i) => K.t(G3(i)[0], G3(i)[1] + 6, miles(p.nums[i]), 'b'), alto: p => 34 + Math.ceil(p.nums.length / 3) * 56,
    fondo: (K, p) => K.t(170, 24, `¿Cuáles pasan de ${miles(p.ref)}?`, 'ta'), sol: p => idx(p.nums.length, i => p.nums[i] > p.ref), nombre: (p, i) => miles(p.nums[i]),
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.nums[k] <= p.ref); return i < 0 ? 'Falta otro mayor: cuenta primero las cifras y luego compara de izquierda a derecha.' : `El ${miles(p.nums[i])} no pasa de ${miles(p.ref)}: compáralos cifra por cifra desde la izquierda.`; },
    bien: p => p.ok, texto: p => p.nums.filter(n => n > p.ref).map(miles).join('; '), pie: 'Toca todos los números mayores.',
  });

  // En movimiento: la bola salta desde el comienzo de la recta hasta el redondeo.
  XG.tiros('mc-lanza-redondeo', {
    perilla: t => ({ et: 'redondeo', min: 0, max: (t.hi - t.lo) / t.a, cara: v => t.lo + v * t.a, lee: v => miles(t.lo + v * t.a) }), meta: t => (R(t.n / t.a) * t.a - t.lo) / t.a, alto: 150, ms: 1400,
    dib(t, v, K, p, f) {
      const X = n => 28 + (n - t.lo) / (t.hi - t.lo) * 284, y = 104, meta = R(t.n / t.a) * t.a;
      let h = K.l(18, y, 322, y, 'lm');
      for (let n = t.lo; n <= t.hi; n += t.a) h += K.l(X(n), y - 6, X(n), y + 6) + K.t(X(n), y + 24, miles(n), 's tm');
      h += K.l(X(t.n), 30, X(t.n), y, 'lg d') + K.c(X(t.n), y, 4, 'fG') + K.t(Math.max(32, Math.min(308, X(t.n))), 22, miles(t.n), 'tg');
      if (v == null) return h + K.c(X(t.lo), y - 9, 8, 'fA');
      const fin = t.lo + v * t.a, x = t.lo + (fin - t.lo) * f;
      return h + K.c(X(x), y - 9 - 46 * Math.sin(Math.PI * f), 8, f >= 1 ? (fin === meta ? 'fo' : 'ff') : 'fA');
    },
    falla: (t, v) => { const x = t.lo + v * t.a, d = Math.abs(t.n - x); return d * 2 === t.a ? 'Justo en la mitad se redondea hacia arriba.' : `De ${miles(t.n)} a ${miles(x)} hay ${d}: hay una marca más cercana.`; },
    cuenta: t => `$${t.n} \\approx ${R(t.n / t.a) * t.a}$`, pie: 'Estira hasta el redondeo y suelta.',
  });

  // ====================================================================================== 2 · operar por partes
  // El rectángulo a × b partido en decenas y unidades de b: cada pedazo es un producto fácil.
  XG.rotula('mc-areas', {
    slots: () => [{ x: 132, y: 78, w: 84, h: 38 }, { x: 274, y: 78, w: 66, h: 38 }, { x: 214, y: 156, w: 96, h: 40 }], fichas: p => p.fichas, metas: p => p.metas, texto: p => `${p.metas[0]} + ${p.metas[1]} = ${p.metas[2]}`, alto: () => 184,
    fondo: (K, p) => { const d = p.b - p.b % 10; return K.t(132, 22, d, 'ta') + K.t(274, 22, p.b % 10, 'tg') + K.t(18, 83, p.a, 'b') + K.r(36, 34, 192, 88, 'fa', 3) + K.r(232, 34, 84, 88, 'fg', 3) + K.t(158, 162, `${p.a} × ${p.b} =`, 'b', 'end'); },
    aviso: avisa, bien: p => p.ok,
  });

  // Repartir dinero: billetes de 10 mil y de mil; los de 10 que sobran se cambian.
  const rotos = (v, p) => Math.max(0, Math.ceil((p.n * R(v.u) - p.total % 10) / 10));
  XG.figura('mc-billetes', {
    ini: () => ({ d: 0, u: 0 }),
    manijas: p => [{ k: 'd', min: 0, max: 5, paso: 1, et: 'billetes de 10 mil a cada uno' }, { k: 'u', min: 0, max: 9, paso: 1, et: 'billetes de mil a cada uno' }],
    ok: (v, p) => p.n * (10 * v.d + v.u) === p.total, sol: p => { const c = p.total / p.n; return { d: Math.floor(c / 10), u: c % 10 }; },
    texto: p => `$${p.total} \\div ${p.n} = ${p.total / p.n}$`, alto: () => 262, ms: 900, pie: 'Reparte con las dos perillas hasta que no sobre nada.',
    dib(v, K, p, f) {
      const d = R(v.d), u = R(v.u), k = rotos(v, p), diez = Math.max(0, Math.floor(p.total / 10) - p.n * d - k), uno = Math.max(0, p.total % 10 + 10 * k - p.n * u);
      let h = K.t(14, 14, 'sin repartir', 's tm', 'start');
      for (let i = 0; i < diez; i++) h += K.r(14 + i * 22, 22, 19, 18, 'fa', 3) + K.t(23.5 + i * 22, 35, '10', 's');
      for (let i = 0; i < uno; i++) h += K.r(14 + diez * 22 + 8 + i * 12, 22, 10, 18, 'fg', 2);
      if (!diez && !uno) h += K.t(170, 35, 'no sobra nada', 's to');
      const w = 320 / p.n;
      for (let j = 0; j < p.n; j++) {
        const x = 10 + j * w;
        h += K.r(x + 3, 50, w - 6, 94, 'fc', 8) + K.c(x + w / 2, 60, 6, 'fk');
        for (let i = 0; i < d; i++) h += K.r(x + 10, 71 + i * 14, 24, 11, 'fa', 2);
        for (let i = 0; i < u; i++) h += K.r(x + w - 38 + (i % 3) * 10, 71 + Math.floor(i / 3) * 14, 8, 11, 'fg', 1);
      }
      return h + K.f(f, K.t(170, 162, `a cada uno: ${10 * d + u} mil`, p.n * (10 * d + u) === p.total ? 'to' : 'tg'));
    },
    aviso: (v, p) => (p.n * (10 * v.d + v.u) > p.total ? `No alcanza: así se necesitan ${p.n * (10 * v.d + v.u)} mil y solo hay ${p.total}.` : `Falta repartir ${p.total - p.n * (10 * v.d + v.u)} mil. Un billete de 10 que sobre se cambia por 10 de mil.`),
    bien: (v, p) => `Cada uno recibe ${p.total / p.n} mil: ${p.n} × ${p.total / p.n} = ${p.total}.`,
  });

  // Restar prestando: las cuatro casillas de la cuenta en columna.
  XG.cuenta('mc-resta', 112, (K, p) => {
    const [a, b] = [String(p.a), String(p.b)];
    return K.t(150, 18, 'D', 's tm') + K.t(192, 18, 'U', 's tm') + K.t(150, 42, a[0], 'b') + K.t(192, 42, a[1], 'b') + K.t(112, 70, '−', 'b') + K.t(150, 70, b[0], 'b') + K.t(192, 70, b[1], 'b') + K.l(100, 80, 214, 80) +
      K.t(89, 106, 'tras prestar, arriba', 's ta') + K.t(251, 106, 'resultado', 's tg') + K.l(170, 94, 170, 112, 'lm');
  });

  // Empacar: se escoge cuántos paquetes llenos salen; lo que no cabe queda suelto.
  XG.figura('mc-empaca', {
    ini: () => ({ q: 0 }), manijas: p => [{ k: 'q', min: 0, max: p.max, paso: 1, et: `número de ${p.paq}` }],
    ok: (v, p) => v.q === Math.floor(p.n / p.k), sol: p => ({ q: Math.floor(p.n / p.k) }), texto: p => `$${p.n} = ${p.k} \\cdot ${Math.floor(p.n / p.k)} + ${p.n % p.k}$`, alto: () => 226, ms: 900, pie: 'Mueve la cantidad de paquetes llenos.',
    dib(v, K, p, f) {
      const q = R(v.q), sueltos = Math.max(0, p.n - q * p.k), porFila = Math.ceil(p.k / 2);
      let h = '';
      for (let i = 0; i < q; i++) {
        const x = 12 + (i % 5) * 64, y = 8 + Math.floor(i / 5) * 40;
        h += K.r(x, y, 58, 34, 'fn', 6);
        for (let j = 0; j < p.k; j++) h += K.c(x + 29 + (j % porFila - (porFila - 1) / 2) * 12, y + 10 + Math.floor(j / porFila) * 14, 4.6, i * p.k + j < p.n ? 'fa' : 'fc d');
      }
      h += K.t(14, 102, f >= 1 ? `paquetes: ${q}; sin empacar: ${sueltos}` : 'sin empacar', f >= 1 ? (q === Math.floor(p.n / p.k) ? 'to' : 'tg') : 's tm', 'start');
      for (let i = 0; i < sueltos; i++) h += K.c(18 + (i % 16) * 20, 114 + Math.floor(i / 16) * 13, 4.6, 'fg');
      return h;
    },
    aviso: (v, p) => (v.q * p.k > p.n ? `No alcanza: ${v.q} ${p.paq} piden ${v.q * p.k} ${p.uno} y solo hay ${p.n}.` : `Quedan ${p.n - v.q * p.k} sin empacar: todavía alcanza para otro paquete.`),
    bien: (v, p) => `${v.q} ${p.paq} de ${p.k} son ${v.q * p.k} y sobran ${p.n - v.q * p.k}, menos de ${p.k}.`,
  });

  // El factor que falta: con las filas fijas, cuántas columnas dan el área pedida.
  XG.figura('mc-area-pedida', {
    ini: () => ({ b: 1 }), manijas: p => [{ k: 'b', min: 1, max: p.max, paso: 1, et: 'columnas' }],
    ok: (v, p) => p.a * v.b === p.meta, sol: p => ({ b: p.meta / p.a }), texto: p => `$${p.a} \\cdot ${p.meta / p.a} = ${p.meta}$`, alto: () => 214, ms: 900, pie: 'Mueve las columnas.',
    dib(v, K, p, f) {
      const b = R(v.b), s = Math.min(280 / p.max, 118 / p.a), x0 = 170 - p.max * s / 2;
      let h = K.t(170, 18, `${p.a} filas · la meta: ${p.meta} cuadritos`, 's ta');
      for (let i = 0; i < p.a; i++) for (let j = 0; j < p.max; j++) h += K.r(x0 + j * s + 1, 28 + i * s + 1, s - 2, s - 2, j < b ? (f >= 1 ? (p.a * b === p.meta ? 'fo' : 'ff') : 'fa') : 'fn d', 2);
      return h + K.f(f, K.t(170, 158, `${p.a} × ${b} = ${p.a * b}`, p.a * b === p.meta ? 'to' : 'tg'));
    },
    aviso: (v, p) => (p.a * v.b > p.meta ? `Así hay ${p.a * v.b} cuadritos: se pasa de ${p.meta}.` : `Así hay ${p.a * v.b} cuadritos: todavía no se llega a ${p.meta}.`),
    bien: (v, p) => `${p.a} × ${v.b} = ${p.meta}, y por eso ${p.meta} ÷ ${p.a} = ${v.b}.`,
  });

  // Un pedazo de las tablas: se tocan las casillas que dan el producto pedido.
  const TX = j => 100 + j * 50, TY = i => 66 + i * 46;
  XG.marca('mc-tabla', {
    sitios: p => p.f.flatMap((_, i) => p.c.map((__, j) => ({ x: TX(j), y: TY(i), w: 44, h: 40 }))), cara: (K, p, k, on) => K.t(TX(k % p.c.length), TY(Math.floor(k / p.c.length)) + 6, on ? '✓' : '·', 'b'),
    alto: p => TY(p.f.length - 1) + 28, nombre: (p, k) => `${p.f[Math.floor(k / p.c.length)]} por ${p.c[k % p.c.length]}`,
    fondo: (K, p) => K.t(48, 30, `da ${p.meta}`, 'ta') + p.c.map((c, j) => K.t(TX(j), 30, c, 'b tg')).join('') + p.f.map((n, i) => K.t(48, TY(i) + 6, n, 'b tg')).join('') + K.l(72, 14, 72, TY(p.f.length - 1) + 22, 'lm') + K.l(20, 40, 322, 40, 'lm'),
    sol: p => idx(p.f.length * p.c.length, k => p.f[Math.floor(k / p.c.length)] * p.c[k % p.c.length] === p.meta),
    aviso(on, p) { const m = p.c.length, k = on.findIndex((x, i) => x && p.f[Math.floor(i / m)] * p.c[i % m] !== p.meta); if (k < 0) return 'Falta otra casilla: revisa fila por fila.'; const a = p.f[Math.floor(k / m)], b = p.c[k % m]; return `${a} × ${b} da ${a * b}, no ${p.meta}.`; },
    bien: p => p.ok, texto: p => p.f.flatMap(a => p.c.filter(b => a * b === p.meta).map(b => `${a} × ${b}`)).join('; '), pie: 'Cruza fila y columna: toca las casillas que dan ese número.',
  });

  // Sumar llevando: lo que se lleva arriba y las tres cifras del resultado.
  const SX = [130, 190, 250];
  XG.rotula('mc-suma', {
    slots: () => [{ x: 190, y: 26, w: 38, h: 34 }, { x: 130, y: 26, w: 38, h: 34 }, { x: 130, y: 164, w: 44, h: 38 }, { x: 190, y: 164, w: 44, h: 38 }, { x: 250, y: 164, w: 44, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `$${p.a} + ${p.b} = ${p.a + p.b}$`, alto: () => 188, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => K.t(58, 31, 'se lleva', 's tm') + ['C', 'D', 'U'].map((t, i) => K.t(SX[i], 62, t, 's tm') + K.t(SX[i], 92, String(p.a)[i], 'b') + K.t(SX[i], 120, String(p.b)[i], 'b')).join('') + K.t(78, 120, '+', 'b') + K.l(64, 134, 278, 134),
  });

  XG.ascensor('mc-sube-reparto', 14, 1, ['Subió de más: haz la multiplicación para comprobar y verás que se pasa.', 'Le faltó: comprueba multiplicando; todavía queda por repartir.']);

  // ====================================================================================== 3 · múltiplos, divisores y primos
  const AX = i => [50 + (i % 4) * 80, 86 + Math.floor(i / 4) * 54];
  XG.marca('mc-rectangulos', {
    sitios: p => p.anchos.map((_, i) => ({ x: AX(i)[0], y: AX(i)[1], w: 70, h: 44 })), cara: (K, p, i) => K.t(AX(i)[0], AX(i)[1] + 6, `de a ${p.anchos[i]}`, 'b'), alto: p => 62 + Math.ceil(p.anchos.length / 4) * 54,
    fondo: (K, p) => K.t(170, 18, `${p.n} baldosas`, 'ta') + Array.from({ length: p.n }, (_, i) => { const f = Math.min(18, p.n - Math.floor(i / 18) * 18); return K.r(170 - f * 8.5 + (i % 18) * 17 + 1, 28 + Math.floor(i / 18) * 17, 15, 15, 'fa', 3); }).join(''),
    sol: p => idx(p.anchos.length, i => p.n % p.anchos[i] === 0), nombre: (p, i) => `filas de ${p.anchos[i]}`,
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.n % p.anchos[k]); if (i < 0) return 'Falta otro ancho que también llena el rectángulo sin sobrar.'; const w = p.anchos[i]; return `De a ${w} salen filas completas: ${Math.floor(p.n / w)}. Quedan baldosas sueltas: ${p.n % w}.`; },
    bien: p => p.ok, texto: p => p.anchos.filter(w => p.n % w === 0).map(w => `${p.n / w} filas de ${w}`).join('; '), pie: 'Toca todos los anchos con los que se arma un rectángulo completo.',
  });

  const CXY = i => [38 + (i % 5) * 66, 60 + Math.floor(i / 5) * 48];
  XG.marca('mc-criba', {
    sitios: p => p.nums.map((_, i) => ({ x: CXY(i)[0], y: CXY(i)[1], w: 58, h: 40 })), cara: (K, p, i) => K.t(CXY(i)[0], CXY(i)[1] + 6, p.nums[i], 'b'), alto: p => 36 + Math.ceil(p.nums.length / 5) * 48,
    fondo: K => K.t(170, 22, 'Ya se tacharon las tablas del 2 y del 3', 's ta'), sol: p => idx(p.nums.length, i => !primo(p.nums[i])), nombre: (p, i) => `número ${p.nums[i]}`,
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && primo(p.nums[k]));
      if (i >= 0) return `El ${p.nums[i]} solo se divide exacto entre 1 y entre él mismo: es primo, se queda.`;
      return p.nums.some((n, k) => n === 1 && !on[k]) ? 'Piensa en el 1: ¿cuántos divisores tiene?' : 'Falta tachar uno: recorre las tablas del 5 y del 7.';
    },
    bien: p => p.ok, texto: p => p.nums.filter(n => !primo(n)).join(', '), pie: 'Toca los que todavía hay que tachar para que queden solo primos.',
  });

  // Dos cintas que se cortan en trozos iguales, los más largos posibles.
  const mcd = (a, b) => (b ? mcd(b, a % b) : a);
  XG.figura('mc-cintas', {
    ini: () => ({ s: 1 }), manijas: p => [{ k: 's', min: 1, max: p.max, paso: 1, et: 'largo de cada trozo (cm)' }],
    ok: (v, p) => v.s === mcd(p.a, p.b), sol: p => ({ s: mcd(p.a, p.b) }), texto: p => `trozos de ${mcd(p.a, p.b)} cm`, alto: () => 208, ms: 1100, pie: 'Mueve el largo del trozo.',
    dib(v, K, p, f) {
      const s = R(v.s), u = 300 / Math.max(p.a, p.b);
      return [p.a, p.b].map((n, i) => {
        const y = 36 + i * 68, q = Math.floor(n / s), r = n % s;
        let h = K.t(20, y - 10, `cinta de ${n} cm`, 's tm', 'start');
        const hasta = f > 0 ? Math.ceil(f * q) : q;
        for (let j = 0; j < q; j++) h += K.r(20 + j * s * u + 0.8, y, s * u - 1.6, 26, j < hasta ? (i ? 'fg' : 'fa') : 'fc', 3);
        if (r) h += K.r(20 + q * s * u + 0.8, y, r * u - 1.6, 26, 'ff', 3);
        return h + K.f(2 * f - 1, K.t(320, y - 10, r ? `resto: ${r} cm` : `trozos: ${q}`, `s ${r ? 'tf' : 'to'}`, 'end'));
      }).join('');
    },
    aviso: (v, p) => (p.a % v.s ? `En la cinta de ${p.a} cm queda un resto de ${p.a % v.s} cm.` : p.b % v.s ? `En la cinta de ${p.b} cm queda un resto de ${p.b % v.s} cm.` : 'Las dos quedan exactas, pero se pueden cortar trozos más largos.'),
    bien: (v, p) => `${v.s} cm: salen ${p.a / v.s} y ${p.b / v.s} trozos, sin sobrar nada.`,
  });

  // Armar un número solo con factores primos, en cualquier orden.
  const producto = l => l.reduce((a, x) => a * +x, 1);
  const PX = (p, i) => 170 + (i - (p.metas.length - 1) / 2) * 70;
  XG.rotula('mc-primas', {
    slots: p => p.metas.map((_, i) => ({ x: PX(p, i), y: 92, w: 50, h: 40 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => `$${p.n} = ${p.metas.join(' \\cdot ')}$`, alto: () => 124,
    fondo: (K, p) => K.t(170, 36, `${p.n} =`, 'B ta') + p.metas.slice(1).map((_, i) => K.t(PX(p, i) + 35, 99, '·', 'b')).join(''),
    juzga(q, p) {
      const v = q.map(l => l[0]);
      if (v.every(x => x != null && primo(+x)) && producto(v) === p.n) return v.map(() => true);
      const resto = [...p.metas];
      return v.map(x => { const i = resto.indexOf(x); if (i < 0) return false; resto.splice(i, 1); return true; });
    },
    aviso: (q, p) => { const v = q.map(l => l[0]), mala = v.find(x => !primo(+x)); return mala ? `El ${mala} no es primo: se puede partir en factores más pequeños.` : `Esas fichas multiplican ${producto(v)}, no ${p.n}.`; },
    bien: p => p.ok,
  });
})();
;
//#archivo js/games/icf-frecuencias-escena.js
// Preicfes · Matemáticas · mundo «Contar y Graficar» (spec 2026-12-01-preicfes-ma-frecuencias): variables y frecuencias, histogramas
// y líneas, escoger y comparar gráficas. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo que
// armó el estudiante. Va después de logica-kit.js, conteo-escena.js (XG.cuenta) y proposiciones-escena.js (XG.renglones).
//   fr-apila         params { datos, cats, max }                    v { c0, c1, … }  altura de cada columna
//   fr-cuantitativas params { casos: [{ t, si, no }], falta, ok }
//   fr-muestra       params { r, k, pc }                            v { n }          tamaño de la encuesta
//   fr-tabla         params { cab, filas: [[nombre, abs|null, rel|null]], metas, fichas, mira, ok }
//   fr-corta         params { nom: [3], k: [3] }                    v { a, b }       cortes de la barra del 100 %
//   fr-peldanos      params { et, val, f, max, cada }               v { c0, … }      acumulado de cada escalón
//   fr-acumulada     params { val, acu, et, metas, fichas, mira, ok }                (XG.renglones)
//   fr-tiro-parte    params { tiros: [{ q, f, n }] }
//   fr-intervalo     params { lo, hi, nums, uni, ok }
//   fr-histograma    params { datos, desde, ancho, n, max, uni }    v { c0, … }
//   fr-ancho         params { datos, anchos, meta, max, uni }       v { k }          cuál ancho de la lista
//   fr-linea         params { rot, nom, val, max }                  v { y0, … }
//   fr-corchete      params { rot, nom, val }                       v { a, b }       extremos del corchete
//   fr-lee-histo     params { h, desde, ancho, uni, et, metas, fichas, mira, ok }    (XG.cuenta)
//   fr-baja          params { rot, val, ok }
//   fr-tiro-cuantos  params { tiros: [{ q, h, a, b }] }             intervalos de 10 desde 0; se suman las barras a … b−1
//   fr-elige         params { et, metas, fichas, mira, ok }                          (XG.renglones)
//   fr-porcientos    params { grupos: [[nombre, k, n]], que, et, metas, fichas, mira, trampas?, ok }   (XG.cuenta)
//   fr-eje           params { paso, vals, metas, fichas, mira, ok }
//   fr-apilada       params { a: { nom, k }, b: { nom, k }, cats }  v { a1, b1, a2, b2 }
//   fr-sostiene      params { a: [personas, %], b: [personas, %], casos, falta, ok }
//   fr-pastel        params { nom: [3], k: [3] }                    v { a, b }       grados donde terminan el 1.º y el 2.º sector
//   fr-mismos        params { k: [3], figs: [{ tipo, v, si, no }], falta, ok }
//   fr-tiro-puntos   params { tiros: [{ q, a: [k, n], b: [k, n] }] }
(() => {
  const R = Math.round, idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f), suma = l => l.reduce((a, b) => a + b, 0);
  const N = x => String(R(x * 10) / 10);
  const TONO = ['fa', 'fg', 'ff'];
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  // Piezas comunes: rayas con su número, una tabla en renglones y barras pegadas.
  const FR = {
    rayas(K, x0, x1, base, u, max, cada) { let h = ''; for (let n = 0; n <= max; n += cada) h += K.l(x0, base - n * u, x1, base - n * u, n ? 'ls' : 'lm') + K.t(x0 - 6, base - n * u + 4, n, 's tm', 'end'); return h; },
    tabla: (K, filas, y0, x0, paso) => filas.map(([t, vs], r) => K.t(x0 - 28, y0 + r * 24, t, 's tm', 'end') + vs.map((v, i) => K.t(x0 + i * paso, y0 + r * 24, v, 's')).join('')).join(''),
    histo: (K, h, x0, w, base, u, cls) => h.map((n, i) => (n > 0 ? K.r(x0 + i * w, base - n * u, w, n * u, cls?.(i) || 'fa', 0) : '')).join(''),
    // Frases o fichas que se tocan, con un dibujo arriba.  params { casos: [{ t, si, no }], falta, ok }
    frases(name, y0, fondo, pie) {
      const si = p => idx(p.casos.length, i => p.casos[i].si);
      XG.marca(name, {
        sitios: p => p.casos.map((_, i) => ({ x: 170, y: y0 + 22 + i * 44, w: 330, h: 38 })), cara: (K, p, i) => K.t(170, y0 + 27 + i * 44, p.casos[i].t, 's'), alto: p => y0 + p.casos.length * 44 + 6, fondo,
        sol: si, aviso(on, p) { const i = on.findIndex((x, k) => x && !p.casos[k].si); return i >= 0 ? p.casos[i].no : p.falta; }, bien: p => p.ok, texto: p => si(p).map(i => p.casos[i].t).join('; '), pie,
      });
    },
  };

  // ====================================================================================== 1 · variables y frecuencias
  // Apilar las respuestas: una columna por categoría.
  const cuantas = p => p.cats.map(c => p.datos.filter(d => d === c).length);
  const AX = (p, i) => 44 + (i + 0.5) * 282 / p.cats.length;
  XG.figura('fr-apila', {
    ini: p => Object.fromEntries(p.cats.map((_, i) => [`c${i}`, 0])),
    manijas: p => p.cats.map((_, i) => ({ k: `c${i}`, min: 0, max: p.max, paso: 1, r: 11, en: v => [AX(p, i), 240 - v[`c${i}`] * 130 / p.max], de: (x, y) => (240 - y) * p.max / 130 })),
    ok: (v, p) => cuantas(p).every((n, i) => v[`c${i}`] === n), sol: p => Object.fromEntries(cuantas(p).map((n, i) => [`c${i}`, n])),
    texto: p => cuantas(p).map((n, i) => `${p.cats[i]}: ${n}`).join('; '), alto: () => 268, ms: 900, pie: 'Sube cada columna hasta lo que cuentas en la lista.',
    dib(v, K, p, f) {
      let h = p.datos.map((d, i) => { const x = 8 + (i % 5) * 66, y = 6 + Math.floor(i / 5) * 24; return K.r(x, y, 60, 20, 'fc', 6) + K.t(x + 30, y + 14, d, 's'); }).join('');
      h += FR.rayas(K, 40, 330, 240, 130 / p.max, p.max, 1);
      return h + p.cats.map((c, i) => {
        const n = v[`c${i}`], x = AX(p, i);
        return K.r(x - 28, 240 - n * 130 / p.max, 56, n * 130 / p.max, TONO[i % 3], 0) + K.t(x, 262, c, 's') + K.f(f, K.t(x + 40, 240 - n * 130 / p.max + 14, R(n), n === cuantas(p)[i] ? 'to' : 'tg'));
      }).join('');
    },
    aviso(v, p) { const i = cuantas(p).findIndex((n, k) => v[`c${k}`] !== n); return `Cuenta otra vez «${p.cats[i]}» en la lista, de a una: tu columna llega a ${v[`c${i}`]}.`; },
    bien: p => 'Cada columna es la frecuencia de su respuesta, y juntas suman todos los datos.',
  });

  FR.frases('fr-cuantitativas', 4, null, 'Toca las preguntas cuya respuesta es una cantidad.');

  // Cuántas personas respondieron: una parte fija y un porcentaje.
  const parte = (k, n) => N(100 * k / n);
  XG.figura('fr-muestra', {
    ini: () => ({ n: 10 }), manijas: () => [{ k: 'n', min: 10, max: 80, paso: 5, et: 'personas encuestadas' }],
    ok: (v, p) => 100 * p.k === p.pc * v.n, sol: p => ({ n: 100 * p.k / p.pc }), texto: p => `${p.k} de ${100 * p.k / p.pc} son el ${p.pc} %`, alto: () => 244, ms: 900, pie: 'Mueve el tamaño de la encuesta.',
    dib(v, K, p, f) {
      const n = R(v.n);
      let h = K.t(170, 18, `${p.k} dijeron «${p.r}»: son el ${p.pc} %`, 's ta');
      for (let i = 0; i < n; i++) h += K.c(98 + (i % 10) * 16, 38 + Math.floor(i / 10) * 15, 5.5, i < p.k ? 'fg' : 'fc');
      return h + K.f(f, K.t(170, 172, `${p.k} de ${n} es el ${parte(p.k, n)} %`, 100 * p.k === p.pc * n ? 'to' : 'tg'));
    },
    aviso: (v, p) => `Con ${v.n} personas, ${p.k} son el ${parte(p.k, v.n)} %: ${100 * p.k > p.pc * v.n ? 'falta gente en la encuesta' : 'sobra gente en la encuesta'}.`,
    bien: (v, p) => `${p.k} de ${v.n} es el ${p.pc} %: la parte no cambia, cambia el total.`,
  });

  // La tabla de frecuencias con casillas vacías.
  const vacios = p => p.filas.flatMap((q, r) => [1, 2].filter(c => q[c] == null).map(c => [r, c]));
  const TX = [58, 178, 280], TY = r => 62 + r * 46;
  XG.rotula('fr-tabla', {
    slots: p => vacios(p).map(([r, c]) => ({ x: TX[c], y: TY(r), w: 76, h: 36 })), fichas: p => p.fichas, metas: p => p.metas, alto: p => TY(p.filas.length - 1) + 28,
    texto: p => p.metas.join('; '), aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => p.cab.map((t, i) => K.t(TX[i], 22, t, 's tm')).join('') + K.l(8, 32, 332, 32, 'lm') +
      p.filas.map((q, r) => (r ? K.l(8, TY(r) - 23, 332, TY(r) - 23, 'ls') : '') + q.map((c, i) => (c == null ? '' : K.t(TX[i], TY(r) + 5, c, i ? '' : 's'))).join('')).join(''),
  });

  // Partir la barra del 100 % en tres categorías.
  const cortes = p => { const t = suma(p.k); return { a: 100 * p.k[0] / t, b: 100 * (p.k[0] + p.k[1]) / t }; };
  const CX = q => 24 + q * 2.92;
  XG.figura('fr-corta', {
    ini: () => ({ a: 5, b: 95 }),
    manijas: () => [{ k: 'a', min: 5, max: 95, paso: 5, rot: v => `${R(v.a)}`, en: v => [CX(v.a), 56], de: x => (x - 24) / 2.92, limita: v => v.a < v.b },
      { k: 'b', min: 5, max: 95, paso: 5, rot: v => `${R(v.b)}`, en: v => [CX(v.b), 136], de: x => (x - 24) / 2.92, limita: v => v.a < v.b }],
    ok: (v, p) => v.a === cortes(p).a && v.b === cortes(p).b, sol: cortes, texto: p => `cortes en ${cortes(p).a} y en ${cortes(p).b}`, alto: () => 206, ms: 900, pie: 'Arrastra los dos cortes.',
    dib(v, K, p, f) {
      let h = K.t(170, 16, p.nom.map((n, i) => `${n}: ${p.k[i]}`).join(' · '), 's') + K.t(170, 32, `${suma(p.k)} personas en total`, 's tm');
      const q = [0, v.a, v.b, 100];
      for (let i = 0; i < 3; i++) h += K.r(CX(q[i]), 74, CX(q[i + 1]) - CX(q[i]), 44, TONO[i], 3);
      h += K.l(CX(v.a), 56, CX(v.a), 118, 'gr') + K.l(CX(v.b), 74, CX(v.b), 136, 'gr');
      for (let n = 0; n <= 100; n += 10) h += K.l(CX(n), 154, CX(n), n % 50 ? 158 : 162, 'lm');
      h += [0, 50, 100].map(n => K.t(CX(n), 175, `${n} %`, 's tm')).join('');
      h += p.nom.map((n, i) => K.r(46 + i * 100, 186, 12, 12, TONO[i], 3) + K.t(64 + i * 100, 196, n, 's', 'start')).join('');
      return h + K.f(f, [0, 1, 2].map(i => (q[i + 1] - q[i] >= 14 ? K.t((CX(q[i]) + CX(q[i + 1])) / 2, 101, `${R(q[i + 1] - q[i])} %`, 's') : '')).join(''));
    },
    aviso: (v, p) => (v.a !== cortes(p).a ? `El primer corte deja la parte de «${p.nom[0]}»: ¿qué porcentaje de ${suma(p.k)} son ${p.k[0]}?` : `El segundo corte junta «${p.nom[0]}» y «${p.nom[1]}»: calcula qué porcentaje son esas dos juntas.`),
    bien: () => 'Cada pedazo ocupa la misma parte de la barra que su grupo ocupa del total.',
  });

  // La escalera de acumulados.
  const acumula = f => f.map((_, i) => suma(f.slice(0, i + 1)));
  const EX = i => 92 + i * 68;
  XG.figura('fr-peldanos', {
    ini: p => Object.fromEntries(p.f.map((_, i) => [`c${i}`, 0])),
    manijas: p => p.f.map((_, i) => ({ k: `c${i}`, min: 0, max: p.max, paso: 1, r: 12, rot: v => `${R(v[`c${i}`])}`, en: v => [EX(i), 250 - v[`c${i}`] * 150 / p.max], de: (x, y) => (250 - y) * p.max / 150 })),
    ok: (v, p) => acumula(p.f).every((n, i) => v[`c${i}`] === n), sol: p => Object.fromEntries(acumula(p.f).map((n, i) => [`c${i}`, n])),
    texto: p => `acumulados: ${acumula(p.f).join(', ')}`, alto: () => 276, ms: 900, pie: 'Sube cada escalón hasta su acumulado.',
    dib(v, K, p, f) {
      let h = FR.tabla(K, [[p.et, p.val], ['cuántos', p.f]], 18, 92, 68) + FR.rayas(K, 40, 330, 250, 150 / p.max, p.max, p.cada);
      return h + p.f.map((_, i) => {
        const n = v[`c${i}`], bien = n === acumula(p.f)[i];
        return K.r(EX(i) - 26, 250 - n * 150 / p.max, 52, n * 150 / p.max, f >= 1 ? (bien ? 'fo' : 'ff') : 'fa', 0) + K.t(EX(i), 270, `hasta ${p.val[i]}`, 's tm');
      }).join('');
    },
    aviso(v, p) { const i = acumula(p.f).findIndex((n, k) => v[`c${k}`] !== n); return i === 0 ? 'El primer escalón solo cuenta su propia fila.' : `El escalón «hasta ${p.val[i]}» junta esa fila con todas las anteriores.`; },
    bien: p => 'El último escalón llega al total de datos.',
  });

  XG.renglones('fr-acumulada', { w: 92, x: 266, y0: 118, fondo: (K, p) => FR.tabla(K, [['visitas', p.val], ['acumulada', p.acu]], 26, 142, 52) + K.l(16, 70, 324, 70, 'ls') });

  // En movimiento: la barra crece hasta el porcentaje lanzado.
  XG.tiros('fr-tiro-parte', {
    perilla: () => ({ et: 'porcentaje', min: 0, max: 20, cara: v => v * 5, lee: v => `${v * 5} %` }), meta: t => 20 * t.f / t.n, alto: 150, ms: 1400,
    dib(t, v, K, p, f) {
      let h = K.t(170, 28, `${t.f} de ${t.n}`, 'b ta') + K.r(20, 56, 300, 36, 'fc', 6);
      if (v != null) h += K.r(20, 56, 15 * v * f, 36, f >= 1 ? (v === 20 * t.f / t.n ? 'fo' : 'ff') : 'fa', 6) + K.f(f, K.t(170, 140, `lanzaste ${v * 5} %`, 's'));
      for (let n = 0; n <= 100; n += 25) h += K.l(20 + 3 * n, 94, 20 + 3 * n, 100, 'lm') + K.t(20 + 3 * n, 116, n, 's tm');
      return h;
    },
    falla: (t, v) => `El ${v * 5} % de ${t.n} son ${N(v * 5 * t.n / 100)}, y aquí son ${t.f}.`,
    cuenta: t => `$${t.f} \\div ${t.n} = ${100 * t.f / t.n}\\,\\%$`, pie: 'Estira hasta el porcentaje y suelta: la barra crece.',
  });

  // ====================================================================================== 2 · histogramas y líneas
  const IX = i => 62 + (i % 3) * 108, IY = i => 68 + Math.floor(i / 3) * 54;
  XG.marca('fr-intervalo', {
    sitios: p => p.nums.map((_, i) => ({ x: IX(i), y: IY(i), w: 96, h: 44 })), cara: (K, p, i) => K.t(IX(i), IY(i) + 6, p.nums[i], 'b'), alto: p => 40 + Math.ceil(p.nums.length / 3) * 54,
    fondo: (K, p) => K.t(170, 24, `[${p.lo}, ${p.hi}) ${p.uni}`, 'b ta'), sol: p => idx(p.nums.length, i => p.nums[i] >= p.lo && p.nums[i] < p.hi), nombre: (p, i) => `dato ${p.nums[i]}`,
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && !(p.nums[k] >= p.lo && p.nums[k] < p.hi));
      if (i >= 0) return p.nums[i] === p.hi ? `El ${p.hi} es el borde derecho: con el paréntesis no entra.` : `El ${p.nums[i]} queda fuera de esos dos bordes.`;
      return p.nums.some((n, k) => n === p.lo && !on[k]) ? 'Falta uno: revisa el borde izquierdo, el del corchete.' : 'Falta un dato que sí está entre los dos bordes.';
    },
    bien: p => p.ok, texto: p => p.nums.filter(n => n >= p.lo && n < p.hi).join(', '), pie: 'Toca los datos que caen en el intervalo.',
  });

  // Armar el histograma: una barra por intervalo, pegadas.
  const porTramo = p => Array.from({ length: p.n }, (_, i) => p.datos.filter(d => d >= p.desde + i * p.ancho && d < p.desde + (i + 1) * p.ancho).length);
  const HW = p => 288 / p.n;
  XG.figura('fr-histograma', {
    ini: p => Object.fromEntries(Array.from({ length: p.n }, (_, i) => [`c${i}`, 0])),
    manijas: p => Array.from({ length: p.n }, (_, i) => ({ k: `c${i}`, min: 0, max: p.max, paso: 1, r: 11, en: v => [40 + (i + 0.5) * HW(p), 224 - v[`c${i}`] * 112 / p.max], de: (x, y) => (224 - y) * p.max / 112 })),
    ok: (v, p) => porTramo(p).every((n, i) => v[`c${i}`] === n), sol: p => Object.fromEntries(porTramo(p).map((n, i) => [`c${i}`, n])),
    texto: p => porTramo(p).map((n, i) => `[${p.desde + i * p.ancho}, ${p.desde + (i + 1) * p.ancho}): ${n}`).join('; '), alto: () => 270, ms: 900, pie: 'Sube cada barra hasta los datos de su intervalo.',
    dib(v, K, p, f) {
      const w = HW(p), por = Math.ceil(p.datos.length / 2);
      let h = p.datos.map((d, i) => { const x = 170 + (i % por - (por - 1) / 2) * Math.min(46, 330 / por), y = 6 + Math.floor(i / por) * 25; return K.r(x - 19, y, 38, 21, 'fc', 6) + K.t(x, y + 15, d, 's'); }).join('');
      h += FR.rayas(K, 40, 330, 224, 112 / p.max, p.max, 1);
      for (let i = 0; i < p.n; i++) { const n = v[`c${i}`]; h += K.r(40 + i * w, 224 - n * 112 / p.max, w, n * 112 / p.max, f >= 1 ? (n === porTramo(p)[i] ? 'fo' : 'ff') : 'fa', 0); }
      for (let i = 0; i <= p.n; i++) h += K.l(40 + i * w, 224, 40 + i * w, 232, 'lm') + K.t(40 + i * w, 248, p.desde + i * p.ancho, 's');
      return h + K.t(184, 265, p.uni, 's tm');
    },
    aviso(v, p) { const i = porTramo(p).findIndex((n, k) => v[`c${k}`] !== n), a = p.desde + i * p.ancho; return `Revisa [${a}, ${a + p.ancho}): el ${a} entra ahí y el ${a + p.ancho} pasa al siguiente.`; },
    bien: () => 'Las barras van pegadas porque donde termina un intervalo empieza el otro.',
  });

  // Mover el ancho de los intervalos: la forma cambia, los datos no.
  const conAncho = (p, w) => Array.from({ length: Math.ceil(p.max / w) }, (_, i) => p.datos.filter(d => d >= i * w && d < (i + 1) * w).length);
  const WX = (p, n) => 22 + n * 296 / p.max;
  XG.figura('fr-ancho', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.anchos.length - 1, paso: 1, et: 'ancho de cada intervalo', rot: v => `${p.anchos[R(v.k)]}` }],
    ok: (v, p) => Math.max(...conAncho(p, p.anchos[R(v.k)])) === p.meta, sol: p => ({ k: p.anchos.findIndex(w => Math.max(...conAncho(p, w)) === p.meta) }),
    texto: p => `intervalos de ${p.anchos.find(w => Math.max(...conAncho(p, w)) === p.meta)} ${p.uni}`, alto: () => 214, ms: 1200, pie: 'Mueve el ancho y cuenta los puntos entre dos cortes.',
    dib(v, K, p, f) {
      const w = p.anchos[R(v.k)], c = conAncho(p, w), m = Math.max(...c);
      let h = K.t(170, 16, `meta: el intervalo más lleno con ${p.meta}`, 's ta') + K.l(14, 116, 326, 116, 'lm');
      for (let n = 0; n <= p.max; n += w) h += K.l(WX(p, n), 40, WX(p, n), 124, 'lm d');
      for (let n = 0; n <= p.max; n += 10) h += K.t(WX(p, n), 140, n, 's tm');
      h += p.datos.map(d => K.c(WX(p, d) + 1.5, 108, 3.2, 'fG')).join('');
      if (f > 0) h += c.map((n, i) => (n ? K.f(f, K.r(WX(p, i * w) + 1, 98 - n * 5, WX(p, w) - 23, n * 5, n === m ? (m === p.meta ? 'fo' : 'ff') : 'fa', 1) + K.t((WX(p, i * w) + WX(p, (i + 1) * w)) / 2, 94 - n * 5, n, 's')) : '')).join('');
      return h + K.t(170, 154, p.uni, 's tm');
    },
    aviso(v, p) { const w = p.anchos[R(v.k)], m = Math.max(...conAncho(p, w)); return `Con ancho ${w}, el intervalo más lleno tiene ${m}: ${m < p.meta ? 'junta más datos en cada intervalo' : 'parte más fino'}.`; },
    bien: (v, p) => `Con ancho ${p.anchos[R(v.k)]}, el intervalo más lleno reúne ${p.meta} datos.`,
  });

  // Levantar los puntos de una serie.
  const LX = (p, i) => 84 + i * 216 / (p.val.length - 1);
  XG.figura('fr-linea', {
    ini: p => Object.fromEntries(p.val.map((_, i) => [`y${i}`, 0])),
    manijas: p => p.val.map((_, i) => ({ k: `y${i}`, min: 0, max: p.max, paso: 5, r: 10, en: v => [LX(p, i), 240 - v[`y${i}`] * 140 / p.max], de: (x, y) => (240 - y) * p.max / 140 })),
    ok: (v, p) => p.val.every((n, i) => v[`y${i}`] === n), sol: p => Object.fromEntries(p.val.map((n, i) => [`y${i}`, n])),
    texto: p => p.val.map((n, i) => `${p.rot} ${i + 1}: ${n}`).join('; '), alto: () => 266, ms: 900, pie: 'Sube cada punto hasta el número de la tabla.',
    dib(v, K, p, f) {
      const pts = p.val.map((_, i) => [LX(p, i), 240 - v[`y${i}`] * 140 / p.max]);
      let h = p.val.map((n, i) => K.t(LX(p, i), 18, i + 1, 's tm') + K.t(LX(p, i), 42, n, 's')).join('') + K.t(58, 18, p.rot, 's tm', 'end') + K.t(58, 42, p.nom, 's tm', 'end') + K.l(6, 52, 334, 52, 'ls');
      h += FR.rayas(K, 58, 320, 240, 140 / p.max, p.max, 10) + K.pl(pts, f >= 1 ? (p.val.every((n, i) => v[`y${i}`] === n) ? 'lo gr' : 'lf gr') : 'la gr');
      return h + p.val.map((_, i) => K.t(LX(p, i), 258, i + 1, 's tm')).join('');
    },
    aviso(v, p) { const i = p.val.findIndex((n, k) => v[`y${k}`] !== n); return `Revisa ${p.rot} ${i + 1}: busca su número en la tabla y lleva el punto a esa altura.`; },
    bien: () => 'La línea une los puntos en orden y deja ver cuándo sube y cuándo baja.',
  });

  // El corchete sobre el tramo en que la línea sube sin parar.
  const racha = val => { let m = [0, 0], a = 0; for (let i = 1; i < val.length; i++) { if (val[i] <= val[i - 1]) a = i; if (i - a > m[1] - m[0]) m = [a, i]; } return { a: m[0], b: m[1] }; };
  const QX = (p, i) => 36 + i * 268 / (p.val.length - 1), QY = n => 150 - n * 2.4;
  XG.figura('fr-corchete', {
    ini: () => ({ a: 0, b: 1 }),
    manijas: p => ['a', 'b'].map(k => ({ k, min: 0, max: p.val.length - 1, paso: 1, r: 12, rot: v => `${R(v[k]) + 1}`, en: v => [QX(p, v[k]), 190], de: x => (x - 36) * (p.val.length - 1) / 268, limita: v => v.a < v.b })),
    ok: (v, p) => v.a === racha(p.val).a && v.b === racha(p.val).b, sol: p => racha(p.val), texto: p => `de ${p.rot} ${racha(p.val).a + 1} a ${p.rot} ${racha(p.val).b + 1}`, alto: () => 212, ms: 900, pie: 'Arrastra los dos extremos del corchete.',
    dib(v, K, p, f) {
      const pts = p.val.map((n, i) => [QX(p, i), QY(n)]), a = R(v.a), b = R(v.b), s = racha(p.val), bien = a === s.a && b === s.b;
      let h = K.t(170, 14, `${p.nom} por ${p.rot}`, 's ta') + K.l(20, 150, 320, 150, 'lm') + K.pl(pts, 'la');
      h += K.pl(pts.slice(Math.min(a, b), Math.max(a, b) + 1), f >= 1 ? (bien ? 'lo gr' : 'lf gr') : 'lg gr');
      h += pts.map(([x, y], i) => K.c(x, y, 3.5, 'fA') + K.t(x, y - 9, p.val[i], 's') + K.t(x, 166, i + 1, 's tm')).join('');
      return h + K.l(QX(p, v.a), 190, QX(p, v.b), 190, 'lg gr') + K.l(QX(p, v.a), 172, QX(p, v.a), 190, 'lg d') + K.l(QX(p, v.b), 172, QX(p, v.b), 190, 'lg d');
    },
    aviso(v, p) { const t = p.val.slice(v.a, v.b + 1); return t.some((n, i) => i && n <= t[i - 1]) ? 'Dentro de tu corchete hay un paso en el que la línea no sube.' : 'Todo lo que encierras sube, pero la subida es más larga: llega hasta donde empieza y hasta donde termina.'; },
    bien: (v, p) => `Sube sin parar de ${p.rot} ${v.a + 1} a ${p.rot} ${v.b + 1}.`,
  });

  // Reconstruir la tabla desde el histograma.
  XG.cuenta('fr-lee-histo', 150, (K, p) => {
    const max = Math.max(8, ...p.h), u = 96 / max, w = 272 / p.h.length;
    let h = FR.rayas(K, 34, 320, 122, u, max, 1) + FR.histo(K, p.h, 40, w, 122, u) + K.t(320, 14, p.uni, 's tm', 'end');
    for (let i = 0; i <= p.h.length; i++) h += K.t(40 + i * w, 141, p.desde + i * p.ancho, 's');
    return h;
  });

  const BX = (p, i) => 36 + i * 268 / (p.val.length - 1), BY = (p, n) => 128 - n * 90 / Math.max(...p.val);
  const bajan = p => idx(p.val.length - 1, i => p.val[i + 1] < p.val[i]);
  XG.marca('fr-baja', {
    sitios: p => p.val.slice(1).map((_, i) => ({ x: 42 + i * 64, y: 182, w: 58, h: 40 })), cara: (K, p, i) => K.t(42 + i * 64, 188, `${i + 1}→${i + 2}`, 's'), alto: () => 208,
    fondo: (K, p) => K.t(170, 18, `producción por ${p.rot}`, 's ta') + K.l(20, 132, 320, 132, 'lm') + K.pl(p.val.map((n, i) => [BX(p, i), BY(p, n)]), 'la gr') +
      p.val.map((n, i) => K.c(BX(p, i), BY(p, n), 3.5, 'fA') + K.t(BX(p, i), BY(p, n) - 9, n, 's') + K.t(BX(p, i), 150, i + 1, 's tm')).join(''),
    sol: bajan, nombre: (p, i) => `tramo ${i + 1} a ${i + 2}`,
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.val[k + 1] >= p.val[k]); if (i < 0) return 'Falta un tramo en el que la línea va hacia abajo.'; return p.val[i + 1] === p.val[i] ? `En ${i + 1}→${i + 2} la línea quedó plana: ahí no bajó.` : `En ${i + 1}→${i + 2} la línea va hacia arriba.`; },
    bien: p => p.ok, texto: p => bajan(p).map(i => `${i + 1}→${i + 2}`).join(', '), pie: 'Toca los tramos en los que bajó.',
  });

  // En movimiento: cuántos datos junta una condición.
  const meta = t => suma(t.h.slice(t.a, t.b));
  XG.tiros('fr-tiro-cuantos', {
    perilla: () => ({ et: 'datos', min: 0, max: 24, cara: v => v, lee: v => `${v}` }), meta, alto: 150, ms: 1400,
    dib(t, v, K, p, f) {
      let h = FR.rayas(K, 30, 262, 120, 10, 10, 2);
      h += FR.histo(K, t.h, 36, 55, 120, 10, i => (v != null && f >= 1 && v === meta(t) && i >= t.a && i < t.b ? 'fo' : 'fa'));
      for (let i = 0; i <= t.h.length; i++) h += K.t(36 + i * 55, 139, i * 10, 's');
      return h + K.t(304, 28, 'minutos', 's tm') + (v == null ? '' : K.t(304, 78 - 14 * Math.sin(Math.PI * f), Math.round(v * f), f >= 1 ? (v === meta(t) ? 'B to' : 'B tg') : 'B ta'));
    },
    falla: (t, v) => (v > meta(t) ? 'Contaste de más: suma solo las barras que cumplen la condición.' : 'Faltan datos: suma todas las barras que cumplen la condición.'),
    cuenta: t => `$${t.h.slice(t.a, t.b).join(' + ')} = ${meta(t)}$`, pie: 'Suma las barras que sirven, estira y suelta.',
  });

  // ====================================================================================== 3 · escoger y comparar gráficas
  XG.renglones('fr-elige', { w: 104, x: 266, y0: 30 });

  XG.cuenta('fr-porcientos', 96, (K, p) => p.grupos.map(([n, k, t], i) => K.r(12, 8 + i * 44, 316, 36, 'fc', 8) + K.t(170, 31 + i * 44, `${n}: ${k} de ${t} ${p.que}`, 's')).join(''));

  // Completar el eje: de una raya a la siguiente se avanza siempre lo mismo.
  const JY = k => 166 - k * 28;
  XG.rotula('fr-eje', {
    slots: () => [1, 3, 5].map(k => ({ x: 42, y: JY(k), w: 46, h: 28 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => `rayas: 0, ${[1, 2, 3, 4, 5].map(k => k * p.paso).join(', ')}`, alto: () => 184, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => K.l(72, 10, 72, JY(0)) + [0, 1, 2, 3, 4, 5].map(k => K.l(68, JY(k), 326, JY(k), k ? 'ls' : 'lm') + (k % 2 ? '' : K.t(42, JY(k) + 5, k * p.paso, ''))).join('') +
      p.vals.map((n, i) => K.r(112 + i * 72, JY(0) - n * 28 / p.paso, 40, n * 28 / p.paso, TONO[i % 3], 0)).join(''),
  });

  // Dos barras del 100 %, una por grupo.
  const GX = q => 20 + q * 3;
  const metas2 = p => { const [a, b] = [p.a, p.b].map(g => cortes(g)); return { a1: a.a, b1: a.b, a2: b.a, b2: b.b }; };
  XG.figura('fr-apilada', {
    ini: () => ({ a1: 5, b1: 95, a2: 5, b2: 95 }),
    manijas: () => [['a1', 38], ['b1', 98], ['a2', 158], ['b2', 218]].map(([k, y]) => ({ k, min: 5, max: 95, paso: 5, r: 12, rot: v => `${R(v[k])}`, en: v => [GX(v[k]), y], de: x => (x - 20) / 3, limita: v => v.a1 < v.b1 && v.a2 < v.b2 })),
    ok: (v, p) => Object.entries(metas2(p)).every(([k, n]) => v[k] === n), sol: metas2, texto: p => { const m = metas2(p); return `${p.a.nom}: ${m.a1} y ${m.b1}; ${p.b.nom}: ${m.a2} y ${m.b2}`; },
    alto: () => 272, ms: 1000, pie: 'En cada barra, arrastra los dos cortes.',
    dib(v, K, p, f) {
      let h = '';
      [[p.a, v.a1, v.b1, 52], [p.b, v.a2, v.b2, 172]].forEach(([g, a, b, y]) => {
        const q = [0, a, b, 100];
        h += K.t(170, y - 36, `${g.nom}: ${g.k.map((n, i) => `${p.cats[i]} ${n}`).join(', ')}`, 's');
        for (let i = 0; i < 3; i++) h += K.r(GX(q[i]), y, GX(q[i + 1]) - GX(q[i]), 32, TONO[i], 3);
        h += K.l(GX(a), y - 14, GX(a), y + 32, 'gr') + K.l(GX(b), y, GX(b), y + 46, 'gr');
        h += K.f(f, [0, 1, 2].map(i => (q[i + 1] - q[i] >= 14 ? K.t((GX(q[i]) + GX(q[i + 1])) / 2, y + 21, `${R(q[i + 1] - q[i])} %`, 's') : '')).join(''));
      });
      h += [0, 50, 100].map(n => K.t(GX(n), 244, `${n} %`, 's tm')).join('');
      return h + p.cats.map((c, i) => K.r(46 + i * 100, 254, 12, 12, TONO[i], 3) + K.t(64 + i * 100, 264, c, 's', 'start')).join('');
    },
    aviso(v, p) { const m = metas2(p), g = v.a1 !== m.a1 || v.b1 !== m.b1 ? p.a : p.b; return `En «${g.nom}», halla qué porcentaje de sus ${suma(g.k)} es cada parte; el segundo corte junta las dos primeras.`; },
    bien: () => 'Las dos barras miden igual, así que los pedazos se comparan como porcentajes.',
  });

  FR.frases('fr-sostiene', 104, (K, p) => [[p.a, 'A', 6], [p.b, 'B', 54]].map(([[n, pc], g, y]) => K.t(20, y + 12, `grupo ${g}: ${n} personas`, 's', 'start') +
    K.r(20, y + 18, 300, 22, 'fc', 5) + K.r(20, y + 18, 3 * pc, 22, 'fa', 5) + K.t(20 + 1.5 * pc, y + 33, `${pc} % sí`, 's')).join(''), 'Toca lo que la figura y sus datos permiten afirmar.');

  // La torta de tres sectores.
  const grados = p => { const t = suma(p.k); return { a: 360 * p.k[0] / t, b: 360 * (p.k[0] + p.k[1]) / t }; };
  const PC = [170, 112], borde = g => [PC[0] + 78 * Math.sin(g * Math.PI / 180), PC[1] - 78 * Math.cos(g * Math.PI / 180)];
  XG.figura('fr-pastel', {
    ini: () => ({ a: 45, b: 90 }),
    manijas: () => ['a', 'b'].map(k => ({ k, min: 15, max: 345, paso: 15, r: 11, en: v => borde(v[k]), limita: v => v.a < v.b,
      de: (x, y, v) => { const g = (Math.atan2(x - PC[0], PC[1] - y) * 180 / Math.PI + 360) % 360; return Math.abs(g - v[k]) > 180 ? (v[k] > 180 ? 345 : 15) : g; } })),
    ok: (v, p) => v.a === grados(p).a && v.b === grados(p).b, sol: grados, texto: p => { const g = grados(p); return `sectores de ${g.a}°, ${g.b - g.a}° y ${360 - g.b}°`; }, alto: () => 230, ms: 1000, pie: 'Arrastra los dos bordes de los sectores.',
    dib(v, K, p, f) {
      const q = [0, v.a, v.b, 360];
      let h = K.t(170, 16, p.nom.map((n, i) => `${n} ${p.k[i]}`).join(' · '), 's');
      for (let i = 0; i < 3; i++) h += K.sec(PC[0], PC[1], 78, 90 - q[i + 1], 90 - q[i], TONO[i]);
      for (let i = 0; i < 3; i++) { const m = K.at(PC[0], PC[1], 48, 90 - (q[i] + q[i + 1]) / 2); if (q[i + 1] - q[i] >= 30) h += K.t(m[0], m[1] + 4, `${R(q[i + 1] - q[i])}°`, 's'); }
      h += p.nom.map((n, i) => K.r(22 + i * 106, 208, 12, 12, TONO[i], 3) + K.t(40 + i * 106, 218, n, 's', 'start')).join('');
      return h + K.f(f, K.c(PC[0], PC[1], 3, 'fk'));
    },
    aviso: (v, p) => (v.a !== grados(p).a ? `El primer sector es «${p.nom[0]}»: ¿qué parte de ${suma(p.k)} son ${p.k[0]}? Toma esa parte de 360°.` : `Revisa el segundo sector, «${p.nom[1]}»: su parte del total, aplicada a 360°.`),
    bien: () => 'Cada sector es la misma fracción de la vuelta que su dato es del total.',
  });

  // Los mismos datos en figuras distintas.
  const MX = i => (i % 2 ? 253 : 87), MY = i => 84 + Math.floor(i / 2) * 100;
  XG.marca('fr-mismos', {
    sitios: p => p.figs.map((_, i) => ({ x: MX(i), y: MY(i), w: 160, h: 92 })), alto: p => 34 + Math.ceil(p.figs.length / 2) * 100,
    fondo: (K, p) => K.t(170, 20, `tabla: A ${p.k[0]}, B ${p.k[1]}, C ${p.k[2]}`, 'ta'), nombre: (p, i) => `figura ${i + 1}`,
    cara(K, p, i) {
      const { tipo, v } = p.figs[i], x = MX(i), y = MY(i), L = 'ABC';
      if (tipo === 'barras') return v.map((n, j) => { const bx = x + (j - 1) * 44, alto = n * 44 / Math.max(...v); return K.r(bx - 13, y + 24 - alto, 26, alto, TONO[j], 0) + K.t(bx, y + 20 - alto, n, 's') + K.t(bx, y + 39, L[j], 's tm'); }).join('');
      if (tipo === 'torta') {
        let g = 0, h = '';
        v.forEach((n, j) => { const a = g, b = g + n * 3.6; g = b; const m = K.at(x - 24, y, 24, 90 - (a + b) / 2); h += K.sec(x - 24, y, 39, 90 - b, 90 - a, TONO[j]) + K.t(m[0], m[1] + 4, n, 's'); });
        return h + [0, 1, 2].map(j => K.r(x + 32, y - 28 + j * 18, 11, 11, TONO[j], 2) + K.t(x + 50, y - 18 + j * 18, L[j], 's', 'start')).join('') + K.t(x + 48, y + 38, 'en %', 's tm');
      }
      let a = x - 70, h = K.t(x, y - 24, 'en %', 's tm');
      v.forEach((n, j) => { const w = n * 1.4; h += K.r(a, y - 12, w, 28, TONO[j], 0) + K.t(a + w / 2, y + 7, n, 's') + K.t(a + w / 2, y + 34, L[j], 's tm'); a += w; });
      return h;
    },
    sol: p => idx(p.figs.length, i => p.figs[i].si), aviso(on, p) { const i = on.findIndex((x, k) => x && !p.figs[k].si); return i >= 0 ? p.figs[i].no : p.falta; },
    bien: p => p.ok, texto: p => idx(p.figs.length, i => p.figs[i].si).map(i => `figura ${i + 1}`).join(', '), pie: 'Toca todas las figuras que cuentan lo mismo que la tabla.',
  });

  // En movimiento: la distancia entre dos porcentajes.
  const pct = ([k, n]) => 100 * k / n, dif = t => pct(t.a) - pct(t.b);
  XG.tiros('fr-tiro-puntos', {
    perilla: () => ({ et: 'diferencia', min: 0, max: 12, cara: v => v * 5, lee: v => `${v * 5} puntos` }), meta: t => dif(t) / 5, alto: 150, ms: 1400,
    dib(t, v, K, p, f) {
      const bien = v != null && f >= 1 && v * 5 === dif(t);
      let h = [[t.a, 'A', 8], [t.b, 'B', 58]].map(([g, n, y]) => K.t(20, y + 12, `${n}: ${g[0]} de ${g[1]}`, 's', 'start') + K.r(20, y + 18, 300, 22, 'fc', 5) +
        (bien ? K.r(20, y + 18, 3 * pct(g), 22, 'fo', 5) + K.t(320, y + 12, `${pct(g)} %`, 's to', 'end') : '')).join('');
      if (v != null) h += K.l(20, 118, 20 + 15 * v * f, 118, bien ? 'lo gr' : f >= 1 ? 'lf gr' : 'la gr') + K.f(f, K.t(170, 142, `${v * 5} puntos porcentuales`, 's'));
      return h;
    },
    falla: (t, v) => (v * 5 > dif(t) ? 'Esa distancia es muy grande: halla el porcentaje de cada grupo y resta.' : 'Falta distancia: halla el porcentaje de cada grupo y resta.'),
    cuenta: t => `$${pct(t.a)}\\,\\% - ${pct(t.b)}\\,\\% = ${dif(t)} \\text{ puntos}$`, pie: 'Estira hasta la diferencia en puntos y suelta.',
  });
})();
;
//#archivo js/games/probabilidad-escena.js
// Ejercicios de «Probabilidad» (pu-pb-1 y pu-pb-2) con las escenas de la explicación: la ruleta, las urnas, la tabla de dos dados, la escala
// de 0 a 1, el cuadro de casillas y la bolsa que cambia. Armazones en figura-kit, logica-kit, conteo-escena y proposiciones-escena.
(() => {
  const R = Math.round, N = x => String(R(x * 100) / 100), idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f);
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const neutro = ['Se pasó. Vuelve a contar.', 'Le faltó. Vuelve a contar.'];
  const bolas = (K, n, k, x, y, cols, cls) => Array.from({ length: R(n) }, (_, i) => K.c(x + (i % cols) * 22, y + Math.floor(i / cols) * 22, 9, i < k ? 'fF' : cls || 'fA')).join('');

  // -------------------------------------------------------------------------------------------- pu-pb-1 · espacio muestral y Laplace
  const RU = (i, n, r) => { const a = (90 - (i + 0.5) * 360 / n) * Math.PI / 180; return [170 + r * Math.cos(a), 104 - r * Math.sin(a)]; };
  XG.marca('ruleta-favorables', {
    sitios: p => p.nums.map((_, i) => { const [x, y] = RU(i, p.nums.length, 70); return { x, y, w: 36, h: 36, red: true }; }), cara: (K, p, i) => { const [x, y] = RU(i, p.nums.length, 70); return K.t(x, y + 6, p.nums[i], 'b'); }, alto: () => 208,
    fondo: (K, p) => K.c(170, 104, 100, 'fc') + p.nums.map((_, i) => K.l(170, 104, ...K.at(170, 104, 100, 90 - i * 360 / p.nums.length), 'lm')).join(''),
    sol: p => idx(p.nums.length, i => p.f(p.nums[i])), aviso(on, p) { const i = on.findIndex((x, k) => x && !p.f(p.nums[k])); return i < 0 ? 'Falta otro: basta con que cumpla una de las dos cosas.' : `El ${p.nums[i]} no cumple ninguna de las dos cosas.`; }, bien: p => p.ok, texto: p => p.nums.filter(p.f).join(', '), pie: 'Toca todos los favorables.',
  });
  XG.figura('iguala-urnas', {
    ini: () => ({ x: 0 }), manijas: p => [{ k: 'x', min: 0, max: p.max, paso: 1, et: 'verdes en la urna B' }], ok: (v, p) => p.b * p.t === p.a * (p.b + v.x), sol: p => ({ x: p.b * p.t / p.a - p.b }), texto: p => `${p.b * p.t / p.a - p.b} verdes`, alto: () => 196, ms: 900, pie: 'Echa verdes en la urna B.',
    dib: (v, K, p, f) => K.r(12, 24, 148, 98, 'fn', 14) + K.r(180, 24, 148, 98, 'fn', 14) + K.t(86, 16, 'urna A', 's tm') + K.t(254, 16, 'urna B', 's tm') + bolas(K, p.t, p.a, 30, 42, 6) + bolas(K, p.b + R(v.x), p.b, 198, 42, 6) + K.f(f, K.t(86, 140, `${p.a}/${p.t}`, 'b') + K.t(254, 140, `${p.b}/${p.b + R(v.x)}`, 'b')),
    aviso: (v, p) => `En la B quedan ${p.b} naranjas de ${p.b + v.x}, y esa parte es ${p.b * p.t > p.a * (p.b + v.x) ? 'mayor' : 'menor'} que ${p.a} de ${p.t}.`, bien: (v, p) => `${p.a} de ${p.t} es la misma parte que ${p.b} de ${p.b + v.x}.`,
  });
  const DX = j => 64 + j * 48, DY = i => 42 + i * 32;
  XG.marca('tabla-diferencia', {
    sitios: () => idx(36, () => true).map(k => ({ x: DX(k % 6), y: DY(Math.floor(k / 6)), w: 44, h: 30 })), cara: (K, p, k, on) => K.t(DX(k % 6), DY(Math.floor(k / 6)) + 5, on ? '✓' : '·', 'b'), alto: () => 220, nombre: (p, k) => `${Math.floor(k / 6) + 1} y ${k % 6 + 1}`,
    fondo: K => [1, 2, 3, 4, 5, 6].map(n => K.t(DX(n - 1), 20, n, 's ta') + K.t(24, DY(n - 1) + 5, n, 's tg')).join(''),
    sol: p => idx(36, k => p.f(Math.floor(k / 6) + 1, k % 6 + 1)), aviso(on, p) { const k = on.findIndex((x, i) => x && !p.f(Math.floor(i / 6) + 1, i % 6 + 1)); return k < 0 ? 'Faltan parejas: recuerda que cada una sale también al revés.' : `Con ${Math.floor(k / 6) + 1} y ${k % 6 + 1} la diferencia es ${Math.abs(Math.floor(k / 6) - k % 6)}.`; }, bien: p => p.ok, texto: p => p.texto, pie: 'Fila: primer dado. Columna: segundo dado.',
  });
  XG.renglones('cuantas-parejas', { w: 64, x: 270 });
  XG.renglones('cero-a-uno', { w: 60, x: 274 });
  XG.figura('punto-escala', {
    ini: () => ({ x: 0 }), manijas: () => [{ k: 'x', min: 0, max: 1, paso: 0.05, r: 12, en: v => [30 + v.x * 280, 112], de: x => (x - 30) / 280 }], ok: (v, p) => Math.abs(v.x - p.k / p.n) < 1e-9, sol: p => ({ x: p.k / p.n }), texto: p => `${p.k}/${p.n} = ${N(p.k / p.n)}`, alto: () => 152, ms: 900, pie: 'Arrastra el punto.',
    dib: (v, K, p, f) => bolas(K, p.n, p.k, 170 - (p.n - 1) * 11, 24, 20) + K.l(30, 112, 310, 112, 'gr') + [['0', 0], ['1/2', 0.5], ['1', 1]].map(([t, x]) => K.l(30 + x * 280, 106, 30 + x * 280, 118) + K.t(30 + x * 280, 142, t)).join('') + Array.from({ length: 21 }, (_, i) => K.l(30 + i * 14, 109, 30 + i * 14, 115, 'lm')).join('') + K.t(30, 84, 'imposible', 's tm') + K.t(306, 84, 'seguro', 's tm') + K.f(f, K.t(Math.max(30, Math.min(300, 30 + v.x * 280)), 66, N(v.x), 'b')),
    aviso: (v, p) => `Pusiste ${N(v.x)}: así sería más ${v.x > p.k / p.n ? 'fácil' : 'difícil'} de lo que es. Compara las naranjas con todas las bolas.`, bien: (v, p) => `${p.k} de ${p.n} es ${N(v.x)}.`,
  });
  XG.cuenta('grupo-gafas', 62, (K, p) => Array.from({ length: p.n }, (_, i) => { const m = i < p.m, g = m ? i < p.mg : i - p.m < p.hg, x = 34 + (i % 15) * 19.4, y = 12 + Math.floor(i / 15) * 32; return K.c(x, y, 8, m ? 'fa' : 'fg') + (g ? K.l(x - 6, y - 1, x + 6, y - 1, 'gr') : ''); }).join(''));
  XG.ascensor('sube-favorables', 40, 1, neutro);

  // ----------------------------------------------------------------------------------------- pu-pb-2 · complemento e independencia
  XG.renglones('lo-que-falta', { w: 64, x: 284 });
  const GX = j => 84 + j * 50, GY = i => 52 + i * 42;
  XG.marca('cruce-sin-b', {
    sitios: p => idx(p.c * p.f, () => true).map(k => ({ x: GX(k % p.c), y: GY(Math.floor(k / p.c)), w: 46, h: 38 })), cara: (K, p, k, on) => K.t(GX(k % p.c), GY(Math.floor(k / p.c)) + 6, on ? '✓' : '·', 'b'), alto: p => GY(p.f - 1) + 26, nombre: (p, k) => `${k % p.c < p.a ? 'A' : 'no A'} y ${Math.floor(k / p.c) < p.b ? 'B' : 'no B'}`,
    fondo: (K, p) => idx(p.c, () => true).map(j => K.t(GX(j), 24, j < p.a ? 'A' : 'no A', j < p.a ? 's ta' : 's tm')).join('') + idx(p.f, () => true).map(i => K.t(50, GY(i) + 5, i < p.b ? 'B' : 'no B', i < p.b ? 's tg' : 's tm', 'end')).join(''),
    sol: p => idx(p.c * p.f, k => k % p.c < p.a && Math.floor(k / p.c) >= p.b), aviso(on, p) { const k = on.findIndex((x, i) => x && !(i % p.c < p.a && Math.floor(i / p.c) >= p.b)); return k < 0 ? 'Faltan casillas que están en A y no en B.' : k % p.c >= p.a ? 'Marcaste una columna en la que A no pasa.' : 'Marcaste una fila en la que B sí pasa.'; }, bien: p => p.ok, texto: p => p.texto, pie: 'Toca las casillas.',
  });
  XG.cuenta('fallan-todos', 52, (K, p) => [[110, p.x, 'fa'], [230, p.y, 'fg']].map(([x, t, c]) => K.r(x - 50, 8, 100, 36, c, 8) + K.t(x, 31, t, 's')).join(''));
  XG.frases('no-se-afectan');
  XG.rotula('arbol-bolsa', {
    slots: () => [36, 80, 126, 170].map(y => ({ x: 236, y, w: 56, h: 36 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: () => 198, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => bolas(K, p.n + p.v, p.n, 18, 88, 3) + K.l(82, 103, 126, 58, 'lm') + K.l(82, 103, 126, 148, 'lm') + K.c(138, 58, 11, 'fF') + K.c(138, 148, 11, 'fA') + K.t(96, 70, p.p1[0], 's', 'end') + K.t(96, 144, p.p1[1], 's', 'end') + [[58, 36, 'fF'], [58, 80, 'fA'], [148, 126, 'fF'], [148, 170, 'fA']].map(([a, b, c]) => K.l(150, a, 206, b, 'lm') + K.c(290, b, 11, c)).join('') + K.t(138, 16, '1.ª', 's tm') + K.t(290, 16, '2.ª', 's tm'),
  });
  XG.renglones('devuelve-o-no', { w: 64, x: 290 });
  XG.figura('falla-cuadrado', {
    ini: () => ({ q: 0.9 }), manijas: () => [{ k: 'q', min: 0.02, max: 1, paso: 0.02, et: 'probabilidad de que falle uno' }], ok: (v, p) => Math.abs(1 - v.q * v.q - p.al) < 1e-9, sol: p => ({ q: Math.sqrt(1 - p.al) }), texto: p => N(Math.sqrt(1 - p.al)), alto: () => 208, ms: 900, pie: 'Mueve la probabilidad de fallar.',
    dib(v, K, p, f) { const L = 130, s = v.q * L; return K.r(105, 14, L, L, 'fa', 2) + K.r(105, 14, s, s, 'ff', 2) + K.t(105 + s / 2, 18 + s / 2, s > 92 ? 'fallan los dos' : '', 's') + K.f(f, K.t(96, 60, N(v.q * v.q), 'b tf', 'end') + K.t(244, 130, N(1 - v.q * v.q), 'b ta', 'start')); },
    aviso: (v, p) => `Fallarían los dos con probabilidad ${N(v.q * v.q)}, y acertaría al menos uno con ${N(1 - v.q * v.q)}.`, bien: (v, p) => `${N(v.q)} · ${N(v.q)} = ${N(v.q * v.q)}, y 1 − ${N(v.q * v.q)} = ${N(p.al)}.`,
  });
  XG.ascensor('sube-por-ciento', 100, 2, neutro);
})();
;
//#archivo js/games/hoja-kit.js
// Kit de los ejercicios de lectura en los que el texto es la escena (spec 2026-11-24-lectura-explora). Va después de
// explora-kit.js y lectura-kit.js. Armazones sobre XG.juego (estado puro; nada dice si va bien hasta comprobar):
//   HOJA.toca(nombre, d)    se tocan trozos del texto (subrayar, tachar).            estado { m: [claves] }
//   HOJA.zonas(nombre, d)   fichas que van al margen o a huecos de la escena.        estado { en: [zona por ficha, −1 = bandeja] }
//   HOJA.pinta(nombre, d)   se pintan oraciones con marcadores.                      estado { c: [marcador por línea, −1] }
//   HOJA.regla(nombre, d)   perillas que recorren palabras que miden.                   estado { v: [tope por fila] }
//   HOJA.hilos(nombre, d)   se tira un hilo de cada tarjeta a un punto del texto.    estado { a: [destino por tarjeta, −1] }
//   HOJA.ordena(nombre, d)  tiras que se mueven hasta que el orden tiene sentido.    estado { o: [índices], t: ya se movió }
// `p.mira[i]` es el aviso de la ficha o tarjeta i cuando quedó mal: cierto en cualquier sitio equivocado y sin dar la respuesta.
// `p.luz` = [[párrafo, trozo literal]]: las palabras que lo prueban, que se encienden al final.
const HOJA = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const luzDe = (t, n, luz = []) => luz.filter(l => l[0] === n).reduce((h, l) => h.replace(esc(l[1]), m => `<mark class="hj-luz">${m}</mark>`), fmt(t));
  // Un texto dibujado (discontinuo-kit.js, `doc.piezas`) tiene por oraciones los letreros de cada pieza.
  const oraciones = (p, n) => (p.trozos?.[n] ? p.trozos[n].split('|') : p.doc.piezas?.[n - 1]?.f || LEC.sentences(p.doc.paras[n - 1]));
  const parr = (n, dentro, o = {}) => `<div class="hj-p ${o.cls || ''}${o.dib ? ' hj-dib' : ''}" data-p="${n}" ${o.attr || ''}><b class="hj-n" aria-label="párrafo ${n}">${n}</b>${o.antes || ''}${o.dib ? dentro : `<p>${dentro}</p>`}</div>`;
  const cabeza = d => `<header class="hj-cab"><h4 data-b="titulo">${esc(d.title)}</h4>${d.ficha ? `<p>${['autor', 'fuente', 'fecha'].map(k => `<span data-b="${k}">${esc(d.ficha[k])}</span>`).join('<i>·</i>')}</p>` : ''}</header>`;
  // La hoja: título y párrafos (todos, o los `nums`). `trozo(n, i, t)` envuelve cada oración.
  function hoja(p, o = {}) {
    const d = p.doc, nums = o.nums || d.paras.map((_, i) => i + 1);
    const parrafo = n => {
      const z = d.piezas?.[n - 1];
      if (z) return parr(n, DIB.pieza(z, i => (o.trozo ? o.trozo(n, i, z.f[i]) : luzDe(z.f[i], n, p.luz)), { luz: DIB.deLuz(p.luz, n) }), { ...o.parr?.(n), dib: true });
      return parr(n, o.trozo ? oraciones(p, n).map((t, i) => o.trozo(n, i, t)).join(p.trozos?.[n] ? '' : ' ') : luzDe(d.paras[n - 1], n, p.luz), o.parr?.(n));
    };
    return `<article class="hj-hoja ${d.piezas ? 'dibujada ' : ''}${o.cls || ''}" ${o.attr || ''}>${o.cab ?? cabeza(d)}${nums.map(parrafo).join('')}</article>`;
  }
  // El texto entero, plegado: en el examen siempre se puede volver a él.
  const completo = (d, luz) => (Array.isArray(d) ? d.map((x, i) => completo(x, i ? [] : luz).replace('Ver el texto completo', `Ver el Texto ${['Uno', 'Dos'][i]}`)).join('') : `<details class="hj-todo"><summary>Ver el texto completo</summary>${hoja({ doc: d, luz })}</details>`);
  // Los juegos que preguntan por el dibujo sin escribir el texto lo dejan a un toque (solo si está dibujado).
  const dibujo = p => (p.doc?.piezas ? completo(p.docs || p.doc) : '');
  // El número de un trozo cuando se cuentan seguidos los de los párrafos `p.nums`.
  const indice = (p, n, i) => p.nums.slice(0, p.nums.indexOf(n)).reduce((s, k) => s + oraciones(p, k).length, 0) + i;
  // Lo tapado tampoco se lee con lector de pantalla hasta que se destapa.
  const tapa = (root, si) => root.querySelectorAll('.hj-hoja.cortina .hj-p, .hj-velo, .hj-queda').forEach(x => (si ? x.setAttribute('aria-hidden', 'true') : x.removeAttribute('aria-hidden')));
  const prende = root => tapa(root, false) || root.querySelectorAll('.hj-luz').forEach((m, i) => { m.style.setProperty('--d', `${i * 260}ms`); m.classList.add('on'); if (!i) aVer(root, m); });
  // En un texto largo, lo primero que se enciende queda a la vista (el aviso tapa la mitad de abajo en el celular).
  const aVer = (root, m) => setTimeout(() => {
    const s = root.isConnected && quienRueda(root); if (!s) return;
    const r = s.getBoundingClientRect(), y = m.getBoundingClientRect().top, fb = document.querySelector('.feedback.show')?.getBoundingClientRect();
    const abajo = fb && fb.left < r.right && fb.right > r.left ? Math.min(r.bottom, fb.top) : r.bottom;
    if (y < r.top + 10 || y > abajo - 30) s.scrollBy({ top: (y - r.top - (abajo - r.top) / 3) / zk(), behavior: quieto() ? 'auto' : 'smooth' });
  }, 700);
  const quieto = () => typeof xpStill === 'function' && xpStill();
  const tactil = () => { if (typeof xpTick === 'function') xpTick(); };

  // Se arrastra la ficha, o se toca la ficha y luego el sitio (dedo, ratón o teclado). Cerca del borde, la hoja se desplaza sola.
  function manos(ui, root, pon) {
    let sel = null;
    const elige = el => { root.querySelectorAll('.hj-sel').forEach(x => x.classList.remove('hj-sel')); sel = el ? el.dataset.f : null; el?.classList.add('hj-sel'); root.querySelectorAll('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === el)); root.classList.toggle('hj-lleva', !!el); };
    XG.arrastra(ui, root, '[data-f]', {
      onDrop: (el, z) => { elige(null); pon(+el.dataset.f, +z.dataset.drop); },
      onTap: el => {
        const z = el.closest('[data-drop]');
        if (sel === el.dataset.f) { elige(null); return pon(+el.dataset.f, -1); }
        if (sel != null && z && z.dataset.drop !== '-1') { const f = +sel; elige(null); return pon(f, +z.dataset.drop); }
        elige(el); XS.tick(2);
      },
    });
    root.addEventListener('click', e => {
      if (ui.locked || root.dataset.dragged || sel == null || e.target.closest('[data-f]')) return;
      const z = e.target.closest('[data-drop]');
      if (z && root.contains(z)) { const f = +sel; elige(null); pon(f, +z.dataset.drop); }
    });
    root.addEventListener('keydown', e => {
      if (ui.locked || e.target.dataset?.drop == null || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.stopPropagation(); e.preventDefault(); e.target.click();
    });
    desplaza(ui, root);
  }
  const quienRueda = root => { const h = root.querySelector('.hj-esc'); return h && h.scrollHeight > h.clientHeight + 6 && getComputedStyle(h).overflowY === 'auto' ? h : root.closest('.lesson-body'); };
  function desplaza(ui, root, llevando = () => !!document.querySelector('.exq-ghost')) {
    let y = 0, t = 0;
    const paso = () => {
      t = 0;
      if (!llevando()) return;
      const s = quienRueda(root); if (!s) return;
      const r = s.getBoundingClientRect(), m = root.querySelector('.hj-mesa')?.getBoundingClientRect();
      const abajo = m && m.top > r.top + 120 && m.left < r.left + 20 && m.top < r.bottom ? m.top : r.bottom;
      const v = y < r.top + 54 ? -7 : y > abajo - 54 && y < abajo ? 7 : 0;
      if (v) s.scrollTop += v;
      t = requestAnimationFrame(paso);
    };
    const mueve = e => { y = e.clientY; if (!t && llevando()) t = requestAnimationFrame(paso); };
    window.addEventListener('pointermove', mueve);
    ui.limpia(() => { window.removeEventListener('pointermove', mueve); cancelAnimationFrame(t); });
  }
  // Se revisa marca por marca: `lista` = [[elemento, si va bien]].
  function revisa(ui, lista, fin) {
    let i = 0;
    const cada = quieto() ? 0 : Math.max(160, Math.min(420, 2200 / Math.max(1, lista.length)));
    (function sig() {
      if (i >= lista.length) return ui.espera(quieto() ? 0 : 380, fin);
      const [el, ok] = lista[i++];
      if (el) { el.classList.add(ok ? 'hj-bien' : 'hj-mal'); if (ok) XS.pop(); else XS.nope(); }
      ui.espera(cada, sig);
    })();
  }
  // Lo que pasa al comprobar, igual en todos: revisar, decir, y si falló mostrar la buena.
  function cierra(ui, ok, { lista, aviso, bien, buena, final }) {
    ui.nota('');
    revisa(ui, lista(), () => {
      if (ok) { final(); return ui.nota(bien); }
      ui.nota(aviso, true);
      ui.espera(2400, () => { buena(); final(); ui.nota(bien); });
    });
  }
  const igual = (c, z) => (c == null ? z === -1 : Array.isArray(c) ? c.includes(z) : c === z);
  const base = c => (c == null ? -1 : Array.isArray(c) ? c[0] : c);

  // ------------------------------------------------------------------------------------------------ fichas a zonas o huecos
  // d: { escena(p) → html con HOJA.zona(i, rótulo); varias; minimo(p); vivo(root, p, s); final(root, p); rot(p, i); cara(p, k) }
  // Con `cara` la ficha se dibuja (un dibujo y su nombre) y p.fichas[k] es como se llama.
  // p: { fichas, va: [zona | [zonas] | null por ficha], mira, bien, luz }
  const zona = (i, rot = '', cls = '', nombre = '') => `<span class="hj-z ${cls}" data-drop="${i}" tabindex="0" role="button" data-nom="${esc(nombre || rot || `lugar ${i + 1}`)}" aria-label="${esc(nombre || rot || `lugar ${i + 1}`)}"><span class="hj-dentro" data-z="${i}" data-rot="${esc(rot)}"></span></span>`;
  function zonas(nombre, d) {
    XG.juego(nombre, {
      tipo: 'zonas', varias: !!d.varias, ini: p => ({ en: p.fichas.map(() => -1) }), ok: (s, p) => p.va.every((c, f) => igual(c, s.en[f])),
      listo: (s, p) => s.en.filter(z => z >= 0).length >= p.va.filter(c => c != null).length,
      sol: p => ({ en: p.va.map(base) }), rot: (p, i) => d.rot(p, i),
      texto: p => p.va.map((c, f) => (c == null ? '' : `${d.rot(p, base(c))} → ${p.fichas[f]}`)).filter(Boolean).join(' · '),
      monta(stage, p, ui) {
        stage.innerHTML = `<div class="hj hj-${nombre}"><div class="hj-esc">${d.escena(p)}</div><div class="hj-mesa"><div class="hj-band" data-drop="-1" aria-label="fichas"></div></div></div>`;
        const root = stage.firstChild, band = root.querySelector('.hj-band'), orden = LEC.mix(p.fichas);
        tapa(root, true);
        const pinta = () => {
          const s = ui.s, foco = document.activeElement?.dataset?.f;
          const ficha = k => (d.cara ? `<button type="button" class="hj-f hj-dibujo" data-f="${k}" aria-label="${esc(p.fichas[k])}">${d.cara(p, k)}</button>` : `<button type="button" class="hj-f" data-f="${k}">${esc(p.fichas[k])}</button>`);
          band.innerHTML = orden.filter(k => s.en[k] < 0).map(ficha).join('');
          root.classList.toggle('hj-vacia', !band.innerHTML);
          root.querySelectorAll('[data-z]').forEach(z => {
            const l = orden.filter(k => s.en[k] === +z.dataset.z);
            z.innerHTML = l.map(ficha).join('') || (z.dataset.rot ? `<em>${esc(z.dataset.rot)}</em>` : '');
            z.parentElement.classList.toggle('hj-llena', l.length > 0);
            z.parentElement.setAttribute('aria-label', `${z.parentElement.dataset.nom}${l.length ? `: ${l.map(k => p.fichas[k]).join(', ')}` : ''}`);
          });
          if (foco != null) root.querySelector(`[data-f="${foco}"]`)?.focus({ preventScroll: true });
          d.vivo?.(root, p, s);
        };
        pinta();
        ui.nota(p.ayuda || d.ayuda || 'Arrastra cada ficha, o tócala y luego toca su lugar.');
        manos(ui, root, (f, z) => {
          const en = [...ui.s.en], antes = en[f];
          if (z >= 0 && !d.varias) { const otra = en.findIndex((q, k) => q === z && k !== f); if (otra >= 0) en[otra] = antes; }
          en[f] = z; ui.set({ en }); XS.pop(); tactil(); pinta();
        });
        const el = f => root.querySelector(`[data-f="${f}"]`);
        return okk => {
          const s = ui.s; root.classList.add('hj-fin');
          const malas = p.va.map((c, f) => (igual(c, s.en[f]) ? -1 : f)).filter(f => f >= 0);
          cierra(ui, okk, {
            lista: () => s.en.map((z, f) => [z, f]).filter(x => x[0] >= 0).sort((a, b) => a[0] - b[0]).map(([, f]) => [el(f), !malas.includes(f)]),
            aviso: p.mira?.[malas.find(f => s.en[f] >= 0) ?? malas[0]] || '', bien: p.bien,
            buena() { ui.muestra({ en: p.va.map(base) }); pinta(); p.va.forEach((c, f) => c != null && el(f)?.classList.add('hj-bien')); },
            final() { prende(root); d.final?.(root, p, ui); },
          });
        };
      },
    });
  }

  // ------------------------------------------------------------------------------------------------------- tocar trozos
  // d: { escena(p, T) con T(clave, texto) → trozo; claves(p); texto(p); modo: 'subraya' | 'tacha'; ayuda; final }
  // p: { va: [claves], n, mira: { clave: aviso }, falta }
  function toca(nombre, d) {
    XG.juego(nombre, {
      tipo: 'toca', ini: () => ({ m: [] }), claves: p => d.claves(p).map(String),
      listo: (s, p) => (p.n ? s.m.length === p.n : s.m.length > 0),
      ok: (s, p) => [...s.m].sort().join() === p.va.map(String).sort().join(),
      sol: p => ({ m: p.va.map(String) }), texto: p => d.texto(p),
      monta(stage, p, ui) {
        stage.innerHTML = `<div class="hj hj-${nombre} hj-toca hj-${d.modo}"><div class="hj-esc">${d.escena(p, (k, t) => `<span class="hj-t" data-k="${k}" role="button" tabindex="0" aria-pressed="false">${fmt(t)}</span>`)}</div></div>`;
        const root = stage.firstChild, q = k => root.querySelector(`.hj-t[data-k="${k}"]`), va = p.va.map(String);
        const pinta = () => {
          root.querySelectorAll('.hj-t').forEach(t => { const on = ui.s.m.includes(t.dataset.k); t.classList.toggle('on', on); t.setAttribute('aria-pressed', on); });
          d.vivo?.(root, p, ui.s);
        };
        const pon = k => {
          if (ui.locked) return;
          const m = ui.s.m.includes(k) ? ui.s.m.filter(x => x !== k) : p.n && ui.s.m.length >= p.n ? [...ui.s.m.slice(1), k] : [...ui.s.m, k];
          ui.set({ m }); XS.pop(); tactil(); pinta();
        };
        root.addEventListener('click', e => { const t = e.target.closest('.hj-t'); if (t) pon(t.dataset.k); });
        root.addEventListener('keydown', e => { const t = e.target.closest?.('.hj-t'); if (t && !ui.locked && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); pon(t.dataset.k); } });
        ui.nota((p.ayuda || d.ayuda || 'Toca una oración para subrayarla; otro toque la suelta.') + (p.n > 1 ? ` Son ${p.n}.` : ''));
        pinta();
        return okk => {
          const m = ui.s.m; root.classList.add('hj-fin');
          const mala = m.find(k => !va.includes(k));
          cierra(ui, okk, {
            lista: () => [...root.querySelectorAll('.hj-t')].filter(t => m.includes(t.dataset.k)).map(t => [t, va.includes(t.dataset.k)]),
            aviso: (mala != null && p.mira?.[mala]) || p.falta || '', bien: p.bien,
            buena() { ui.muestra({ m: va }); pinta(); root.querySelectorAll('.hj-mal').forEach(t => t.classList.remove('hj-mal')); va.forEach(k => q(k)?.classList.add('hj-bien')); },
            final() { prende(root); d.final?.(root, p, ui); },
          });
        };
      },
    });
  }

  // ------------------------------------------------------------------------------------------------ pintar con marcadores
  // Se escoge un marcador y se tocan oraciones (o se arrastra el marcador hasta la oración).
  // d: { escena(p, T) }   p: { lineas, plumas, va: [pluma por línea], mira }    estado { c: [pluma por línea, −1 sin pintar] }
  function pinta(nombre, d) {
    XG.juego(nombre, {
      tipo: 'pinta', ini: p => ({ c: p.lineas.map(() => -1) }), listo: s => s.c.every(x => x >= 0),
      ok: (s, p) => s.c.join() === p.va.join(), sol: p => ({ c: [...p.va] }),
      texto: p => p.lineas.map((t, i) => `${t.length > 34 ? `«${t.split(' ').slice(0, 4).join(' ')}…»` : `«${t}»`} → ${p.plumas[p.va[i]]}`).join(' · '),
      monta(stage, p, ui) {
        stage.innerHTML = `<div class="hj hj-${nombre} hj-pinta"><div class="hj-esc">${d.escena(p, (i, t) => `<p class="hj-linea" data-drop="${i}" data-l="${i}" tabindex="0" role="button"><span>${fmt(t)}</span><small></small></p>`)}</div><div class="hj-mesa"><div class="hj-band">${p.plumas.map((t, k) => `<button type="button" class="hj-f hj-pluma m${k}" data-f="${k}" aria-pressed="${!k}"><i></i>${esc(t)}</button>`).join('')}</div></div></div>`;
        const root = stage.firstChild, L = i => root.querySelector(`[data-l="${i}"]`);
        let pluma = 0;
        const draw = () => {
          p.lineas.forEach((t, i) => {
            const k = ui.s.c[i], el = L(i);
            el.className = `hj-linea${k >= 0 ? ` m${k}` : ''}`; el.lastChild.textContent = k >= 0 ? p.plumas[k] : '';
            el.setAttribute('aria-label', `${t} ${k >= 0 ? p.plumas[k] : 'sin pintar'}`);
          });
          root.querySelectorAll('.hj-pluma').forEach((b, k) => { b.classList.toggle('hj-sel', k === pluma); b.setAttribute('aria-pressed', k === pluma); });
        };
        const pon = (i, k) => { const c = [...ui.s.c]; c[i] = c[i] === k ? -1 : k; ui.set({ c }); XS.pop(); tactil(); draw(); };
        XG.arrastra(ui, root, '[data-f]', { onDrop: (el, z) => { pluma = +el.dataset.f; if (ui.s.c[+z.dataset.drop] !== pluma) pon(+z.dataset.drop, pluma); else draw(); }, onTap: el => { pluma = +el.dataset.f; XS.tick(pluma * 3); draw(); } });
        const linea = e => (ui.locked || root.dataset.dragged ? null : e.target.closest?.('.hj-linea'));
        root.addEventListener('click', e => { const x = linea(e); if (x) pon(+x.dataset.l, pluma); });
        root.addEventListener('keydown', e => { const x = linea(e); if (x && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); pon(+x.dataset.l, pluma); } });
        desplaza(ui, root);
        draw();
        ui.nota('Escoge un marcador y toca las oraciones; con otro toque se borra.');
        return okk => {
          const s = ui.s; root.classList.add('hj-fin');
          const mala = s.c.findIndex((k, i) => k !== p.va[i]);
          cierra(ui, okk, {
            lista: () => s.c.map((k, i) => [L(i), k === p.va[i]]), aviso: p.mira[mala] || '', bien: p.bien,
            buena() { ui.muestra({ c: [...p.va] }); draw(); p.va.forEach((_, i) => L(i).classList.add('hj-bien')); }, final() { prende(root); },
          });
        };
      },
    });
  }

  // ------------------------------------------------------------------------------------------------ ajustar con perillas
  // Cada perilla recorre palabras que miden (algunos … todos) y la oración se escribe sola.
  // d: { tras(p) }   p: { filas: [{ antes, topes, despues, va, ini }], mira }    estado { v: [tope por fila, −1 sin tocar] }
  function regla(nombre, d) {
    const ini = f => f.ini ?? (f.va === 0 ? f.topes.length - 1 : 0);
    XG.juego(nombre, {
      tipo: 'regla', ini: p => ({ v: p.filas.map(ini), t: false }), inicio: ini, listo: s => s.t,
      ok: (s, p) => p.filas.every((f, i) => s.v[i] === f.va), sol: p => ({ v: p.filas.map(f => f.va), t: true }),
      texto: p => p.filas.map(f => `${f.antes} ${f.topes[f.va]}${f.despues ? ` ${f.despues}` : ''}`).join(' · '),
      monta(stage, p, ui) {
        stage.innerHTML = `<div class="hj hj-${nombre} hj-reglas"><div class="hj-esc">${d.cabeza?.(p) || ''}${p.filas.map((f, i) => `<section class="hj-regla" data-i="${i}"><p>${esc(f.antes)} <b></b> ${esc(f.despues || '')}</p><div></div></section>`).join('')}${d.tras(p)}</div></div>`;
        const root = stage.firstChild, S1 = i => root.querySelector(`.hj-regla[data-i="${i}"]`);
        const di = () => p.filas.forEach((f, i) => { S1(i).querySelector('b').textContent = f.topes[ui.s.v[i]]; });
        const ps = p.filas.map((f, i) => XG.perilla(ui, S1(i).lastElementChild, { et: '', min: 0, max: f.topes.length - 1, v: ini(f), cara: () => '', lee: v => f.topes[v], on: v => { const q = [...ui.s.v]; q[i] = v; ui.set({ v: q, t: true }); di(); } }));
        di(); ui.nota('Mueve las perillas: la oración cambia sola.');
        return okk => {
          const s = ui.s; root.classList.add('hj-fin');
          const mala = p.filas.findIndex((f, i) => s.v[i] !== f.va);
          cierra(ui, okk, {
            lista: () => p.filas.map((f, i) => [S1(i), s.v[i] === f.va]), aviso: p.mira[mala] || '', bien: p.bien,
            buena() { ui.muestra({ v: p.filas.map(f => f.va), t: true }); p.filas.forEach((f, i) => { ps[i].set(f.va); S1(i).classList.remove('hj-mal'); S1(i).classList.add('hj-bien'); }); di(); }, final() { prende(root); },
          });
        };
      },
    });
  }

  // ------------------------------------------------------------------------------------------------------- tirar hilos
  // d: { escena(p) con [data-t="i"] en los destinos; destinos(p) → cuántos; rot(p, i) }   p: { tarjetas, va: [destino | [destinos]], mira }
  function hilos(nombre, d) {
    XG.juego(nombre, {
      tipo: 'hilos', ini: p => ({ a: p.tarjetas.map(() => -1) }), listo: s => s.a.every(x => x >= 0),
      ok: (s, p) => p.va.every((c, i) => igual(c, s.a[i])), sol: p => ({ a: p.va.map(base) }), destinos: p => d.destinos(p),
      texto: p => p.tarjetas.map((t, i) => `${t} → ${d.rot(p, base(p.va[i]))}`).join(' · '),
      monta(stage, p, ui) {
        const orden = LEC.mix(p.tarjetas);
        stage.innerHTML = `<div class="hj hj-${nombre} hj-hilos"><div class="hj-esc">${d.escena(p)}</div><div class="hj-mesa"><div class="hj-orig">${orden.map((k, n) => `<button type="button" class="hj-o c${n % 4}" data-o="${k}"><i class="hj-nudo"></i><span>${esc(p.tarjetas[k])}</span></button>`).join('')}</div></div><svg class="hj-svg" aria-hidden="true"></svg></div>`;
        const root = stage.firstChild, svg = root.lastElementChild, escena = root.firstChild, ver = {};
        let dedo = null, sel = null, guia = null;
        tapa(root, true);
        const T = i => root.querySelector(`[data-t="${i}"]`), O = i => root.querySelector(`[data-o="${i}"]`), color = k => `c${orden.indexOf(k) % 4}`;
        const curva = (a, b) => { const m = (a[1] + b[1]) / 2; return `M${a[0].toFixed(1)} ${a[1].toFixed(1)} C${a[0].toFixed(1)} ${m.toFixed(1)} ${b[0].toFixed(1)} ${m.toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`; };
        function pinta() {
          const b = root.getBoundingClientRect(), e = escena.getBoundingClientRect(), dentro = escena.scrollHeight > escena.clientHeight + 6;
          const nudo = k => { const r = O(k).querySelector('.hj-nudo').getBoundingClientRect(); return [r.left + r.width / 2 - b.left, r.top + r.height / 2 - b.top]; };
          svg.setAttribute('viewBox', `0 0 ${Math.max(1, b.width)} ${Math.max(1, b.height)}`);
          let g = '';
          p.tarjetas.forEach((_, k) => {
            const t = ui.s.a[k];
            O(k).classList.toggle('on', t >= 0);
            O(k).setAttribute('aria-label', `${p.tarjetas[k]}${t >= 0 ? `, atada a ${d.rot(p, t)}` : ''}`);
            if (t < 0 || !T(t)) return;
            // El hilo llega a la primera línea del destino.
            const r = (T(t).getClientRects()[0] || T(t).getBoundingClientRect()), bloque = getComputedStyle(T(t)).display !== 'inline', rango = orden.indexOf(k);
            const w = bloque ? [r.right - 16 - rango * 18 - b.left, r.top + Math.min(r.height / 2, 16) - b.top] : [r.left + 4 - b.left, r.top + 3 - b.top];   // en los bloques, a la derecha y en abanico: no tapa las letras
            if (dentro) w[1] = XG.clamp(w[1], e.top - b.top + 4, e.bottom - b.top - 4);
            if (!bloque) w[0] += ui.s.a.slice(0, k).filter(x => x === t).length * 14;
            g += `<path class="hj-hilo ${color(k)} ${ver[k] || ''}" d="${curva(nudo(k), w)}"/><circle class="hj-pin ${color(k)} ${ver[k] || ''}" cx="${w[0].toFixed(1)}" cy="${w[1].toFixed(1)}" r="5"/>`;
          });
          if (guia) g += `<path class="hj-hilo vivo" d="${curva(nudo(guia.k), guia.q)}"/>`;
          svg.innerHTML = g;
          root.querySelectorAll('[data-t]').forEach(t => t.classList.toggle('hj-atada', ui.s.a.includes(+t.dataset.t)));
        }
        const pon = (k, t) => { const a = [...ui.s.a]; a[k] = t; ui.set({ a }); XS.pop(); tactil(); pinta(); };
        const elige = k => { sel = k; root.querySelectorAll('.hj-o').forEach(o => { const on = k != null && +o.dataset.o === k; o.classList.toggle('hj-sel', on); o.setAttribute('aria-pressed', on); }); root.classList.toggle('hj-lleva', k != null); };
        const meta = e => { const t = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-t]'); return t && root.contains(t) ? t : null; };
        root.addEventListener('pointerdown', e => { const o = e.target.closest('.hj-o'); if (!o || ui.locked || dedo) return; dedo = { id: e.pointerId, k: +o.dataset.o, x: e.clientX, y: e.clientY, mov: false }; });
        const mueve = e => {
          if (!dedo || e.pointerId !== dedo.id) return;
          if (!dedo.mov && Math.hypot(e.clientX - dedo.x, e.clientY - dedo.y) < 8) return;
          dedo.mov = true; e.preventDefault();
          const b = root.getBoundingClientRect(), t = meta(e);
          guia = { k: dedo.k, q: [e.clientX - b.left, e.clientY - b.top] };
          root.querySelectorAll('.over').forEach(o => o !== t && o.classList.remove('over'));
          t?.classList.add('over');
          pinta();
        };
        const deja = e => {
          if (!dedo || e.pointerId !== dedo.id) return;
          const g = dedo; dedo = null; guia = null;
          root.querySelectorAll('.over').forEach(o => o.classList.remove('over'));
          if (!g.mov) return;
          root.dataset.dragged = '1'; setTimeout(() => { delete root.dataset.dragged; }, 60);
          const t = e.type === 'pointerup' && !ui.locked && meta(e);
          if (t) { elige(null); pon(g.k, +t.dataset.t); } else pinta();
        };
        const oye = [[window, 'pointermove', mueve, { passive: false }], [window, 'pointerup', deja], [window, 'pointercancel', deja], [window, 'resize', pinta], [document, 'scroll', pinta, true], [root, 'toggle', pinta, true]];
        oye.forEach(([o, t, f, c]) => o.addEventListener(t, f, c));
        ui.limpia(() => oye.forEach(([o, t, f, c]) => o.removeEventListener(t, f, c)));
        desplaza(ui, root, () => !!dedo?.mov);
        root.addEventListener('click', e => {
          if (ui.locked || root.dataset.dragged) return;
          const o = e.target.closest('.hj-o'), t = e.target.closest('[data-t]');
          if (o) { XS.tick(2); return elige(sel === +o.dataset.o ? null : +o.dataset.o); }
          if (t && sel != null) { const k = sel; elige(null); pon(k, +t.dataset.t); }
        });
        root.addEventListener('keydown', e => { if (ui.locked || e.target.dataset?.t == null || (e.key !== 'Enter' && e.key !== ' ')) return; e.preventDefault(); e.stopPropagation(); e.target.click(); });
        ui.nota(p.ayuda || d.ayuda || 'Tira un hilo desde cada tarjeta hasta el texto, o toca la tarjeta y luego el texto.');
        ui.espera(60, pinta);
        return okk => {
          const s = ui.s; root.classList.add('hj-fin');
          const malas = p.va.map((c, k) => (igual(c, s.a[k]) ? -1 : k)).filter(k => k >= 0);
          let i = 0;
          const marca = (k, bien) => { ver[k] = bien ? 'good' : 'bad'; O(k).classList.remove('hj-mal'); O(k).classList.add(bien ? 'hj-bien' : 'hj-mal'); };
          const cierre = () => { prende(root); d.final?.(root, p, ui); ui.nota(p.bien); ui.espera(80, pinta); ui.espera(700, pinta); };
          ui.nota('');
          (function sig() {
            if (i < orden.length) { const k = orden[i++], bien = !malas.includes(k); marca(k, bien); if (bien) XS.pop(); else XS.nope(); pinta(); return ui.espera(quieto() ? 0 : 420, sig); }
            if (okk) return cierre();
            ui.nota(p.mira?.[malas[0]] || '', true);
            ui.espera(2400, () => { ui.muestra({ a: p.va.map(base) }); orden.forEach(k => marca(k, true)); pinta(); cierre(); });
          })();
        };
      },
    });
  }

  // -------------------------------------------------------------------------------------------------------- mover tiras
  // d: { tiras(p) en el orden bueno; cabeza(p) }   p: { ini: permutación, fija: las primeras n no se mueven, mira, bien }
  function ordena(nombre, d) {
    XG.juego(nombre, {
      tipo: 'ordena', ini: p => ({ o: [...p.ini], t: false }), listo: s => s.t, ok: (s, p) => s.o.join() === p.ini.map((_, i) => i).join(),
      sol: p => ({ o: p.ini.map((_, i) => i), t: true }), tiras: p => d.tiras(p),
      texto: p => d.tiras(p).map((t, i) => `${i + 1}. ${t.length > 60 ? `${t.split(' ').slice(0, 7).join(' ')}…` : t}`).join(' '),
      monta(stage, p, ui) {
        const tiras = d.tiras(p), fija = p.fija || 0;
        stage.innerHTML = `<div class="hj hj-${nombre} hj-ordena"><div class="hj-esc">${d.cabeza?.(p) || ''}<ol class="hj-tiras"></ol></div></div>`;
        const root = stage.firstChild, ol = root.querySelector('ol');
        ol.innerHTML = tiras.map((t, i) => `<li class="hj-tira" data-i="${i}"><button type="button" class="hj-asa" aria-label="Mover: ${esc(t.split(' ').slice(0, 5).join(' '))}"><i></i></button><span>${luzDe(t, i + 1, p.luz)}</span></li>`).join('');
        const li = i => ol.querySelector(`[data-i="${i}"]`);
        // Cambia el orden y cada tira se desliza hasta su nuevo puesto.
        const acomoda = (ms = 220, menos = null) => {
          const antes = new Map([...ol.children].map(x => [x, x.getBoundingClientRect().top]));
          ui.s.o.forEach(i => ol.appendChild(li(i)));
          [...ol.children].forEach((x, n) => {
            x.classList.toggle('fija', n < fija);
            const dy = (antes.get(x) - x.getBoundingClientRect().top) / zk();
            if (!dy || x === menos || quieto() || !x.animate) return;
            x.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: ms, easing: 'cubic-bezier(.2,.8,.2,1)' });
          });
        };
        acomoda(0);
        const lleva = (i, a) => { a = XG.clamp(a, fija, tiras.length - 1); const o = ui.s.o.filter(x => x !== i); o.splice(a, 0, i); if (o.join() === ui.s.o.join()) return false; ui.set({ o, t: true }); XS.tick(a); tactil(); return true; };
        let dedo = null;
        ol.addEventListener('pointerdown', e => {
          const x = e.target.closest('.hj-tira'); if (!x || ui.locked || dedo || x.classList.contains('fija')) return;
          if (e.pointerType !== 'mouse' && !e.target.closest('.hj-asa')) return;   // con el dedo, del asa: el resto deja desplazar
          dedo = { id: e.pointerId, x, i: +x.dataset.i }; x.classList.add('lift'); e.preventDefault(); x.querySelector('.hj-asa').focus({ preventScroll: true });
        });
        const mueve = e => {
          if (!dedo || e.pointerId !== dedo.id || ui.locked) return;
          e.preventDefault();
          const n = [...ol.children].filter(x => x !== dedo.x).filter(x => { const r = x.getBoundingClientRect(); return e.clientY > r.top + r.height / 2; }).length;
          if (lleva(dedo.i, n)) acomoda();
        };
        const deja = e => { if (!dedo || e.pointerId !== dedo.id) return; dedo.x.classList.remove('lift'); dedo = null; };
        window.addEventListener('pointermove', mueve, { passive: false }); window.addEventListener('pointerup', deja); window.addEventListener('pointercancel', deja);
        ui.limpia(() => { window.removeEventListener('pointermove', mueve); window.removeEventListener('pointerup', deja); window.removeEventListener('pointercancel', deja); });
        desplaza(ui, root, () => !!dedo);
        ol.addEventListener('keydown', e => {
          const x = e.target.closest('.hj-tira'); if (!x || ui.locked || !['ArrowUp', 'ArrowDown'].includes(e.key) || x.classList.contains('fija')) return;
          e.preventDefault(); e.stopPropagation();
          const i = +x.dataset.i;
          if (lleva(i, ui.s.o.indexOf(i) + (e.key === 'ArrowUp' ? -1 : 1))) { acomoda(); x.querySelector('.hj-asa').focus({ preventScroll: true }); }
        });
        ui.nota(p.ayuda || d.ayuda || 'Arrastra cada tira de su asa, o usa las flechas del teclado.');
        return okk => {
          root.classList.add('hj-fin');
          const s = ui.s;
          cierra(ui, okk, {
            lista: () => s.o.map((i, n) => [li(i), i === n]).slice(fija),
            aviso: p.mira?.[s.o.find((i, n) => i !== n)] || '', bien: p.bien,
            buena() { ui.muestra({ o: p.ini.map((_, i) => i), t: true }); root.querySelectorAll('.hj-mal').forEach(x => x.classList.remove('hj-mal')); acomoda(700); },
            final() { [...ol.children].forEach(x => x.classList.add('hj-bien')); prende(root); },
          });
        };
      },
    });
  }

  return { esc, fmt, hoja, completo, dibujo, indice, cabeza, parr, zona, zonas, toca, pinta, regla, hilos, ordena, oraciones, prende, luzDe, igual, base };
})();
;
//#archivo js/games/discontinuo-kit.js
// Textos discontinuos dibujados (spec 2026-11-30-discontinuos-dibujados): infografías, viñetas, tablas, cartas, mapas y fotos
// que se ven, en vez de describirse. Va después de hoja-kit.js. Solo escribe HTML y SVG (sin DOM): se prueba en Node.
//   pieza = { t: tipo, f: [letreros], alt: 'qué se ve', … }      una por párrafo del documento (doc.piezas)
//   DIB.pieza(pieza, F?, o?)   F(i) → HTML del letrero i (para subrayarlo, atarlo o taparlo); o = { alt: false, luz: [marcas] }
//   DIB.marcas(pieza)          las partes dibujadas que se pueden encender con luz: [párrafo, '#marca']
// Las palabras van en HTML (se ajustan al ancho y no bajan de 12 px); los dibujos son «imágenes» con colores propios, iguales en
// los dos temas. Cada letrero se escribe exactamente una vez.
const DIB = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  // Una parte dibujada que se puede encender: K('gotas') → data-m="gotas" class="dib-m" (y hj-luz si se pidió).
  const marcador = (luz = []) => (m, cls = '') => `data-m="${m}" class="${cls ? `${cls} ` : ''}dib-m${luz.includes(m) ? ' hj-luz' : ''}"`;
  const SIN = marcador();

  // ------------------------------------------------------------------------------------------------------- primitivas SVG
  const R = (x, y, w, h, f, rx = 0, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${e}/>`;
  const O = (x, y, r, f, e = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
  const E = (x, y, rx, ry, f, e = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${e}/>`;
  const P = (d, f = 'none', s = '', w = 2, e = '') => `<path d="${d}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"` : ''} ${e}/>`;
  const G = (x, y, s, dentro) => `<g transform="translate(${x} ${y}) scale(${s})">${dentro}</g>`;
  const svg = (w, h, dentro, cls = 'dib-art') => `<svg viewBox="0 0 ${w} ${h}" class="${cls}" aria-hidden="true" focusable="false">${dentro}</svg>`;
  const T = '#2a2f45', T0 = T, PIEL = '#e0a880', BLANCO = '#ffffff';   // T0: la misma tinta donde T es el letrero

  // Una persona de pie con los pies en (x, y). o: pelo 'corto' | 'largo' | 'canas' | 'calvo'; cara; gafas; delantal; brazos [mano, mano].
  function persona(x, y, s, o = {}) {
    const c = o.c || '#4f7fd1', pc = o.pelo === 'canas' ? '#c9ccd6' : o.pc || '#4a3222', cara = o.cara || 'feliz';
    const [mi, md] = o.brazos || [[-22, -18], [22, -18]];
    let g = (o.sentado ? '' : P('M-8 -12 L-9 0 M8 -12 L9 0', 'none', T, 5)) +
      P(`M-17 -8 L-13 -46 Q0 -55 13 -46 L17 -8 Z`, c, T, 1.5) + (o.delantal ? P('M-9 -34 H9 L11 -9 H-11 Z', '#f7f3ea', T, 1.2) : '');
    g += O(0, -64, 15, o.piel || PIEL, `stroke="${T}" stroke-width="1.5"`);
    if (o.pelo === 'canas') g += O(0, -83, 6, pc) + P('M-15 -66 Q-16 -82 0 -80 Q16 -82 15 -66 Q8 -76 0 -73 Q-8 -76 -15 -66 Z', pc, T, 1);
    else if (o.pelo === 'largo') g += P('M-15 -60 Q-20 -82 0 -81 Q20 -82 15 -60 L19 -44 L12 -46 L13 -66 Q0 -74 -13 -66 L-12 -46 L-19 -44 Z', pc);
    else if (o.pelo !== 'calvo') g += P('M-15 -66 Q-15 -82 0 -80 Q15 -82 15 -66 Q6 -75 -15 -66 Z', pc);
    if (!o.espalda) {
      g += cara === 'cerrados' ? P('M-8 -65 h5 M3 -65 h5', 'none', T, 1.5) : cara === 'abajo' ? P('M-9 -64 h7 M2 -64 h7', 'none', T, 1.4) + O(-5.5, -61.5, 1.8, T) + O(5.5, -61.5, 1.8, T) : O(-5.5, -65, 1.8, T) + O(5.5, -65, 1.8, T);
      g += cara === 'feliz' ? P('M-6 -58 Q0 -52 6 -58', 'none', T, 1.6) : cara === 'triste' ? P('M-6 -55 Q0 -60 6 -55', 'none', T, 1.6)
        : cara === 'sorpresa' ? O(0, -56, 3, T) : cara === 'grita' ? E(0, -56, 6, 5, '#7a1f2b') : P('M-5 -56 h10', 'none', T, 1.6);
      if (o.gafas) g += O(-6, -65, 5, 'none', `stroke="${T}" stroke-width="1.4"`) + O(6, -65, 5, 'none', `stroke="${T}" stroke-width="1.4"`) + P('M-1 -65 h2', 'none', T, 1.2);
    }
    for (const [i, m] of [mi, md].entries()) g += P(`M${i ? 12 : -12} -42 Q${(m[0] + (i ? 16 : -16)) / 2} ${(m[1] - 38) / 2} ${m[0]} ${m[1]}`, 'none', c, 6) + O(m[0], m[1], 3.6, o.piel || PIEL);
    return G(x, y, s, g);
  }
  // El robot del cómic, con los pies en (x, y).
  function robot(x, y, s, o = {}) {
    const [mi, md] = o.brazos || [[-30, -22], [30, -22]];
    let g = P('M-10 -14 V0 M10 -14 V0', 'none', '#6c7787', 6) + R(-18, -48, 36, 36, '#9fb4c9', 8, `stroke="${T}" stroke-width="1.5"`) + O(0, -30, 5, '#ffd23f');
    g += o.abierto ? R(-20, -76, 40, 26, '#cdd9e5', 8, `stroke="${T}" stroke-width="1.5"`) + P('M-20 -76 L-4 -96 L36 -86 L20 -76 Z', '#b8c8d8', T, 1.5) + O(-6, -76, 6, '#ffb020') + O(8, -78, 4, '#7d8ea3')
      : P('M0 -86 v-9', 'none', T, 2) + O(0, -98, 3.5, '#ff6b5e') + R(-22, -86, 44, 36, '#cdd9e5', 10, `stroke="${T}" stroke-width="1.5"`);
    if (!o.abierto) g += O(-9, -71, 6.5, BLANCO, `stroke="${T}" stroke-width="1.5"`) + O(9, -71, 6.5, BLANCO, `stroke="${T}" stroke-width="1.5"`) + O(-9, -71, 2.6, T) + O(9, -71, 2.6, T) + P('M-11 -60 Q0 -52 11 -60', 'none', '#d8465a', 2.4);
    for (const [i, m] of [mi, md].entries()) g += P(`M${i ? 17 : -17} -40 L${m[0]} ${m[1]}`, 'none', '#7d8ea3', 6) + O(m[0], m[1], 4.5, '#cdd9e5', `stroke="${T}" stroke-width="1.2"`);
    return G(x, y, s, g);
  }
  const fondo = (pared = '#fdf3dc', piso = '#e6c99a', y = 128, h = 150) => R(0, 0, 320, h, pared) + R(0, y, 320, h - y, piso) + P(`M0 ${y} H320`, 'none', '#b4936a', 1.5);
  const mesa = (x, y, w, h = 40) => R(x, y, w, 7, '#a96f43', 2, `stroke="${T}" stroke-width="1.2"`) + R(x + 7, y + 7, 6, h - 7, '#8a5a34') + R(x + w - 13, y + 7, 6, h - 7, '#8a5a34');
  const arepa = (x, y, rx = 11, ry = 4.5, c = '#f6d98a') => E(x, y, rx, ry, c, `stroke="#a8761f" stroke-width="1"`);
  function reloj(x, y, r, h, m) {
    const a = (v, de, largo) => { const t = (v / de) * 2 * Math.PI - Math.PI / 2; return `M${x} ${y} l${(Math.cos(t) * largo).toFixed(1)} ${(Math.sin(t) * largo).toFixed(1)}`; };
    return O(x, y, r, BLANCO, `stroke="${T}" stroke-width="2"`) + P(`M${x} ${y - r + 2} v3 M${x} ${y + r - 2} v-3 M${x - r + 2} ${y} h3 M${x + r - 2} ${y} h-3`, 'none', T, 1.2) +
      P(a(h + m / 60, 12, r * 0.5), 'none', T, 2.4) + P(a(m, 60, r * 0.78), 'none', T, 1.6) + O(x, y, 1.8, T);
  }
  const taza = (x, y, s = 1, c = '#4f9fd1') => G(x, y, s, P('M-8 -12 H8 V-3 Q8 2 3 2 H-3 Q-8 2 -8 -3 Z', c, T, 1.2) + P('M8 -9 q7 0 5 6 q-2 3 -5 2', 'none', T, 1.4) + P('M-3 -17 q-3 -4 0 -7 M3 -17 q3 -4 0 -7', 'none', '#9aa3b5', 1.4));
  const canasto = (x, y, s = 1) => G(x, y, s, P('M-10 -10 Q0 -24 10 -10', 'none', '#8a5a2a', 2) + P('M-13 -10 H13 L9 2 H-9 Z', '#c8914c', T, 1.2));
  const corazonRoto = (x, y, s = 1) => G(x, y, s, P('M0 10 C-18 -2 -10 -16 0 -6 C10 -16 18 -2 0 10 Z', '#e8506a', T, 1) + P('M0 -6 L-4 -1 L3 3 L-1 9', 'none', BLANCO, 2));
  const nubeDe = (x, y, w, h) => E(x, y, w / 2, h / 2, BLANCO, `stroke="${T}" stroke-width="1.6"`) + [[-0.36, -0.34], [0, -0.46], [0.36, -0.34], [-0.4, 0.28], [0.38, 0.3], [0, 0.44]].map(([a, b]) => O(x + a * w, y + b * h, h * 0.2, BLANCO)).join('');
  const cabeza = (x, y, r, pc = '#4a3222', cara = 'serio', piel = PIEL) => O(x, y, r, piel, `stroke="${T}" stroke-width="1.2"`) + P(`M${x - r} ${y - 1} Q${x} ${y - r * 2} ${x + r} ${y - 1} Q${x} ${y - r * 0.7} ${x - r} ${y - 1} Z`, pc) +
    O(x - r * 0.35, y + 1, 1.2, T) + O(x + r * 0.35, y + 1, 1.2, T) + P(cara === 'feliz' ? `M${x - 3} ${y + r * 0.5} q3 3 6 0` : cara === 'triste' ? `M${x - 4} ${y + r * 0.65} q4 -4 8 0` : `M${x - 3} ${y + r * 0.55} h6`, 'none', T, 1.2);
  const gota = (x, y, s = 1, c = '#38a3dd') => G(x, y, s, P('M0 -14 C6 -5 10 0 10 5 A10 10 0 0 1 -10 5 C-10 0 -6 -5 0 -14 Z', c, '#1d6f9e', 1) + P('M-5 4 q0 5 5 6', 'none', BLANCO, 1.6));
  const pez = (x, y, s = 1, c = '#ff9f43') => G(x, y, s, E(0, 0, 14, 8, c, `stroke="${T}" stroke-width="1.2"`) + P('M12 0 L23 -8 V8 Z', c, T, 1.2) + O(-6, -2, 2, T));
  const lluvia = (n, w = 320, h = 110) => Array.from({ length: n }, (_, i) => P(`M${(i * 53) % w} ${(i * 31) % h} l-4 11`, 'none', '#6fb1e0', 1.6)).join('');
  const gato = (x, y, s = 1) => G(x, y, s, E(0, -16, 17, 17, '#e99a45', `stroke="${T}" stroke-width="1.3"`) + O(0, -40, 13, '#e99a45', `stroke="${T}" stroke-width="1.3"`) + P('M-12 -46 L-12 -60 L-2 -52 Z M12 -46 L12 -60 L2 -52 Z', '#e99a45', T, 1.2) + O(-5, -41, 2.2, T) + O(5, -41, 2.2, T) + P('M-3 -35 q3 3 6 0 M-14 -36 h-9 M14 -36 h9', 'none', T, 1) + P('M15 -8 q20 4 16 -20', 'none', '#e99a45', 6));
  const pecera = (x, y) => P(`M${x - 22} ${y - 34} Q${x - 34} ${y} ${x - 14} ${y} H${x + 14} Q${x + 34} ${y} ${x + 22} ${y - 34} Z`, '#cdeefd', '#3c7f9e', 1.8) + pez(x - 2, y - 13, 0.75);
  const arbol = (x, y, s = 1) => G(x, y, s, R(-4, -26, 8, 26, '#8a5a34') + O(0, -40, 19, '#3e9b55') + O(-13, -30, 11, '#4fae63') + O(13, -30, 11, '#4fae63'));
  const casa = (x, y, w, h, c) => R(x, y - h, w, h, c, 2, `stroke="${T}" stroke-width="1.2"`) + P(`M${x - 5} ${y - h} L${x + w / 2} ${y - h - 18} L${x + w + 5} ${y - h} Z`, '#b4532f', T, 1.2) + R(x + w / 2 - 7, y - 20, 14, 20, '#7a4f2c') + R(x + 8, y - h + 8, 12, 11, '#cdeefd') + R(x + w - 20, y - h + 8, 12, 11, '#cdeefd');

  // ------------------------------------------------------------------------------------------------- escenas de las viñetas y fotos
  const lienzo = dentro => svg(320, 150, dentro);
  const ESCENAS = {
    regalo: () => lienzo(fondo() + reloj(34, 30, 17, 6, 0) + R(236, 24, 70, 104, '#9c6b43', 3, `stroke="${T}" stroke-width="1.5"`) + R(242, 30, 58, 98, '#cfe6f5') +
      persona(100, 130, 1.02, { pelo: 'canas', c: '#8c5aa8', delantal: true, cara: 'serio', brazos: [[-18, -26], [18, -26]] }) + mesa(52, 100, 100, 40) + [70, 94, 118].map(x => arepa(x, 98)).join('') + arepa(135, 98, 14, 6, '#fff3cf') +
      persona(268, 138, 0.82, { pelo: 'corto', c: '#2f9e8f', brazos: [[-26, -34], [6, -22]] }) + R(206, 80, 46, 40, '#ff6b5e', 3, `stroke="${T}" stroke-width="1.5"`) + R(225, 80, 8, 40, '#ffd23f') + R(206, 96, 46, 7, '#ffd23f') + P('M229 80 q-18 -18 -20 -4 q0 8 20 4 q18 -18 20 -4 q0 8 -20 4', '#ffd23f', T, 1.2)),
    robot: () => lienzo(fondo('#e8f1fb', '#e6c99a', 132) + robot(140, 196, 1.72, { brazos: [[-44, -50], [44, -50]] }) + persona(262, 134, 0.62, { pelo: 'canas', c: '#8c5aa8', brazos: [[-22, -40], [26, -92]] }) + P('M266 82 L292 70', 'none', '#a96f43', 9) + P('M261 84 l6 -3 M292 70 l6 -3', 'none', T, 3)),
    amasa: () => lienzo(fondo() + robot(70, 134, 0.98, { brazos: [[-4, -24], [40, -28]] }) + mesa(22, 106, 112, 34) + arepa(70, 104, 16, 6, '#fff3cf') +
      `<g class="dib-mov">${P('M10 44 h30 M6 58 h26 M8 74 h22 M120 56 h28 M124 72 h20 M116 88 h30 M16 94 l24 -4 M112 40 l24 -8', 'none', T, 2)}</g>` +
      Array.from({ length: 17 }, (_, i) => arepa(194, 124 - i * 7.4, 19, 5)).join('') + R(170, 128, 48, 5, '#8a5a34') +
      R(256, 108, 34, 7, '#a96f43', 2) + P('M262 115 v22 M284 115 v22', 'none', '#8a5a34', 4) + persona(272, 126, 0.88, { pelo: 'canas', c: '#8c5aa8', delantal: true, cara: 'triste', sentado: true, brazos: [[-4, -20], [4, -20]] })),
    ventana: () => lienzo(fondo('#e9e4da', '#bdb6a8') + R(112, 16, 190, 104, '#cfe3ef', 4, `stroke="${T}" stroke-width="2.5"`) + R(112, 104, 190, 16, '#c3bda9') +
      [[148, 'largo', '#b4532f'], [202, 'corto', '#3e7a55'], [258, 'canas', '#4f6fa8']].map(([x, pelo, c], i) => persona(x, 116, 0.72, { pelo, c, brazos: i === 1 ? [[-22, -16], [28, -92]] : [[-22, -16], [20, -16]] }) + canasto(x - 17, 108, 0.8)).join('') +
      P('M207 16 V120 M112 62 H302', 'none', T, 1.2, 'opacity=".35"') + R(106, 120, 202, 7, '#a96f43') + reloj(32, 32, 17, 6, 1) + persona(66, 142, 1.1, { pelo: 'canas', c: '#8c5aa8', delantal: true, espalda: true, brazos: [[-18, -18], [18, -18]] })),
    fila: K => lienzo(fondo('#f6ead2') + R(8, 20, 58, 108, '#9c6b43', 3, `stroke="${T}" stroke-width="1.5"`) + R(14, 26, 46, 102, '#fbf3df') +
      robot(46, 136, 0.9, { brazos: [[-14, -20], [44, -34]] }) + [0, 1, 2].map(i => arepa(88, 100 - i * 6, 15, 5)).join('') +
      [[132, '#b4532f', 'largo'], [204, '#3e7a55', 'corto'], [276, '#4f6fa8', 'largo']].map(([x, c, pelo], i) => `<g opacity="${i ? 0.35 : 1}">${persona(x + (i ? 10 : 0), 138, 0.86, { pelo, c, cara: 'triste', brazos: [[-28, -30], [18, -16]] })}</g>${i ? `<g class="dib-mov">${persona(x - 8, 138, 0.86, { pelo, c, cara: 'triste' }).replace('<g ', '<g opacity=".2" ')}${P(`M${x - 40} 90 h20 M${x - 44} 104 h24 M${x - 38} 118 h16`, 'none', T, 1.6)}</g>` : ''}`).join('') +
      `<g ${(K || SIN)('tazas')}>${O(150, 66, 4, BLANCO, `stroke="${T}" stroke-width="1.4"`)}${O(163, 54, 6, BLANCO, `stroke="${T}" stroke-width="1.4"`)}${nubeDe(222, 33, 112, 56)}${corazonRoto(193, 30, 1.15)}${taza(224, 46, 1.1)}${taza(252, 46, 1.1, '#e8845a')}</g>`),
    noche: () => lienzo(fondo('#27304f', '#3a3046') + R(16, 16, 62, 48, '#10162c', 3, `stroke="#8a93b8" stroke-width="2"`) + O(52, 34, 11, '#f5e9b0') + O(58, 30, 10, '#10162c') + P('M180 0 V26', 'none', '#8a93b8', 2) + P('M162 40 Q180 18 198 40 Z', '#ffd23f') + E(170, 98, 96, 54, '#ffe27a', 'opacity=".16"') +
      persona(100, 136, 1.05, { pelo: 'canas', c: '#8c5aa8', gafas: true, brazos: [[-20, -22], [42, -44]] }) + mesa(68, 108, 160, 34) + robot(190, 108, 0.72, { abierto: true, brazos: [[-38, -4], [38, -4]] }) + P('M142 62 l22 -4', 'none', '#e8ecf5', 3) + R(132, 59, 14, 8, '#ff6b5e', 2) +
      `<g opacity=".75">${persona(276, 140, 0.92, { pelo: 'corto', c: '#1d5a55', piel: '#8d6a58', cara: 'cerrados', brazos: [[-18, -16], [0, -54]] })}</g>` + R(240, 0, 80, 150, '#0b0f1f', 0, 'opacity=".4"')),
    conversa: K => lienzo(fondo() + reloj(30, 28, 15, 6, 0) + `<g ${(K || SIN)('amasa')}>${persona(72, 132, 1.02, { pelo: 'canas', c: '#8c5aa8', delantal: true, brazos: [[-12, -28], [22, -28]] })}${mesa(26, 102, 108, 38)}${arepa(78, 100, 17, 6, '#fff3cf')}</g>` +
      arepa(40, 99, 8, 4) + P('M104 100 q4 -9 15 -5 q12 3 7 8 Z', '#f6d98a', '#a8761f', 1) + arepa(112, 92, 7, 5.5) + robot(162, 136, 0.92, { brazos: [[-22, -18], [38, -42]] }) + `<g ${(K || SIN)('taza')}>${taza(202, 94, 1.5)}</g>` +
      persona(272, 138, 0.96, { pelo: 'largo', pc: '#7a6a62', c: '#c2517a', brazos: [[-30, -36], [18, -16]] })),
    reunion: () => lienzo(fondo('#eef0f6', '#cfd3df') + [76, 122, 168, 214].map((x, i) => R(x - 13, 56, 26, 30, ['#4f7fd1', '#3e9b8f', '#a85a8c', '#c2803a'][i], 8) + cabeza(x, 48, 11, ['#4a3222', '#1f1a17', '#7a5230', '#2e2e3a'][i])).join('') +
      persona(284, 128, 1, { pelo: 'corto', pc: '#2e2e3a', c: '#33415f', cara: 'feliz', brazos: [[-30, -30], [20, -16]] }) + P('M284 82 l-3 12 3 6 3 -6 Z', '#d8465a') + R(46, 82, 200, 20, '#a96f43', 8, `stroke="${T}" stroke-width="1.5"`) + persona(24, 128, 0.8, { pelo: 'largo', c: '#7a62c2', cara: 'serio' }) +
      [70, 112, 154, 196].map((x, i) => R(x - 15, 116, 30, 34, ['#5b6a8f', '#8f5b6a', '#5b8f74', '#8f7d5b'][i], 9) + O(x, 106, 12, ['#3b2a1f', '#1f1a17', '#6b4a2b', '#33333f'][i])).join('')),
    tapa: () => lienzo(fondo('#eef0f6', '#cfd3df') + persona(72, 136, 1.05, { pelo: 'largo', c: '#7a62c2', cara: 'sorpresa', brazos: [[-20, -16], [32, -98]] }) + persona(250, 138, 1.24, { pelo: 'corto', pc: '#2e2e3a', c: '#33415f', cara: 'grita', brazos: [[-44, -52], [20, -18]] }) + P('M250 79 l-4 15 4 8 4 -8 Z', '#d8465a') + mesa(20, 112, 280, 36)),
    nube: () => lienzo(fondo('#eef0f6', '#cfd3df') + nubeDe(124, 46, 150, 66) + reloj(124, 46, 23, 4, 50) + [26, 56, 86, 116, 146, 176, 206, 236, 266, 296].map((x, i) => R(x - 12, 122, 24, 28, ['#4f7fd1', '#3e9b8f', '#a85a8c', '#c2803a', '#7a62c2'][i % 5], 8) + cabeza(x, 114 - (i % 2) * 4, 10, ['#4a3222', '#1f1a17', '#7a5230'][i % 3])).join('') + [[80, 90], [128, 94], [182, 90]].map(([x, y]) => O(x, y, 4, BLANCO, `stroke="${T}"`)).join('')),

    lluvia: () => lienzo(fondo('#f6ead2') + R(126, 14, 150, 100, '#b9d3e6', 4, `stroke="${T}" stroke-width="2.5"`) + G(126, 14, 1, lluvia(26, 148, 86)) + P('M201 14 V114', 'none', T, 2) + persona(86, 138, 1, { pelo: 'largo', c: '#ffb020', cara: 'triste', brazos: [[-18, -16], [44, -34]] })),
    botas: () => lienzo(fondo('#f6ead2') + R(120, 56, 180, 40, '#7aa7d8', 8, `stroke="${T}" stroke-width="1.5"`) + R(266, 36, 34, 22, BLANCO, 8) + P('M128 96 v38 M292 96 v38', 'none', '#8a5a34', 6) + P('M170 106 h14 v18 h12 q6 0 6 8 h-32 Z M214 106 h14 v18 h12 q6 0 6 8 h-32 Z', '#ffd23f', T, 1.4) + persona(80, 134, 0.92, { pelo: 'largo', c: '#ffb020', cara: 'sorpresa', brazos: [[-10, -10], [48, -14]] })),
    charco: () => lienzo(fondo('#cfe6f5', '#8f9aa6', 120) + lluvia(16) + E(160, 134, 96, 11, '#5fa8d3') + persona(160, 112, 1, { pelo: 'largo', c: '#ffb020', brazos: [[-34, -62], [34, -62]] }) + P('M96 128 l-18 -20 M104 122 l-8 -24 M224 128 l18 -20 M216 122 l8 -24', 'none', '#5fa8d3', 4)),
    'nina-patio': () => lienzo(R(0, 0, 320, 150, '#dcdfe4') + P('M0 40 H320 M0 74 H320 M0 112 H320 M160 12 L20 150 M160 12 L110 150 M160 12 L210 150 M160 12 L300 150', 'none', '#aab0ba', 1.4) + R(0, 0, 320, 18, '#8f96a3') + persona(160, 90, 0.32, { pelo: 'largo', c: '#555d6b', cara: 'triste' }) + E(160, 92, 12, 3, '#9aa0ab')),
    ojos: () => lienzo(R(0, 0, 320, 150, '#e0a880') + [100, 220].map((x, i) => E(x, 82, 46, 28, BLANCO, `stroke="${T}" stroke-width="3"`) + O(x, 88, 18, '#6b4a2b') + O(x, 88, 8, T) + O(x + 6, 80, 5, BLANCO) + P(i ? `M${x - 46} 30 Q${x} 34 ${x + 46} 52` : `M${x - 46} 52 Q${x} 34 ${x + 46} 30`, 'none', '#4a3222', 8)).join('') + gota(118, 128, 1.1)),
    mano: () => lienzo(R(0, 0, 320, 150, '#ffe9a8') + O(268, 34, 22, '#ffb020') + R(0, 118, 320, 32, '#7fc46a') + P('M0 96 Q70 70 128 82', 'none', '#4f7fd1', 30) + P('M320 100 Q250 76 196 84', 'none', '#e8506a', 30) + P('M124 66 q34 -8 52 12 q6 8 -4 12 q10 4 2 12 q4 8 -8 9 q-4 8 -16 4 q-22 -4 -30 -18 Z', PIEL, T, 2) + P('M200 70 q-30 -6 -46 16 q-4 12 10 11 l18 -8', '#c98b66', T, 2)),
    jefe: () => lienzo(R(0, 0, 320, 150, '#dbe4f2') + P('M96 150 L122 66 H206 L236 150 H190 L164 98 L140 150 Z', '#33415f', T, 2) + P('M126 70 L136 26 H192 L204 70 Z', '#3f4f73', T, 2) + P('M158 32 l-5 22 11 14 9 -14 -4 -22 Z', '#d8465a') + cabeza(164, 17, 12, '#2e2e3a') + P('M136 34 L112 76 M192 34 L220 76', 'none', '#33415f', 12) + persona(46, 144, 0.46, { pelo: 'corto', c: '#c2803a', cara: 'sorpresa' })),
    jarron: () => lienzo(fondo() + mesa(150, 92, 110, 44) + P('M196 92 q-18 -14 -6 -32 v-16 h26 v16 q12 18 -6 32 Z', '#5f8fd1', T, 1.6) + P('M203 44 q-8 -18 -18 -18 M206 44 q2 -22 14 -24', 'none', '#3e9b55', 2) + O(185, 25, 5, '#e8506a') + O(221, 19, 5, '#ffb020') + O(82, 44, 20, BLANCO, `stroke="${T}" stroke-width="2"`) + P('M70 34 q14 8 24 0 M68 54 q14 -8 28 0', 'none', '#d8465a', 2) + `<g class="dib-mov">${P('M20 24 h34 M12 40 h40 M22 58 h30', 'none', T, 2)}</g>`),
    barre: () => lienzo(fondo() + mesa(196, 92, 100, 44) + persona(110, 134, 0.98, { pelo: 'corto', c: '#2f9e8f', cara: 'feliz', brazos: [[24, -42], [34, -26]] }) + P('M130 84 L184 134', 'none', '#a96f43', 5) + P('M174 128 l22 -4 8 16 -30 2 Z', '#e8c15a', T, 1.2) + [[210, 132], [224, 126], [236, 136], [252, 130]].map(([x, y]) => P(`M${x} ${y} l10 -3 -4 9 Z`, '#5f8fd1', T, 0.8)).join('') + O(40, 124, 12, BLANCO, `stroke="${T}" stroke-width="2"`)),
    'mira-mesa': () => lienzo(fondo() + mesa(150, 92, 120, 44) + persona(84, 134, 1.08, { pelo: 'largo', c: '#c2517a', cara: 'sorpresa', brazos: [[-16, -30], [30, -50]] }) + P('M188 70 l-8 -12 M210 66 v-14 M232 70 l8 -12', 'none', T, 2)),
    gato: () => lienzo(fondo() + mesa(140, 100, 130, 38) + pecera(210, 100) + gato(88, 138, 1.15) + P('M118 74 h26', 'none', T, 1.4, 'stroke-dasharray="3 5"')),
    'gato-mojado': () => lienzo(fondo() + mesa(140, 100, 130, 38) + pecera(210, 100) + E(86, 138, 54, 7, '#7ec3e8') + gato(86, 136, 1.15) + [[54, 62], [66, 94], [112, 60], [124, 92], [96, 48], [188, 56], [236, 52]].map(([x, y]) => gota(x, y, 0.45)).join('') + P('M74 90 l-5 -9 M98 92 l6 -10', 'none', T, 1.4)),
    sopa: () => lienzo(fondo('#f6ead2', '#d9bd8c') + [60, 116].map((x, i) => persona(x, 124, 0.9, { pelo: i ? 'largo' : 'corto', c: i ? '#7a62c2' : '#2f9e8f', cara: 'abajo', brazos: [[-10, -42], [10, -42]] }) + E(x, 78, 17, 13, '#7fd0ff', 'opacity=".35"') + R(x - 10, 78, 20, 27, T, 4) + R(x - 7, 81, 14, 19, '#bfe9ff', 2)).join('') +
      R(262, 66, 34, 62, '#8a5a34', 4) + R(252, 108, 54, 8, '#a96f43', 2) + P('M258 116 v26 M300 116 v26', 'none', '#8a5a34', 5) + persona(204, 134, 0.98, { pelo: 'calvo', c: '#8f7d5b', gafas: true, brazos: [[-18, -18], [44, -40]] }) + mesa(24, 106, 262, 36) + P('M236 100 h28 q-4 12 -14 12 t-14 -12 Z', BLANCO, T, 1.4) + P('M244 94 q-3 -5 1 -9 M254 94 q3 -5 -1 -9', 'none', '#9aa3b5', 1.5)),
    rio: () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + R(0, 62, 158, 88, '#8a7350') + R(162, 62, 158, 88, '#4aa3d8') + R(0, 54, 158, 12, '#a89a72') + R(162, 54, 158, 12, '#5cae5a') + R(158, 0, 4, 150, BLANCO) +
      [[28, 90], [90, 122], [128, 84], [54, 132]].map(([x, y], i) => R(x, y, 18, 10, ['#e8e2d4', '#d8465a', '#9aa3b5', '#e8c15a'][i], 3, `transform="rotate(${i * 27} ${x} ${y})"`)).join('') + arbol(200, 58, 0.8) + arbol(284, 58, 0.9) + pez(204, 92, 0.9) + pez(268, 112, 1, '#ffd23f') + pez(226, 134, 0.7, '#e8506a')),
    cuadra: () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + casa(18, 116, 66, 56, '#f3d9a4') + casa(100, 116, 72, 62, '#c7e0b4') + casa(190, 116, 60, 52, '#f1c1b0') + arbol(286, 116, 1.1) + R(0, 116, 320, 34, '#c9ccd4') + R(0, 132, 320, 18, '#8f949e') + R(260, 96, 18, 22, '#3e9b55', 3, `stroke="${T}" stroke-width="1.2"`) + R(257, 92, 24, 5, '#2f7d44')),
    'parque-lleno': () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + R(0, 74, 320, 76, '#7fc46a') + arbol(26, 82) + arbol(296, 84, 1.1) + P('M0 150 Q150 80 320 104', 'none', '#e6d3a8', 16) +
      [[62, 104, 0.5], [100, 132, 0.62], [134, 98, 0.48], [168, 124, 0.6], [206, 100, 0.52], [238, 136, 0.62], [276, 118, 0.52], [40, 138, 0.55]].map(([x, y, s], i) => persona(x, y, s, { pelo: ['corto', 'largo', 'canas'][i % 3], c: ['#e8506a', '#4f7fd1', '#c2803a', '#7a62c2'][i % 4], brazos: i % 2 ? [[-30, -60], [20, -16]] : undefined })).join('') + O(186, 90, 7, BLANCO, `stroke="${T}"`)),
    'parque-nuevo': () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + R(0, 100, 320, 50, '#7fc46a') + P('M40 112 L70 40 H96 V112 M96 44 Q130 56 150 112', 'none', '#e8506a', 6) + P('M60 62 h36 M52 82 h44', 'none', '#e8506a', 4) + P('M180 112 L202 36 H268 L290 112', 'none', '#4f7fd1', 6) + P('M218 36 V88 M236 36 V88', 'none', T, 2) + R(210, 88, 34, 7, '#ffb020', 2) + arbol(18, 106, 0.8) + persona(306, 146, 0.72, { pelo: 'calvo', c: '#8f7d5b', cara: 'triste', gafas: true, brazos: [[-26, -14], [12, -14]] }) + P('M286 146 l-8 -30', 'none', '#8a5a34', 3)),
    alcalde: () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + casa(14, 82, 48, 38, '#f3d9a4') + R(0, 82, 320, 68, '#8f949e') + E(208, 122, 70, 18, '#4a4038') + P('M162 116 q8 -30 46 -30 t46 30 Z', '#d8465a', T, 2) + P('M180 112 q6 -16 26 -16 v16 Z M214 96 q18 0 24 16 h-24 Z', '#cdeefd', T, 1.2) + E(208, 122, 52, 8, '#5c4e42') + E(112, 134, 26, 8, '#4a4038') + E(292, 140, 20, 6, '#4a4038') + persona(86, 118, 0.92, { pelo: 'calvo', c: '#33415f', cara: 'feliz', brazos: [[-18, -16], [30, -62]] }) + P('M72 78 L92 112', 'none', '#ffd23f', 6)),
    'rio-pez': () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + R(0, 44, 320, 106, '#8a7350') + [[22, 74], [70, 112], [250, 70], [284, 122], [208, 134], [118, 62], [40, 134]].map(([x, y], i) => R(x, y, 22, 12, ['#e8e2d4', '#d8465a', '#9aa3b5', '#e8c15a'][i % 4], 4, `transform="rotate(${i * 33} ${x} ${y})"`)).join('') + pez(160, 100, 2.4) + R(125, 99, 26, 17, '#eef7fb', 5, `stroke="${T}" stroke-width="1.4"`) + P('M129 105 h18 M129 111 h18 M151 102 Q166 92 176 96', 'none', '#6f9fb8', 1.4)),
    bolsas: () => lienzo(fondo('#e8f1fb', '#c9ccd4') + persona(160, 138, 1.2, { pelo: 'corto', c: '#2f9e8f', cara: 'feliz', brazos: [[-52, -34], [52, -34]] }) +
      [[70, 96], [90, 108], [108, 94], [80, 122], [100, 128], [212, 96], [232, 108], [248, 92], [222, 124], [244, 128]].map(([x, y]) => P(`M${x - 11} ${y - 6} h22 l3 22 q-14 7 -28 0 Z`, '#f2f5f9', '#6c7787', 1.2) + P(`M${x - 7} ${y - 6} q0 -9 5 -9 M${x + 7} ${y - 6} q0 -9 -5 -9`, 'none', '#6c7787', 1.2)).join('') +
      R(152, 92, 16, 34, '#4f7fd1', 5, `stroke="${T}" stroke-width="1.5"`) + R(154, 85, 12, 8, '#33415f', 2)),
    hospital: () => lienzo(fondo('#e7f2f0', '#c3d3d4', 96) + R(18, 20, 44, 76, '#9fc4c2', 2, `stroke="${T}"`) + R(250, 14, 34, 34, BLANCO, 5, `stroke="${T}"`) + P('M267 20 v22 M256 31 h22', 'none', '#d8465a', 7) +
      [[44, 118], [140, 132], [70, 144]].map(([x, y], i) => R(x - 8, y - 4, 84, 8, '#d9dde6', 3) + R(x + 8, y - 17, 52, 15, ['#7aa7d8', '#c2803a', '#7a62c2'][i], 7, `stroke="${T}"`) + cabeza(x + 2, y - 12, 9) + P(`M${x + 60} ${y - 8} h14`, 'none', T, 5)).join('') +
      persona(270, 140, 1.05, { pelo: 'corto', pc: '#2e2e3a', c: '#33415f', cara: 'feliz', brazos: [[-32, -58], [16, -16]] }) + P('M270 88 l-3 13 3 7 3 -7 Z', '#d8465a')),
    cancha: () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + R(0, 66, 320, 84, '#5cae5a') + P('M16 78 H304 V142 H16 Z M160 78 V142', 'none', BLANCO, 2) + O(160, 110, 20, 'none', `stroke="${BLANCO}" stroke-width="2"`) + P('M16 94 H2 V128 H16 M304 94 h14 V128 h-14', 'none', BLANCO, 3) +
      [[52, 114, '#e8506a'], [94, 136, '#4f7fd1'], [124, 104, '#e8506a'], [196, 130, '#4f7fd1'], [232, 108, '#e8506a'], [272, 134, '#4f7fd1']].map(([x, y, c], i) => persona(x, y, 0.5, { c, pelo: i % 2 ? 'largo' : 'corto', brazos: [[-28, -44], [28, -30]] })).join('') + O(164, 128, 7, BLANCO, `stroke="${T}" stroke-width="1.5"`)),
    bus: () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + R(0, 124, 320, 26, '#8f949e') + R(30, 26, 256, 94, '#ffb020', 14, `stroke="${T}" stroke-width="2"`) + [46, 94, 142, 190].map(x => R(x, 40, 40, 38, '#dff2fb', 5, `stroke="${T}"`) + R(x + 9, 60, 22, 18, '#5b6a8f', 5)).join('') + R(242, 40, 32, 74, '#dff2fb', 5, `stroke="${T}"`) + P('M258 40 v74 M30 92 h206', 'none', T, 1.4) + [80, 236].map(x => O(x, 122, 16, T) + O(x, 122, 6, '#c9ccd4')).join('') + reloj(300, 28, 14, 3, 0)),
    perro: () => lienzo(R(0, 0, 320, 150, '#e8f1fb') + E(150, 128, 120, 16, '#7aa7d8') + E(148, 104, 66, 30, '#c68a52', `stroke="${T}" stroke-width="1.6"`) + O(214, 94, 28, '#c68a52', `stroke="${T}" stroke-width="1.6"`) + P('M196 74 q-22 6 -14 38 q16 2 18 -30 Z', '#8a5a34', T, 1.4) + P('M214 90 q7 5 14 0', 'none', T, 2) + O(240, 100, 5, T) + P('M86 100 q-30 -8 -22 -28', 'none', '#c68a52', 10) + P('M254 52 h14 l-14 14 h14 M280 24 h18 l-18 18 h18', 'none', '#4f6fa8', 3)),
    'libro-lluvia': () => svg(320, 130, R(0, 0, 320, 130, '#22385f') + lluvia(30, 320, 112) + E(160, 118, 120, 8, '#3a5a8a') + P('M142 96 L134 114 h-10 M180 96 L188 114 h10', 'none', '#f5e9d0', 6) + R(124, 20, 74, 78, '#d8465a', 6, `stroke="${T}" stroke-width="2"`) + R(134, 20, 64, 70, '#fbf3df', 3, `stroke="${T}"`) + R(124, 20, 14, 78, '#a82f44', 4) + O(152, 48, 4, T) + O(180, 48, 4, T) + P('M154 68 q12 -10 24 0', 'none', T, 2.4) + P('M196 62 Q222 70 228 84', 'none', '#f5e9d0', 5) + R(212, 82, 44, 30, '#c68a52', 5, `stroke="${T}" stroke-width="2"`) + P('M224 82 q0 -12 20 0', 'none', T, 2.6) + R(212, 94, 44, 5, '#8a5a34')),
    'libro-ventana': () => svg(320, 120, R(0, 0, 320, 120, '#f6ead2') + R(150, 10, 130, 82, '#bfe3fb', 4, `stroke="${T}" stroke-width="2.5"`) + O(252, 34, 14, '#ffb020') + P('M215 10 V92', 'none', T, 2) + R(40, 92, 258, 9, '#a96f43', 2) + R(78, 28, 56, 62, '#d8465a', 5, `stroke="${T}" stroke-width="2"`) + R(86, 28, 48, 56, '#fbf3df', 3, `stroke="${T}"`) + O(100, 50, 3.4, T) + O(120, 50, 3.4, T) + P('M100 64 q10 9 20 0', 'none', T, 2.4) + P('M94 90 q-4 14 -14 18 M118 90 q4 14 14 18', 'none', T, 5)),
  };

  // ---------------------------------------------------------------------------------------------------------------- piezas
  // Cada tipo recibe (pieza, T(i) → letrero, K(marca)) y devuelve el cuerpo; `clase` añade variantes a la raíz.
  const p = (cls, t) => `<p class="${cls}">${t}</p>`;
  const resto = (z, desde, T, cls) => z.f.slice(desde).map((_, i) => p(cls, T(i + desde))).join('');
  const num = h => h.replace(/: (\d[\d ]*)(?![^<>]*>)(?=<|$)/, ': <b class="dib-num">$1</b>');
  const litros = () => svg(40, 40, gota(20, 22, 1.1), 'dib-gota');
  const TIPOS = {
    // Infografía: la casa partida, con una gota por cuarto.
    casa: (z, T, K) => p('dib-tit', T(0)) + `<div class="dib-techo" aria-hidden="true"></div><div ${K('gotas', 'dib-cuartos')} aria-hidden="true">${z.cuartos.map(([n, l], i) => `<span class="dib-cuarto c${i}" style="--g:${Math.min(100, Math.round(20 + l * 0.82))}%">${litros()}<small>${esc(n)}</small></span>`).join('')}</div>` + p('dib-cifra', T(1)) + resto(z, 2, T, 'dib-txt'),
    tabla: (z, T) => p('dib-tit', T(0)) + `<ul class="dib-filas">${z.f.slice(1, 1 + z.n).map((_, i) => `<li>${num(T(i + 1))}</li>`).join('')}</ul>` +
      (z.escala ? `<div class="dib-escala" aria-hidden="true">${[...'ABCDEFG'].map((l, i) => `<span class="e${i}${l === z.escala ? ' on' : ''}">${l}</span>`).join('')}</div>` : '') + resto(z, 1 + z.n, T, 'dib-nota'),
    barras: (z, T) => p('dib-tit', T(0)) + `<ul class="dib-medidas">${z.v.map((v, i) => `<li><span>${T(i + 1)}</span><i class="dib-barra ${z.c?.[i] || 'bien'}" style="--w:${Math.round(100 * v / Math.max(...z.v, z.tope || 0))}%" aria-hidden="true"></i></li>`).join('')}</ul>` + resto(z, 1 + z.v.length, T, 'dib-nota'),
    ducha: (z, T) => svg(320, 96, R(0, 0, 320, 96, '#e3f2fb', 10) + P('M20 96 V16 H62 v8', 'none', '#6c7787', 6) + P('M40 36 q22 -20 44 0 Z', '#9aa7b8', T0, 1.4) + [46, 54, 62, 70, 78].map((x, i) => P(`M${x} ${42 + i % 2 * 4} l${i - 2} 14 M${x + (i - 2) * 1.8} ${66 + i % 2 * 4} l${i - 2} 14`, 'none', '#38a3dd', 3)).join('') +
      P('M146 20 h44 M146 76 h44 M150 20 q0 20 18 28 q-18 8 -18 28 M186 20 q0 20 -18 28 q18 8 18 28', 'none', T0, 3) + P('M157 30 h22 l-11 14 Z M154 76 q14 -20 28 0 Z', '#ffb020') + O(262, 48, 28, '#ffd23f', `stroke="${T0}" stroke-width="2"`) + O(252, 40, 3.5, T0) + O(272, 40, 3.5, T0) + P('M246 56 q16 18 32 0', 'none', T0, 3)) +
      p('dib-tit', T(0)) + p('dib-txt', T(1)) + p('dib-txt', T(2)) + svg(320, 46, P('M134 0 h52 v18 h26 L160 46 108 18 h26 Z', '#2f86d6'), 'dib-art dib-flechota') +
      `<div class="dib-balde">${svg(70, 62, P('M10 18 Q35 -6 60 18', 'none', T0, 3) + P('M8 18 H62 L54 60 H16 Z', '#7aa7d8', T0, 2) + E(35, 18, 27, 5, '#38a3dd', `stroke="${T0}"`))}${p('dib-cifra', T(3))}</div>`,
    alerta: (z, T) => svg(320, 90, R(0, 0, 320, 90, '#fdecea', 10) + P('M24 28 H84 q14 0 14 16 v6', 'none', '#7d8ea3', 14) + R(50, 8, 8, 18, '#7d8ea3') + R(36, 4, 36, 8, '#33415f', 3) + gota(98, 70, 0.8) +
      R(180, 10, 112, 74, BLANCO, 6, `stroke="${T0}" stroke-width="1.6"`) + R(180, 10, 112, 16, '#b4232c', 6) + Array.from({ length: 21 }, (_, i) => { const x = 190 + (i % 7) * 15, y = 36 + Math.floor(i / 7) * 16; return R(x - 5, y - 6, 11, 12, '#eef0f6', 2) + P(`M${x - 4} ${y - 5} l9 10 M${x + 5} ${y - 5} l-9 10`, 'none', '#b4232c', 1.8); }).join('')) +
      p('dib-grito', T(0)) + resto(z, 1, T, 'dib-grande'),
    etiqueta: (z, T) => `<div class="dib-aparato">${svg(100, 110, R(0, 0, 100, 110, '#eef3f8', 10) + R(26, 12, 48, 34, BLANCO, 5, `stroke="${T0}" stroke-width="2"`) + R(44, 7, 12, 6, '#9aa7b8', 2) + P('M20 50 H80 Q80 78 60 82 V96 H40 V82 Q20 78 20 50 Z', BLANCO, T0, 2) + E(50, 51, 30, 6, '#cdeefd', `stroke="${T0}" stroke-width="1.5"`))}<div class="dib-sticker">${p('dib-tit', T(0))}${z.f.slice(1).map((_, i) => p('dib-txt', z.lupa ? T(i + 1).replace(z.lupa, `<span class="dib-lupa">${z.lupa}</span>`) : T(i + 1))).join('')}</div></div>`,
    pie: (z, T) => `<div class="dib-marca">${svg(40, 40, O(20, 20, 19, '#0f6fb5') + gota(20, 20, 0.95, '#bfe9ff'))}<div>${p('dib-tit', T(0))}${p('dib-txt', T(1))}</div></div>` + resto(z, 2, T, 'dib-gris'),
    qr: (z, T) => p('dib-tit', T(0)) + `<div class="dib-movil">${svg(90, 90, R(0, 0, 90, 90, BLANCO, 6) + [[6, 6], [60, 6], [6, 60]].map(([x, y]) => R(x, y, 24, 24, '#111') + R(x + 4, y + 4, 16, 16, BLANCO) + R(x + 8, y + 8, 8, 8, '#111')).join('') + Array.from({ length: 121 }, (_, i) => { const x = i % 11, y = Math.floor(i / 11); return (x < 5 && y < 5) || (x > 5 && y < 5) || (x < 5 && y > 5) || (i * 7 + x * y) % 3 ? '' : R(6 + x * 7.1, 6 + y * 7.1, 6, 6, '#111'); }).join('') + [[38, 8], [38, 22], [46, 34], [8, 40], [22, 46], [74, 40], [60, 52], [40, 62], [52, 74], [70, 66], [76, 78], [38, 48]].map(([x, y]) => R(x, y, 7, 7, '#111')).join(''), 'dib-codigo')}` +
      `<div class="dib-tel" aria-hidden="true"><span style="--h:78%"><i></i><small>tú</small></span><span style="--h:52%"><i></i><small>tu cuadra</small></span></div></div>` + resto(z, 1, T, 'dib-txt'),
    // Cómic: cartelas arriba, globos, el dibujo y encima las onomatopeyas y los letreros de la pared.
    vineta: (z, T, K) => {
      const de = re => z.f.map((_, i) => i).filter(i => re.test(z.g[i]));
      const globo = i => { const [k, lado = 'izq'] = z.g[i].split(':'); return `<p ${z.tapa === i ? K('tapa', `dib-g ${k} ${lado} encima`) : `class="dib-g ${k} ${lado}"`}>${T(i)}</p>`; };
      const cartela = i => p('dib-cartela', T(i));
      return de(/^cartela(?!:abajo)/).map(cartela).join('') + (de(/^(liso|cuadrado|redondo|grito|nube)/).length ? `<div class="dib-globos">${de(/^(liso|cuadrado|redondo|grito|nube)/).map(globo).join('')}</div>` : '') +
        `<div class="dib-escena">${ESCENAS[z.esc](K)}${de(/^ono/).map(i => p(`dib-ono ${z.g[i].split(':')[1] || 'der'}`, T(i))).join('')}${de(/^letrero/).map(i => p(`dib-letrero ${z.g[i].split(':')[1] || 'der'}`, T(i))).join('')}</div>` + de(/^cartela:abajo/).map(cartela).join('');
    },
    portada: (z, T) => `<div class="dib-cabecera" aria-hidden="true"><span>${esc(z.medio)}</span></div>` + p('dib-cabeza', T(0)) +
      svg(320, 74, R(0, 0, 320, 74, '#cfe6f5', 8) + casa(14, 52, 44, 28, '#f3d9a4') + casa(258, 52, 44, 28, '#f1c1b0') + R(0, 52, 320, 22, '#8f949e') + persona(96, 66, 0.46, { c: '#e8506a' }) + persona(228, 68, 0.5, { c: '#7a62c2', pelo: 'largo' }) + [140, 178].map(x => O(x, 60, 10, 'none', `stroke="${T0}" stroke-width="2.4"`)).join('') + P('M140 60 L152 44 H170 L178 60 M152 44 l8 16 H140 M170 44 l-3 -7 h6', 'none', '#b4232c', 2.6)) + `<p class="dib-columna">${z.f.slice(1).map((_, i) => T(i + 1)).join(' ')}</p>`,
    opinion: (z, T) => `<figure class="dib-retrato">${svg(320, 108, R(0, 0, 320, 108, '#f6ead2', 8) + R(168, 14, 136, 94, '#c8553d', 4) + R(180, 40, 44, 68, '#7a4f2c') + R(234, 40, 60, 38, '#cdeefd', 3, `stroke="${T0}"`) + [246, 264, 282].map(x => arepa(x, 68, 8, 4)).join('') + P('M164 30 H308 L300 16 H172 Z', '#ffd23f', T0, 1.4) + persona(70, 108, 1.1, { pelo: 'largo', c: '#2f9e8f', delantal: true, brazos: [[-20, -18], [24, -30]] }) + [122, 150].map(x => R(x - 13, 82, 26, 4, '#a96f43') + P(`M${x} 86 v20 M${x - 8} 106 h16`, 'none', '#8a5a34', 3) + taza(x, 81, 0.6)).join(''))}<figcaption>${T(z.f.length - 1)}</figcaption></figure>` + `<blockquote>${z.f.slice(0, -1).map((_, i) => T(i)).join(' ')}</blockquote>`,
    // Carta o nota pegada. v: 'papel' | 'corcho' | 'azul' | 'redaccion'; cab: el primer letrero es el encabezado; firma: el último firma.
    carta: (z, T) => {
      const ini = z.cab ? 1 : 0, fin = z.firma ? z.f.length - 1 : z.f.length;
      return `<div class="dib-hojita">${z.v === 'corcho' ? '<i class="dib-pin" aria-hidden="true"></i>' : ''}${z.mancha ? '<i class="dib-mancha" aria-hidden="true"></i>' : ''}${z.cab ? p('dib-tit', T(0)) : ''}<p class="dib-cuerpo">${z.f.slice(ini, fin).map((_, i) => T(i + ini)).join(' ')}</p>${z.firma ? p('dib-firma', T(z.f.length - 1)) : ''}</div>`;
    },
    mapa: (z, T, K) => {
      const autos = n => svg(120, 30, Array.from({ length: n }, (_, i) => R(4 + i * 29, 10, 22, 11, ['#e8506a', '#4f7fd1', '#ffb020', '#7a62c2'][i % 4], 4, `stroke="${T0}"`) + O(9 + i * 29, 22, 3, T0) + O(21 + i * 29, 22, 3, T0)).join(''), 'dib-autos');
      const nubeR = svg(70, 40, `<g fill="#9aa0ab">${O(22, 24, 13, '#9aa0ab')}${O(38, 18, 15, '#9aa0ab')}${O(52, 26, 12, '#9aa0ab')}${R(20, 24, 34, 14, '#9aa0ab', 7)}</g>`, 'dib-nube');
      const manzanas = '<i class="dib-manzanas" aria-hidden="true"></i>';
      return `<div class="dib-plano"><div ${K('roja', 'dib-calle roja')}>${autos(4)}${p('dib-txt', T(2))}</div>${manzanas}<div ${K('verde', 'dib-calle verde')}>${svg(46, 52, arbol(23, 50, 0.85), 'dib-arbolito')}<div>${p('dib-tit', T(0))}${p('dib-txt', T(1))}</div></div>${manzanas}<div class="dib-calle roja">${nubeR}${p('dib-txt', T(3))}</div></div>`;
    },
    cartel: (z, T) => `<div class="dib-poster">${p('dib-g liso centro', T(0))}${ESCENAS['libro-lluvia']()}${resto(z, 1, T, 'dib-amarillo')}</div>`,
    linea: (z, T) => {
      const tope = Math.max(...z.v), pts = z.v.map((v, i) => [40 + i * 80, 108 - 92 * v / tope]);
      return p('dib-tit', T(0)) + p('dib-aviso', T(1 + z.v.length)) + svg(320, 120, R(0, 0, 320, 120, '#ffffff', 8) + P('M12 108 H308', 'none', '#9aa3b5', 1.5) + pts.map(([x]) => P(`M${x} 108 V14`, 'none', '#e4e7ef', 1)).join('') + P(`M${pts.map(q => q.join(' ')).join(' L')}`, 'none', '#1d6fd0', 3.5) + pts.map(([x, y]) => O(x, y, 5, '#1d6fd0', `stroke="${BLANCO}" stroke-width="2"`)).join('') + P('M200 4 V44 M193 35 L200 45 L207 35', 'none', '#b4232c', 3)) +
        `<ul class="dib-semanas">${z.v.map((_, i) => `<li>${T(i + 1)}</li>`).join('')}</ul>` + resto(z, 2 + z.v.length, T, 'dib-grande');
    },
    notita: (z, T) => `<div class="dib-hojita mano">${p('dib-cuerpo', `${T(0)} ${T(1)}`)}${ESCENAS['libro-ventana']()}${p('dib-nino', T(2))}<div class="dib-respuesta">${p('dib-tit', T(3))}${svg(150, 46, P('M4 26 H100 M90 16 L102 26 L90 36', 'none', '#b4232c', 4) + R(112, 4, 30, 40, '#9c6b43', 3, `stroke="${T0}" stroke-width="1.5"`) + O(136, 25, 2, '#ffd23f') + P('M52 20 C40 12 44 3 52 9 C60 3 64 12 52 20 Z', '#e8506a'))}</div></div>`,
    anuncio: (z, T) => p('dib-enormidad', T(0)) + svg(320, 90, R(0, 0, 320, 90, '#fff3c4', 10) + E(160, 52, 52, 30, '#f59ab5', `stroke="${T0}" stroke-width="2"`) + O(206, 46, 18, '#f59ab5', `stroke="${T0}" stroke-width="2"`) + E(222, 50, 9, 7, '#e87898', `stroke="${T0}"`) + O(208, 38, 2.6, T0) + P('M196 56 q8 7 16 1', 'none', T0, 2) + P('M192 28 l8 -12 8 14 Z', '#f59ab5', T0, 1.6) + P('M130 76 v10 M150 80 v8 M172 80 v8 M190 76 v10', 'none', '#e87898', 8) + R(146, 20, 24, 5, T0, 2) + O(158, 8, 8, '#ffd23f', `stroke="${T0}" stroke-width="1.5"`) + P('M70 30 l12 8 M66 52 h14 M250 30 l-12 8 M256 52 h-14', 'none', '#ffb020', 4)),
    menuda: (z, T) => resto(z, 0, T, 'dib-gris'),
    // ---- piezas cortas de la explicación ----
    titular: (z, T) => p('dib-cabeza', T(0)) + (z.esc ? ESCENAS[z.esc]() : '') + resto(z, 1, T, 'dib-txt'),
    dato: (z, T) => resto(z, 0, T, 'dib-cifra'),
    voz: (z, T) => `<div class="dib-quien">${svg(44, 48, R(7, 30, 30, 18, z.c || '#7a62c2', 8) + cabeza(22, 20, 15, '#4a3222', z.cara || 'feliz'))}<div>${resto(z, 0, T, 'dib-g liso izq')}</div></div>`,
    foto: (z, T) => `<figure class="dib-marco">${ESCENAS[z.esc]()}${z.f?.length ? `<figcaption>${z.f.map((_, i) => T(i)).join(' ')}</figcaption>` : ''}</figure>`,
    enorme: (z, T) => resto(z, 0, T, 'dib-enormidad'),
    rojo: (z, T) => resto(z, 0, T, 'dib-grande'),
    globo: (z, T) => (z.g === 'cartela' ? p('dib-cartela', T(0)) : `<div class="dib-quien ${z.g}">${svg(44, 48, R(7, 30, 30, 18, z.c || '#2f9e8f', 8) + cabeza(22, 20, 15, z.calvo ? 'none' : '#4a3222', z.g === 'grito' ? 'serio' : 'feliz') + (z.g === 'grito' ? E(22, 28, 6, 5, '#7a1f2b') : ''))}<div>${p(`dib-g ${z.g} izq`, T(0))}</div></div>`),
    mensaje: (z, T) => resto(z, 0, T, 'dib-chat'),
    flecha: (z, T) => `<div class="dib-causa">${p('dib-txt', T(0))}${svg(60, 24, P('M2 12 H46 M36 3 L48 12 L36 21', 'none', '#2f86d6', 5))}${p('dib-txt', T(1))}</div>`,
    yogur: (z, T) => `<div class="dib-envase">${p('dib-enormidad', T(0))}${svg(160, 74, R(0, 0, 160, 74, '#e8f1fb', 8) + P('M52 14 H108 L100 68 H60 Z', BLANCO, T0, 2) + R(48, 7, 64, 9, '#4f7fd1', 4, `stroke="${T0}"`) + O(80, 42, 12, '#e8506a') + P('M80 30 q4 -8 10 -7', 'none', '#3e9b55', 3))}${resto(z, 1, T, 'dib-gris')}</div>`,
    jugo: (z, T) => `<div class="dib-envase">${svg(320, 108, R(0, 0, 320, 108, '#f3e4f2', 8) + [[70, 52, 30], [128, 40, 36], [196, 56, 34], [252, 40, 28], [160, 78, 24], [96, 82, 20]].map(([x, y, r]) => Array.from({ length: 9 }, (_, i) => O(x + [0, -1, 1, -1, 1, 0, 0, -1.4, 1.4][i] * r * 0.45, y + [0, -0.7, -0.7, 0.7, 0.7, -1.1, 1.1, 0, 0][i] * r * 0.45, r * 0.36, i % 2 ? '#5b1f6b' : '#7a2f8f', 'stroke="#3a1046"')).join('') + P(`M${x} ${y - r * 0.8} q8 -12 18 -9`, 'none', '#3e9b55', 4)).join(''))}${p('dib-tit', T(0))}${resto(z, 1, T, 'dib-gris')}</div>`,
    grupo: z => z.partes.map(q => pieza(q, null, { alt: false })).join(''),
  };

  function pieza(z, F, o = {}) {
    const T = i => (F ? F(i) : fmt(z.f[i])), K = marcador(o.luz);
    const alt = o.alt === false || !z.alt ? '' : `<span class="dib-alt">${esc(z.alt)}</span>`;
    return `<div class="dib dib-${z.t}${z.bn ? ' bn' : ''}${z.t === 'carta' ? ` ${z.v}` : ''}">${alt}${TIPOS[z.t](z, T, K)}</div>`;
  }
  const marcas = z => [...pieza(z).matchAll(/data-m="([\w-]+)"/g)].map(m => m[1]);
  // De la luz de un ejercicio, las partes dibujadas del párrafo n.
  const deLuz = (luz, n) => (luz || []).filter(l => l[0] === n && l[1][0] === '#').map(l => l[1].slice(1));

  return { TIPOS, ESCENAS, pieza, marcas, deLuz };
})();
;
//#archivo js/games/lectura-escena.js
// Ejercicios de lectura en los que el texto es la escena (spec 2026-11-24-lectura-explora). Mundo 1, «Estrategias de lectura».
// Van por datos: cada lección pone su texto (`doc`), así que sirven para los demás mundos. Piezas en hoja-kit.js.
{
  const { esc, fmt, hoja, completo, cabeza, zona, zonas, toca, hilos, ordena, oraciones } = HOJA;
  const primera = (p, n) => oraciones(p, n)[0];
  const hueco = (t, rot) => esc(t).replace(/\[(\d)\]/g, (_, i) => zona(+i, rot?.[+i] || '', 'en-linea'));
  const tarjeta = (t, i, attr, dentro = '') => `<section class="hj-portada" ${attr}><h5>${esc(t[0])}</h5><p>${esc(t[1])}</p>${dentro}</section>`;

  // --------------------------------------------------------------------------------------------------------- prelectura
  // Se apuesta con los bordes; al comprobar se levanta la cortina y se enciende lo que lo prueba.
  zonas('antes-de-leer', {
    rot: (p, i) => p.rot[i],
    escena: p => `${hoja({ ...p, trozos: null }, { cls: 'cortina' })}<p class="hj-frase">${hueco(p.frase, p.rot)}</p>`,
    final: root => root.querySelector('.hj-hoja').classList.remove('cortina'),
  });
  // De cada pregunta, un hilo al borde que la responde.
  hilos('hilo-bordes', {
    destinos: () => 4, rot: (p, i) => ['título', 'autor', 'fuente', 'fecha'][i],
    escena: p => `<article class="hj-hoja hj-bordes"><h4 data-t="0" tabindex="0" role="button">${esc(p.doc.title)}</h4>${['autor', 'fuente', 'fecha'].map((k, i) => `<p data-t="${i + 1}" tabindex="0" role="button"><small>${k}</small>${esc(p.doc.ficha[k])}</p>`).join('')}</article>`,
    ayuda: 'Tira un hilo desde cada pregunta hasta el borde que la responde, o toca la pregunta y luego el borde.',
  });
  // Solo se ve el comienzo de cada párrafo; al comprobar se abren los párrafos.
  zonas('donde-mirar', {
    rot: (p, i) => `párrafo ${i + 1}`,
    escena: p => `<article class="hj-hoja velada${p.doc.piezas ? ' dibujada' : ''}">${cabeza(p.doc)}${p.doc.paras.map((t, i) => {
      const n = i + 1, l = p.luz.find(x => x[0] === n), antes = `<span class="hj-marg">${zona(i, '', '', `párrafo ${n}`)}</span>`, z = p.doc.piezas?.[i];
      // En una pieza dibujada se ven la forma y su primer letrero; los demás quedan tapados.
      if (z) return HOJA.parr(n, DIB.pieza(z, k => { const h = HOJA.luzDe(z.f[k], n, l ? [l] : []); return k ? `<span class="hj-velo">${h}</span>` : h; }, { alt: false, luz: DIB.deLuz(l ? [l] : [], n) }), { antes, dib: true });
      const a = primera(p, n);
      return HOJA.parr(n, `${fmt(a)} <span class="hj-velo">${HOJA.luzDe(t.slice(a.length).trim(), n, l ? [l] : [])}</span>`, { antes });
    }).join('')}</article>`,
    ayuda: 'Solo se ven los comienzos. Lleva cada pregunta al margen del párrafo donde la buscarías.',
    final: root => root.querySelector('.hj-hoja').classList.remove('velada'),
  });
  // Cuatro portadas sin abrir: para qué se escribió cada texto.
  zonas('portadas', {
    rot: (p, i) => p.portadas[i][0],
    escena: p => `<div class="hj-estante">${p.portadas.map((t, i) => tarjeta(t, i, '', zona(i, 'va a…'))).join('')}</div>`,
  });
  // Una frase suelta de cada texto: de qué fuente salió.
  hilos('voz-de-la-fuente', {
    destinos: p => p.portadas.length, rot: (p, i) => p.portadas[i][0],
    escena: p => `<div class="hj-estante">${p.portadas.map((t, i) => tarjeta(t, i, `data-t="${i}" tabindex="0" role="button"`)).join('')}</div>${HOJA.dibujo(p)}`,
    ayuda: 'Tira un hilo desde cada frase hasta la fuente de donde salió, o toca la frase y luego la fuente.',
  });
  const suya = (p, n, T) => hoja(p, { nums: n, trozo: (k, i, t) => T(`${k}.${i}`, t) });
  const claves = p => p.nums.flatMap(n => oraciones(p, n).map((_, i) => `${n}.${i}`));
  const dicho = p => p.va.map(k => { const [n, i] = k.split('.'); return `«${oraciones(p, +n)[+i]}»`; }).join(' · ');
  toca('comprueba-apuesta', { modo: 'subraya', claves, texto: dicho, escena: (p, T) => `<p class="hj-apuesta"><small>la apuesta</small>${esc(p.apuesta)}</p>${suya(p, p.nums, T)}${completo(p.docs || p.doc)}` });
  const lista = (p, T) => `<ul class="hj-lista">${p.lineas.map((t, i) => `<li>${T(i, t)}</li>`).join('')}</ul>`;
  const encoge = root => { const l = root.querySelector('.hj-lista'); l.classList.add('corta'); };
  toca('preguntas-previas', { modo: 'tacha', claves: p => p.lineas.map((_, i) => i), texto: p => `Se tachan: ${p.va.map(i => p.lineas[i]).join(' · ')}`, final: encoge,
    ayuda: 'Toca una pregunta para tacharla; otro toque la devuelve.', escena: (p, T) => `<article class="hj-hoja">${cabeza(p.doc)}</article>${lista(p, T)}` });
  ordena('orden-fuentes', { tiras: p => p.tiras, cabeza: p => `<p class="hj-apuesta"><small>lo que necesitas saber</small>${esc(p.busca)}</p>` });

  // ---------------------------------------------------------------------------------------------- idea central y mapa
  ordena('ordena-texto', { tiras: p => p.tiras, cabeza: p => `<article class="hj-hoja">${cabeza(p.doc)}</article>` });
  zonas('mapa-margen', {
    rot: (p, i) => `párrafo ${i + 1}`,
    escena: p => hoja(p, { parr: n => ({ antes: `<span class="hj-marg">${zona(n - 1, '¿qué hace?')}</span>` }) }),
    ayuda: 'Lleva cada nota al margen de su párrafo. Sobra una.',
  });
  zonas('talla-idea', {
    rot: (p, i) => p.rot[i],
    escena: p => `${hoja(p, { nums: [p.p] })}<div class="hj-tallas">${p.rot.map((t, i) => `<div class="t${i}"><small>${esc(t)}</small>${zona(i)}</div>`).join('')}</div>${completo(p.docs || p.doc)}`,
  });
  toca('tacha-resumen', { modo: 'tacha', claves: p => p.lineas.map((_, i) => i), texto: p => `Queda: ${p.lineas.filter((_, i) => !p.va.includes(i)).join(' ')}`, final: encoge,
    ayuda: 'Toca una oración para tacharla; otro toque la devuelve.', escena: (p, T) => `${lista(p, T)}${completo(p.docs || p.doc)}` });
  toca('subraya-tesis', { modo: 'subraya', claves, texto: dicho, escena: (p, T) => `${suya(p, p.nums, T)}${completo(p.docs || p.doc)}` });
  zonas('bisagras', {
    rot: (p, i) => p.pares[i][1].slice(0, 28) + '…',
    escena: p => `<div class="hj-pares">${p.pares.map(([a, b], i) => `<p>${esc(a)} ${zona(i, '¿…?', 'en-linea')} ${esc(b)}</p>`).join('')}</div>${completo(p.docs || p.doc)}`,
    ayuda: 'Pon en cada hueco la palabra que une las dos ideas. Sobran dos.',
  });
  zonas('arma-titulo', {
    rot: (p, i) => p.rot[i],
    escena: p => `<h4 class="hj-titulo">${p.rot.map((r, i) => zona(i, r, 'en-linea')).join(' ')}</h4>${hoja(p, { nums: [1, 2], cab: '' })}${completo(p.docs || p.doc)}`,
    ayuda: 'Arma el título que diga la idea central. Sobran fichas.',
  });
  // El techo es la idea central: lo que la sostiene son columnas; lo demás, adornos que se caen al final.
  zonas('pilares', {
    varias: true, rot: (p, i) => ['sostiene', 'adorna'][i],
    escena: p => `<div class="hj-casa"><div class="hj-techo">${esc(p.idea)}</div><div class="hj-cols">${zona(0, 'lo que la sostiene')}</div></div><div class="hj-patio">${zona(1, 'lo que solo adorna')}</div>${completo(p.docs || p.doc)}`,
    vivo: (root, p, s) => root.querySelector('.hj-casa').style.setProperty('--falta', Math.max(0, 1 - s.en.filter(z => z === 0).length / p.va.filter(z => z === 0).length)),
    final: root => root.querySelector('.hj-patio').classList.add('cae'),
    ayuda: 'Lleva cada oración: ¿sostiene la idea o solo la adorna?',
  });

  // ------------------------------------------------------------------------------------------------- tiempo y EXCEPTO
  toca('lee-la-orden', { modo: 'subraya', claves: p => p.orden.split('|').map((_, i) => i).filter(i => i % 2), texto: p => p.va.map(i => p.orden.split('|')[i]).join(' · '),
    ayuda: 'Toca un trozo para subrayarlo; otro toque lo suelta.',
    escena: (p, T) => `<article class="hj-hoja hj-orden"><p>${p.orden.split('|').map((t, i) => (i % 2 ? T(i, t) : esc(t))).join('')}</p></article>${completo(p.docs || p.doc)}` });
  // EXCEPTO: cada opción busca su párrafo; la que no lo encuentra va a «no está».
  hilos('sella-parrafo', {
    destinos: p => p.doc.paras.length + 1, rot: (p, i) => (i === p.doc.paras.length ? 'no está' : `párrafo ${i + 1}`),
    escena: p => hoja(p, { parr: n => ({ attr: `data-t="${n - 1}" tabindex="0" role="button"` }) }) + `<p class="hj-no" data-t="${p.doc.paras.length}" tabindex="0" role="button">No está en el texto</p>`,
    ayuda: 'Tira un hilo desde cada opción hasta el párrafo que la prueba, o hasta «No está en el texto».',
  });
  zonas('dentro-fuera', {
    varias: true, rot: (p, i) => p.rot[i],
    escena: p => `<div class="hj-marco"><small>${esc(p.rot[0])}</small>${hoja(p, { nums: [p.p], cab: '' })}${zona(0, 'sí está aquí')}</div><div class="hj-dos"><div><small>${esc(p.rot[1])}</small>${zona(1)}</div><div><small>${esc(p.rot[2])}</small>${zona(2)}</div></div>${completo(p.docs || p.doc)}`,
  });
  zonas('dice-deduce', {
    varias: true, rot: (p, i) => p.rot[i],
    escena: p => `${hoja(p, { nums: p.nums })}<div class="hj-escalera">${p.rot.map((t, i) => `<div class="e${i}"><small>${esc(t)}</small>${zona(i)}</div>`).join('')}</div>${completo(p.docs || p.doc)}`,
  });
  // Cada opción falsa cae cuando se ata a la oración que la desmiente; queda en pie la respuesta.
  hilos('descarta-prueba', {
    destinos: p => p.nums.reduce((n, k) => n + oraciones(p, k).length, 0), rot: (p, i) => `«${p.nums.flatMap(n => oraciones(p, n))[i].split(' ').slice(0, 7).join(' ')}…»`,
    escena: p => `${hoja(p, { nums: p.nums, trozo: (n, i, t) => `<span class="hj-t2" data-t="${HOJA.indice(p, n, i)}" tabindex="0" role="button">${fmt(t)}</span>` })}<p class="hj-queda"><small>${esc(p.pregunta)}</small><span>${esc(p.queda)}</span></p>`,
    ayuda: 'Tira un hilo desde cada opción falsa hasta la oración que la desmiente.',
    final: root => root.querySelector('.hj-queda').classList.add('on'),
  });
  XG.conPerillas('reparte-tiempo', {
    campos: p => [{ k: 'l', et: 'leer', min: 0, max: 12, ini: 1, lee: v => `${v} min` }, { k: 'q', et: 'responder', min: 0, max: 18, ini: 4, lee: v => `${v} min` }],
    listo: s => s.l !== 1 || s.q !== 4, ok: (s, p) => s.l >= p.leer && s.q >= p.resp && s.l + s.q <= p.total - p.rep,
    sol: p => ({ l: p.leer, q: p.total - p.rep - p.leer }), texto: p => `leer ${p.leer}, responder ${p.total - p.rep - p.leer} y repasar ${p.rep} (minutos)`, alto: 150, ms: 1500,
    quieta: p => XPK.r(24, 60, 292, 44, 'fn', 8) + XPK.t(170, 40, `${p.total} minutos`, 's ta') + Array.from({ length: p.total + 1 }, (_, k) => XPK.l(24 + 292 * k / p.total, 108, 24 + 292 * k / p.total, k % 5 ? 113 : 118, 'lm') + (k % 5 ? '' : XPK.t(24 + 292 * k / p.total, 134, k, 's tm'))).join(''),
    cuadro(s, p, f) {
      const X = m => 24 + 292 * Math.min(p.total * 1.06, m) / p.total, t = f * p.total, tr = (a, b, cls, et) => (t > a && b > a ? XPK.r(X(a), 60, X(Math.min(b, t)) - X(a), 44, cls, 6) + (t >= b && X(b) - X(a) > 46 ? XPK.t((X(a) + X(b)) / 2, 87, et, 's') : '') : '');
      return GAMES['reparte-tiempo'].quieta(p) + tr(0, s.l, 'fa', 'leer') + tr(s.l, s.l + s.q, 'fg', 'responder') + tr(s.l + s.q, p.total, 'fA', 'repasar') + (s.l + s.q > p.total && f === 1 ? XPK.t(316, 50, 'no cabe', 's ta', 'end') : '');
    },
    aviso: (s, p) => (s.l + s.q > p.total - p.rep ? `Minutos que sobran para repasar: ${Math.max(0, p.total - s.l - s.q)}. No alcanza para volver a las marcadas.` : s.l < p.leer ? 'Con tan poca lectura tocaría releer en cada pregunta.' : 'A las preguntas les falta tiempo: se responderían sin volver al texto.'),
    bien: (s, p) => `Quedan ${p.total - s.l - s.q} min para volver a las marcadas.`,
  });
  ordena('ruta-preguntas', { tiras: p => p.tiras });
}
;
//#archivo js/games/lectura-tipos-escena.js
// Ejercicios de lectura sobre la hoja · mundo 2, «Tipos de texto y géneros» (spec 2026-11-24-lectura-explora). Van por datos.
{
  const { esc, fmt, hoja, completo, zona, zonas, toca, hilos, ordena, pinta, oraciones } = HOJA;
  const lineas = (p, T) => `<article class="hj-hoja hj-lineas">${p.lineas.map((t, i) => T(i, t)).join('')}</article>`;
  const cajas = p => `<div class="hj-dos alto">${p.rot.map((t, i) => `<div><small>${esc(t)}</small>${zona(i, '', '', t)}</div>`).join('')}</div>`;
  const doc = p => (p.doc?.paras ? completo(p.docs || p.doc) : '');

  // Marcadores de colores: cada oración se pinta con lo que hace o con quién habla.
  for (const n of ['pinta-tipos', 'pinta-voces', 'pinta-preguntas']) pinta(n, { escena: (p, T) => lineas(p, T) + doc(p) });

  // La pista se ata a la oración que la tiene.
  const atada = p => `<article class="hj-hoja hj-lineas">${p.lineas.map((t, i) => `<p class="hj-linea" data-t="${i}" tabindex="0" role="button">${fmt(t)}</p>`).join('')}</article>${doc(p)}`;
  const corta = t => (t.length > 46 ? `«${t.split(' ').slice(0, 6).join(' ')}…»` : `«${t}»`);
  hilos('pista-tipo', { destinos: p => p.lineas.length, rot: (p, i) => corta(p.lineas[i]), escena: atada, ayuda: 'Tira un hilo desde cada pista hasta la oración donde está.' });
  hilos('pieza-argumento', { destinos: p => p.lineas.length, rot: (p, i) => corta(p.lineas[i]), escena: atada, ayuda: 'Tira un hilo desde cada pieza hasta la oración que cumple ese papel.' });

  // La misma idea, escrita con otro propósito.
  zonas('cambia-tipo', {
    rot: (p, i) => p.rot[i],
    escena: p => `<p class="hj-apuesta"><small>${esc(p.de)}</small>${esc(p.antes)}</p><p class="hj-frase">${esc(p.frase).replace(/\[(\d)\]/g, (_, i) => zona(+i, p.rot[+i], 'en-linea'))}</p>`,
    ayuda: 'Llena los huecos de la oración nueva. Sobran fichas.',
  });
  zonas('todo-o-parte', { varias: true, rot: (p, i) => p.rot[i], escena: p => cajas(p) + doc(p) });
  zonas('genero-o-cita', { varias: true, rot: (p, i) => p.rot[i], escena: p => cajas(p) + doc(p) });
  ordena('pasos-del-proceso', { tiras: p => p.tiras, cabeza: p => `<p class="hj-apuesta"><small>${esc(p.que)}</small>${esc(p.de)}</p>${HOJA.dibujo(p)}` });

  // Signos y referentes: el hilo llega al lugar exacto del texto. `texto` va en trozos con «|»; los impares se pueden tocar.
  const trozos = p => p.texto.split('|');
  const pieza = p => `<article class="hj-hoja"><p class="hj-frase corta">${trozos(p).map((t, i) => (i % 2 ? `<span class="hj-t2" data-t="${(i - 1) / 2}" tabindex="0" role="button">${esc(t)}</span>` : esc(t))).join('')}</p></article>${doc(p)}`;
  const rotPieza = (p, i) => `«${trozos(p)[2 * i + 1].trim()}»`, cuantas = p => (trozos(p).length - 1) / 2;
  hilos('signo-oficio', { destinos: cuantas, rot: rotPieza, escena: pieza, ayuda: 'Tira un hilo desde cada oficio hasta el signo que lo hace.' });
  hilos('tira-referente', { destinos: cuantas, rot: rotPieza, escena: pieza, ayuda: 'Tira un hilo desde cada palabra hasta aquello a lo que apunta.' });

  // La vida que se cuenta: antes, el momento del cambio y después.
  zonas('linea-vida', {
    varias: true, rot: (p, i) => p.rot[i],
    escena: p => `<div class="hj-vida">${p.rot.map((t, i) => `<div><i></i><small>${esc(t)}</small>${zona(i, '', '', t)}</div>`).join('')}</div>${doc(p)}`,
    ayuda: 'Lleva cada ficha a su lugar de la línea.',
  });
  const suya = (p, T) => hoja(p, { nums: p.nums, trozo: (k, i, t) => T(`${k}.${i}`, t) });
  toca('subraya-rasgo', { modo: 'subraya', claves: p => p.nums.flatMap(n => oraciones(p, n).map((_, i) => `${n}.${i}`)), texto: p => p.va.map(k => { const [n, i] = k.split('.'); return `«${oraciones(p, +n)[+i]}»`; }).join(' · '), escena: (p, T) => suya(p, T) + doc(p) });
}
;
//#archivo js/games/lectura-explicita-escena.js
// Ejercicios de lectura sobre la hoja · mundo 3, «Información explícita» (spec 2026-11-24-lectura-explora). Van por datos.
{
  const { esc, completo, zona, zonas, regla } = HOJA;
  // Paráfrasis: la perilla recorre palabras que miden hasta que la oración dice lo mismo que el texto.
  regla('ajusta-alcance', { tras: p => completo(p.docs || p.doc, p.luz) });
  // La palabra tachada se cambia por otra que dice lo mismo en esa oración.
  zonas('cambia-palabra', {
    rot: (p, i) => `«${p.frases[i][2]}»`,
    escena: p => `<div class="hj-pares">${p.frases.map(([n, a, w, b], i) => `<p><small>párrafo ${n}</small>${esc(a)}<s>${esc(w)}</s> ${zona(i, '¿…?', 'en-linea', `en vez de ${w}`)}${esc(b)}</p>`).join('')}</div>${completo(p.docs || p.doc)}`,
    ayuda: 'Pon cada ficha en vez de la palabra tachada.',
  });
}
;
//#archivo js/games/lectura-argumento-escena.js
// Ejercicios de lectura sobre la hoja · balanza de una tesis (spec 2026-11-24-lectura-explora). Va por datos.
{
  const { esc, completo, zona, zonas } = HOJA;
  // La tesis está en el fiel: lo que se pone a cada lado solo pesa por cuánto hay (no dice si va bien).
  zonas('balanza-tesis', {
    varias: true, rot: (p, i) => ['la apoya', 'la debilita', 'no pesa'][i],
    escena: p => `<div class="hj-balanza"><p class="hj-tesis"><small>la tesis</small>${esc(p.tesis)}</p><div class="hj-brazo"></div><div class="hj-platos"><div><small>la apoya</small>${zona(0, '', '', 'la apoya')}</div><div><small>la debilita</small>${zona(1, '', '', 'la debilita')}</div></div></div><div class="hj-suelo"><small>no pesa</small>${zona(2, '', '', 'no pesa')}</div>${p.doc?.paras ? completo(p.docs || p.doc) : ''}`,
    vivo(root, p, s) { const n = z => s.en.filter(x => x === z).length; root.querySelector('.hj-balanza').style.setProperty('--g', Math.max(-2, Math.min(2, n(1) - n(0)))); },
    ayuda: 'Supón que cada dato es cierto y llévalo a su plato.',
  });
}
;
//#archivo js/games/icf-palabras-escena.js
// Preicfes · Inglés · mundo «Everyday Words» (spec 2026-12-01-preicfes-en-palabras): comida y compras, cuerpo y salud, ropa y
// clima, pueblo, viaje y ratos libres. Se arrastra, se toca o se mueve una escena dibujada; los rótulos van en español y lo
// que se lee, en inglés. Ninguna escena dice la respuesta mientras se responde. Va después de hoja-kit.js y conteo-escena.js.
//   ew-canasta  { items: [[dibujo, nombre]], meta: [cuántos de cada uno], mira }        c [cantidad por producto]
//   ew-precios  { productos: [[dibujo, nombre]], fichas, va, mira }                      (HOJA.zonas)
//   ew-pedido, ew-nevera, ew-maleta, ew-atiende  { lugares: [[dibujo, rótulo]], fichas, pics, va, mira }   (HOJA.zonas varias)
//   ew-frase    { globos: [{ es, huecos: [índices], fin }], fichas, va, mira }           (HOJA.zonas)
//   ew-silueta, ew-duele  { puntos: [parte], fichas, va, mira }                          (HOJA.zonas sobre la figura)
//   ew-viste    { puntos: [lugar del cuerpo], fichas, pics, va, mira }                   (HOJA.zonas sobre la figura)
//   ew-letreros { n, fichas, va, mira }                                                  (HOJA.zonas)
//   ew-tiquete  { campos: [rótulo], fichas, va, mira }                                   (HOJA.zonas)
//   ew-agenda   { momentos: [rótulo], fichas, pics, va, mira }                           (HOJA.zonas)
//   ew-oficios  { destinos: [[dibujo, nombre]], tarjetas, va, mira }                     (HOJA.hilos)
//   ew-pastillas { inicio, cada, meta: [b, c] }     v { a, b }   horas de las otras dos tomas
//   ew-muneco    { meta: { i, d, r } }              v { i, d, r } brazo izquierdo, brazo derecho, rodilla izquierda
//   ew-clima     { frase, meta: { t, c } }          v { t, c }    temperatura y cielo
//   ew-pinta     { prendas: [[dibujo, nombre]], meta: [color], mira }                    c [color por prenda, −1 sin pintar]
//   ew-mapa      { meta: { x, y } }                 v { x, y }    la esquina donde queda el lugar
const EW = (() => {
  const { esc, completo, zona, zonas, hilos, prende } = HOJA;

  // ------------------------------------------------------------------------------------------------- dibujos de 48 × 48
  const P = (d, cls = '') => `<path class="${cls}" d="${d}"/>`;
  const C = (x, y, r, cls = '') => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"/>`;
  const DIB = {
    apple: P('M24 15c9-6 18 1 16 12-2 10-9 17-16 14-7 3-14-4-16-14-2-11 7-18 16-12z', 'ew-rojo') + P('M24 15q0-6 4-9') + P('M27 9q7-3 9 1-5 4-9-1z', 'ew-verde'),
    banana: P('M9 14q3 24 28 25 5-1 4-5-19-1-25-21-3-4-7 1z', 'ew-amarillo'),
    milk: P('M19 6h10v6l4 6v24H15V18l4-6z', 'ew-blanco') + P('M15 24h18M15 33h18'),
    eggs: P('M14 18c5 0 8 8 8 13a8 8 0 0 1-16 0c0-5 3-13 8-13z', 'ew-crema') + P('M32 11c6 0 10 9 10 15a10 10 0 0 1-20 0c0-6 4-15 10-15z', 'ew-crema'),
    rice: P('M14 12h20l-4 6q12 12 8 22-14 5-28 0-4-10 8-22z', 'ew-crema') + P('M20 28l2 3M28 27l-1 3M24 33l2 3'),
    potato: P('M10 28q-2-13 13-15 17-3 18 11 0 13-17 14-13 1-14-10z', 'ew-cafe') + C(18, 24, 1.2) + C(29, 20, 1.2) + C(31, 30, 1.2),
    bread: P('M6 26q0-12 18-12t18 12q0 5-4 6v7H10v-7q-4-1-4-6z', 'ew-cafe') + P('M18 17l-3 8M27 17l-3 8M36 19l-3 7'),
    tomato: C(24, 28, 15, 'ew-rojo') + P('M24 13l-6-5 6 2 3-5 1 6 6-1-6 5z', 'ew-verde'),
    soup: P('M6 24h36q-2 17-18 17T6 24z', 'ew-amarillo') + P('M16 18q-4-4 0-8M25 18q-4-4 0-8M34 18q-4-4 0-8'),
    juice: P('M13 14h22l-4 28H17z', 'ew-blanco') + P('M15 23h18l-3 19H18z', 'ew-naranja') + P('M28 23l6-17h6'),
    fish: P('M6 24q10-14 26-6l10-8v28l-10-8Q16 38 6 24z', 'ew-azul') + C(14, 21, 1.6),
    coffee: P('M10 20h24v10q0 11-12 11T10 30z', 'ew-cafe') + P('M34 23q9 0 7 6t-8 5M17 15q-3-4 0-8M26 15q-3-4 0-8'),
    salad: P('M6 26h36q-3 15-18 15T6 26z', 'ew-blanco') + P('M10 26q0-11 10-8 2-9 11-5 9 2 7 13z', 'ew-verde'),
    onion: P('M24 12q18 8 14 20-3 9-14 9t-14-9q-4-12 14-20z', 'ew-morado') + P('M24 12V5M19 17q-8 12 0 23M29 17q8 12 0 23'),
    tshirt: P('M16 8l-12 8 5 8 5-3v21h20V21l5 3 5-8-12-8q-3 4-8 4t-8-4z', 'ew-fill'),
    shorts: P('M12 10h24l4 24H27l-3-14-3 14H8z', 'ew-fill'),
    sandals: P('M8 30q-1-16 8-16t8 16q0 10-8 10t-8-10zM26 24q-1-16 8-16t8 16q0 10-8 10t-8-10z', 'ew-fill') + P('M10 24l6-5 6 5M28 18l6-5 6 5'),
    cap: P('M8 30q0-18 16-18t16 18z', 'ew-fill') + P('M8 30h36q2 6-8 6H8z', 'ew-fill') + C(24, 11, 2),
    sweater: P('M17 8L7 14 3 36l8 2 3-13v17h20V25l3 13 8-2-4-22-10-6q-3 4-7 4t-7-4z', 'ew-fill') + P('M14 37h20'),
    jacket: P('M17 7L7 13 4 37l8 2 2-14v17h20V25l2 14 8-2-3-24-10-6-7 7z', 'ew-fill') + P('M24 14v28M18 28h2M28 28h2'),
    coat: P('M18 5L9 10 5 36l7 2 2-14-2 20h24l-2-20 2 14 7-2-4-26-9-5-6 7z', 'ew-fill') + P('M24 12v32M18 22h1M18 30h1'),
    dress: P('M18 6h12l-2 11 12 25H8l12-25z', 'ew-fill') + P('M20 17h8'),
    raincoat: P('M16 12q0-9 8-9t8 9l8 5 4 19-7 2-2-14 2 20H11l2-20-2 14-7-2 4-19z', 'ew-fill') + P('M24 16v28M18 12q6 6 12 0'),
    boots: P('M8 8h11v22l9 4q3 2 2 8H8zM26 8h10v20l8 4q3 2 2 6H34', 'ew-fill'),
    socks: P('M10 6h11v22l-8 12q-6 4-9-2t6-12zM27 6h11v22l-8 12q-6 4-9-2t6-12z', 'ew-fill') + P('M10 12h11M27 12h11'),
    trousers: P('M14 6h20l4 36H27l-3-26-3 26H10z', 'ew-fill') + P('M14 12h20'),
    shirt: P('M17 7L7 13 4 28l8 2 2-9v21h20V21l2 9 8-2-3-15-10-6-7 6z', 'ew-fill') + P('M17 7l7 6 7-6M24 13v29'),
    shoes: P('M4 22h10q6 8 18 10 5 2 4 8H4zM22 10h8q5 7 14 8 3 2 2 7H33', 'ew-fill'),
    umbrella: P('M5 25q2-18 19-19 17 1 19 19-5-5-10 0-4-5-9 0-5-5-9 0-5-5-10 0z', 'ew-fill') + P('M24 24v14q0 5-6 4'),
    football: C(24, 24, 17, 'ew-blanco') + P('M24 15l9 7-3 10H18l-3-10zM24 7v8M33 22l8-2M30 32l5 7M18 32l-5 7M15 22l-8-2'),
    book: P('M24 12q-8-6-19-3v28q11-3 19 3 8-6 19-3V9q-11-3-19 3z', 'ew-blanco') + P('M24 12v28M10 17h9M10 24h9M29 17h9M29 24h9'),
    cinema: P('M6 10h36v22H6z', 'ew-azul') + P('M20 15l11 6-11 6zM10 42h8v-4h-8zM30 42h8v-4h-8z'),
    bike: C(12, 32, 9) + C(36, 32, 9) + P('M12 32l8-14h12l4 14M20 18l6 14h10M18 13h6M32 18l-2-7h6'),
    guitar: P('M19 25q-8-2-12 5t2 12q7 5 13-1t3-10l16-18-4-5z', 'ew-cafe') + C(17, 33, 3.5) + P('M37 8l6 5'),
    tray: P('M4 30h40l-4 8H8z', 'ew-azul') + P('M16 30V16h8v14M30 30q0-10 7-10v10'),
    books: P('M8 10h9v32H8z', 'ew-rojo') + P('M17 16h9v26h-9z', 'ew-verde') + P('M28 14l9-2 7 29-9 2z', 'ew-azul'),
    tractor: C(14, 34, 9) + C(37, 37, 6) + P('M12 25V10h15l4 15h12v8M23 34h8M36 25V15', 'ew-verde'),
    bus: P('M5 12h38v24H5z', 'ew-amarillo') + P('M9 17h8v8H9zM20 17h8v8h-8zM31 17h8v8h-8z') + C(13, 38, 4) + C(35, 38, 4),
    pan: P('M5 22h28v10q0 6-14 6T5 32z', 'ew-azul') + P('M33 25h12M12 17q-3-4 0-8M24 17q-3-4 0-8'),
    fridge: P('M13 4h22v40H13z', 'ew-blanco') + P('M13 18h22M18 9v5M18 23v9'),
    cupboard: P('M7 6h34v36H7z', 'ew-cafe') + P('M24 6v36M7 20h34M19 12v3M29 12v3M19 30v3M29 30v3'),
    table: P('M5 16h38v6H5z', 'ew-cafe') + P('M10 22v20M38 22v20'),
    suitcase: P('M7 16h34v26H7z', 'ew-azul') + P('M17 16v-7h14v7M15 16v26M33 16v26'),
    house: P('M5 23L24 7l19 16M10 20v22h28V20', 'ew-blanco') + P('M20 42V29h8v13'),
    tray2: P('M4 28h40l-3 10H7z', 'ew-cafe') + P('M8 33h32'),
    doctor: C(24, 13, 8) + P('M10 44V31q0-9 14-9t14 9v13', 'ew-blanco') + P('M20 23v9a6 6 0 0 0 12 0v-3M24 36v6M21 39h6'),
    dentist: P('M14 9q5-4 10 0 5-4 10 0 7 7 1 18l-3 15q-4 4-5-4l-3-8-3 8q-1 8-5 4l-3-15Q7 16 14 9z', 'ew-blanco'),
    pharmacist: P('M8 8h32v34H8z', 'ew-blanco') + P('M20 15h8v7h7v8h-7v7h-8v-7h-7v-8h7z', 'ew-verde'),
  };
  const pic = (k, cls = '') => `<svg class="ew-pic ${cls}" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${DIB[k] || ''}</svg>`;
  // Ficha con dibujo y su nombre en español (lo que se lee en inglés está en el texto o en el enunciado).
  const cara = (p, k) => `${pic(p.pics[k][0], p.pics[k][1] || '')}<small>${esc(p.fichas[k])}</small>`;
  const doc = p => (p.doc?.paras ? completo(p.docs || p.doc, p.luz) : '');

  // ------------------------------------------------------------------------------------------------- productos y precios
  zonas('ew-precios', {
    rot: (p, i) => p.productos[i][1],
    escena: p => `<div class="ew-estante">${p.productos.map(([k, n], i) => `<section>${pic(k)}<small>${esc(n)}</small>${zona(i, 'precio', '', `precio de: ${n}`)}</section>`).join('')}</div>${doc(p)}`,
    ayuda: 'Lleva cada precio a su producto. Sobra uno.',
  });
  // Varias fichas en cada lugar dibujado: la bandeja, la nevera, la maleta, el consultorio.
  const lugares = (nombre, ayuda, fichas = true) => zonas(nombre, {
    varias: true, rot: (p, i) => p.lugares[i][1], ...(fichas ? { cara } : {}),
    escena: p => `<div class="ew-lugares n${p.lugares.length}">${p.lugares.map(([k, t], i) => `<section>${pic(k)}<small>${esc(t)}</small>${zona(i, '', '', t)}</section>`).join('')}</div>${doc(p)}`,
    ayuda,
  });
  lugares('ew-pedido', 'Sirve en cada bandeja lo que pidió esa persona. Algo se queda sin servir.');
  lugares('ew-nevera', 'Guarda cada cosa donde dice el texto.');
  lugares('ew-maleta', 'Pon cada prenda en la maleta o déjala en casa, según el texto.');
  lugares('ew-atiende', 'Lleva a cada paciente donde lo atienden.', false);

  zonas('ew-frase', {
    rot: (p, i) => `pedazo ${i + 1}`,
    escena: p => `${p.globos.map((g, n) => `<div class="ew-globo${n % 2 ? ' der' : ''}"><small>Quieres decir: ${esc(g.es)}</small><p>${g.huecos.map(i => zona(i, `${i + 1}`, 'en-linea', `pedazo ${i + 1}`)).join(' ')} <b>${esc(g.fin)}</b></p></div>`).join('')}${doc(p)}`,
    ayuda: 'Arma cada frase en orden. Sobran fichas.',
  });

  // ------------------------------------------------------------------------------------------------- sobre una figura
  // Los puntos del muñeco (en un lienzo de 340 × 300) y de qué lado va su casilla.
  const PUNTO = {
    head: [170, 34, 'cabeza'], mouth: [170, 52, 'boca'], shoulder: [200, 82, 'hombro'], stomach: [170, 132, 'estómago'], hand: [111, 164, 'mano'],
    knee: [188, 216, 'rodilla'], foot: [150, 272, 'pie'], ear: [194, 40, 'oreja'], neck: [170, 68, 'cuello'], arm: [214, 118, 'brazo'],
    top: [170, 112, 'pecho'], legs: [170, 205, 'piernas'], feet: [170, 270, 'pies'], hair: [170, 24, 'cabeza'],
  };
  const MUNECO = () => `<circle cx="170" cy="40" r="26"/><circle class="ew-ojo" cx="161" cy="36" r="2.4"/><circle class="ew-ojo" cx="179" cy="36" r="2.4"/><path d="M161 52q9 7 18 0M170 66v14M140 82h60l-6 84h-48zM140 82l-18 42-12 42M200 82l18 42 12 42M154 166l-4 52-2 54h-14M186 166l4 52 2 54h14"/>`;
  // Cada casilla va a un lado del muñeco, a la altura de su punto, con una línea que las une.
  function figura(p, rotulo) {
    const orden = p.puntos.map((k, i) => [i, PUNTO[k]]).sort((a, b) => a[1][1] - b[1][1]);
    const sitios = orden.map(([i, [x, y]], n) => ({ i, x, y, lado: n % 2 }));
    for (const lado of [0, 1]) {
      const l = sitios.filter(s => s.lado === lado), paso = 280 / l.length;
      l.forEach((s, n) => { s.cy = 10 + paso * n + paso / 2; });
    }
    const lineas = sitios.map(s => `<path class="ew-guia" d="M${s.lado ? 238 : 102} ${s.cy.toFixed(1)}L${s.x} ${s.y}"/><circle class="ew-punto" cx="${s.x}" cy="${s.y}" r="4.5"/>`).join('');
    return `<div class="ew-figura"><svg viewBox="0 0 340 300" aria-hidden="true"><g class="ew-muneco">${MUNECO()}</g>${lineas}</svg>${sitios.map(s => `<div class="ew-sitio ${s.lado ? 'der' : 'izq'}" style="top:${(s.cy / 3).toFixed(2)}%">${zona(s.i, rotulo(p, s.i), '', `punto: ${PUNTO[p.puntos[s.i]][2]}`)}</div>`).join('')}</div>`;
  }
  const parte = (p, i) => PUNTO[p.puntos[i]][2];
  zonas('ew-silueta', { rot: parte, escena: p => figura(p, () => '?') + doc(p), ayuda: 'Lleva cada palabra al punto del cuerpo que nombra. Sobra una.' });
  zonas('ew-duele', { rot: parte, escena: p => figura(p, () => '?') + doc(p), ayuda: 'Lleva cada nombre a la parte que le duele a esa persona. Sobran puntos.' });
  zonas('ew-viste', { rot: parte, cara, escena: p => figura(p, parte) + doc(p), ayuda: 'Viste a Elena: una prenda en cada lugar. Sobran prendas.' });

  // ------------------------------------------------------------------------------------------------- calle, tiquete y agenda
  const EDIFICIO = n => `<svg class="ew-edif" viewBox="0 0 64 70" aria-hidden="true"><path class="ew-blanco" d="M6 ${18 + (n % 2) * 6}h52V68H6z"/><path d="M2 68h60M14 ${30 + (n % 2) * 4}h10v10H14zM40 ${30 + (n % 2) * 4}h10v10H40zM26 68V52h12v16"/></svg>`;
  zonas('ew-letreros', {
    rot: (p, i) => `edificio ${i + 1}`,
    escena: p => `<div class="ew-calle">${Array.from({ length: p.n }, (_, i) => `<section>${zona(i, 'letrero', '', `letrero del edificio ${i + 1}`)}${EDIFICIO(i)}<small>${i + 1}</small></section>`).join('')}</div><p class="ew-pie">Green Street · el edificio 1 es el de la izquierda</p>${doc(p)}`,
    ayuda: 'Ponle letrero a cada edificio. Sobra uno.',
  });
  zonas('ew-tiquete', {
    rot: (p, i) => p.campos[i],
    escena: p => `<div class="ew-tiquete"><header>${pic('bus')}<b>Bus ticket</b></header>${p.campos.map((c, i) => `<div><span>${esc(c)}</span>${zona(i, '…', '', c)}</div>`).join('')}</div>${doc(p)}`,
    ayuda: 'Llena el tiquete con los datos del texto. Sobran fichas.',
  });
  zonas('ew-agenda', {
    rot: (p, i) => p.momentos[i], cara,
    escena: p => `<div class="ew-agenda">${p.momentos.map((m, i) => `<div><span>${esc(m)}</span>${zona(i, '…', '', m)}</div>`).join('')}</div>${doc(p)}`,
    ayuda: 'Pon cada actividad en su momento. Sobra una.',
  });
  hilos('ew-oficios', {
    destinos: p => p.destinos.length, rot: (p, i) => p.destinos[i][1],
    escena: p => `<div class="ew-objetos">${p.destinos.map(([k, n], i) => `<div class="ew-objeto" data-t="${i}" tabindex="0" role="button" aria-label="${esc(n)}">${pic(k)}<span>${esc(n)}</span></div>`).join('')}</div>${doc(p)}`,
    ayuda: 'Tira un hilo desde cada oración hasta la cosa con la que trabaja esa persona.',
  });

  // ------------------------------------------------------------------------------------------------- la canasta
  const MAX = 6;
  XG.juego('ew-canasta', {
    ini: p => ({ c: p.items.map(() => 0) }), listo: s => s.c.some(n => n > 0),
    ok: (s, p) => s.c.join() === p.meta.join(), sol: p => ({ c: [...p.meta] }),
    texto: p => p.items.map(([, n], i) => (p.meta[i] ? `${n}: ${p.meta[i]}` : '')).filter(Boolean).join(' · '),
    monta(stage, p, ui) {
      stage.innerHTML = `<div class="hj ew-super"><div class="hj-esc"><div class="ew-repisa">${p.items.map(([k, n], i) => `<button type="button" class="ew-prod" data-i="${i}" aria-label="Echar ${esc(n)}">${pic(k)}<small>${esc(n)}</small></button>`).join('')}</div><div class="ew-canasta"><b>Tu canasta</b><div></div></div>${doc(p)}</div></div>`;
      const root = stage.firstChild, cesta = root.querySelector('.ew-canasta > div');
      const pinta = () => {
        cesta.innerHTML = p.items.map(([k, n], i) => (ui.s.c[i] ? `<button type="button" class="ew-lleva" data-s="${i}" aria-label="Sacar uno: ${esc(n)}, hay ${ui.s.c[i]}">${pic(k)}<span>${esc(n)}</span><i>× ${ui.s.c[i]}</i></button>` : '')).join('') || '<em>vacía</em>';
      };
      const pon = (i, d) => { const c = [...ui.s.c]; c[i] = Math.max(0, Math.min(MAX, c[i] + d)); if (c[i] === ui.s.c[i]) return XS.nope(); ui.set({ c }); XS.pop(); pinta(); };
      root.addEventListener('click', e => {
        if (ui.locked) return;
        const a = e.target.closest('[data-i]'), s = e.target.closest('[data-s]');
        if (a) pon(+a.dataset.i, 1); else if (s) pon(+s.dataset.s, -1);
      });
      pinta(); ui.nota('Toca un producto para echar uno. Tócalo en la canasta para sacar uno.');
      return ok => {
        const marca = () => root.querySelectorAll('[data-i]').forEach((b, i) => { b.classList.remove('hj-bien', 'hj-mal'); if (ui.s.c[i] || p.meta[i]) b.classList.add(ui.s.c[i] === p.meta[i] ? 'hj-bien' : 'hj-mal'); });
        marca();
        if (ok) { XS.merge(); return ui.nota(p.bien); }
        XS.nope();
        ui.nota(p.mira[ui.s.c.findIndex((n, i) => n !== p.meta[i])] || '', true);
        ui.espera(2400, () => { ui.muestra({ c: [...p.meta] }); pinta(); marca(); ui.nota(p.bien); });
      };
    },
  });

  // ------------------------------------------------------------------------------------------------- pintar la ropa
  const COLOR = { red: 'rojo', blue: 'azul', green: 'verde', yellow: 'amarillo', black: 'negro', white: 'blanco', brown: 'café', grey: 'gris', pink: 'rosado' };
  const TINTAS = Object.keys(COLOR);
  XG.juego('ew-pinta', {
    ini: p => ({ c: p.prendas.map(() => -1) }), listo: s => s.c.every(x => x >= 0),
    ok: (s, p) => s.c.every((x, i) => x === TINTAS.indexOf(p.meta[i])), sol: p => ({ c: p.meta.map(m => TINTAS.indexOf(m)) }),
    texto: p => p.prendas.map(([, n], i) => `${n}: ${COLOR[p.meta[i]]}`).join(' · '),
    monta(stage, p, ui) {
      stage.innerHTML = `<div class="hj ew-ropero"><div class="hj-esc"><div class="ew-prendas">${p.prendas.map(([, n], i) => `<button type="button" class="ew-prenda" data-drop="${i}" data-g="${i}"></button>`).join('')}</div><div class="ew-tarros" role="group" aria-label="colores">${TINTAS.map((t, k) => `<button type="button" class="ew-tarro ew-t-${t}" data-f="${k}" aria-label="${COLOR[t]}" aria-pressed="false"><i></i></button>`).join('')}</div>${doc(p)}</div></div>`;
      const root = stage.firstChild;
      let tinta = -1;
      const pinta = () => {
        p.prendas.forEach(([k, n], i) => {
          const el = root.querySelector(`[data-g="${i}"]`), c = ui.s.c[i];
          el.innerHTML = `${pic(k, c >= 0 ? `ew-t-${TINTAS[c]}` : '')}<small>${esc(n)}</small>`;
          el.setAttribute('aria-label', `${n}: ${c >= 0 ? COLOR[TINTAS[c]] : 'sin pintar'}`);
        });
        root.querySelectorAll('[data-f]').forEach((b, k) => { b.classList.toggle('hj-sel', k === tinta); b.setAttribute('aria-pressed', k === tinta); });
      };
      const pon = (i, k) => { if (k < 0) return XS.nope(); const c = [...ui.s.c]; c[i] = k; ui.set({ c }); XS.pop(); pinta(); };
      XG.arrastra(ui, root, '[data-f]', { onDrop: (el, z) => { tinta = +el.dataset.f; pon(+z.dataset.drop, tinta); }, onTap: el => { tinta = +el.dataset.f; XS.tick(tinta); pinta(); } });
      root.addEventListener('click', e => { if (ui.locked || root.dataset.dragged) return; const g = e.target.closest('[data-g]'); if (g) pon(+g.dataset.g, tinta); });
      pinta(); ui.nota('Toca un color y después la prenda, o arrastra el color hasta ella.');
      return ok => {
        const bien = i => ui.s.c[i] === TINTAS.indexOf(p.meta[i]);
        const marca = () => root.querySelectorAll('[data-g]').forEach((el, i) => { el.classList.remove('hj-bien', 'hj-mal'); el.classList.add(bien(i) ? 'hj-bien' : 'hj-mal'); });
        marca(); prende(root);
        if (ok) { XS.merge(); return ui.nota(p.bien); }
        XS.nope();
        ui.nota(p.mira[p.meta.findIndex((_, i) => !bien(i))] || '', true);
        ui.espera(2400, () => { ui.muestra({ c: p.meta.map(m => TINTAS.indexOf(m)) }); pinta(); marca(); ui.nota(p.bien); });
      };
    },
  });

  // ------------------------------------------------------------------------------------------------- las tomas del día
  const horas = h => `${h}:00`;
  XG.figura('ew-pastillas', {
    ini: () => ({ a: 0, b: 0 }), alto: () => 224, ms: 1000, pie: 'Mueve las dos pastillas a sus horas.',
    manijas: () => [{ k: 'a', min: 0, max: 23, paso: 1, et: 'segunda toma (hora)' }, { k: 'b', min: 0, max: 23, paso: 1, et: 'tercera toma (hora)' }],
    ok: (v, p) => [v.a, v.b].sort((x, y) => x - y).join() === p.meta.join(), sol: p => ({ a: p.meta[0], b: p.meta[1] }),
    texto: p => `Las tomas: ${[p.inicio, ...p.meta].map(horas).join(' · ')}`,
    dib(v, K, p, f) {
      const X = h => 20 + h / 24 * 300;
      let s = K.r(X(0), 54, 300, 14, 'fc', 7);
      for (let h = 0; h <= 24; h += 6) s += K.l(X(h), 50, X(h), 72, 'lm') + K.t(X(h), 90, h, 's tm');
      const toma = (h, y, cls, et) => K.l(X(h), y + 8, X(h), 54, 'lm') + K.c(X(h), y, 9, cls) + K.t(X(h), y + 4, et, 's');
      s += toma(p.inicio, 36, 'fo', '1') + toma(v.a, 20, 'fa', '2') + toma(v.b, 36, 'fg', '3');
      s += K.t(170, 108, `1: ${horas(p.inicio)}   2: ${horas(v.a)}   3: ${horas(v.b)}`, 's ta');
      const bien = [v.a, v.b].sort((x, y) => x - y).join() === p.meta.join();
      return s + (f >= 1 ? K.t(170, 126, bien ? 'así es' : 'así no es', `s ${bien ? 'to' : 'tg'}`) : '');
    },
    lee: () => '',
    aviso: (v, p) => `Desde una pastilla hasta la siguiente pasan ${p.cada} horas. Cuenta desde la primera.`,
    bien: p => 'Las tres tomas quedan separadas por el mismo tiempo.',
  });

  // ------------------------------------------------------------------------------------------------- el muñeco que obedece
  // Visto de espaldas: su izquierda es la izquierda de quien mira. Brazo: 0 abajo, 1 al lado, 2 mano en la cabeza, 3 arriba.
  const BRAZO = ['abajo', 'estirado al lado', 'mano en la cabeza', 'arriba'];
  const brazo = (K, lado, pos) => {
    const s = lado < 0 ? -1 : 1, h = [170 + 28 * s, 76];
    const [codo, mano] = [[[48, 112], [56, 146]], [[66, 78], [104, 78]], [[62, 52], [16, 34]], [[40, 40], [46, 4]]][pos].map(([dx, y]) => [170 + dx * s, y]);
    return K.pl([h, codo, mano], 'gr la') + K.c(mano[0], mano[1], 6, 'fa');
  };
  const pierna = (K, s, doblada) => (doblada
    ? K.pl([[170 + 14 * s, 140], [170 + 46 * s, 166], [170 + 22 * s, 190]], 'gr lg') + K.c(170 + 22 * s, 190, 6, 'fg')
    : K.pl([[170 + 14 * s, 140], [170 + 18 * s, 174], [170 + 20 * s, 210]], 'gr') + K.c(170 + 20 * s, 210, 6, 'fc'));
  XG.figura('ew-muneco', {
    ini: () => ({ i: 0, d: 0, r: 0 }), alto: () => 366, ms: 1000, pie: 'Mueve los brazos y la rodilla hasta cumplir las tres órdenes.',
    manijas: () => [{ k: 'i', min: 0, max: 3, paso: 1, et: 'brazo izquierdo' }, { k: 'd', min: 0, max: 3, paso: 1, et: 'brazo derecho' }, { k: 'r', min: 0, max: 1, paso: 1, et: 'rodilla izquierda (0 recta, 1 doblada)' }],
    ok: (v, p) => v.i === p.meta.i && v.d === p.meta.d && v.r === p.meta.r, sol: p => ({ ...p.meta }),
    texto: p => `Brazo izquierdo ${BRAZO[p.meta.i]}, brazo derecho ${BRAZO[p.meta.d]} y rodilla izquierda ${p.meta.r ? 'doblada' : 'recta'}`,
    dib(v, K, p, f) {
      let s = K.c(170, 40, 22, 'fz') + K.r(142, 68, 56, 72, 'fc', 10) + K.t(170, 108, 'espalda', 's tm');
      s += brazo(K, -1, v.i) + brazo(K, 1, v.d) + pierna(K, -1, v.r) + pierna(K, 1, 0);
      s += K.t(40, 222, 'izquierda', 's tm') + K.t(300, 222, 'derecha', 's tm');
      const bien = v.i === p.meta.i && v.d === p.meta.d && v.r === p.meta.r;
      return s + (f >= 1 ? K.t(170, 224, bien ? 'obedeció' : 'no es así', `s ${bien ? 'to' : 'tg'}`) : '');
    },
    lee: () => '',
    aviso: (v, p) => (v.i !== p.meta.i ? 'Revisa el brazo izquierdo: busca la orden que dice «left hand».' : v.d !== p.meta.d ? 'Revisa el brazo derecho: busca la orden que dice «right arm».' : 'Revisa la rodilla: «bend» es doblar.'),
    bien: () => 'El muñeco cumplió las tres órdenes.',
  });

  // ------------------------------------------------------------------------------------------------- el clima
  const TEMP = ['frío', 'fresco', 'tibio', 'caliente'], CIELO = ['sol', 'nubes', 'lluvia', 'viento'];
  const nube = (K, x, y) => K.c(x - 22, y + 4, 15, 'fz sn') + K.c(x, y - 8, 21, 'fz sn') + K.c(x + 23, y + 4, 15, 'fz sn') + K.r(x - 24, y + 2, 48, 17, 'fz sn', 8);
  const cielo = (K, c) => {
    if (c < 0) return K.t(150, 70, '?', 'B tm');
    if (c === 0) return K.c(150, 62, 26, 'fG') + [0, 45, 90, 135, 180, 225, 270, 315].map(g => K.l(...K.at(150, 62, 34, g), ...K.at(150, 62, 46, g), 'lg')).join('');
    if (c === 1) return nube(K, 120, 56) + nube(K, 188, 78);
    if (c === 2) return nube(K, 150, 50) + [120, 140, 160, 180].map(x => K.l(x, 84, x - 8, 108, 'la')).join('');
    return [38, 62, 86].map((y, i) => K.pl([[80 + i * 12, y], [190, y], [206, y - 8], [196, y - 16]], 'la')).join('') + K.c(220, 90, 5, 'fo');
  };
  XG.figura('ew-clima', {
    ini: () => ({ t: -1, c: -1 }), alto: () => 236, ms: 1000, pie: 'Mueve la temperatura y el cielo hasta que el dibujo diga lo mismo que la frase.',
    manijas: () => [{ k: 't', min: -1, max: 3, paso: 1, et: 'temperatura (el termómetro)' }, { k: 'c', min: -1, max: 3, paso: 1, et: 'cielo' }],
    ok: (v, p) => v.t === p.meta.t && v.c === p.meta.c, sol: p => ({ ...p.meta }), texto: p => `El clima: ${TEMP[p.meta.t]} y con ${CIELO[p.meta.c]}`,
    dib(v, K, p, f) {
      const alto = (v.t + 1) * 21;
      let s = K.r(8, 4, 324, 24, 'fc', 8) + K.t(170, 21, p.frase, 's ta') + cielo(K, v.c);
      s += K.r(284, 38, 16, 90, 'fc', 8) + K.r(287, 124 - alto, 10, alto, 'fF', 4) + K.c(292, 130, 12, v.t >= 0 ? 'fF' : 'fc');
      s += K.t(292, 150, v.t < 0 ? '?' : TEMP[v.t], 's');
      s += K.t(150, 134, v.c < 0 ? '?' : CIELO[v.c], 's');
      const bien = v.t === p.meta.t && v.c === p.meta.c;
      return s + (f >= 1 ? K.t(44, 128, bien ? 'así es' : 'no es', `s ${bien ? 'to' : 'tg'}`) : '');
    },
    lee: () => '',
    aviso: (v, p) => (v.t !== p.meta.t ? 'Revisa la temperatura: busca la palabra de la frase que dice cómo se siente el aire.' : 'La temperatura está bien: revisa la palabra de la frase que habla del cielo.'),
    bien: () => 'El dibujo dice lo mismo que la frase.',
  });

  // ------------------------------------------------------------------------------------------------- el mapa
  // Tres calles verticales y tres horizontales. Se sale del terminal (abajo, al centro) mirando hacia arriba.
  const MX = x => 80 + x * 90, MY = y => 214 - y * 62;
  XG.figura('ew-mapa', {
    ini: () => ({ x: 1, y: 0 }), alto: () => 262, ms: 1100, pie: 'Arrastra al viajero hasta la esquina donde queda el lugar.',
    manijas: () => [{ k: ['x', 'y'], min: [0, 0], max: [2, 3], paso: [1, 1], r: 13, en: v => [MX(v.x), MY(v.y)], de: (x, y) => [(x - 80) / 90, (214 - y) / 62] }],
    ok: (v, p) => v.x === p.meta.x && v.y === p.meta.y, sol: p => ({ ...p.meta }), texto: p => `${p.lugar} queda en la esquina marcada`,
    dib(v, K, p, f) {
      let s = '';
      for (let x = 0; x < 2; x++) for (let y = 0; y < 3; y++) s += K.r(MX(x) + 14, MY(y + 1) + 12, 62, 38, 'fc', 6);
      for (let x = 0; x < 3; x++) s += K.l(MX(x), MY(0), MX(x), MY(3), 'ls gr');
      for (let y = 0; y < 4; y++) s += K.l(MX(0), MY(y), MX(2), MY(y), 'ls gr');
      s += K.c(MX(1), MY(0), 6, 'fo') + K.t(MX(1), 240, 'bus station: sales hacia arriba', 's to');
      const bien = v.x === p.meta.x && v.y === p.meta.y;
      if (f >= 1) s += K.c(MX(p.meta.x), MY(p.meta.y), 20, 'fn') + K.t(170, 256, bien ? 'ahí es' : 'ahí no es', `s ${bien ? 'to' : 'tg'}`);
      return s;
    },
    lee: () => '',
    aviso: () => 'Sigue las indicaciones una por una: cuenta las esquinas y mira hacia qué lado giras.',
    bien: (v, p) => `Llegaste: ahí queda ${p.lugar}.`,
  });

  return { pic, DIB, PUNTO, TINTAS, COLOR };
})();
;
//#archivo js/games/ingles-verbos-escena.js
// Preicfes · Inglés · mundo base «El Verbo Paso a Paso» (spec 2026-11-30-preicfes-en-verbos): un verbo que cambia al mover la
// perilla, una semana para elegir la palabra de frecuencia y una línea del tiempo donde se pone la oración. Ninguna dice la
// respuesta mientras se responde. Va después de hoja-kit.js, conteo-escena.js y proposiciones-escena.js.
//   pon-verbo     params { filas: [{ antes, topes, va, despues }], mira, doc }   (HOJA.regla)
//   frecuencia    params { dias: [7 marcas 0/1], meta, quien }       v { a }  never · sometimes · usually · always
//   linea-tiempo  params { frase, meta }                              v { p }  in the past · usually · right now
(() => {
  const { completo, regla } = HOJA;
  regla('pon-verbo', { tras: p => completo(p.docs || p.doc) });

  // ------------------------------------------------------------------------------------------------------ la frecuencia
  const ADV = ['never', 'sometimes', 'usually', 'always'];
  const DIAS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  XG.figura('frecuencia', {
    ini: () => ({ a: -1 }), alto: () => 200, ms: 1000, pie: 'Mueve la perilla hasta la palabra de la semana.',
    manijas: () => [{ k: 'a', min: -1, max: 3, paso: 1, et: 'qué tan seguido', rot: v => (v.a < 0 ? '?' : String(v.a + 1)) }],
    ok: (v, p) => v.a === ADV.indexOf(p.meta), sol: p => ({ a: ADV.indexOf(p.meta) }), texto: p => `La palabra es «${p.meta}»`,
    dib(v, K, p, f) {
      let h = K.t(170, 20, p.quien, 's ta');
      DIAS.forEach((d, i) => { const x = 14 + i * 45; h += K.r(x, 32, 40, 50, p.dias[i] ? 'fa' : 'fc', 8) + K.t(x + 20, 50, d, 's tm') + (p.dias[i] ? K.t(x + 20, 72, '✓', 'b') : ''); });
      h += K.t(170, 112, v.a < 0 ? '?' : ADV[v.a], 'B');
      return h + (f >= 1 ? K.t(170, 134, v.a === ADV.indexOf(p.meta) ? 'esa es' : 'no es esa', `s ${v.a === ADV.indexOf(p.meta) ? 'to' : 'tg'}`) : '');
    },
    lee: v => (v.a < 0 ? '' : ADV[v.a]),
    aviso: (v, p) => (v.a > ADV.indexOf(p.meta) ? 'Esa palabra habla de más veces de las que muestra la semana.' : 'Esa palabra habla de menos veces de las que muestra la semana.'),
    bien: (v, p) => `Con esa semana va «${p.meta}».`,
  });

  // ------------------------------------------------------------------------------------------------------ la línea del tiempo
  const CUANDO = ['in the past', 'usually', 'right now'];
  const X = [62, 170, 278], CASA = [170, 62], sitio = i => (i < 0 ? CASA : [X[i], 112]);
  XG.figura('linea-tiempo', {
    ini: () => ({ p: -1 }), alto: () => 186, ms: 1000, pie: 'Arrastra la marca al momento de la oración.',
    manijas: () => [{ k: 'p', min: -1, max: 2, paso: 1, r: 14, en: v => sitio(v.p), de: (x, y) => { let best = -1, d = 1e9; [-1, 0, 1, 2].forEach(i => { const [a, b] = sitio(i), q = Math.hypot(a - x, b - y); if (q < d) { d = q; best = i; } }); return best; } }],
    ok: (v, p) => v.p === CUANDO.indexOf(p.meta), sol: p => ({ p: CUANDO.indexOf(p.meta) }), texto: p => `Va en «${p.meta}»`,
    dib(v, K, p, f) {
      let h = K.r(10, 8, 320, 28, 'fc', 8) + K.t(170, 27, p.frase, 's ta') + K.l(30, 112, 310, 112, 'lm');
      X.forEach((x, i) => { h += K.c(x, 112, 7, 'fa') + K.t(x, 146, CUANDO[i], 's'); });
      const [a, b] = sitio(v.p); h += K.c(a, b, 12, 'fg');
      return h + (f >= 1 ? K.t(170, 174, v.p === CUANDO.indexOf(p.meta) ? 'ahí es' : 'ahí no es', `s ${v.p === CUANDO.indexOf(p.meta) ? 'to' : 'tg'}`) : '');
    },
    lee: v => (v.p < 0 ? '' : CUANDO[v.p]),
    aviso: () => 'Mira la forma del verbo y las palabras de tiempo de la oración.',
    bien: (v, p) => `La oración habla de «${p.meta}».`,
  });
})();
;
//#archivo js/games/icf-modales-escena.js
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
;
//#archivo js/games/marca-mueve.js
// Lo que pasa en los ejercicios de tocar al comprobar (spec 2026-11-24-ejercicios-explora, «Al comprobar, la escena se mueve»). Se carga
// después de las escenas y lo usa XG.marca (logica-kit.js):
//   XG.MUEVE[nombre](K, p, on, f, st)  dibujo encima de la escena que ejecuta lo marcado; f va de 0 a 1.   st: los sitios
//   XG.PRUEBA[nombre](p, i)            la cuenta de ese sitio, que aparece debajo de su dato al revisarlo.
// Las dos son puras. Sin ellas, cada sitio marcado salta o se sacude al revisarse.
(() => {
  const R = Math.round, N = x => String(R(x * 100) / 100).replace('-', '−'), si = on => on.map((x, i) => (x ? i : -1)).filter(i => i >= 0);
  const paso = (f, k, n) => Math.max(0, Math.min(1, f * n - k));      // el turno k de n
  const mezcla = (a, b, f) => a + (b - a) * f, div = n => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return d; return n; };
  const onda = (K, p, on, f, st) => si(on).map((i, k, l) => { const q = paso(f, k * 0.25, l.length * 0.25 + 0.75); return q > 0 && q < 1 ? K.f(1 - q, K.c(st[i].x, st[i].y, 8 + q * 30, 'fn gr')) : ''; }).join('');
  onda.corta = true;   // no se repite con la respuesta buena
  // Una línea que crece por varios puntos.
  const crece = (K, P, f, cls) => { const L = P.slice(1).map((q, i) => Math.hypot(q[0] - P[i][0], q[1] - P[i][1])), T = L.reduce((a, b) => a + b, 0); let r = f * T; const out = [P[0]]; for (let i = 0; i < L.length && r > 0; i++) { const k = Math.min(1, r / (L[i] || 1)); out.push([mezcla(P[i][0], P[i + 1][0], k), mezcla(P[i][1], P[i + 1][1], k)]); r -= L[i]; } return out.length > 1 ? K.pl(out, cls) : ''; };
  const cae = (K, p, on, f, st) => si(on).map((i, k, l) => { const q = Math.min(1, paso(f, k * 0.6, l.length * 0.6 + 1)); return q > 0 && q < 1 ? K.f(q, K.r(st[i].x - st[i].w / 2, st[i].y - st[i].h / 2 - (1 - q) * 46, st[i].w, st[i].h, 'fa', 6)) : ''; }).join('');
  // Las seis caras de un molde: hacia dónde mira cada celda al doblar, y el orden en que se doblan.
  const neg = a => a.map(x => -x || 0);
  function dobla(cel) {
    const en = new Map(cel.map((c, i) => [c.join(), i])), out = Array(cel.length).fill(null), q = [0], orden = [];
    out[0] = { n: [0, 0, 1], r: [1, 0, 0], d: [0, -1, 0] };
    while (q.length) { const i = q.shift(), [c, g] = cel[i], { n, r, d } = out[i]; orden.push(i); for (const [dx, dy, o] of [[1, 0, { n: r, r: neg(n), d }], [-1, 0, { n: neg(r), r: n, d }], [0, 1, { n: d, r, d: neg(n) }], [0, -1, { n: neg(d), r, d: n }]]) { const j = en.get([c + dx, g + dy].join()); if (j != null && !out[j]) { out[j] = o; q.push(j); } } }
    return { n: out.map(x => x && x.n.join()), orden };
  }

  XG.MUEVE = {
    // La corriente avanza por lo que está cerrado; si llega, el bombillo prende.
    'prende-circuito'(K, p, on, f) {
      const rama = y => [[60, 86], [60, y], [178, y], [178, 86]], a = [on[0] && 46, on[1] && 126].filter(Boolean), pasa = a.length > 0;
      let h = crece(K, [[10, 86], [60, 86]], Math.min(1, f * 4), 'la gr');
      if (f > 0.25) for (const y of a) h += crece(K, rama(y), Math.min(1, (f - 0.25) * 2.5), 'la gr');
      if (pasa && f > 0.65) h += crece(K, [[178, 86], on[2] ? [284, 86] : [202, 86]], Math.min(1, (f - 0.65) * 4), 'la gr');
      const llega = pasa && on[2];
      return h + (f >= 0.9 ? (llega ? K.c(304, 86, 20, 'fop') + K.c(304, 86, 20, 'fo') + [0, 45, 90, 270, 315].map(g => K.l(...K.at(304, 86, 24, g), ...K.at(304, 86, 30, g), 'lo gr')).join('') : pasa ? K.t(212, 66, '✗', 'tf') : K.t(60, 70, '✗', 'tf')) : '');
    },
    // La aguja da dos vueltas y al final se lee cuántos favorables marcó.
    'ruleta-favorables': (K, p, on, f) => K.l(170, 104, ...K.at(170, 104, 48, 90 - f * 720), 'lf gr') + K.c(170, 104, f >= 1 ? 22 : 8, 'fc') + (f >= 1 ? K.t(170, 110, `${si(on).length}/${p.nums.length}`, 'b') : ''),
    'mayor-tramo'(K, p, on, f) { const x = i => 40 + i * 260 / (p.v.length - 1), y = n => 136 - n * 2.8; return si(on).map(i => crece(K, [[x(i), y(p.v[i])], [x(i + 1), y(p.v[i])], [x(i + 1), y(p.v[i + 1])]], f, 'lf gr d') + K.f(f, K.l(x(i), y(p.v[i]), x(i + 1), y(p.v[i + 1]), 'lf gr'))).join(''); },
    'prende-focos'(K, p, on, f) { const l = si(on), B = [16, 8, 4, 2, 1]; let s = 0; const h = l.map((i, k) => { const q = paso(f, k, l.length); s += q >= 1 ? B[i] : 0; return q > 0 ? [20, 60, 120, 160].map(g => K.l(...K.at(50 + i * 60, 60, 21, g), ...K.at(50 + i * 60, 60, 21 + 7 * q, g), 'lg')).join('') : ''; }).join(''); return h + K.t(330, 22, `van ${s}`, s === p.n ? 'b to' : 'b', 'end'); },
    'pinta-operacion': onda, 'pinta-negacion': onda, 'donde-alguien': onda, 'zonas-posibles': onda, 'pinta-tres': onda, 'cruce-sin-b': onda, 'rejilla-permitida': onda, 'ruletas-alguno': onda, 'cruce-numeros': onda, 'donde-pintura': onda,
    'vecinas-cara': (K, p, on, f, st) => { const a = st[p.letras.indexOf(p.de)]; return si(on).map(i => crece(K, [[a.x, a.y], [st[i].x, st[i].y]], f, 'lf d')).join(''); },
    'vista-frente': cae, 'vista-izquierda': cae, 'escalera-cuatro': cae,
    // La mitad dada se voltea sobre el espejo.
    'espejo-vertical': (K, p, on, f) => p.dada.map(i => { const c = i % p.c, r = Math.floor(i / p.c), x0 = 162 - (p.c - c) * 36 + 16, x1 = 178 + (p.c - 1 - c + 0.5) * 36, g = Math.cos(Math.PI * f), w = Math.max(1, 32 * Math.abs(g)), x = (x0 + x1) / 2 + (x0 - x1) / 2 * g; return K.r(x - w / 2, 14 + r * 36 + 2, w, 32, 'fn gr', 4); }).join(''),
    // La hoja se abre, primero hacia abajo y después hacia la derecha.
    'papel-abierto'(K, p, on, f) { const a = Math.min(1, f * 2), b = Math.max(0, f * 2 - 1), X = c => 190 + (c + 0.5) * 36, Y = c => 30 + (c + 0.5) * 36, y2 = mezcla(Y(p.f), Y(3 - p.f), a), x2 = mezcla(X(p.c), X(3 - p.c), b); return K.r(190, 30, 72 + 72 * b, 72 + 72 * a, 'fn gr', 2) + K.c(X(p.c), Y(p.f), 9, 'fn gr') + (a > 0.05 ? K.c(X(p.c), y2, 9, 'fn gr') : '') + (b > 0.05 ? K.c(x2, Y(p.f), 9, 'fn gr') + K.c(x2, Y(3 - p.f), 9, 'fn gr') : ''); },
    // Cada molde marcado se dobla cara por cara; si dos caen en el mismo sitio, se ve.
    'cierra-cubo': (K, p, on, f) => si(on).map(i => { const m = p.moldes[i], u = 19, w = Math.max(...m.map(c => c[0])) + 1, h = Math.max(...m.map(c => c[1])) + 1, x = 62 + (i % 3) * 108 - w * u / 2, y = 60 + Math.floor(i / 3) * 112 - h * u / 2, D = dobla(m), choca = k => D.n.some((z, j) => j !== k && z === D.n[k]), cierra = !D.n.some((_, k) => choca(k)); return D.orden.slice(0, Math.ceil(f * m.length)).map(k => K.r(x + m[k][0] * u, y + m[k][1] * u, u, u, f >= 1 ? (cierra ? 'fo' : choca(k) ? 'ff' : 'fa') : 'fa', 2)).join(''); }).join(''),
    // El modelo, girado hasta que coincide (o no) con cada mesa marcada.
    'misma-mesa': (K, p, on, f) => si(on).map(i => { const n = p.modelo.length, k = p.mesas[i].indexOf(p.modelo[0]), x = 90 + (i % 2) * 160, y = 170 + Math.floor(i / 2) * 106; return p.modelo.map((t, j) => { const [a, b] = K.at(x, y, 13, 90 - (j + k * f) * 360 / n); return K.t(a, b + 4, t, f >= 1 ? (p.mesas[i][(j + k) % n] === t ? 's to' : 's tf') : 's'); }).join(''); }).join(''),
    'giro-o-espejo': (K, p, on, f) => si(on).map(i => { const [g, v] = p.figs[i], u = 19, a = g * f * Math.PI / 180, cx = 62 + (i % 3) * 108, cy = 152 + Math.floor(i / 3) * 96, mx = (Math.max(...p.cel.map(c => c[0])) + 1) / 2, my = (Math.max(...p.cel.map(c => c[1])) + 1) / 2; return p.cel.map(([c, r]) => K.p([[c, r], [c + 1, r], [c + 1, r + 1], [c, r + 1]].map(([x, y]) => { const X = (x - mx) * u * 0.96, Y = (y - my) * u * 0.96; return [cx + X * Math.cos(a) - Y * Math.sin(a), cy + X * Math.sin(a) + Y * Math.cos(a)]; }), f >= 1 ? (v ? 'ff' : 'fo') : 'fn gr')).join(''); }).join(''),
    // Los caminos que se marcaron, de a uno.
    'palabra-camino'(K, p, on, f) { const u = 30, x0 = 170 - p.e * u / 2, y0 = 92, l = si(on); return l.map((i, k) => { let x = x0, y = y0; const P = [[x, y]]; for (const c of p.fichas[i]) { if (c === 'E') x += u; else y -= u; P.push([x, y]); } const q = paso(f, k, l.length); return q > 0 ? crece(K, P, q, `${['la', 'lg', 'lf', 'lo'][k % 4]} gr`) + (q >= 1 ? K.c(x, y, 5, x === x0 + p.e * u && y === y0 - p.n * u ? 'fo' : 'ff') : '') : ''; }).join(''); },
    'rombo-cuadras': (K, p, on, f, st) => { const A = st[p.A[1] * (p.c + 1) + p.A[0]]; return si(on).map(i => crece(K, [[A.x, A.y], [st[i].x, A.y], [st[i].x, st[i].y]], f, 'la')).join(''); },
    'dos-lados': (K, p, on, f, st) => si(on).map((i, k) => { const a = p.de - 1, d = (i - a + p.n) % p.n, s = d <= p.n / 2 ? 1 : -1, m = Math.min(d, p.n - d); return m ? crece(K, Array.from({ length: m + 1 }, (_, j) => { const q = st[(a + s * j + p.n * 2) % p.n]; return [170 + (q.x - 170) * 0.68, 108 + (q.y - 108) * 0.68]; }), f, k ? 'lg gr' : 'la gr') : ''; }).join(''),
    'piezas-diez'(K, p, on, f) { const s = si(on).reduce((a, i) => a + p.piezas[i], 0), w = Math.min(290, 290 * s * f / p.total); return K.r(25, 22, w, 16, 'fa') + K.t(330, 16, N(s * f), 's', 'end') + (f >= 1 ? K.l(25 + 2.9 * p.pct, 18, 25 + 2.9 * p.pct, 42, 'lo gr') + K.t(25 + 2.9 * p.pct, 54, `${p.pct} %`, 's to') : ''); },
    'donde-cabe'(K, p, on, f, st) { const u = st[1].x - st[0].x, l = si(on), k = Math.min(l.length - 1, Math.floor(f * l.length)), i = l[k], c = i % p.cols, r = Math.floor(i / p.cols), cabe = c + p.s <= p.cols && r + p.s <= p.filas; return f >= 1 ? '' : K.r(st[i].x - u / 2, st[i].y - u / 2, p.s * u, p.s * u, cabe ? 'fo' : 'ff', 4); },
    'tacha-cruz': (K, p, on, f, st) => { const a = st[p.si[0] * p.cols.length + p.si[1]]; return si(on).map(i => crece(K, [[a.x, a.y], [st[i].x, st[i].y]], f, 'lf d')).join(''); },
    'hueco-unico': (K, p, on, f, st) => { const n = p.cols.length, m = p.filas.length; return si(on).map(i => { const r = Math.floor(i / n), c = i % n, s = st[i]; return [st[r * n], st[r * n + n - 1], st[c], st[(m - 1) * n + c]].map(q => crece(K, [[s.x, s.y], [q.x, q.y]], f, 'lg d')).join(''); }).join(''); },
    // Cada letra viaja a su reflejo en la diagonal.
    'tabla-desigual': (K, p, on, f, st) => { const n = p.letras.length; return si(on).map(k => { const i = Math.floor(k / n), j = k % n, a = st[k], b = st[j * n + i]; return i === j || f >= 1 ? '' : K.t(mezcla(a.x, b.x, f), mezcla(a.y, b.y, f) + 6, p.tab[i][j], 'b tf'); }).join(''); },
  };

  const orden = t => [...t].sort().join(''), CAR = { promedio: d => N(d.reduce((a, b) => a + b, 0) / d.length), mediana: d => N([...d].sort((a, b) => a - b)[(d.length - 1) / 2]), moda: d => N([...d].sort((a, b) => d.filter(x => x === b).length - d.filter(x => x === a).length)[0]), suma: d => N(d.reduce((a, b) => a + b, 0)) };
  const fin = ms => ms.reduce(([x, y], [d, n]) => [x + ({ E: n, O: -n }[d] || 0), y + ({ N: n, S: -n }[d] || 0)], [0, 0]);
  XG.PRUEBA = {
    'toca-primos': (p, i) => { const n = p.nums[i]; return n === 1 ? 'un divisor' : div(n) === n ? `1 · ${n}` : `${div(n)} · ${n / div(n)}`; },
    'siete-veces': (p, i) => { const n = p.nums[i], s = Math.floor(n / 10) + n % 10; return `${p.k} · ${s} = ${p.k * s}`; },
    'x-consigo': (p, i) => `da ${N(p.f(p.nums[i], p.nums[i]))}`,
    'tumba-todos': (p, i) => `${p.a}: ${p.nums[i] % p.a ? 'no' : 'sí'} · ${p.b}: ${p.nums[i] % p.b ? 'no' : 'sí'}`,
    'enteros-entre': (p, i) => `da ${N(p.g(p.nums[i]))}`,
    'precio-posible': (p, i) => { const n = p.nums[i], m = (p.a + p.b) / 2; return n <= p.a || n >= p.b ? 'no está entre' : n === m ? 'igual de los dos' : n < m ? 'más del barato' : 'más del caro'; },
    'cifra-que-falta': (p, i) => { const n = p.a.replace(/\D/g, '') * 10 + i; return n % p.by ? `sobra ${n % p.by}` : 'exacta'; },
    'tabla-criterios': (p, i) => { const m = p.c.length, n = p.f[Math.floor(i / m)], d = p.c[i % m]; return n % d ? `sobra ${n % d}` : `da ${n / d}`; },
    'tabla-desigual': (p, i) => { const n = p.letras.length, a = p.tab[Math.floor(i / n)][i % n], b = p.tab[i % n][Math.floor(i / n)]; return a === b ? `${a} = ${b}` : `${a} ≠ ${b}`; },
    'tabla-diferencia': (p, i) => String(Math.abs(Math.floor(i / 6) - i % 6)),
    'mismo-residuo': (p, i) => `deja ${((p.nums[i] % p.c) + p.c) % p.c}`,
    'regla-todos': (p, i) => p.e.map(([a]) => `${a} → ${N(p.casos[i].f(a))}`).join(' · '),
    'mismo-sabor': (p, i) => { const a = p.jarras[i][0] * p.modelo[1], b = p.jarras[i][1] * p.modelo[0]; return `${a} ${a === b ? '=' : '≠'} ${b}`; },
    'compara-porciento': (p, i) => `${N(p.grupos[i][0] / p.grupos[i][1] * 100)} %`,
    'pasan-porciento': (p, i) => { const [a, b] = p.fichas[i].match(/\d+/g); return `${N(a / b * 100)} %`; },
    'mismo-final': (p, i) => { const v = [100]; p.caminos[i].forEach(k => v.push(v.at(-1) * (1 + k / 100))); return v.map(N).join(' → '); },
    'mayor-tramo': (p, i) => { const c = (p.v[i + 1] - p.v[i]) / p.v[i] * 100; return `${c >= 0 ? '+' : ''}${N(R(c * 10) / 10)} %`; },
    'mismo-destino': (p, i) => { const [x, y] = fin(p.listas[i]), l = [x && `${Math.abs(x)}${x > 0 ? 'E' : 'O'}`, y && `${Math.abs(y)}${y > 0 ? 'N' : 'S'}`].filter(Boolean); return `queda en ${l.join(' y ') || 'A'}`; },
    'palabras-distintas': (p, i) => orden(p.fichas[i]), 'mismo-grupo': (p, i) => orden(p.fichas[i]),
    'dato-exagerado': (p, i) => `${CAR[p.fichas[i]](p.d)} → ${CAR[p.fichas[i]](p.e)}`,
    'donde-pintura': (p, i) => String(1 + [Math.floor(i / p.n), i % p.n].filter(k => k === 0 || k === p.n - 1).length),
  };
})();
;
//#archivo js/games/rotula-mueve.js
// Lo que pasa en los ejercicios de arrastrar fichas al comprobar (spec 2026-11-24-ejercicios-explora, «Al comprobar, las fichas se mueven»).
// Lo usa XG.rotula (figura-kit.js):
//   XG.ROTULA[nombre](K, p, v, f)   dibujo encima de la escena que ejecuta lo puesto; v: la ficha de cada lugar; f de 0 a 1
//   XG.ORDEN[nombre]                en qué orden se revisan los lugares, si no es el de siempre
//   XG.cadena(ops, v)               lo que da la cuenta con las fichas puestas («9», «·», «8», «=»), o null si no hay cuenta
// Todo es puro.
(() => {
  const mcd = (a, b) => (b ? mcd(b, a % b) : Math.abs(a));
  const num = s => { const m = /^(−?\d+(?:\.\d+)?)(?:\/(\d+))?$/.exec(String(s).replace('-', '−')); if (!m) return null; const a = +m[1].replace('−', '-'), b = +(m[2] || 1); return Number.isInteger(a) ? [a, b] : [Math.round(a * 1000), 1000 * b]; };
  const red = ([a, b]) => { const g = mcd(a, b) || 1; return b / g < 0 ? [-a / g, -b / g] : [a / g, b / g]; };
  const esc = r => { const [a, b] = red(r); return (b === 1 ? String(a) : `${a}/${b}`).replace('-', '−'); };
  XG.cadena = (ops, v) => {
    const k = ops?.indexOf('=') ?? -1; if (k < 1 || ops.slice(0, k).some(o => !['·', '+', '−', '÷'].includes(o)) || (ops.slice(0, k).some(o => '·÷'.includes(o)) && ops.slice(0, k).some(o => '+−'.includes(o)))) return null;
    const n = v.slice(0, k + 1).map(num); if (n.some(x => !x)) return null;
    let r = n[0];
    for (let i = 0; i < k; i++) { const [a, b] = r, [c, d] = n[i + 1], o = ops[i]; if (o === '÷' && !c) return null; r = red(o === '·' ? [a * c, b * d] : o === '÷' ? [a * d, b * c] : o === '+' ? [a * d + c * b, b * d] : [a * d - c * b, b * d]); }
    const tx = s => String(s).replace('−', '-').replace(/^(-?\d+)\/(\d+)$/, '\\tfrac{$1}{$2}'), par = s => (s.startsWith('-') ? `(${s})` : s);
    return { en: k + 1, t: esc(r), tex: `$${v.slice(0, k + 1).map((x, i) => (i ? ` ${{ '·': '\\cdot', '÷': '\\div', '−': '-', '+': '+' }[ops[i - 1]]} ${par(tx(x))}` : tx(x))).join('')} = ${tx(esc(r))}$` };
  };
  const mezcla = (a, b, f) => a + (b - a) * f, paso = (f, k, n) => Math.max(0, Math.min(1, f * n - k));
  const crece = (K, [a, b], [c, d], f, cls) => (f > 0 ? K.l(a, b, mezcla(a, c, f), mezcla(b, d, f), cls) : '');
  const marco = (K, x, q) => (q > 0 && q < 1 ? K.r(x - 28, 38, 56, 138 * Math.min(1, q * 1.4), 'fn gr', 10) : '');
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−'), V = s => +String(s).replace('−', '-');

  XG.ORDEN = { 'desde-el-final': [1, 0], 'deshace-operador': [1, 0], 'llena-encuesta': [1, 0, 2, 3], 'arbol-operador': [0, 1, 2], 'suma-con-letras': [0, 1, 2] };
  XG.ROTULA = {
    // Los resultados suben por el árbol.
    'arbol-operador': (K, p, v, f) => [[90, 1], [250, 1]].map(([x]) => crece(K, [x - 32, 140], [x - 10, 116], paso(f, 0, 2), 'la gr') + crece(K, [x + 32, 140], [x + 10, 116], paso(f, 0, 2), 'la gr')).join('') + crece(K, [100, 76], [150, 48], paso(f, 1, 2), 'lg gr') + crece(K, [240, 76], [190, 48], paso(f, 1, 2), 'lg gr'),
    'arbol-primos': (K, p, v, f) => { const l = [[131, 30, 58], [178, 76, 108], [226, 126, 158]], d = [+p.n, V(v[1]), V(v[3])]; return l.map(([x, a, y], i) => { const q = paso(f, i, 3), ok = V(v[2 * i]) * V(v[2 * i + 1]) === d[i]; return crece(K, [x - 8, a], [x - 38, y - 20], q, 'la gr') + crece(K, [x + 8, a], [x + 38, y - 20], q, 'la gr') + (q >= 1 ? K.t(i < 2 ? [215, 263][i] : 148, [62, 112, 162][i], `${v[2 * i]} · ${v[2 * i + 1]} ${ok ? '=' : '≠'} ${d[i]}`, ok ? 's to' : 's tf', i < 2 ? 'start' : 'end') : ''); }).join(''); },
    'arbol-bolsa': (K, p, v, f) => crece(K, [82, 103], [126, 58], paso(f, 0, 2), 'lf gr') + crece(K, [82, 103], [126, 148], paso(f, 0, 2), 'la gr') + [[58, 36], [58, 80], [148, 126], [148, 170]].map(([a, b], i) => crece(K, [150, a], [206, b], paso(f, 1, 2), i % 2 ? 'la gr' : 'lf gr')).join(''),
    // Cada círculo suma lo que tiene adentro.
    'tres-circulos'(K, p, v, f) { const [ab, ac, bc, a, b, c] = v.map(V), z = V(p.c), s = [a + ab + ac + z, b + ab + bc + z, c + ac + bc + z]; return [[138, 66, 'la'], [202, 66, 'lg'], [170, 120, 'lf']].map(([x, y, l], i) => K.arc(x, y, 54, 90, 90 + 359 * paso(f, i, 3), `${l} gr`)).join('') + [[76, 40, 'end'], [264, 40, 'start'], [232, 178, 'start']].map(([x, y, q], i) => (paso(f, i, 3) >= 1 ? K.t(x, y, `suma ${s[i]}`, 's', q) : '')).join(''); },
    'llena-encuesta': (K, p, v, f) => [1, 0, 2, 3].map((i, k) => { const q = paso(f, k, 4), [x, y] = [[98, 92], [170, 92], [242, 92], [46, 154]][i]; return q > 0 && q < 1 ? K.f(1 - q, K.c(x, y, 14 + 30 * q, 'fn gr')) : ''; }).join('') + K.t(316, 168, `van ${[1, 0, 2, 3].reduce((s, i, k) => s + (paso(f, k, 4) >= 1 ? V(v[i]) : 0), 0)}`, 's', 'end'),
    // La fila del primero y la columna del segundo se cruzan.
    'lee-operacion'(K, p, v, f) { const L = p.letras, par = [['q', 's'], ['s', 'q'], ['r', v[2]]], n = L.length; return par.map(([a, b], k) => { const q = paso(f, k, 3); if (q <= 0 || (q >= 1 && k < 2)) return ''; const x = 46 + L.indexOf(b) * 32, y = 46 + L.indexOf(a) * 34; return crece(K, [30, y], [x, y], Math.min(1, q * 2), 'lg gr') + crece(K, [x, 28], [x, y], Math.max(0, q * 2 - 1), 'la gr') + (q > 0.95 ? K.c(x, y, 13, 'fn gr') : ''); }).join(''); },
    'cadena-en-tabla'(K, p, v, f) { const L = p.letras, o = (a, b) => p.tab[L.indexOf(a)][L.indexOf(b)], par = [['t', 'u'], [o('t', 'u'), 'v'], ['u', 'v'], ['t', o('u', 'v')], [v[2], 'u']]; return par.map(([a, b], k) => { const q = paso(f, k, 5); if (q <= 0 || (q >= 1 && k < 4)) return ''; const x = 46 + L.indexOf(b) * 32, y = 46 + L.indexOf(a) * 38; return crece(K, [30, y], [x, y], Math.min(1, q * 2), 'lg gr') + crece(K, [x, 28], [x, y], Math.max(0, q * 2 - 1), 'la gr') + (q > 0.9 ? K.c(x, y, 13, 'fn gr') : ''); }).join(''); },
    // Las columnas se operan con las cifras puestas.
    'suma-con-letras': (K, p, v, f) => marco(K, 206, paso(f, 0, 2)) + marco(K, 146, paso(f, 1, 2)) + (f >= 1 ? K.t(330, 158, `da ${10 * V(v[2]) + 8 + 40 + V(v[0])}`, 'b', 'end') : ''),
    'resta-con-letras': (K, p, v, f) => marco(K, 206, paso(f, 0, 2)) + marco(K, 146, paso(f, 1, 2)) + (f >= 1 ? K.t(330, 158, `da ${N(70 + V(v[0]) - 10 * V(v[1]) - 8)}`, 'b', 'end') : ''),
    'producto-con-letras': (K, p, v, f) => crece(K, [140, 80], [100, 80], paso(f, 0, 2), 'lg gr') + crece(K, [140, 72], [62, 72], paso(f, 1, 2), 'la gr') + (f >= 1 ? K.t(330, 64, `${v[1]}${p.u} × ${p.k} = ${(10 * V(v[1]) + V(p.u)) * p.k}`, 's', 'end') : ''),
    // Se comprueba hacia adelante con lo que puso.
    'desde-el-final'(K, p, v, f) { const g = p.s.map(t => { const [a, b] = t.match(/(\d+)\/(\d+)/).slice(1).map(Number); return (b - a) / b; }), r = [V(v[0]) * g[0], V(v[1]) * g[1]]; return [[46, 170], [170, 297]].map(([a, b], i) => { const q = paso(f, i, 2), x = mezcla(a, b, q); return q > 0 && q < 1 ? K.c(x, 70, 7, 'fA') : q >= 1 ? K.t((a + b) / 2, 92, `da ${N(r[i])}`, r[i] === (i ? V(p.queda) : V(v[1])) ? 's to' : 's tf') : ''; }).join(''); },
    'deshace-operador'(K, p, v, f) { const k = p.s.map(t => +t.match(/\d+/)[0]), r = [V(v[0]) * k[0] + 3, V(v[1]) * k[1] + 3]; return [[44, 170], [170, 298]].map(([a, b], i) => { const q = paso(f, i, 2), x = mezcla(a, b, q); return q > 0 && q < 1 ? K.c(x, 62, 7, 'fA') : q >= 1 ? K.t((a + b) / 2, 86, `da ${N(r[i])}`, r[i] === (i ? V(p.sale) : V(v[1])) ? 's to' : 's tf') : ''; }).join(''); },
    // Se tachan parejas desde los extremos hasta el del medio.
    'ordena-centro'(K, p, v, f) { const n = p.d.length, m = (n - 1) / 2, X = i => 170 + (i - m) * 47; let h = ''; for (let k = 0; k < m; k++) { const q = paso(f, k, m); for (const i of [k, n - 1 - k]) h += crece(K, [X(i) - 17, 92], [X(i) + 17, 60], q, 'lf gr'); } return h + (f >= 1 ? K.c(X(m), 76, 25, 'fn gr') + K.l(170, 102, 170, 116, 'lo gr') : ''); },
    'tabla-edades': (K, p, v, f) => [66, 120].map((y, i) => [196, 290].map((x, j) => crece(K, [130, y + 24], [x, y + 24], paso(f, i * 2 + j, 4), j ? 'lg' : 'la')).join('')).join(''),
    'cadena-todos': (K, p, v, f) => [[148, 46, 'lf'], [126, 74, 'la'], [106, 100, 'lg']].map(([y, r, l], k) => K.arc(130, y, r, 90, 90 + 359 * paso(f, k, 3), `${l} gr`)).join(''),
    'suma-letras'(K, p, v, f) { const n = p.w.length, s = v.slice(0, n).reduce((a, x, i) => a + (paso(f, i, n) >= 1 ? V(x) : 0), 0); return Array.from({ length: n }, (_, i) => { const q = paso(f, i, n); return q > 0 && q < 1 ? K.c(mezcla(40 + i * 62, 40 + n * 62 + 12, q), 60, 6, 'fA') : ''; }).join('') + K.t(40 + n * 62 + 12, 26, `van ${s}`, 's'); },
    'pasos-despeje': (K, p, v, f) => [0, 1, 2].map(i => crece(K, [282, 30 + i * 50], [282, 66 + i * 50], paso(f, i, 3), 'la gr')).join(''),
    'ciclo-ultima': (K, p, v, f) => [0, 1, 2, 3].map(i => { const q = paso(f, i, 4), a = 28 + i * 56; return q > 0 && q < 1 ? K.t(mezcla(a, a + 56, q), 58 - 14 * Math.sin(Math.PI * q), '× 2', 's ta') : ''; }).join(''),
  };
})();
;
//#archivo js/games/ari-kit.js
// Guías de los juegos de los mundos propios de Aritmética (spec 2026-12-01-aritmetica-mundos). Un juego nuevo llama
// ariGuia(nombre, armazón) con 'figura', 'rotula', 'tiros' o 'marca' (GUIDE_ARMAZON, js/guia.js). Suelto, el juego se
// carga antes que guia.js y la guía queda anotada en ARI_GUIAS; en la app publicada llega después y se pone de una vez.
const ARI_GUIAS = {};
const ariGuia = (nombre, armazon) => {
  if (typeof GUIDES !== 'undefined' && typeof GUIDE_ARMAZON !== 'undefined') GUIDES[nombre] = GUIDE_ARMAZON[armazon];
  else ARI_GUIAS[nombre] = armazon;
};
;
//#archivo js/games/ari-escena-conjuntos.js
// Aritmética · mundo «Conjuntos» (spec 2026-12-03-aritmetica-revision): juegos dibujados sobre XG.figura, XG.rotula,
// XG.marca y XG.tiros. Valeria organiza su lonchera, la tienda del barrio, su equipo de fútbol y las encuestas del colegio.
// Ninguno dice el resultado mientras se responde; al comprobar, la escena muestra por qué.
{
  const R = Math.round;
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const par = n => 2 * R(n / 2);
  const elip = (K, x, y, rx, ry, cls) => `<ellipse class="xf ${cls}" cx="${K.n(x)}" cy="${K.n(y)}" rx="${K.n(rx)}" ry="${K.n(ry)}"/>`;
  const pill = (K, x, y, t, cls = 'fc') => { const w = Math.max(26, String(t).length * 7 + 12); return K.r(x - w / 2, y - 12, w, 24, cls, 12) + K.t(x, y + 4, t, 's'); };
  // Valeria: cabeza, cola de caballo, cuerpo y piernas.
  const vale = (K, x, y) => K.c(x + 8, y - 6, 5, 'fg') + K.c(x, y, 10, 'fc') + K.r(x - 11, y + 13, 22, 27, 'fa', 9) + K.l(x - 6, y + 40, x - 7, y + 54) + K.l(x + 6, y + 40, x + 7, y + 54);
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  // Lugares que aceptan las fichas en cualquier orden (los elementos de un conjunto no tienen orden).
  const enSet = (q, p) => { const r = [...p.metas]; return q.map(l => { const k = r.indexOf(l[0]); if (k < 0) return false; r.splice(k, 1); return true; }); };
  const avisaSet = (q, p) => {
    const i = enSet(q, p).indexOf(false), f = q[i][0];
    if (p.metas.includes(f)) return `${f} ya está puesto: en un conjunto nada se repite. ${p.mira}`;
    return p.trampas?.[f] || p.mira;
  };
  const figura = (nombre, d) => { XG.figura(nombre, d); ariGuia(nombre, 'figura'); };
  const rotula = (nombre, d) => { XG.rotula(nombre, { fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), aviso: avisa, bien: p => p.ok, ...d }); ariGuia(nombre, 'rotula'); };
  const marca = (nombre, d) => { XG.marca(nombre, d); ariGuia(nombre, 'marca'); };
  const tiros = (nombre, d) => { XG.tiros(nombre, d); ariGuia(nombre, 'tiros'); };

  // Fichas que se arrastran a cualquier sitio de la escena; cada una vale por la zona donde queda.
  // params { els: [{ t, z, por }], ok }.  d = { alto, zona(x, y, p) → zona (−1 = bandeja), sitios[zona], nz(p), fondo(K, p, f), lee, pie }
  const casa = (p, i, H) => { const n = p.els.length, g = Math.min(56, 280 / Math.max(1, n - 1)); return [par(170 + (i - (n - 1) / 2) * g), par(H - 22)]; };
  const arrastra = (nombre, d) => figura(nombre, {
    ini: p => Object.assign({}, ...p.els.map((_, i) => { const [x, y] = casa(p, i, d.alto); return { [`x${i}`]: x, [`y${i}`]: y }; })),
    manijas: p => p.els.map((e, i) => ({ k: [`x${i}`, `y${i}`], min: [20, 14], max: [320, d.alto - 14], paso: 2, rot: () => e.t, en: v => [v[`x${i}`], v[`y${i}`]], de: (x, y) => [x, y] })),
    ok: (v, p) => p.els.every((e, i) => d.zona(v[`x${i}`], v[`y${i}`], p) === e.z),
    sol: p => { const n = {}; return Object.assign({}, ...p.els.map((e, i) => { const k = n[e.z] || 0; n[e.z] = k + 1; const [x, y] = d.sitios[e.z][k]; return { [`x${i}`]: x, [`y${i}`]: y }; })); },
    texto: p => p.els.map(e => `${e.t}: ${d.nz(p)[e.z]}`).join('; '), alto: () => d.alto, ms: 1100, pie: d.pie,
    dib(v, K, p, f) {
      const fichas = f ? K.f(f, p.els.map((e, i) => { const x = v[`x${i}`], y = v[`y${i}`]; return K.c(x, y, 16, d.zona(x, y, p) === e.z ? 'fo' : 'ff') + K.t(x, y + 4, e.t, 's'); }).join('')) : '';
      return d.fondo(K, p, f) + fichas;
    },
    lee: (v, p) => (d.lee ? d.lee(p) : ''),
    aviso(v, p) {
      const z = i => d.zona(v[`x${i}`], v[`y${i}`], p), i = p.els.findIndex((e, k) => z(k) !== e.z), e = p.els[i];
      return z(i) < 0 ? `${e.t} sigue en la bandeja: todo tiene su lugar, también afuera.` : `${e.t} no va en «${d.nz(p)[z(i)]}»: ${e.por}`;
    },
    bien: (v, p) => p.ok,
  });
  const lista = (p, z) => p.els.filter(e => z.includes(e.z)).map(e => `\\text{${e.t}}`).join(', ');

  // ============================================================================== 1 · qué es un conjunto
  // Las frases que sí forman un conjunto.  params { casos: [{ t: [renglón, renglón], si, no }] }
  const sit2 = (n, y0, h = 50) => rango(n).map(i => ({ x: 87 + (i % 2) * 166, y: y0 + Math.floor(i / 2) * 58, w: 158, h }));
  marca('cj-bien-definido', {
    sitios: p => sit2(p.casos.length, 62), alto: p => 40 + Math.ceil(p.casos.length / 2) * 58,
    fondo: (K, p) => K.r(4, 4, 332, 40 + Math.ceil(p.casos.length / 2) * 58 - 8, 'fc', 10) + vale(K, 26, 14) + K.t(52, 30, 'El tablero de Vale', 'ta', 'start'),
    cara: (K, p, i) => { const s = sit2(p.casos.length, 62)[i], [a, b] = p.casos[i].t; return b ? K.t(s.x, s.y - 3, a, 's') + K.t(s.x, s.y + 13, b, 's') : K.t(s.x, s.y + 5, a, 's'); },
    sol: p => rango(p.casos.length).filter(i => p.casos[i].si),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !p.casos[k].si); return i >= 0 ? p.casos[i].no : 'Falta alguna: busca las que cualquier persona decidiría igual.'; },
    bien: () => 'En esas, ante cualquier cosa se sabe sin discutir si entra o no.', texto: p => p.casos.filter(c => c.si).map(c => c.t.join(' ').trim()).join('; '), pie: 'Toca todas las que forman un conjunto.',
  });

  // La lonchera solo lleva lo que cumple la regla.  params { els, regla, nombre, ok }   zonas: 0 adentro, 1 en la mesa
  arrastra('cj-lonchera', {
    alto: 226, pie: 'Arrastra a la lonchera lo que cumple la regla.',
    zona: (x, y) => (x >= 92 && x <= 248 && y >= 40 && y <= 132 ? 0 : 1),
    sitios: [[[126, 74], [214, 74], [170, 104], [170, 64]], [[30, 204], [86, 204], [254, 204], [310, 204]]], nz: () => ['dentro de la lonchera', 'en la mesa'],
    fondo(K, p, f) {
      let h = K.l(8, 182, 332, 182, 'lm') + vale(K, 40, 70) + K.r(256, 52, 76, 26, 'fc', 10) + K.t(294, 70, p.nota, 's');
      h += K.arc(170, 40, 24, 0, 180, 'gr') + K.r(92, 40, 156, 92, 'fc', 16) + K.r(92, 40, 156, 18, 'fa', 9) + K.t(170, 54, `${p.nombre}: ${p.regla}`, 's');
      return h + K.f(f, K.t(170, 160, `${p.nombre} = {${p.els.filter(e => !e.z).map(e => e.t).join(', ')}}`, 'to'));
    },
    lee: p => `$${p.nombre} = \\{${lista(p, [0])}\\}$`,
  });

  // ∈ o ∉ en cada renglón; al comprobar, el conjunto muestra sus elementos.  params { nombre, rows, set, metas, fichas, mira, trampas, ok }
  rotula('cj-pertenece', {
    slots: p => p.rows.map((_, i) => ({ x: 148, y: 34 + i * 44, w: 40, h: 34 })), alto: p => 34 + p.rows.length * 44 + 2,
    fondo(K, p, f) {
      let h = p.rows.map((t, i) => K.t(120, 40 + i * 44, t, '', 'end') + K.t(184, 40 + i * 44, p.nombre, 'b')).join('');
      h += elip(K, 270, 104, 62, 80, 'fa') + K.t(270, 46, p.nombre, 'b ta');
      h += f ? K.f(f, p.set.map((t, i) => K.t(270, 116 + (i - (p.set.length - 1) / 2) * 22, t, 's')).join('')) : K.t(270, 120, '?', 'B tm');
      return h;
    },
  });

  // De la regla a la lista: los elementos entre llaves, en cualquier orden.  params { nombre, metas, fichas, mira, trampas, hi, paso, ok }
  rotula('cj-extension', {
    slots: p => p.metas.map((_, i) => ({ x: 170 + (i - (p.metas.length - 1) / 2) * 52, y: 44, w: 44, h: 38 })), alto: () => 158, juzga: enSet, aviso: avisaSet,
    fondo(K, p, f) {
      const n = p.metas.length, x0 = 170 - (n - 1) / 2 * 52 - 30, x1 = 170 + (n - 1) / 2 * 52 + 30;
      let h = K.t(x0 - 34, 52, `${p.nombre} =`, 'b', 'end') + K.t(x0, 54, '{', 'B') + K.t(x1, 54, '}', 'B');
      for (let i = 1; i < n; i++) h += K.t(170 + (i - n / 2) * 52, 60, ',', 'b');
      const X = k => 26 + k * 288 / p.hi;
      let g = K.l(20, 118, 320, 118, 'gr');
      for (let k = 0; k <= p.hi; k++) g += K.l(X(k), k % p.paso ? 114 : 110, X(k), k % p.paso ? 122 : 126, k % p.paso ? 'lm' : '') + (k % p.paso ? '' : K.t(X(k), 144, k, 's'));
      for (let k = 0; k + p.paso <= p.hi; k += p.paso) g += K.arc(X(k + p.paso / 2), 112, X(p.paso / 2) - X(0), 0, 180, 'lg');
      return h + K.f(f, g + p.metas.map(m => K.c(X(+m), 118, 6, 'fG')).join(''));
    },
  });

  // Cada regla con su lista.  params { rows, metas, fichas, mira, trampas, ok }
  rotula('cj-traduce', {
    slots: p => p.rows.map((_, i) => ({ x: 268, y: 32 + i * 56, w: 104, h: 38 })), alto: p => 32 + p.rows.length * 56 - 6,
    fondo: (K, p, f) => p.rows.map((t, i) => K.r(6, 14 + i * 56, 196, 36, 'fc', 10) + K.t(104, 37 + i * 56, `{x : ${t}}`, 's') + K.f(f, K.t(209, 38 + i * 56, '=', 'b to'))).join(''),
  });

  // Por comprensión: armar la regla que da exactamente el conjunto.  params { meta: [..], N, maxK }   v { k, t }
  const regla = (v, p) => rango(p.N).map(i => i + 1).filter(x => x % v.k === 0 && x <= v.t);
  const mismo = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  figura('cj-regla', {
    ini: () => ({ k: 1, t: 1 }), alto: () => 220, ms: 1500, pie: 'Mueve las dos perillas.',
    manijas: p => [{ k: 'k', min: 1, max: p.maxK, paso: 1, et: 'múltiplos de' }, { k: 't', min: 1, max: p.N, paso: 1, et: 'sin pasar de' }],
    ok: (v, p) => mismo(regla(v, p), p.meta), sol: p => ({ k: p.meta[0], t: p.meta.at(-1) }),
    texto: p => `múltiplos de ${p.meta[0]} que no pasan de ${p.meta.at(-1)} (sirve cualquier tope menor que ${p.meta.at(-1) + p.meta[0]})`,
    dib(v, K, p, f) {
      const k = R(v.k), t = R(v.t), mio = regla({ k, t }, p), col = 20, w = 300 / col;
      let h = '';
      for (const i of rango(p.N)) {
        const x = 20 + (i % col) * w, y = 18 + Math.floor(i / col) * 28, n = i + 1, en = mio.includes(n), meta = p.meta.includes(n);
        h += K.r(x + 1, y, w - 2, 24, en ? 'fa' : 'fc', 4) + K.t(x + w / 2, y + 16, n, 's');
        if (f && meta) h += K.f(f, K.r(x - 1, y - 2, w + 2, 28, 'fn lo gr', 5));
      }
      h += K.t(170, 92, `{x : x es múltiplo de ${k}, x ≤ ${t}}`, 's tm');
      return h + K.f(f, K.t(170, 114, mismo(mio, p.meta) ? `da justo {${p.meta.join(', ')}}` : `da {${mio.slice(0, 8).join(', ')}${mio.length > 8 ? ', …' : ''}}`, mismo(mio, p.meta) ? 'to' : 'tf'));
    },
    lee: v => `$\\{x : x \\text{ es múltiplo de } ${R(v.k)},\\ x \\le ${R(v.t)}\\}$`,
    aviso(v, p) {
      const s = regla(v, p), extra = s.find(x => !p.meta.includes(x)), falta = p.meta.find(x => !s.includes(x));
      if (!s.length) return 'Con ese tope no entra ningún número: súbelo.';
      if (v.k !== p.meta[0]) return extra != null ? `Con múltiplos de ${v.k} entra el ${extra}, que no está en el conjunto.` : `Con múltiplos de ${v.k} falta el ${falta}: el salto es más corto.`;
      return falta != null ? `El tope deja afuera al ${falta}.` : `El tope deja entrar al ${extra}, que no está en el conjunto.`;
    },
    bien: (v, p) => `Múltiplos de ${p.meta[0]} sin pasar de ${R(v.t)}: justo los ${p.meta.length} del conjunto.`,
  });

  // Letras de un letrero: el cardinal no cuenta las repetidas.  params { w, nombre, max }   v { n }
  const distintas = w => [...new Set(w.split(''))];
  figura('cj-sin-repetir', {
    ini: () => ({ n: 0 }), alto: () => 212, ms: 1800, pie: 'Mueve la perilla hasta el cardinal.',
    manijas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, et: 'elementos distintos' }],
    ok: (v, p) => v.n === distintas(p.w).length, sol: p => ({ n: distintas(p.w).length }),
    texto: p => `$${p.nombre} = \\{${distintas(p.w).map(c => c.toLowerCase()).join(', ')}\\}$, $n(${p.nombre}) = ${distintas(p.w).length}$`,
    dib(v, K, p, f) {
      const L = p.w.split(''), d = distintas(p.w), n = R(v.n), tw = Math.min(30, 300 / L.length), D = c => 170 + (d.indexOf(c) - (d.length - 1) / 2) * 34;
      let h = K.r(170 - L.length * tw / 2 - 8, 8, L.length * tw + 16, 42, 'fg', 8);
      h += elip(K, 170, 106, 140, 34, 'fa') + K.t(24, 84, p.nombre, 'b ta', 'start');
      if (!f) h += rango(n).map(i => K.r(170 + (i - (n - 1) / 2) * 30 - 11, 95, 22, 22, 'fn d', 6)).join('');
      L.forEach((c, j) => {
        const x0 = 170 + (j - (L.length - 1) / 2) * tw, y0 = 34, x1 = D(c), y1 = 111, rep = L.indexOf(c) !== j;
        const x = x0 + (x1 - x0) * f, y = y0 + (y1 - y0) * f;
        h += K.t(x0, y0, c, 'b');
        if (f) h += K.f(rep ? 1 - f : 1, pill(K, x, y - 4, c.toLowerCase(), rep ? 'ff' : 'fc'));
      });
      return h + K.f(f, K.t(170, 160, `${L.length} letras, ${d.length} distintas`, n === d.length ? 'to' : 'tf'));
    },
    lee: (v, p) => `$n(${p.nombre}) = ${R(v.n)}$`,
    aviso(v, p) { const d = distintas(p.w).length; return v.n === p.w.length ? `Contaste las ${p.w.length} letras: las repetidas son un solo elemento.` : v.n > d ? 'Hay menos letras distintas: busca las que se repiten.' : 'Te faltó alguna letra distinta: recorre el letrero de una en una.'; },
    bien: (v, p) => `${p.w.length} letras en el letrero, pero solo ${v.n} distintas.`,
  });

  // En movimiento: cuántos elementos tiene.  params { tiros: [{ q, ver, nombre, els, tot }] }
  tiros('cj-tiro-cardinal', {
    perilla: () => ({ et: 'Elementos', min: 0, max: 10, lee: v => `${v} ${v === 1 ? 'elemento' : 'elementos'}` }), meta: t => t.els.length, alto: 176, ms: 1600,
    dib(t, v, K, p, f) {
      const k = (v || 0) * f, m = t.els.length;
      let h = K.t(170, 24, t.ver, 'b ta') + elip(K, 170, 88, 140, 36, 'fa') + K.t(22, 64, t.nombre, 'b', 'start');
      for (const i of rango(Math.ceil(k))) { const q = Math.min(1, k - i), x = 170 + (i - ((v || 0) - 1) / 2) * 26; h += K.c(x, 40 + 48 * q, 9, f >= 1 ? (v === m ? 'fo' : 'ff') : 'fG'); }
      return h + K.f(f >= 1 ? 1 : 0, t.els.map((e, i) => pill(K, 170 + (i - (m - 1) / 2) * 46, 150, e)).join(''));
    },
    falla: (t, v) => (v === t.tot ? 'Contaste todo, también lo repetido: cada elemento va una sola vez.' : v > t.els.length ? 'Te pasaste: algo se repite o no cumple la regla.' : 'Te quedaste corto: falta algún elemento distinto.'),
    cuenta: t => `$n(${t.nombre}) = ${t.els.length}$`, pie: 'Estira hasta el cardinal y suelta.',
  });

  // ============================================================================== 2 · tipos de conjuntos y relaciones
  // Cuántos elementos tiene cada conjunto.  params { cards, metas, fichas, mira, trampas, ok }
  rotula('cj-cuantos', {
    slots: p => p.cards.map((_, i) => ({ x: 284, y: 28 + i * 46, w: 92, h: 36 })), alto: p => 28 + p.cards.length * 46 - 6,
    fondo(K, p, f) {
      return p.cards.map((t, i) => {
        const y = 28 + i * 46, m = p.metas[i];
        let h = K.t(8, y + 5, t, 's', 'start') + elip(K, 206, y, 26, 17, 'fc');
        const n = m === 'infinitos' ? 5 : +m;
        const dentro = m === '0' ? K.t(206, y + 6, '∅', 'b') : rango(Math.min(n, 5)).map(j => K.c(206 + (j - (Math.min(n, 5) - 1) / 2) * 9, y, 3, 'fG')).join('') + (m === 'infinitos' ? K.t(234, y + 4, '…', 's') : '');
        return h + K.f(f, dentro);
      }).join('');
    },
  });

  // Camisetas en la cancha: el conjunto de los que hicieron gol está dentro del equipo.  params { els, ok }   zonas 0 A, 1 B sin A, 2 afuera
  const inA2 = (x, y) => Math.hypot(x - 130, y - 98) <= 44, inB2 = (x, y) => ((x - 180) / 132) ** 2 + ((y - 98) / 80) ** 2 <= 1;
  arrastra('cj-camisetas', {
    alto: 248, pie: 'Arrastra cada camiseta a su zona.',
    zona: (x, y) => (inA2(x, y) ? 0 : inB2(x, y) ? 1 : 2),
    sitios: [[[118, 86], [142, 112]], [[230, 70], [256, 110], [220, 138]], [[36, 160], [300, 168]]], nz: p => [`A: ${p.na}`, `B sin A`, 'fuera del equipo'],
    fondo(K, p, f) {
      let h = K.r(14, 10, 312, 176, 'fc', 8) + K.l(170, 10, 170, 186, 'ls') + K.c(170, 98, 26, 'fn ls');
      h += elip(K, 180, 98, 132, 80, 'fg') + K.c(130, 98, 44, 'fa') + K.t(230, 40, `B: ${p.nb}`, 's tg') + K.t(130, 156, `A: ${p.na}`, 's ta');
      return h + K.f(f, K.t(54, 34, 'A ⊆ B', 'b to'));
    },
  });

  // Cuáles caben en B.  params { B: 'texto', casos: [{ t, si, no }], falta }
  marca('cj-cabe-en', {
    sitios: p => sit2(p.casos.length, 96, 48), alto: p => 70 + Math.ceil(p.casos.length / 2) * 58,
    fondo: (K, p) => elip(K, 170, 38, 130, 26, 'fa') + K.t(170, 45, p.B, 'b'),
    cara: (K, p, i) => { const s = sit2(p.casos.length, 96, 48)[i]; return K.t(s.x, s.y + 6, p.casos[i].t, 'b'); },
    sol: p => rango(p.casos.length).filter(i => p.casos[i].si),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !p.casos[k].si); if (i >= 0) return p.casos[i].no; const j = p.casos.findIndex((c, k) => c.si && !on[k]); return p.casos[j].falta || 'Falta otro: revisa cada elemento contra B.'; },
    bien: () => 'Todos sus elementos están en B: el vacío y B mismo también cuentan.', texto: p => p.casos.filter(c => c.si).map(c => c.t).join('; '), pie: 'Toca todos los que son subconjuntos.',
  });

  // ∈, ⊆ o ⊄ entre cada pareja.  params { B, rows, metas, fichas, mira, trampas, ok }
  rotula('cj-simbolos', {
    slots: p => p.rows.map((_, i) => ({ x: 150, y: 30 + i * 44, w: 40, h: 34 })), alto: p => 30 + p.rows.length * 44 - 4,
    fondo(K, p, f) {
      let h = p.rows.map((t, i) => K.t(122, 37 + i * 44, t, 'b', 'end') + K.t(184, 37 + i * 44, 'B', 'b') + K.f(f, K.t(14, 37 + i * 44, t.startsWith('{') || t === '∅' ? 'conjunto' : 'elemento', 's tm', 'start'))).join('');
      return h + elip(K, 270, 30 + (p.rows.length - 1) * 22, 56, 62, 'fa') + K.t(270, 36 + (p.rows.length - 1) * 22, p.B, 'b') + K.t(270, 12 + 6, 'B', 's ta');
    },
  });

  // Completar B para que sea igual a A.  params { A: [..], fijas: [..], palabra, metas, fichas, mira, trampas, ok }
  rotula('cj-gemelo', {
    slots: () => [{ x: 232, y: 104, w: 40, h: 36 }, { x: 278, y: 104, w: 40, h: 36 }], alto: () => 172, juzga: enSet, aviso: avisaSet,
    fondo(K, p, f) {
      const PA = p.A.map((_, i) => [90 + (i % 2 ? 22 : -22), 62 + Math.floor(i / 2) * 42]);
      let h = elip(K, 90, 84, 72, 58, 'fa') + elip(K, 255, 84, 72, 58, 'fg') + K.t(24, 22, 'A', 'b ta') + K.t(322, 22, 'B', 'b tg', 'end');
      h += p.A.map((c, i) => K.t(PA[i][0], PA[i][1] + 6, c, 'b')).join('') + p.fijas.map((c, i) => K.t(232 + i * 46, 66, c, 'b')).join('');
      h += K.t(90, 162, `A: letras de ${p.palabra}`, 's tm');
      const B = [...p.fijas, ...p.metas], PB = B.map((_, i) => [232 + (i % 2) * 46, 60 + Math.floor(i / 2) * 44]);
      return h + K.f(f, p.A.map((c, i) => { const j = B.indexOf(c); return j < 0 ? '' : K.l(PA[i][0] + 8, PA[i][1], PB[j][0] - 12, PB[j][1], 'lo d'); }).join('') + K.t(255, 162, 'A = B', 's to'));
    },
  });

  // Todos los subconjuntos: un plato por cada uno, en cualquier orden.  params { a, b, na, nb, metas, fichas, mira, trampas, ok }
  rotula('cj-arma-partes', {
    slots: p => p.metas.map((_, i) => ({ x: 50 + i * 80, y: 62, w: 72, h: 36 })), alto: () => 150, juzga: enSet, aviso: avisaSet,
    fondo(K, p, f) {
      let h = p.metas.map((_, i) => elip(K, 50 + i * 80, 70, 38, 22, 'fc')).join('') + K.t(170, 22, `${p.a} = ${p.na}   ·   ${p.b} = ${p.nb}`, 's tm');
      return h + K.f(f, K.t(170, 118, `${p.na}: sí o no · ${p.nb}: sí o no`, 's') + K.t(170, 140, '2 · 2 = 4 subconjuntos', 'to'));
    },
  });

  // Cuántos elementos comparten: los círculos se acercan.  params { A, B, na, nb, k0, por }   v { k }
  const comunes = p => p.A.filter(x => p.B.includes(x));
  figura('cj-traslapa', {
    ini: p => ({ k: p.k0 }), alto: () => 230, ms: 1500, pie: 'Mueve la perilla: los círculos se acercan.',
    manijas: p => [{ k: 'k', min: 0, max: Math.min(p.A.length, p.B.length), paso: 1, et: 'elementos en común' }],
    ok: (v, p) => v.k === comunes(p).length, sol: p => ({ k: comunes(p).length }),
    texto: p => (comunes(p).length ? `comparten ${comunes(p).join(', ')}` : '$A \\cap B = \\varnothing$: son disjuntos'),
    dib(v, K, p, f) {
      const k = v.k, m = Math.min(p.A.length, p.B.length), d = 56 - 44 * k / m;
      let h = K.t(12, 22, `A: ${p.A.join(', ')}`, 's ta', 'start') + K.t(328, 22, `B: ${p.B.join(', ')}`, 's tg', 'end');
      h += K.c(170 - d, 98, 50, 'fa') + K.c(170 + d, 98, 50, 'fg') + K.t(170 - d - 30, 60, p.na, 's ta') + K.t(170 + d + 30, 60, p.nb, 's tg');
      if (!f) h += rango(R(k)).map(i => K.r(159, 98 + (i - (R(k) - 1) / 2) * 20 - 8, 22, 16, 'fn d', 5)).join('');
      const c = comunes(p);
      return h + K.f(f, K.t(170, 172, c.length ? `en común: ${c.join(', ')}` : 'en común: ninguno', k === c.length ? 'to' : 'tf'));
    },
    lee: (v, p) => `$n(${'A \\cap B'}) = ${R(v.k)}$`,
    aviso: (v, p) => (comunes(p).length === 0 ? p.por : v.k > comunes(p).length ? 'Comparten menos: revisa cada uno de A en la lista de B.' : 'Comparten más: revisa cada uno de A en la lista de B.'),
    bien: p => 'Cuentas hechas sobre las listas, no sobre el dibujo.',
  });

  // En movimiento: cuántos subconjuntos.  params { tiros: [{ q, n, c }] }
  tiros('cj-tiro-partes', {
    perilla: () => ({ et: 'Subconjuntos', min: 0, max: 40, lee: v => `${v}` }), meta: t => 2 ** t.n, alto: 176, ms: 1700,
    dib(t, v, K, p, f) {
      const k = (v || 0) * f, m = 2 ** t.n;
      let h = K.t(170, 20, t.ver, 'b ta');
      for (const i of rango(Math.ceil(k))) { const q = Math.min(1, k - i), x = 26 + (i % 10) * 32, y = 46 + Math.floor(i / 10) * 30; h += K.f(q, K.r(x - 11, y - 11 + (1 - q) * -16, 22, 22, f >= 1 ? (v === m ? 'fo' : 'ff') : 'fg', 6)); }
      return h + K.f(f >= 1 ? 1 : 0, K.t(170, 170, `${t.n} elementos: 2 elevado a ${t.n} = ${m}`, v === m ? 's to' : 's tf'));
    },
    falla: (t, v) => (v === 2 * t.n ? 'Sumaste 2 por elemento: cada elemento nuevo duplica, se multiplica.' : v === 2 ** t.n - 1 ? 'Te faltó uno: el vacío también es subconjunto.' : v > 2 ** t.n ? 'Te pasaste: cada elemento solo da dos caminos, va o no va.' : 'Te quedaste corto: cada elemento duplica lo que había.'),
    cuenta: t => `$2^{${t.n}} = ${2 ** t.n}$`, pie: 'Estira hasta el número de subconjuntos y suelta.',
  });

  // ============================================================================== 3 · operaciones
  // Dos círculos dentro del universo: a = solo A, i = los dos, b = solo B, o = afuera.
  const zonaP = (k, x, y, r, d) => { const hh = Math.sqrt(r * r - d * d), u = y - hh, w = y + hh, A = `A${r} ${r} 0`; return k === 'a' ? `M${x} ${u} ${A} 1 0 ${x} ${w} ${A} 0 1 ${x} ${u} Z` : k === 'i' ? `M${x} ${u} ${A} 0 0 ${x} ${w} ${A} 0 0 ${x} ${u} Z` : `M${x} ${u} ${A} 1 1 ${x} ${w} ${A} 0 0 ${x} ${u} Z`; };
  const pz = (k, cls, ...g) => `<path class="xf ${cls}" d="${zonaP(k, ...g)}"/>`;
  const mini = (K, ks, x, y) => K.r(x - 30, y - 16, 60, 32, ks.includes('o') ? 'fa' : 'fc', 5) + ['a', 'i', 'b'].map(k => pz(k, ks.includes(k) ? 'fa' : 'fop', x, y, 13, 7)).join('') + K.c(x - 7, y, 13, 'fn') + K.c(x + 7, y, 13, 'fn');

  // Frutas de dos jugos en el diagrama.  params { els, na, nb, ok }   zonas 0 solo A, 1 los dos, 2 solo B, 3 afuera
  arrastra('cj-jugos', {
    alto: 228, pie: 'Arrastra cada fruta a su zona.',
    zona: (x, y) => { if (y > 176) return -1; const a = Math.hypot(x - 130, y - 90) <= 64, b = Math.hypot(x - 210, y - 90) <= 64; return a && b ? 1 : a ? 0 : b ? 2 : 3; },
    sitios: [[[88, 70], [88, 112]], [[170, 70], [170, 112]], [[252, 70], [252, 112]], [[296, 152], [44, 152]]], nz: p => [`solo ${p.na}`, 'en los dos', `solo ${p.nb}`, 'en la nevera, fuera de los dos'],
    fondo: (K, p, f) => K.r(14, 8, 312, 168, 'fc', 10) + K.c(130, 90, 64, 'fa') + K.c(210, 90, 64, 'fg') + K.t(20, 24, `A: ${p.na}`, 's ta', 'start') + K.t(170, 168, 'U: frutas de la nevera', 's tm') + K.t(320, 24, `B: ${p.nb}`, 's tg', 'end') +
      K.f(f, pz('i', 'fo sn', 170, 90, 64, 40) + K.t(170, 50, 'A ∩ B', 's to')),
    lee: p => `$A \\cap B = \\{${lista(p, [1])}\\}$`,
  });

  // Resultado de cada operación con las letras de dos palabras.  params { wa, wb, ops: [[rótulo, zonas]], metas, fichas, mira, trampas, ok }
  rotula('cj-opera', {
    slots: p => p.ops.map((_, i) => ({ x: 236, y: 50 + i * 44, w: 176, h: 36 })), alto: p => 50 + p.ops.length * 44 - 6,
    fondo: (K, p, f) => K.t(170, 18, `A: letras de ${p.wa}     B: letras de ${p.wb}`, 's ta') +
      p.ops.map(([t, ks], i) => K.t(14, 56 + i * 44, t, 'b', 'start') + K.f(f, mini(K, ks, 104, 50 + i * 44))).join(''),
  });

  // Elegir la operación de la frase; la escena pinta la que se elige.  params { els: [{ t, z }], op, na, nb, ok, mira }   v { o }
  const OPS = [['∪', ['a', 'i', 'b']], ['∩', ['i']], ['A−B', ['a']], ['B−A', ['b']], ['△', ['a', 'b']]];
  const SZ = { a: [[90, 70], [90, 110]], i: [[170, 90]], b: [[250, 70], [250, 110]], o: [[34, 156], [306, 156]] };
  figura('cj-elige-op', {
    ini: () => ({ o: 0 }), alto: () => 238, ms: 1400, pie: 'Arrastra la ficha a la operación.',
    manijas: () => [{ k: 'o', min: 0, max: 4, paso: 1, rot: v => OPS[R(v.o)][0], en: v => [50 + v.o * 60, 210], de: x => (x - 50) / 60 }],
    ok: (v, p) => v.o === p.op, sol: p => ({ o: p.op }), texto: p => `$${['A \\cup B', 'A \\cap B', 'A - B', 'B - A', 'A \\triangle B'][p.op]}$`,
    dib(v, K, p, f) {
      const o = R(v.o), zs = OPS[o][1], n = { a: 0, i: 0, b: 0, o: 0 };
      let h = K.r(14, 8, 312, 170, 'fc', 10) + ['a', 'i', 'b'].map(k => pz(k, zs.includes(k) ? 'fa sn' : 'fop', 170, 90, 60, 40)).join('') + K.c(130, 90, 60, 'fn') + K.c(210, 90, 60, 'fn');
      h += K.t(20, 24, `A: ${p.na}`, 's ta', 'start') + K.t(320, 24, `B: ${p.nb}`, 's tg', 'end') + K.l(50, 210, 290, 210, 'lm') + rango(5).map(i => K.c(50 + i * 60, 210, 3, 'fM')).join('');
      h += p.els.map(e => { const [x, y] = SZ[e.z][n[e.z]++]; const sale = zs.includes(e.z); return pill(K, x, y, e.t, f && sale ? (o === p.op ? 'fo' : 'ff') : 'fc'); }).join('');
      const toca = p.els.filter(e => zs.includes(e.z)).map(e => e.t);
      return h + K.f(f, K.t(170, 194, `reciben: ${toca.join(', ') || 'nadie'}`, o === p.op ? 's to' : 's tf'));
    },
    lee: v => `$${['A \\cup B', 'A \\cap B', 'A - B', 'B - A', 'A \\triangle B'][R(v.o)]}$`,
    aviso: (v, p) => p.mira[R(v.o)], bien: (v, p) => p.ok,
  });

  // El complemento: tocar los casilleros que no están en A.  params { n, A: [..], regla, falta1 }
  const loc = i => ({ x: 34 + (i % 6) * 54, y: 70 + Math.floor(i / 6) * 70, w: 46, h: 60 });
  marca('cj-casilleros', {
    sitios: p => rango(p.n).map(loc), alto: p => 44 + Math.ceil(p.n / 6) * 70,
    fondo: (K, p) => K.t(170, 20, `U: casilleros del 1 al ${p.n}   ·   A: ${p.regla}`, 's ta'),
    cara: (K, p, i) => { const s = loc(i); return K.r(s.x - 17, s.y - 24, 34, 48, 'fc', 4) + K.c(s.x + 11, s.y + 4, 2, 'fM') + K.l(s.x - 10, s.y - 16, s.x + 10, s.y - 16, 'lm') + K.t(s.x, s.y + 2, i + 1, 'b'); },
    sol: p => rango(p.n).filter(i => !p.A.includes(i + 1)),
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.A.includes(k + 1)); if (i >= 0) return `El ${i + 1} está en A, y A' son los que no están en A.`; const j = rango(p.n).find(k => !on[k] && !p.A.includes(k + 1)); return j + 1 === 1 && p.falta1 ? p.falta1 : `Falta el ${j + 1}: no está en A, así que va en A'.`; },
    bien: () => "A' reúne todo lo del universo que se quedó fuera de A.", texto: p => `$A' = \\{${rango(p.n).map(i => i + 1).filter(x => !p.A.includes(x)).join(', ')}\\}$`, pie: "Toca todos los casilleros de A'.",
  });

  // Tres conjuntos: cada número a su zona.  params { els: [{ t, z (bits A=1, B=2, C=4), por }], ea, eb, ec, ok }
  const C3 = [[138, 74], [202, 74], [170, 128]];
  const S3 = [[[40, 140]], [[104, 54]], [[236, 54]], [[170, 46]], [[170, 152]], [[134, 102]], [[206, 102]], [[170, 80]]];
  const NZ3 = p => ['ninguno de los tres', `solo ${p.ea}`, `solo ${p.eb}`, `${p.ea} y ${p.eb}, no ${p.ec}`, `solo ${p.ec}`, `${p.ea} y ${p.ec}, no ${p.eb}`, `${p.eb} y ${p.ec}, no ${p.ea}`, 'los tres'];
  arrastra('cj-tres-zonas', {
    alto: 252, pie: 'Arrastra cada número a su zona.',
    zona: (x, y) => (y > 200 ? -1 : C3.reduce((s, [a, b], k) => s + (Math.hypot(x - a, y - b) <= 54 ? 1 << k : 0), 0)),
    sitios: S3, nz: NZ3,
    fondo: (K, p, f) => K.r(10, 8, 320, 192, 'fc', 10) + K.c(...C3[0], 54, 'fa') + K.c(...C3[1], 54, 'fg') + K.c(...C3[2], 54, 'ff') +
      K.t(80, 30, `A: ${p.ea}`, 's ta', 'end') + K.t(262, 30, `B: ${p.eb}`, 's tg', 'start') + K.t(232, 180, `C: ${p.ec}`, 's tf', 'start') + K.t(16, 194, p.u, 's tm', 'start') +
      K.f(f, K.t(170, 85, '', 's')),
  });

  // Encuesta: cuántos hacen las dos cosas.  params { T, a, b, n, na, nb }   v { k }
  figura('cj-encuesta', {
    ini: () => ({ k: 0 }), alto: () => 232, ms: 1500, pie: 'Mueve la perilla: el cruce crece.',
    manijas: p => [{ k: 'k', min: 0, max: Math.min(p.a, p.b), paso: 1, et: 'hacen las dos cosas' }],
    ok: (v, p) => p.a + p.b - v.k + p.n === p.T, sol: p => ({ k: p.a + p.b + p.n - p.T }),
    texto: p => { const k = p.a + p.b + p.n - p.T; return `$${p.a} + ${p.b} - ${k} + ${p.n} = ${p.T}$: ${k} hacen las dos`; },
    dib(v, K, p, f) {
      const k = R(v.k), m = Math.min(p.a, p.b), d = 62 - 48 * k / m, tot = p.a + p.b - k + p.n;
      let h = K.r(14, 6, 312, 160, 'fc', 10) + K.c(170 - d, 94, 56, 'fa') + K.c(170 + d, 94, 56, 'fg');
      h += K.t(22, 24, `${p.na}: ${p.a}`, 's ta', 'start') + K.t(318, 24, `${p.nb}: ${p.b}`, 's tg', 'end') + K.t(318, 158, `ninguno: ${p.n}`, 's tm', 'end');
      h += K.t(170 - d - 28, 100, p.a - k, 'b') + K.t(170 + d + 28, 100, p.b - k, 'b') + (k ? K.t(170, 100, k, 'b ta') : '');
      return h + K.f(f, K.t(170, 186, `${p.a - k} + ${k} + ${p.b - k} + ${p.n} = ${tot}`, tot === p.T ? 'b to' : 'b tf'));
    },
    lee: (v, p) => `$${p.a} + ${p.b} - ${R(v.k)} + ${p.n} = ${p.a + p.b - R(v.k) + p.n}$`,
    aviso(v, p) { const t = p.a + p.b - v.k + p.n; return t > p.T ? `Con ${v.k} en el cruce la suma da ${t}, más que ${p.T}: hay más gente en el medio.` : `Con ${v.k} en el cruce la suma da ${t}, menos que ${p.T}: hay menos gente en el medio.`; },
    bien: (v, p) => `${p.a - v.k} + ${v.k} + ${p.b - v.k} + ${p.n} = ${p.T}: cada persona contada una vez.`,
  });

  // La tienda: llenar las cuatro zonas desde el centro.  params { T, na, nb, a, b, metas: [solo A, los dos, solo B, ninguno], fichas, mira, trampas, ok }
  rotula('cj-zonas-tienda', {
    slots: () => [{ x: 96, y: 112, w: 46, h: 38 }, { x: 170, y: 112, w: 44, h: 38 }, { x: 244, y: 112, w: 46, h: 38 }, { x: 52, y: 172, w: 46, h: 30 }], alto: () => 192,
    aviso: (q, p) => { const i = [1, 0, 2, 3].find(k => q[k][0] !== p.metas[k]); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    fondo(K, p, f) {
      let h = rango(9).map(i => K.r(16 + i * 34.7, 4, 34.7, 16, i % 2 ? 'fc' : 'ff', 2)).join('');
      h += K.r(16, 24, 308, 164, 'fc', 8) + K.c(132, 112, 62, 'fa') + K.c(208, 112, 62, 'fg');
      h += K.t(64, 44, `${p.na}: ${p.a}`, 's ta') + K.t(276, 44, `${p.nb}: ${p.b}`, 's tg') + K.t(318, 182, `${p.T} clientes`, 's tm', 'end');
      return h + K.f(f, K.t(234, 166, `${p.metas.join(' + ')} = ${p.T}`, 's to'));
    },
  });

  // En movimiento: contar sin repetir.  params { tiros: [{ q, a, b, i, u?, pide: 'union' | 'cruce', c }] }
  const res = t => (t.pide === 'cruce' ? t.a + t.b - t.u : t.a + t.b - t.i);
  tiros('cj-tiro-union', {
    perilla: () => ({ et: 'Personas', min: 0, max: 40, lee: v => `${v}` }), meta: res, alto: 170, ms: 1600,
    dib(t, v, K, p, f) {
      const k = (v || 0) * f, U = 7.2, i = t.pide === 'cruce' ? res(t) : t.i, ok = f >= 1 && v === res(t);
      let h = K.c(130, 52, 40, 'fa') + K.c(186, 52, 40, 'fg') + K.t(70, 24, `${t.na} ${t.a}`, 's ta', 'end') + K.t(246, 24, `${t.nb} ${t.b}`, 's tg', 'start');
      h += K.t(158, 58, t.pide === 'cruce' ? '?' : i, 'b') + K.t(318, 58, t.pide === 'cruce' ? `en total ${t.u}` : 'en total ?', 's tm', 'end');
      h += K.r(24, 112, k * U, 22, f >= 1 ? (ok ? 'fo' : 'ff') : 'fA', 4) + K.l(24, 106, 24, 140, '');
      return h + K.f(f >= 1 ? 1 : 0, K.t(24 + Math.max(k * U, 30), 160, `${v}`, 'b', 'end'));
    },
    falla: (t, v) => (t.pide === 'cruce' ? (v === t.a + t.b ? 'Esa es la suma de los dos grupos: al total le falta restarle los repetidos.' : 'Suma los dos grupos y mira cuánto se pasa del total: eso es el cruce.') : v === t.a + t.b ? 'Contaste dos veces a los que están en los dos.' : v === t.a + t.b - 2 * t.i ? 'Quitaste el cruce dos veces: se resta una sola vez.' : 'Suma los dos grupos y resta una vez los que están en los dos.'),
    cuenta: t => (t.pide === 'cruce' ? `$${t.a} + ${t.b} - ${t.u} = ${res(t)}$` : `$${t.a} + ${t.b} - ${t.i} = ${res(t)}$`), pie: 'Estira hasta tu número y suelta.',
  });
}
;
//#archivo js/explora-angulo.js
// Explora · escena «angulo» (spec 2026-11-23-explora-leccion-interactiva, lección trig-41a): una rueda donde el lado terminal
// se arrastra con el dedo. Se puede girar más de una vuelta y hacia atrás; una espiral muestra el giro (positivo, color del
// curso; negativo, naranja). En las explicaciones, cada momento puede mostrar el radio (`radio`), el arco sobre la
// circunferencia (`arco`), radios de un radián puestos uno tras otro (`radios`) o un rótulo propio (`etiqueta`).
// Va después de js/explora.js (usa XP, XPD, XS, xpSpring, xpTick, xpMenos, xpClamp).

const xpGcd = (a, b) => (b ? xpGcd(b, a % b) : a);
// Grados enteros → radianes con π (en TeX y en texto plano).
function xpRad(deg, tex = true) {
  if (!deg) return '0';
  const g = xpGcd(Math.abs(deg), 180), n = Math.abs(deg / g), d = 180 / g, sg = deg < 0 ? (tex ? '-' : '−') : '';
  const pi = tex ? '\\pi' : 'π', num = n === 1 ? pi : `${n}${pi}`;
  if (d === 1) return `${sg}${num}`;
  return tex ? `${sg}\\tfrac{${num}}{${d}}` : `${sg}${num}/${d}`;
}
const xpGiro = x => ((x % 360) + 540) % 360 - 180;   // diferencia de ángulos en [−180, 180)

// Ángulo: `meta` (grados) o, con `cot`, cualquier coterminal de `cot` distinto de él. `etq`: 'grados', 'rad' o 'ambos'.
XP.angulo = {
  ini: p => ({ deg: p.desde ?? 0 }),
  ok: (s, p) => (p.cot != null ? s.deg !== p.cot && ((s.deg - p.cot) % 360 + 360) % 360 === 0 : s.deg === p.meta),
  sol: p => ({ deg: p.cot != null ? p.cot + 360 : p.meta }),
  lee(s, p) {
    const g = `${s.deg}^\\circ`, r = xpRad(s.deg);
    return `$\\theta = ${p.etq === 'rad' ? r : p.etq === 'grados' ? g : `${g} = ${r}`}$`;
  },
  dice(s, p = {}) {
    const d = s.deg, a = Math.abs(d), v = Math.floor(a / 360), r = a % 360;
    if (!d) return p.pista || 'Arrastra el lado terminal para girar.';
    if (v) return `${v === 1 ? 'Una vuelta' : `${v} vueltas`}${r ? ` y ${r}° más` : v === 1 ? ' exacta' : ' exactas'}, ${d > 0 ? 'hacia adelante' : 'hacia atrás'}.`;
    return `Giraste ${a}° ${d > 0 ? 'contra las agujas del reloj: positivo' : 'como las agujas del reloj: negativo'}.`;
  },
};

XPD.angulo = (stage, p, s, api) => {
  const W = 340, H = 236, CX = 170, CY = 116, R = 82, lo = p.min ?? -720, hi = p.max ?? 720, paso = p.paso || 15;
  stage.innerHTML = `<svg class="xp-svg xa" viewBox="0 0 ${W} ${H}" role="slider" tabindex="0" aria-label="Ángulo: flechas para girar ${paso}°, Re Pág y Av Pág para un cuarto de vuelta" aria-valuemin="${lo}" aria-valuemax="${hi}">
    <line class="xa-ax" x1="${CX - R - 40}" y1="${CY}" x2="${CX + R + 40}" y2="${CY}"/>
    <line class="xa-ax" x1="${CX}" y1="${CY - R - 26}" x2="${CX}" y2="${CY + R + 26}"/>
    <circle class="xa-circ" cx="${CX}" cy="${CY}" r="${R}"/><g class="xp-dyn"></g></svg>`;
  const svg = stage.firstChild, dyn = svg.lastChild;
  let c = s.deg, touched = false, stop = null, lastD = s.deg, flags = {}, prev = 0;
  const P = (deg, r) => [CX + r * Math.cos(deg * Math.PI / 180), CY - r * Math.sin(deg * Math.PI / 180)];
  const camino = (a, b, rf) => {
    const n = Math.max(2, Math.ceil(Math.abs(b - a) / 4)), pts = [];
    for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; pts.push(P(t, rf(t)).map(v => v.toFixed(1)).join(' ')); }
    return 'M' + pts.join(' L');
  };
  function draw() {
    const d = Math.round(c), neg = c < 0, RAD = 180 / Math.PI;
    if (d !== lastD) {
      if (Math.round(d / paso) !== Math.round(lastD / paso)) XS.tick(d / 24);
      if (Math.trunc(d / 360) !== Math.trunc(lastD / 360)) XS.pop();   // una vuelta completa
      lastD = d;
    }
    let h = '';
    // Sobre la circunferencia: radios de un radián, uno tras otro, o el arco que recorre el ángulo.
    if (flags.radios && Math.abs(c) > 0.5) {
      const sg = Math.sign(c);
      for (let k = 0; k * RAD < Math.abs(c); k++) {
        h += `<path class="xa-rad${k % 2 ? ' b' : ''}" d="${camino(sg * k * RAD, sg * Math.min((k + 1) * RAD, Math.abs(c)), () => R)}"/>`;
        if ((k + 1) * RAD <= Math.abs(c)) { const m = P(sg * (k + 0.5) * RAD, R + 15); h += `<text class="xa-rl" x="${m[0]}" y="${m[1] + 5}">${k + 1}</text>`; }
      }
    } else if (flags.arco && Math.abs(c) > 0.5) {
      h += `<path class="xa-rad" d="${camino(0, c, () => R)}"/>`;
      if (Math.abs(Math.abs(c) - RAD) < 1.5) { const m = P(c / 2, R + 15); h += `<text class="xa-rl" x="${m[0]}" y="${m[1] + 5}">r</text>`; }
    }
    if (flags.radio) h += `<line class="xa-r" x1="${CX}" y1="${CY}" x2="${CX + R}" y2="${CY}"/><text class="xa-rl" x="${CX + R / 2}" y="${CY + 18}">r</text>`;
    // El giro: una espiral que se abre con cada vuelta, con su flecha.
    if (Math.abs(c) > 1) {
      const rf = t => 20 + 9 * Math.abs(t) / 360, e = P(c, rf(c)), e0 = P(c - Math.sign(c) * 8, rf(c - Math.sign(c) * 8));
      const ang = Math.atan2(e[1] - e0[1], e[0] - e0[0]);
      h += `<path class="xa-spin${neg ? ' neg' : ''}" d="${camino(0, c, rf)}"/>`
        + `<path class="xa-spin${neg ? ' neg' : ''}" d="M${e[0] - 9 * Math.cos(ang - 0.5)} ${e[1] - 9 * Math.sin(ang - 0.5)} L${e[0]} ${e[1]} L${e[0] - 9 * Math.cos(ang + 0.5)} ${e[1] - 9 * Math.sin(ang + 0.5)}"/>`;
    }
    const t = P(c, R + 14), lb = P(c, R + 50);
    h += `<line class="xa-ini" x1="${CX}" y1="${CY}" x2="${CX + R + 14}" y2="${CY}"/>`
      + `<line class="xa-term${neg ? ' neg' : ''}" x1="${CX}" y1="${CY}" x2="${t[0]}" y2="${t[1]}"/>`
      + `<circle class="xa-o" cx="${CX}" cy="${CY}" r="3.5"/>`;
    if (!touched) h += `<circle class="xp-halo" cx="${t[0]}" cy="${t[1]}" r="12"/>`;
    h += `<g class="xp-tok${neg ? ' flip' : ''}"><circle cx="${t[0]}" cy="${t[1]}" r="11"/></g>`;
    const etq = p.etq || 'ambos';
    const calc = etq === 'rad' ? xpRad(d, false) : etq === 'grados' ? `${xpMenos(d)}°` : `${xpMenos(d)}° = ${xpRad(d, false)}`;
    const txt = flags.etiqueta != null ? (Math.abs(c - (flags.a ?? c)) < 0.5 ? flags.etiqueta : '') : calc;
    const w = txt.length * 8, sn = Math.sin(c * Math.PI / 180);
    if (Math.abs(sn) > 0.8) {   // arriba o abajo: al lado de la manija
      const der = t[0] + 20 + w <= W - 4;
      h += `<text class="xa-lab" text-anchor="${der ? 'start' : 'end'}" x="${der ? t[0] + 20 : t[0] - 20}" y="${t[1] + 5}">${txt}</text>`;
    } else h += `<text class="xa-lab" x="${xpClamp(lb[0], w / 2 + 4, W - w / 2 - 4)}" y="${xpClamp(lb[1] + 5, 16, H - 6)}">${txt}</text>`;
    dyn.innerHTML = h;
    svg.setAttribute('aria-valuenow', String(d));
    svg.setAttribute('aria-valuetext', `${d} grados`);
  }
  const raw = e => {
    const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width - CX, y = (e.clientY - r.top) * H / r.height - CY;
    return Math.atan2(-y, x) * 180 / Math.PI;
  };
  const fija = () => { const d = xpClamp(Math.round(c / paso) * paso, lo, hi); if (d !== s.deg) { s = { deg: d }; xpTick(); api.set(s, true); } };
  let dedo = null;
  const lejos = e => { const r = svg.getBoundingClientRect(); return Math.hypot((e.clientX - r.left) * W / r.width - CX, (e.clientY - r.top) * H / r.height - CY) > 18; };
  svg.onpointerdown = e => {
    if (dedo != null || !lejos(e)) return;
    dedo = e.pointerId; touched = true; stop?.();
    try { svg.setPointerCapture(e.pointerId); } catch (er) { /* sin captura */ }
    svg.classList.add('drag');
    prev = raw(e); c = xpClamp(c + xpGiro(prev - c), lo, hi);   // el lado terminal salta al dedo por el camino más corto
    fija(); draw();
    svg.onpointermove = ev => {
      if (ev.pointerId !== dedo) return;
      const a = raw(ev);
      if (lejos(ev)) { c = xpClamp(c + xpGiro(a - prev), lo, hi); fija(); draw(); }
      prev = a;
    };
  };
  svg.onpointerup = svg.onpointercancel = e => {
    if (!svg.onpointermove || e.pointerId !== dedo) return;
    dedo = null; svg.onpointermove = null; svg.classList.remove('drag');
    api.set(s);   // la meta cuenta donde se suelta
    stop = xpSpring(c, s.deg, x => { c = x; draw(); });
  };
  svg.onkeydown = e => {
    const k = { ArrowRight: paso, ArrowUp: paso, ArrowLeft: -paso, ArrowDown: -paso, PageUp: 90, PageDown: -90 }[e.key];
    if (k == null && e.key !== 'Home') return;
    e.preventDefault(); touched = true; stop?.();
    c = e.key === 'Home' ? 0 : xpClamp(s.deg + k, lo, hi);
    s = { deg: Math.round(c) }; xpTick(); api.set(s); draw();
  };
  draw();
  return Object.assign(() => stop?.(), { mover(x, m) { touched = true; if (m) flags = m; c = x; s = { deg: Math.round(x) }; draw(); } });
};
;
//#archivo js/explora-numeros.js
// Explora · escenas de números (Preuniversitario, mundo 1 «Cálculo mental»; spec 2026-11-23-explora-leccion-interactiva):
//   barras    fracciones: una barra que se corta en partes iguales (regla de abajo) y se llena arrastrando; al cortar, lo
//             tomado conserva su tamaño (1/2 = 2/4 = 4/8 se ve). Con `total`, cada parte muestra cuánto vale.
//   cien      porcentajes: una cuadrícula de 100 que se pinta arrastrando; `quita` marca las casillas que se quitan.
//   potencia  potencias y raíces: factores en fichas y puntos que se multiplican al arrastrar el exponente; con modo 'lado',
//             un cuadrado que crece al arrastrar el lado.
// En las explicaciones (`muestra`) cada escena tiene `anima(m, done)` y `salta(momentos)`. Va después de js/explora.js.

const xpGcd2 = (a, b) => (b ? xpGcd2(b, a % b) : Math.abs(a));
const xpNum = x => String(Math.round(x * 1000) / 1000).replace('-', '−');                 // 0.8, 12, 2.5 (sin ceros de más)
const xpNumTex = x => String(Math.round(x * 1000) / 1000);
const xpFrac = (n, d) => (d === 1 ? `${n}` : `\\tfrac{${n}}{${d}}`);
// Miles con espacio (la app usa el punto como decimal): 100 000 en texto y 100\,000 en TeX.
const xpMiles = (v, tex) => String(v).replace(/\B(?=(\d{3})+$)/g, tex ? '\\,' : ' ');

// ---------------------------------------------------------------------------------------------------------------- barras
// Práctica: meta [n, d] (la fracción pedida), d inicial, cortar (se puede cambiar el número de partes), dpide (con cuántas
// partes debe quedar), total (cantidad).
XP.barras = {
  ini: p => ({ d: p.d ?? (p.meta ? p.meta[1] : 4), n: p.n ?? 0 }),
  ok: (s, p) => s.n > 0 && s.n * p.meta[1] === p.meta[0] * s.d && (!p.dpide || s.d === p.dpide),   // dpide: con ese número de partes
  sol: p => {
    const d = p.dpide ?? (p.cortar ? p.meta[1] : (p.d ?? p.meta[1]));
    return { d, n: p.meta[0] * d / p.meta[1] };
  },
  lee(s, p) {
    if (!s.n) return p.total ? `$\\text{cada parte} = ${xpNumTex(p.total / s.d)}$` : '';
    if (p.total) return `$${xpFrac(s.n, s.d)} \\text{ de } ${p.total} = ${xpNumTex(s.n * p.total / s.d)}$`;
    const g = xpGcd2(s.n, s.d);
    return `$${xpFrac(s.n, s.d)}${g > 1 ? ` = ${xpFrac(s.n / g, s.d / g)}` : ''}$`;
  },
  dice(s, p) {
    if (!s.n) return `Arrastra sobre la barra para tomar partes.${p.cortar ? ' Con la regla de abajo eliges en cuántas cortar.' : ''}`;
    if (s.d === 1) return `La barra está entera: ${s.n ? 'la tomaste toda' : 'córtala con la regla de abajo'}.`;
    return `Cortaste en ${s.d} partes iguales y tomaste ${s.n}.${p.total ? ` Cada parte vale ${xpNum(p.total / s.d)}.` : ''}`;
  },
};

XPD.barras = (stage, p, s, api) => {
  const W = 340, X0 = 20, BW = 300;
  let vis = p.meta ? [{ n: s.n, d: s.d, total: p.total, f: s.n / s.d }] : [];   // en una explicación, las barras las pone cada momento
  let stop = null, arr = null;
  stage.innerHTML = `<svg class="xp-svg xb" viewBox="0 0 ${W} 150" role="img" aria-label="Barras de fracciones"></svg>`;
  const svg = stage.firstChild;
  const maxB = Math.max(1, ...(p.momentos || []).map(m => (m.barras || []).length));
  const conTotal = p.total != null || (p.momentos || []).some(m => (m.barras || []).some(b => b.total != null));
  const alto = () => (p.meta ? (p.cortar ? 150 : 104) + (p.total != null && !p.cortar ? 16 : 0) : maxB * 62 + 12 + (conTotal ? 20 : 0));
  function draw() {
    const H = alto(); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const conEt = vis.some(b => b.label), x0 = conEt ? 64 : X0, bw = conEt ? 256 : BW, bh = maxB > 1 ? 30 : 44;
    let h = '';
    vis.forEach((b, i) => {
      const y = p.meta ? 18 : 16 + i * 62, pw = bw / b.d;
      if (b.label) h += `<text class="xb-lab" x="${x0 - 12}" y="${y + bh / 2 + 6}">${b.label}</text>`;
      h += `<rect class="xb-out" x="${x0}" y="${y}" width="${bw}" height="${bh}" rx="7"/>`;
      if (b.f > 0.001) h += `<rect class="xb-fill" x="${x0}" y="${y}" width="${bw * Math.min(1, b.f)}" height="${bh}" rx="7"/>`;
      for (let k = 1; k < b.d; k++) h += `<line class="xb-cut" x1="${x0 + k * pw}" y1="${y}" x2="${x0 + k * pw}" y2="${y + bh}"/>`;
      if (b.total != null && b.d <= 10 && Number.isInteger(b.total / b.d)) {
        for (let k = 0; k < b.d; k++) h += `<text class="xb-val${k < b.n ? ' on' : ''}" x="${x0 + (k + 0.5) * pw}" y="${y + bh + 16}">${xpNum(b.total / b.d)}</text>`;
      }
    });
    if (p.meta && p.cortar) {   // regla de cortes: de 1 a 12 partes
      const y = 118, X = k => X0 + (k - 1) / 11 * BW;
      h += `<line class="xb-rule" x1="${X0}" y1="${y}" x2="${X0 + BW}" y2="${y}"/>`;
      for (let k = 1; k <= 12; k++) h += `<line class="xb-tk" x1="${X(k)}" y1="${y - 4}" x2="${X(k)}" y2="${y + 4}"/>`;
      h += `<text class="xb-rl" x="${X0}" y="${y - 12}" text-anchor="start">partes</text>`
        + `<g class="xp-tok"><circle cx="${X(s.d)}" cy="${y}" r="13"/><text x="${X(s.d)}" y="${y + 5}">${s.d}</text></g>`;
    }
    svg.innerHTML = h;
  }
  if (p.meta) {
    const at = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * alto() / r.height]; };
    const mueve = e => {
      const [x, y] = at(e);
      if (arr === 'cortar') {
        const d = xpClamp(Math.round((x - X0) / BW * 11) + 1, 1, 12);
        if (d !== s.d) { s = { d, n: Math.round(f0 * d) }; XS.tick(d); xpTick(); api.set(s, true); }   // lo tomado conserva su tamaño
      } else {
        const n = x < X0 ? 0 : xpClamp(Math.ceil((x - X0) / BW * s.d), 0, s.d);   // la parte que toca el dedo
        if (n !== s.n) { s = { d: s.d, n }; XS.tick(n); xpTick(); api.set(s, true); }
      }
      vis = [{ n: s.n, d: s.d, total: p.total, f: s.n / s.d }]; draw();
    };
    let f0 = 0, dedo = null;
    svg.onpointerdown = e => {
      if (dedo != null) return;
      dedo = e.pointerId;
      const [, y] = at(e);
      arr = p.cortar && y > 96 ? 'cortar' : 'llenar'; f0 = s.n / s.d;
      try { svg.setPointerCapture(e.pointerId); } catch (er) { /* sin captura */ }
      mueve(e); svg.onpointermove = ev => { if (ev.pointerId === dedo) mueve(ev); };
    };
    svg.onpointerup = svg.onpointercancel = e => { if (!arr || e.pointerId !== dedo) return; arr = null; dedo = null; svg.onpointermove = null; api.set(s); };
  }
  draw();
  const aplica = m => (m.barras || []).map((b, i) => ({ ...b, f0: vis[i]?.f ?? 0, f: b.n / b.d }));
  return Object.assign(() => stop?.(), {
    anima(m, done) {
      const nuevas = aplica(m);
      if (!nuevas.length) { const t = setTimeout(done, 300); return () => clearTimeout(t); }
      if (nuevas.length !== vis.length || nuevas.some((b, i) => b.d !== vis[i]?.d)) XS.pop();
      vis = nuevas.map(b => ({ ...b, f: b.f0 }));
      stop = xpTween(0, 1, m.ms || 1100, t => { vis = nuevas.map(b => ({ ...b, f: b.f0 + (b.f - b.f0) * t })); draw(); }, done);
      return () => stop?.();
    },
    salta(ms) { const u = [...ms].reverse().find(m => m.barras); if (u) { vis = aplica(u); draw(); } },
  });
};

// ------------------------------------------------------------------------------------------------------------------ cien
XP.cien = {
  ini: p => ({ k: p.k ?? 0 }),
  ok: (s, p) => s.k === p.meta,
  sol: p => ({ k: p.meta }),
  lee(s, p) {
    const k = s.k;
    let t = `${k}\\,\\% = \\tfrac{${k}}{100} = ${xpNumTex(k / 100)}`;
    if (p.total) t += ` \\quad ${k}\\,\\% \\text{ de } ${p.total} = ${xpNumTex(k * p.total / 100)}`;
    return `$${t}$`;
  },
  dice(s, p) {
    if (!s.k) return 'Arrastra sobre la cuadrícula para pintar casillas.';
    return `${s.k} de cada 100 casillas.${p.total ? ` Cada casilla vale ${xpNum(p.total / 100)}.` : ''}`;
  },
};

XPD.cien = (stage, p, s, api) => {
  const C = 19, G = 3, S = 10 * C + 9 * G, W = 340, X0 = (W - S) / 2, Y0 = 6;
  let vis = { k: s.k, quita: 0 }, stop = null, arr = false, lastK = s.k;
  stage.innerHTML = `<svg class="xp-svg xc100" viewBox="0 0 ${W} ${S + 12}" role="img" aria-label="Cuadrícula de 100 casillas"></svg>`;
  const svg = stage.firstChild;
  function draw() {
    const k = Math.round(vis.k), q = vis.quita || 0;
    if (k !== lastK) { if (Math.abs(k - lastK) <= 3 || k % 5 === 0) XS.tick(k / 6); lastK = k; }
    let h = '';
    for (let i = 0; i < 100; i++) {
      const r = Math.floor(i / 10), c = i % 10;
      const cls = i < k - q ? 'on' : i < k ? 'quita' : '';
      h += `<rect class="xc-cell ${cls}" x="${X0 + c * (C + G)}" y="${Y0 + r * (C + G)}" width="${C}" height="${C}" rx="4"/>`;
    }
    svg.innerHTML = h;
  }
  if (p.meta != null) {
    const celda = e => {
      const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width - X0, y = (e.clientY - r.top) * (S + 12) / r.height - Y0;
      const c = xpClamp(Math.floor(x / (C + G)), 0, 9), f = xpClamp(Math.floor(y / (C + G)), 0, 9);
      return y < -6 ? 0 : f * 10 + c + 1;
    };
    const mueve = e => { const k = celda(e); if (k !== s.k) { s = { k }; xpTick(); api.set(s, true); } vis = { k: s.k, quita: 0 }; draw(); };
    svg.onpointerdown = e => { if (arr) return; arr = e.pointerId; try { svg.setPointerCapture(e.pointerId); } catch (er) { /* sin captura */ } mueve(e); svg.onpointermove = ev => { if (ev.pointerId === arr) mueve(ev); }; };
    svg.onpointerup = svg.onpointercancel = e => { if (arr === false || e.pointerId !== arr) return; arr = false; svg.onpointermove = null; api.set(s); };
  }
  draw();
  return Object.assign(() => stop?.(), {
    anima(m, done) {
      const k0 = Math.round(vis.k) - (vis.quita || 0), k1 = m.k ?? vis.k, q = m.quita || 0;
      vis = { k: k0, quita: 0 };
      stop = xpTween(k0, k1, m.ms || Math.min(1800, 300 + Math.abs(k1 - k0) * 22), x => { vis = { k: x, quita: 0 }; draw(); }, () => {
        if (!q) return done();
        XS.nope(); vis = { k: k1, quita: q }; draw(); const t = setTimeout(done, 500); stop = () => clearTimeout(t);
      });
      return () => stop?.();
    },
    salta(ms) { const u = [...ms].reverse().find(m => m.k != null); if (u) { vis = { k: u.k, quita: u.quita || 0 }; draw(); } },
  });
};

// -------------------------------------------------------------------------------------------------------------- potencia
// modo 'exp' (por defecto): base b, se arrastra el exponente e (0..max), meta = e pedido.
// modo 'lado': se arrastra el lado s de un cuadrado (1..max), meta = lado pedido.
XP.potencia = {
  ini: p => (p.modo === 'lado' ? { s: p.desde ?? 1 } : { e: p.desde ?? 1 }),
  ok: (s, p) => (p.modo === 'lado' ? s.s === p.meta : s.e === p.meta),
  sol: p => (p.modo === 'lado' ? { s: p.meta } : { e: p.meta }),
  lee(s, p) {
    if (p.modo === 'lado') return `$${s.s}^2 = ${s.s * s.s} \\quad\\Rightarrow\\quad \\sqrt{${s.s * s.s}} = ${s.s}$`;
    const b = p.base, e = s.e;
    if (e === 0) return `$${b}^0 = 1$`;
    if (e === 1) return `$${b}^1 = ${b}$`;
    return e > 5 && b >= 10 ? `$${b}^{${e}} = ${xpMiles(b ** e, true)}$` : `$${b}^{${e}} = ${Array(e).fill(b).join(' \\cdot ')} = ${xpMiles(b ** e, true)}$`;
  },
  dice(s, p) {
    if (p.modo === 'lado') return s.s === 1 ? 'Un cuadrado de lado 1 tiene una sola casilla.' : `Un cuadrado de lado ${s.s} tiene ${s.s * s.s} casillas.`;
    const e = s.e;
    return e === 0 ? 'Ningún factor: la potencia vale 1.' : `${e} ${e === 1 ? 'factor' : 'factores'} de ${p.base}: ${xpMiles(p.base ** e)}.`;
  },
};

XPD.potencia = (stage, p, s, api) => {
  const W = 340, H = 214, TY = 196, X0 = 30, TW = 280, max = p.max ?? (p.modo === 'lado' ? 10 : 6), min = p.modo === 'lado' ? 1 : 0;
  let vis = p.modo === 'lado' ? { s: s.s ?? 1 } : { e: s.e ?? 1, base: p.base }, arr = false, stop = null;
  stage.innerHTML = `<svg class="xp-svg xpw" viewBox="0 0 ${W} ${H}" role="img" aria-label="Potencias"></svg>`;
  const svg = stage.firstChild;
  // Puntos: b^e en un rectángulo de b^⌈e/2⌉ × b^⌊e/2⌋, agrupados de b en b; o el cuadrado de lado s.
  function puntos(cols, rows, grp, y0, y1) {
    if (cols * rows > 400) return '';
    const gw = Math.max(0, Math.ceil(cols / grp) - 1), gh = Math.max(0, Math.ceil(rows / grp) - 1);
    const st = Math.min((TW - gw * 6) / cols, (y1 - y0 - gh * 6) / rows, 22), r = Math.max(1.6, st * 0.36);
    const w = cols * st + gw * 6, hh = rows * st + gh * 6, x0 = (W - w) / 2, yy = y0 + (y1 - y0 - hh) / 2;
    let h = '';
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      h += `<circle class="xpw-dot" cx="${x0 + i * st + Math.floor(i / grp) * 6 + st / 2}" cy="${yy + j * st + Math.floor(j / grp) * 6 + st / 2}" r="${r}"/>`;
    }
    return h;
  }
  function draw() {
    let h = '';
    if (p.modo === 'lado' || vis.s != null) {
      const n = Math.round(vis.s ?? 1);
      h += puntos(n, n, 100, 8, 160) + `<text class="xpw-big" x="${W / 2}" y="${p.meta != null ? 182 : 196}">lado ${n} · ${n * n} ${n === 1 ? 'casilla' : 'casillas'}</text>`;
    } else if (vis.grupos) {   // las leyes: grupos de factores que se cuentan
      const b = vis.base; let x = 0;
      const fichas = vis.grupos.map((g, gi) => Array(g).fill(0).map((_, k) => ({ gi, k })));
      const todas = fichas.flat(), cw = Math.min(34, (TW - (vis.grupos.length - 1) * 14) / todas.length);
      const tw = todas.length * cw + (vis.junta ? 0 : (vis.grupos.length - 1) * 14), x0 = (W - tw) / 2;
      fichas.forEach((g, gi) => {
        g.forEach(() => { h += `<g class="xpw-chip g${gi % 3}"><rect x="${x0 + x}" y="60" width="${cw - 4}" height="34" rx="7"/><text x="${x0 + x + (cw - 4) / 2}" y="83">${b}</text></g>`; x += cw; });
        if (!vis.junta) { h += `<text class="xpw-sub" x="${x0 + x - g.length * cw / 2 - 2}" y="120">${b}${'⁰¹²³⁴⁵⁶⁷⁸⁹'[g.length] || ''}</text>`; x += 14; }
      });
      if (vis.junta) h += `<text class="xpw-big" x="${W / 2}" y="130">${b}${'⁰¹²³⁴⁵⁶⁷⁸⁹'[todas.length] || ''} · ${todas.length} factores</text>`;
    } else {
      const b = vis.base, e = Math.round(vis.e);
      const n = Math.min(e, 8), cw = Math.min(36, TW / Math.max(1, n));
      for (let k = 0; k < n; k++) h += `<g class="xpw-chip g0"><rect x="${(W - n * cw) / 2 + k * cw}" y="8" width="${cw - 4}" height="30" rx="7"/><text x="${(W - n * cw) / 2 + k * cw + (cw - 4) / 2}" y="29">${b}</text></g>`;
      const v = b ** e, c = b ** Math.ceil(e / 2), r = b ** Math.floor(e / 2);
      h += v <= 400 ? puntos(c, r, b, 46, p.meta != null ? 170 : 186) : `<text class="xpw-big" x="${W / 2}" y="112">${xpMiles(v)}</text>`;
    }
    if (p.meta != null) {   // control: el exponente (o el lado) se arrastra
      const X = k => X0 + (k - min) / (max - min) * TW, cur = p.modo === 'lado' ? s.s : s.e;
      h += `<line class="xb-rule" x1="${X0}" y1="${TY}" x2="${X0 + TW}" y2="${TY}"/>`;
      for (let k = min; k <= max; k++) h += `<line class="xb-tk" x1="${X(k)}" y1="${TY - 4}" x2="${X(k)}" y2="${TY + 4}"/>`;
      h += `<g class="xp-tok"><circle cx="${X(cur)}" cy="${TY}" r="12"/><text x="${X(cur)}" y="${TY + 5}">${cur}</text></g>`;
    }
    svg.innerHTML = h;
  }
  if (p.meta != null) {
    let dedo = null;
    const mueve = e => {
      const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width;
      const v = xpClamp(Math.round((x - X0) / TW * (max - min)) + min, min, max);
      const cur = p.modo === 'lado' ? s.s : s.e;
      if (v !== cur) { s = p.modo === 'lado' ? { s: v } : { e: v }; XS.hop(v); xpTick(); api.set(s, true); }
      vis = p.modo === 'lado' ? { s: s.s } : { e: s.e, base: p.base }; draw();
    };
    // Solo la franja de la regla mueve el control: sobre los puntos se puede desplazar la página.
    svg.onpointerdown = e => {
      const r = svg.getBoundingClientRect();
      if (dedo != null || (e.clientY - r.top) * H / r.height < 165) return;
      dedo = e.pointerId; arr = true; try { svg.setPointerCapture(e.pointerId); } catch (er) { /* sin captura */ }
      mueve(e); svg.onpointermove = ev => { if (ev.pointerId === dedo) mueve(ev); };
    };
    svg.onpointerup = svg.onpointercancel = e => { if (!arr || e.pointerId !== dedo) return; arr = false; dedo = null; svg.onpointermove = null; api.set(s); };
  }
  draw();
  return Object.assign(() => stop?.(), {
    anima(m, done) {
      if (m.grupos) { vis = { base: m.base ?? vis.base ?? p.base, grupos: m.grupos, junta: !!m.junta }; XS.pop(); draw(); const t = setTimeout(done, 700); return () => clearTimeout(t); }
      if (m.s != null) {
        const a = vis.s ?? 1; vis = { s: a };
        stop = xpTween(a, m.s, m.ms || 1200, x => { const n = Math.round(x); if (n !== Math.round(vis.s)) XS.hop(n); vis = { s: x }; draw(); }, done);
        return () => stop?.();
      }
      const base = m.base ?? vis.base ?? p.base, a = base === vis.base ? (vis.e ?? 0) : 0;   // otra base: se empieza de cero
      vis = { base, e: a };
      stop = xpTween(a, m.e ?? a, m.ms || 1300, x => { const n = Math.round(x); if (n !== Math.round(vis.e)) XS.hop(n); vis = { base, e: x }; draw(); }, done);
      return () => stop?.();
    },
    salta(ms) {
      const u = ms[ms.length - 1];
      vis = u.grupos ? { base: u.base ?? p.base, grupos: u.grupos, junta: !!u.junta } : u.s != null ? { s: u.s } : { base: u.base ?? p.base, e: u.e ?? 1 };
      draw();
    },
  });
};
;
//#archivo js/explora-alg-mundos-1-2.js
// Álgebra · mundos 1 (Teoría de Conjuntos: alg-0b y alg-0c) y 2 (La Recta Real), Explora. Ejemplos propios, que no salen en los ejercicios.
{
  const bola = (K, x, y, r, t, cls, tx = 'b') => K.c(x, y, r, cls) + K.t(x, y - r + 20, t, tx);
  // ---------------------------------------------------------------------------------------------------------- alg-0b
  const dentro = (v, K) => K.r(14, 8, 312, 160, 'fc', 10) + K.c(150 + 40 * (1 - v.in), 92, 66, 'fa') + K.t(150 + 40 * (1 - v.in) - 44, 46, 'B', 'b ta') + K.c(60 + 90 * v.in, 104, 30, 'fg') + K.t(60 + 90 * v.in, 110, 'A', 'b tg') + (v.p ? K.t(170, 190, v.p, 'ta') : '');
  const partes = (v, K) => {
    const n = Math.round(v.n), N = 2 ** n, e = ['t', 'c', 'm', 'q', 'n'], w = Math.min(58, 310 / Math.min(N, 8)); let h = K.t(170, 24, `{${e.slice(0, n).join(', ')}}`, 'b ta');
    for (let i = 0; i < N; i++) { const s = e.filter((_, k) => i >> k & 1).join(''); const f = Math.floor(i / 8), c = i % 8, x = 170 + (c - (Math.min(N, 8) - 1) / 2) * w; h += K.r(x - w / 2 + 2, 40 + f * 30, w - 4, 26, 'fa', 6) + K.t(x, 57 + f * 30, s || '∅', 's'); }
    return h;
  };
  // Árbol de las partes: cada elemento nuevo abre dos caminos (no llevarlo o llevarlo).
  const vPartes = (v, K) => {
    const el = ['a', 'b', 'c'], X = (k, i) => 340 * (i + 0.5) / 2 ** k, Y = k => 24 + k * 54; let s = '', nodos = '';
    for (let k = 0; k <= 3; k++) {
      const vis = Math.max(0, Math.min(1, v.n - k + 1)); if (vis < 0.02) continue;
      let a = '', b = '';
      for (let i = 0; i < 2 ** k; i++) {
        const t = el.filter((_, j) => j < k && (i >> (k - 1 - j)) & 1).join('') || '∅';
        if (k) a += K.l(X(k - 1, i >> 1), Y(k - 1) + 13, X(k, i), Y(k) - 13, i % 2 ? 'lg gr' : 'lm');
        b += K.r(X(k, i) - 17, Y(k) - 13, 34, 26, i % 2 ? 'fg' : k ? 'fc' : 'fa', 13) + K.t(X(k, i), Y(k) + 4, t, 's');
      }
      s += K.f(vis, a); nodos += K.f(vis, b);
      if (k) nodos += K.f(v.f, K.t(334, Y(k) - 24, '× 2', 's tg', 'end'));
    }
    const N = 2 ** Math.round(v.n);
    return s + nodos + K.f(v.n, K.t(12, 20, 'oro: se lleva', 's tg', 'start')) + K.t(170, 214, v.f > 0.5 ? '2 · 2 · 2 … = 2ⁿ' : `${N} ${N > 1 ? 'subconjuntos' : 'subconjunto'}`, 'b ta');
  };
  xpLec('alg-0b', [
    ['Estar contenido', xpMira('dibujo', 'Empecemos por la idea: un conjunto puede estar **dentro** de otro.', { dib: dentro, v: { in: 0, p: '' }, alto: 200 }, [
      ['A son los perros callejeros del barrio; B, todos los perros del barrio.', {}],
      ['Cada elemento de A también está en B: A cabe entero dentro.', { in: 1 }, '$A \\subseteq B$'],
      ['Se dice que A es **subconjunto** de B. Basta un solo elemento afuera para que no lo sea.', {}, '$A \\subseteq B$'],
      ['Además, B tiene perros con dueño, que no están en A: es un subconjunto propio.', {}, '$A \\subset B$'],
      ['Ojo: ∈ une un elemento con un conjunto; ⊆ une dos conjuntos.', {}, '$x \\in A, \\quad A \\subseteq B$'],
    ], '$A \\subseteq B$: todo elemento de A está en B. El elemento usa $\\in$; el conjunto, $\\subseteq$.'),
    xpHaz('fichas', 'Deja en A solo letras que hagan cierto $A \\subseteq B$, con B = {r, i, o, s}. Son tres.', { slots: [{ x: 170, y: 50, w: 220, h: 56, n: 3 }], fichas: ['r', 'a', 's', 'm', 'o'], meta: [['r', 's', 'o']], alto: 90, pista: 'Alguna de tus letras no está en B.' }, 'r, s y o están en B: $\\{r, s, o\\} \\subseteq B$.')],
    ['El vacío y los iguales', xpMira('dibujo', 'Segunda idea: el **vacío** cabe en todos, y dos iguales caben uno en el otro.', { dib: (v, K) => K.c(90, 84, 54, 'fa') + K.t(90, 90, v.a, 's') + K.c(250, 84, 54, 'fg') + K.t(250, 90, v.b, 's') + K.t(170, 92, v.m, 'b'), v: { a: 'a, m, o, r', b: 'r, o, m, a', m: '?' }, alto: 160 }, [
      ['Letras de AMOR y letras de ROMA. ¿Son conjuntos distintos?', {}],
      ['Cada uno está dentro del otro: son el mismo conjunto.', { m: '=' }, '$A \\subseteq B \\text{ y } B \\subseteq A$'],
      ['Ahora A son los triángulos de cuatro lados. No hay ninguno.', { a: '∅', b: 'figuras', m: '⊆' }, '$A = \\varnothing$'],
      ['El vacío no tiene elementos que se salgan: está contenido en todo conjunto.', {}, '$\\varnothing \\subseteq B$'],
      ['Pero {∅} no está vacío: es una caja con una caja vacía adentro.', { a: '{∅}', b: '1 cosa', m: '→' }, '$\\{\\varnothing\\} \\neq \\varnothing$'],
    ], 'Iguales: cada uno contenido en el otro. El vacío está contenido en todos.'),
    xpFila('Pon entre cada pareja el símbolo que va: 3 □ {1, 3}; {3} □ {1, 3}; {3, 1} □ {1, 3}.', ['3 □ {1, 3}', '{3} □ {1, 3}', '{3, 1} □ {1, 3}'], ['∈', '⊂', '='], ['∉'], 'Elemento con conjunto: pertenece. Uno menor que el otro: contenido. Los mismos: iguales.', 'Elemento, subconjunto propio e iguales.')],
    ['Todos los subconjuntos', xpMira('dibujo', 'Tercera idea: el **conjunto de partes** reúne todos los subconjuntos.', { dib: vPartes, v: { n: 0, f: 0 }, alto: 222 }, [
      ['El vacío tiene un solo subconjunto: él mismo.', {}, '$2^0 = 1$'],
      ['Con un elemento hay dos: no llevarlo o llevarlo.', { n: 1 }, '$2^1 = 2$'],
      ['Con dos, cuatro: cada subconjunto anterior sin el nuevo y con el nuevo.', { n: 2 }, '$2^2 = 4$'],
      ['Con tres, ocho. Cada elemento nuevo duplica.', { n: 3 }, '$2^3 = 8$'],
      ['Con n elementos: dos opciones por cada uno.', { f: 1 }, '$2^n$'],
    ], 'Un conjunto de n elementos tiene $2^n$ subconjuntos.'),
    xpMueve('¿Cuántos elementos hacen falta para tener **32** subconjuntos?', 230, { n: 1 }, [xpRegla('n', 0, 5, 'elementos')], { n: 5 }, partes, '$2^5 = 32$.', { lee: v => `$2^{${v.n}} = ${2 ** v.n}$` })],
    ['Ahora sí, un problema', xpMueve('Una hamburguesería cobra lo mismo por cualquier combinación de salsas, incluso ninguna. Quiere ofrecer **16** combinaciones. ¿Cuántas salsas necesita?', 230, { n: 1 }, [xpRegla('n', 0, 5, 'salsas')], { n: 4 }, partes, 'Cada salsa se pone o no: $2^4 = 16$.', { lee: v => `$2^{${v.n}} = ${2 ** v.n}$` })],
  ], 'Contenido es «todos los de uno están en el otro»; y hay $2^n$ subconjuntos.');

  // ---------------------------------------------------------------------------------------------------------- alg-0c
  const R = 62, h0 = Math.sqrt(R * R - 1444), T = 92 - h0, U = 92 + h0, ar = `A${R} ${R} 0`;
  const Z = { a: `M170 ${T} ${ar} 1 0 170 ${U} ${ar} 0 1 170 ${T} Z`, i: `M170 ${T} ${ar} 0 0 170 ${U} ${ar} 0 0 170 ${T} Z`, b: `M170 ${T} ${ar} 1 1 170 ${U} ${ar} 0 0 170 ${T} Z` };
  const pz = (k, c) => `<path class="xf ${c} sn" d="${Z[k]}"/>`;
  const venn = (v, K) => K.r(14, 10, 312, 164, v.o > 0.5 ? 'fa' : 'fc', 10) + ['a', 'i', 'b'].map(k => pz(k, v[k] > 0.5 ? 'fa' : 'fop')).join('') + K.c(132, 92, R, 'fn') + K.c(208, 92, R, 'fn') + K.t(66, 34, 'A', 'b ta') + K.t(274, 34, 'B', 'b tg') + [['ta', 102], ['ti', 170], ['tb', 238]].map(([k, x]) => K.t(x, 98, v[k] || '', 's')).join('') + (v.p ? K.t(170, 196, v.p, 'ta') : '');
  const num = (v, K) => { const i = v.i, a = v.A - i, b = v.B - i; return venn({ a: 1, i: 1, b: 1 }, K) + K.t(102, 98, K.sig(a), 'b') + K.t(170, 98, K.sig(i), 'b') + K.t(238, 98, K.sig(b), 'b') + K.t(170, 194, `en total ${K.sig(a + i + b)}`, 's'); };
  xpLec('alg-0c', [
    ['Unir y cruzar', xpMira('dibujo', 'Empecemos por la idea: la **unión** junta y la **intersección** deja lo común.', { dib: venn, v: { a: 0, i: 0, b: 0, o: 0, ta: 'bus', ti: 'a pie', tb: 'bici' }, alto: 180 }, [
      ['A: como llega Lina al trabajo, en bus o a pie. B: como llega Óscar, en bici o a pie.', {}],
      ['La unión toma lo que está en A, en B o en los dos, sin repetir.', { a: 1, i: 1, b: 1 }, '$A \\cup B$'],
      ['La intersección, solo lo que está en los dos: a pie.', { a: 0, b: 0 }, '$A \\cap B$'],
      ['«O» une y «y» cruza.', {}, '$A \\cap B$'],
      ['Si no comparten nada, la intersección es el vacío: son disjuntos.', { i: 0, ti: '' }, '$A \\cap B = \\varnothing$'],
    ], '$\\cup$: en uno o en el otro. $\\cap$: en los dos.'),
    xpFila('A = {lun, mié, vie}; B = {mié, jue}. ¿Cuántos elementos hay?', ['A ∪ B', 'A ∩ B', 'A'], ['4', '1', '3'], ['5', '2'], 'El miércoles está en los dos: en la unión se cuenta una sola vez.', 'La unión tiene 4, porque mié no se repite.')],
    ['Quitar', xpMira('dibujo', 'Segunda idea: la **diferencia** quita y el **complemento** toma lo de afuera.', { dib: venn, v: { a: 0, i: 0, b: 0, o: 0 }, alto: 180 }, [
      ['A menos B: lo de A que no está en B.', { a: 1 }, '$A - B$'],
      ['B menos A es otra zona: el orden importa.', { a: 0, b: 1 }, '$B - A$'],
      ['Las dos a la vez: en uno o en otro, pero no en ambos.', { a: 1 }, '$A \\triangle B$'],
      ['El complemento de A es todo lo del universo que no está en A.', { a: 0, b: 1, o: 1 }, "$A'$"],
      ['Afuera de la unión: ni en A ni en B.', { b: 0 }, "$(A \\cup B)' = A' \\cap B'$"],
    ], 'La diferencia parte de uno y quita el otro; el complemento necesita el universo.'),
    xpFila('U = {1, …, 8}; A = {2, 3, 5, 7}; B = {3, 6}. ¿Cuántos elementos?', ['A − B', 'B − A', 'A△B', "A'"], ['3', '1', '4', '4'], ['2', '8'], 'Empieza por lo común, el 3. La diferencia simétrica junta las dos diferencias.', 'A − B = {2, 5, 7}; B − A = {6}; juntas, cuatro.')],
    ['Contar sin repetir', xpMira('dibujo', 'Tercera idea: al sumar A y B, lo común se cuenta **dos veces**.', { dib: num, v: { A: 9, B: 7, i: 0 }, alto: 205 }, [
      ['9 personas tocan tambor y 7 cantan. Si nadie hace las dos cosas, son 16.', {}, '$9 + 7 = 16$'],
      ['Si una hace las dos, va en la zona del medio y el total baja.', { i: 1 }, '$9 + 7 - 1 = 15$'],
      ['Con cuatro comunes, baja cuatro.', { i: 4 }, '$9 + 7 - 4 = 12$'],
      ['Se suma todo y se resta una vez lo común.', {}, '$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$'],
    ], '$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$.'),
    xpMueve('11 personas tienen moto y 8, bicicleta. En total son **14**. Mueve cuántas tienen las dos.', 270, { A: 11, B: 8, i: 0 }, [xpRegla('i', 0, 8, 'tienen las dos')], { i: 5 }, num, '$11 + 8 - 5 = 14$.', { lee: v => `$11 + 8 - ${v.i} = ${19 - v.i}$` })],
    ['Ahora sí, un problema', xpFila('De 40 viajeros, 22 llevan mapa, 17 brújula y 8 las dos. Llena las cuatro zonas.', ['solo mapa', 'las dos', 'solo brújula', 'nada'], ['14', '8', '9', '9'], ['22', '17', '1'], 'Empieza por las dos y réstalo a cada total; lo que falte para 40 no lleva nada.', '$14 + 8 + 9 = 31$ y quedan 9 sin nada.')],
  ], 'Unir, cruzar, quitar y mirar afuera: cada operación es una zona.');

  // ---------------------------------------------------------------------------------------------------------- alg-11
  const recta = (v, K) => { const L = XM.linea(K, -6, 6, 110); return L.s + K.c(L.X(v.x), 110, 8, 'fA') + (v.q > 0.5 ? K.ar(L.X(v.d), 84, L.X(v.x), 84, 'la gr') : '') + (v.e > 0.5 ? K.c(L.X(-v.x), 110, 8, 'fF') + K.l(L.X(0), 60, L.X(0), 140, 'lm d') : '') + (v.p ? K.t(170, 40, v.p, 'b ta') : ''); };
  xpLec('alg-11', [
    ['Contar y deber', xpMira('dibujo', 'Empecemos por la idea: los **naturales** cuentan; los **enteros** también pueden deber.', { dib: recta, v: { x: 3, d: 0, q: 0, e: 0, p: '' }, alto: 160 }, [
      ['1, 2, 3… sirven para contar: son los naturales.', {}, '$\\mathbb{N}$'],
      ['Un buzo está 3 metros sobre el agua y baja 5. ¿Dónde queda?', { d: 3, q: 1, x: -2 }, '$3 - 5 = -2$'],
      ['No hay natural para eso: hacen falta los negativos.', { q: 0 }, '$-2$'],
      ['Con el cero y los negativos se arman los enteros.', {}, '$\\mathbb{Z} = \\{\\ldots, -2, -1, 0, 1, 2, \\ldots\\}$'],
      ['Todo natural es entero, pero no al revés.', {}, '$\\mathbb{N} \\subset \\mathbb{Z}$'],
    ], '$\\mathbb{N} \\subset \\mathbb{Z}$: los enteros suman el cero y los negativos.'),
    xpMueve('Un ascensor está en el piso 4 y baja 7. Llévalo a donde queda.', 220, { x: 4, d: 4, q: 1, e: 0 }, [xpRegla('x', -6, 6, 'piso')], { x: -3 }, recta, '$4 - 7 = -3$: tercer sótano.', { lee: v => `$${v.x}$` })],
    ['El espejo del cero', xpMira('dibujo', 'Segunda idea: cada entero tiene un **opuesto**, a la misma distancia del cero.', { dib: recta, v: { x: 4, d: 0, q: 0, e: 0, p: '' }, alto: 160 }, [
      ['El 4 está a cuatro pasos del cero.', {}],
      ['Al otro lado, a los mismos pasos, está su opuesto: −4.', { e: 1 }, '$4 + (-4) = 0$'],
      ['El opuesto de −5 es 5: dos cambios de lado.', { x: -5 }, '$-(-5) = 5$'],
      ['Juntos siempre dan cero.', {}, '$a + (-a) = 0$'],
      ['El cero es su propio opuesto.', { x: 0 }, '$-0 = 0$'],
    ], 'El opuesto está a la misma distancia del cero y juntos dan 0.'),
    xpMueve('Mueve el punto hasta que su opuesto (el otro color) quede en **5**.', 220, { x: 2, d: 0, q: 0, e: 1 }, [xpRegla('x', -6, 6, 'punto')], { x: -5 }, recta, 'El opuesto de $-5$ es 5.', { lee: v => `$-(${v.x}) = ${-v.x}$` })],
    ['Restar es sumar el opuesto', xpMira('dibujo', 'Tercera idea: restar un negativo **quita una deuda**.', { dib: recta, v: { x: -2, d: -2, q: 0, e: 0, p: '' }, alto: 160 }, [
      ['Tienes −2: debes dos.', {}, '$-2$'],
      ['Te quitan una deuda de 5: quedas mejor.', { q: 1, x: 3, p: '−2 − (−5)' }, '$-2 - (-5)$'],
      ['Es lo mismo que sumar 5.', { p: '−2 + 5 = 3' }, '$-2 + 5 = 3$'],
      ['Siempre: restar es sumar el opuesto.', {}, '$a - b = a + (-b)$'],
    ], '$a - b = a + (-b)$.'),
    xpMueve('Lleva el punto al resultado de $-3 - (-7)$.', 220, { x: -3, d: -3, q: 1, e: 0 }, [xpRegla('x', -6, 6, 'resultado')], { x: 4 }, recta, '$-3 + 7 = 4$.', { lee: v => `$${v.x}$` })],
    ['Ahora sí, un problema', xpFila('A las 6 a. m. hay −5 °C; sube 9 y luego baja 7. Pon la temperatura después de cada cambio.', ['sube 9', 'baja 7'], ['4', '−3'], ['14', '3', '−4'], 'Desde −5, nueve pasos a la derecha; y desde ahí, siete a la izquierda.', '$-5 + 9 = 4$ y $4 - 7 = -3$.')],
  ], 'Los enteros tienen opuestos, y restar es sumar el opuesto.');

  // ---------------------------------------------------------------------------------------------------------- alg-11b
  const frac = (v, K) => { const d = Math.round(v.d), n = Math.round(v.n); return Array.from({ length: d }, (_, i) => K.r(20 + i * 300 / d, 50, 300 / d, 50, i < n ? 'fa' : 'fc')).join('') + K.t(170, 34, `${n}/${d}`, 'b ta') + (v.m > 0.5 ? XM.barra(K, 112, [[v.mn, '', 'fg'], [v.md - v.mn, '', 'fc']], { h: 26 }) : ''); };
  // La división como un recorrido de residuos: llega a 0 y para, o vuelve a uno anterior y se repite.
  const vDecimal = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x));
    const nodo = (x, y, s, t = 'fa') => K.c(x, y, 15, t) + K.t(x, y + 5, s);
    let h = K.t(14, 22, '3 ÷ 4', 'b', 'start') + K.f(c(v.e), VV.arista([46, 54], [122, 54], 15, 15, 'la') + VV.arista([122, 54], [198, 54], 15, 15, 'lo') +
      nodo(46, 54, '3') + nodo(122, 54, '2') + nodo(198, 54, '0', 'fo') + K.t(84, 44, '7', 'tg') + K.t(160, 44, '5', 'tg') + K.t(326, 60, '0.75', 'b to', 'end'));
    h += K.f(c(v.e - 1), K.t(14, 100, '2 ÷ 11', 'b', 'start') + K.arc(130, 130, 40, 165, 15, 'lg gr') + K.arc(130, 130, 40, 345, 195, 'lg gr') +
      K.ar(165, 116, 168, 122, 'lg gr') + K.ar(95, 144, 92, 138, 'lg gr') + nodo(90, 130, '2') + nodo(170, 130, '9') + K.t(130, 84, '1', 'tg') + K.t(130, 188, '8', 'tg') +
      `<g class="xv-orbita" style="transform-origin:130px 130px;--t:2.4s">${VV.punto(130, 90, 'fG', 4)}</g>` + K.t(326, 134, '0.18 18…', 'b tg', 'end'));
    let fila = K.t(170, 205, 'solo hay residuos de 0 a 10', 's tm');
    for (let r = 0; r <= 10; r++) fila += K.c(30 + r * 28, 226, 11, r === 2 || r === 9 ? 'fg' : 'fc') + K.t(30 + r * 28, 230, r, 's');
    return h + K.f(c(1 - Math.abs(v.e - 3) * 1.5), fila) + K.f(c((v.e - 3.4) * 2), VV.chip(170, 218, '0.18 18… = 18/99 = 2/11', 'fa'));
  };
  xpLec('alg-11b', [
    ['Partes iguales', xpMira('dibujo', 'Empecemos por la idea: un **racional** es un reparto en partes iguales.', { dib: frac, v: { d: 1, n: 1 }, alto: 130 }, [
      ['Una cinta entera, sin cortes.', {}],
      ['Se parte en 5 pedazos iguales: cada uno es un quinto.', { d: 5, n: 1 }, '$\\tfrac15$'],
      ['Tomamos tres: tres quintos.', { n: 3 }, '$\\tfrac35$'],
      ['Abajo, en cuántas partes; arriba, cuántas se toman.', {}, '$\\tfrac{a}{b}, \\ b \\neq 0$'],
      ['Abajo no puede ir 0: no se puede partir en cero pedazos.', {}, '$b \\neq 0$'],
    ], 'Racional: un cociente de enteros con denominador distinto de 0.'),
    xpMueve('Arma $\\tfrac{4}{7}$ de la cinta.', 240, { d: 2, n: 1 }, [xpRegla('d', 2, 9, 'partes'), xpRegla('n', 0, 9, 'tomadas')], { d: 7, n: 4 }, frac, 'Siete partes y cuatro tomadas.', { lee: v => `$\\tfrac{${v.n}}{${v.d}}$` })],
    ['El mismo pedazo', xpMira('dibujo', 'Segunda idea: fracciones distintas pueden valer **lo mismo**.', { dib: frac, v: { d: 3, n: 2, m: 1, mn: 2, md: 3 }, alto: 150 }, [
      ['Arriba, dos tercios. Abajo, la misma cantidad sin cortes.', {}, '$\\tfrac23$'],
      ['Cortamos cada tercio en dos: seis pedazos, cuatro tomados.', { d: 6, n: 4 }, '$\\tfrac46$'],
      ['El largo no cambió: se multiplicó arriba y abajo por 2.', {}, '$\\tfrac23 = \\tfrac46$'],
      ['Al revés, dividir arriba y abajo simplifica.', { d: 3, n: 2 }, '$\\tfrac46 = \\tfrac23$'],
    ], 'Multiplicar o dividir arriba y abajo por lo mismo no cambia el valor.'),
    xpMueve('Con **12** partes, toma las que valen lo mismo que la barra de abajo, $\\tfrac34$.', 230, { d: 12, n: 2, m: 1, mn: 3, md: 4 }, [xpRegla('n', 0, 12, 'tomadas')], { n: 9 }, frac, '$\\tfrac34 = \\tfrac{9}{12}$.', { lee: v => `$\\tfrac{${v.n}}{12}$` })],
    ['Decimales que paran o se repiten', xpMira('dibujo', 'Tercera idea: al dividir, el decimal **se detiene** o **se repite**.', { dib: vDecimal, v: { e: 0 }, alto: 242 }, [
      ['3 ÷ 4: el residuo llega a cero y se detiene.', { e: 1 }, '$\\tfrac34 = 0.75$'],
      ['2 ÷ 11: los residuos se repiten y las cifras también.', { e: 2 }, '$\\tfrac{2}{11} = 0.\\overline{18}$'],
      ['Solo hay unos pocos residuos posibles: tarde o temprano vuelve alguno.', { e: 3 }],
      ['Y al revés: todo decimal que para o se repite viene de una fracción.', { e: 4 }, '$0.\\overline{18} = \\tfrac{18}{99} = \\tfrac{2}{11}$'],
    ], 'Racional = decimal que termina o que se repite.'),
    xpFila('Pon cada decimal bajo su fracción.', ['1/4', '4/9', '7/20'], ['0.25', '0.444…', '0.35'], ['0.4', '0.14', '0.49'], 'Los novenos se repiten; los cuartos y veinteavos se vuelven centésimos.', 'Dos se detienen y los novenos se repiten.')],
    ['Ahora sí, un problema', xpMueve('De una pista de 1 km, Iván corrió $\\tfrac25$. Con marcas cada **décimo**, ¿cuántas marcas pasó?', 230, { d: 10, n: 0, m: 1, mn: 2, md: 5 }, [xpRegla('n', 0, 10, 'décimos')], { n: 4 }, frac, '$\\tfrac25 = \\tfrac{4}{10} = 0.4$.', { lee: v => `$\\tfrac{${v.n}}{10}$` })],
  ], 'Un racional es un reparto: muchas fracciones lo nombran y su decimal para o se repite.');

  // ---------------------------------------------------------------------------------------------------------- alg-11c
  const diag = (v, K) => K.p([[40, 150], [40 + v.l * 40, 150], [40 + v.l * 40, 150 - v.l * 40], [40, 150 - v.l * 40]], 'fa') + K.l(40, 150, 40 + v.l * 40, 150 - v.l * 40, 'lf gr') + K.f(v.g, K.ar(40, 170, 40 + v.l * 56.57, 170, 'lf gr') + K.t(50 + v.l * 56.57, 176, v.t || '√2', 'b tf', 'start'));
  const lupa = (v, K) => { const a = Math.round(v.a * 10) / 10, L = XM.linea(K, 0, 6, 90); return L.s + K.r(L.X(v.a), 70, L.X(v.a + v.w) - L.X(v.a), 40, 'fa') + K.t(170, 40, `${K.sig(a * a)}  y  ${K.sig((a + v.w) ** 2)}`, 'b ta'); };
  xpLec('alg-11c', [
    ['Un largo sin fracción', xpMira('dibujo', 'Empecemos por la idea: hay largos que **ninguna fracción** mide.', { dib: diag, v: { l: 2, g: 0 }, alto: 190 }, [
      ['Un cuadrado de lado 1. Su diagonal parte la figura en dos triángulos.', {}],
      ['Por Pitágoras, la diagonal al cuadrado es 1 + 1.', {}, '$d^2 = 1^2 + 1^2 = 2$'],
      ['La diagonal mide raíz de dos.', { g: 1 }, '$d = \\sqrt2$'],
      ['Su decimal ni para ni se repite: 1.41421356…', {}, '$1.41421356\\ldots$'],
      ['No es racional: se llama **irracional**. π es otro.', {}, '$\\sqrt2, \\pi \\in \\mathbb{I}$'],
    ], 'Irracional: su decimal no termina ni se repite.'),
    xpFila('Pon cada número en su familia más pequeña.', ['√9', '−2.5', '√5'], ['natural', 'racional', 'irracional'], ['entero'], 'Primero calcula la raíz si es exacta. −2.5 es una división de enteros.', '$\\sqrt9 = 3$ es natural; $\\sqrt5$ no es exacta.')],
    ['Encerrar una raíz', xpMira('dibujo', 'Segunda idea: una raíz se **encierra** entre dos números que sí conocemos.', { dib: lupa, v: { a: 2, w: 1 }, alto: 130 }, [
      ['¿Dónde está raíz de siete? Probemos entre 2 y 3.', {}],
      ['Dos al cuadrado es 4 y tres al cuadrado, 9. El 7 queda en medio.', {}, '$2 < \\sqrt7 < 3$'],
      ['Se angosta: 2.5 al cuadrado es 6.25.', { a: 2.5, w: 0.5 }, '$2.5 < \\sqrt7 < 3$'],
      ['Y 2.6 al cuadrado es 6.76; 2.7, 7.29.', { a: 2.6, w: 0.1 }, '$2.6 < \\sqrt7 < 2.7$'],
      ['Nunca se llega exacto, pero se puede acercar cuanto se quiera.', {}, '$\\sqrt7 \\approx 2.65$'],
    ], 'Si $a^2 < n < b^2$, entonces $a < \\sqrt{n} < b$.'),
    xpMueve('Mueve la ventana de ancho 1 hasta encerrar $\\sqrt{20}$.', 190, { a: 0, w: 1 }, [xpRegla('a', 0, 4, 'empieza en')], { a: 4 }, lupa, '$4^2 = 16$ y $5^2 = 25$.', { lee: v => `$${v.a}^2 = ${v.a ** 2}, \\ ${v.a + 1}^2 = ${(v.a + 1) ** 2}$` })],
    ['La recta llena', xpMira('dibujo', 'Tercera idea: racionales e irracionales juntos llenan la recta: los **reales**.', { dib: (v, K) => { const L = XM.linea(K, -2, 4, 80); return L.s + [[-1.5, 'fa', 1], [0.75, 'fa', 1], [2, 'fa', 1], [1.414, 'fF', 2], [3.1416, 'fF', 2]].map(([x, c, k]) => K.f(v.n - k + 1, K.c(L.X(x), 80, 6, c))).join('') + K.f(v.n - 2, K.r(L.X(-2), 76, 292, 8, 'fo')); }, v: { n: 0 }, alto: 120 }, [
      ['Primero, algunos racionales en la recta.', { n: 1 }, '$\\mathbb{Q}$'],
      ['Entre dos racionales cualquiera siempre hay otro.', {}, '$\\tfrac{a+b}{2}$'],
      ['Aun así quedan huecos: ahí están los irracionales.', { n: 2 }, '$\\mathbb{I}$'],
      ['Juntos, sin huecos, son los reales.', { n: 3 }, '$\\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{I}$'],
    ], '$\\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{I}$ y $\\mathbb{Q} \\cap \\mathbb{I} = \\varnothing$.'),
    xpFila('Ordena de menor a mayor.', ['1.º', '2.º', '3.º'], ['1.4', '√2', '3/2'], [], 'Raíz de dos vale 1.414…', '$1.4 < 1.414\\ldots < 1.5$.')],
    ['Ahora sí, un problema', xpMueve('Un jardín cuadrado tiene **30** m² de área. ¿Entre qué enteros está su lado? Mueve la ventana (hasta 6).', 190, { a: 0, w: 1 }, [xpRegla('a', 0, 5, 'empieza en')], { a: 5 }, lupa, '$5^2 = 25 < 30 < 36 = 6^2$.', { lee: v => `$${v.a ** 2} \\ \\text{y} \\ ${(v.a + 1) ** 2}$` })],
  ], 'Los irracionales llenan los huecos; juntos con los racionales son los reales.');

  // ---------------------------------------------------------------------------------------------------------- alg-12b
  const rec = (v, K) => XM.reja(K, 40, 30, v.b, v.a, 26, 'fa') + XM.reja(K, 40 + v.b * 26 + v.s * 24, 30, v.c, v.a, 26, 'fg');
  xpLec('alg-12b', [
    ['Cambiar y agrupar', xpMira('dibujo', 'Empecemos por la idea: sumar y multiplicar dejan **cambiar el orden** y **agrupar**.', { dib: (v, K) => K.f(1 - v.g, XM.reja(K, 60, 20, 5, 3, 30)) + K.f(v.g, XM.reja(K, 120, 20, 3, 5, 26, 'fg')), v: { g: 0 }, alto: 165 }, [
      ['Una bandeja de 3 filas con 5 panes.', {}, '$3 \\cdot 5$'],
      ['Se gira: 5 filas de 3. Son los mismos panes.', { g: 1 }, '$5 \\cdot 3$'],
      ['Es la propiedad **conmutativa**: vale para sumar y para multiplicar.', {}, '$a \\cdot b = b \\cdot a$'],
      ['La **asociativa** deja escoger qué se hace primero.', {}, '$(a + b) + c = a + (b + c)$'],
      ['Restar y dividir no dejan: 8 − 3 no es 3 − 8.', {}, '$8 - 3 \\neq 3 - 8$'],
    ], 'Conmutativa cambia el orden; asociativa, la agrupación. Solo suma y producto.'),
    xpFila('Agrupa para calcular fácil: $25 \\cdot 7 \\cdot 4$. Pon la pareja y el resultado.', ['25 · 4', 'por 7'], ['100', '700'], ['175', '28', '107'], 'Cambia el orden: multiplica 25 por 4 antes.', '$(25 \\cdot 4) \\cdot 7 = 700$.')],
    ['Repartir', xpMira('dibujo', 'Segunda idea: la **distributiva** une la suma con el producto.', { dib: rec, v: { a: 3, b: 4, c: 3, s: 1 }, alto: 120 }, [
      ['Dos bloques de 3 filas: uno de 4 y otro de 3.', {}, '$3 \\cdot 4 + 3 \\cdot 3$'],
      ['Se juntan: un solo bloque de 3 filas y 7 columnas.', { s: 0 }, '$3 \\cdot (4 + 3)$'],
      ['Son los mismos cuadros: 12 y 9, o 21 de una vez.', {}, '$3(4 + 3) = 12 + 9$'],
      ['Separar es distribuir; juntar es sacar factor común.', { s: 1 }, '$a(b + c) = ab + ac$'],
    ], '$a(b + c) = ab + ac$: se lee en los dos sentidos.'),
    xpMueve('Haz que los dos bloques sumen **32** cuadros con 4 filas y el primero de 5 columnas.', 260, { a: 4, b: 5, c: 1, s: 0.5 }, [xpRegla('c', 1, 6, 'columnas del segundo')], { c: 3 }, rec, '$4(5 + 3) = 32$.', { lee: v => `$4(5 + ${v.c}) = ${4 * (5 + v.c)}$` })],
    ['Neutros e inversos', xpMira('dibujo', 'Tercera idea: hay números que **no cambian nada** y otros que **deshacen**.', { dib: (v, K) => { const L = XM.linea(K, -4, 4, 60); return L.s + K.c(L.X(v.x), 60, 8, 'fA') + K.t(170, 116, v.p, 'b ta'); }, v: { x: 3, p: '3 + 0 = 3' }, alto: 140 }, [
      ['Sumar 0 deja igual: es el neutro de la suma.', {}, '$a + 0 = a$'],
      ['Su inverso aditivo lo lleva a 0.', { x: 0, p: '3 + (−3) = 0' }, '$a + (-a) = 0$'],
      ['Multiplicar por 1 deja igual.', { x: 4, p: '4 · 1 = 4' }, '$a \\cdot 1 = a$'],
      ['El recíproco lo lleva a 1.', { x: 1, p: '4 · 1/4 = 1' }, '$a \\cdot \\tfrac1a = 1$'],
      ['El 0 no tiene recíproco: nada por 0 da 1.', { x: 0, p: '0 · ? = 1' }, '$a \\neq 0$'],
    ], 'Neutros: 0 y 1. Inversos: el opuesto lleva a 0; el recíproco, a 1.'),
    xpFila('Pon lo que deshace cada cosa.', ['+ (−6)', '· 5/3', '· (−2)'], ['+ 6', '· 3/5', '· (−1/2)'], ['· 2', '− 6', '· 5/3'], 'A una suma la deshace el opuesto; a un producto, el recíproco, que conserva el signo.', 'Opuesto para la suma; recíproco para el producto.')],
    ['Ahora sí, un problema', xpFila('6 cajas con 18 limas y 6 con 12 limones. Saca el 6 y calcula.', ['18 + 12', 'por 6'], ['30', '180'], ['108', '72', '36'], 'Es $6 \\cdot 18 + 6 \\cdot 12$: junta primero.', '$6(18 + 12) = 6 \\cdot 30 = 180$.')],
  ], 'Cambiar, agrupar, repartir y deshacer: con eso se mueve todo el álgebra.');

  // ---------------------------------------------------------------------------------------------------------- alg-12c
  const giro = (v, K) => { const L = XM.linea(K, -8, 8, 100, { p: 2 }); return L.s + K.ar(L.X(0), 78, L.X(v.x), 78, 'la gr') + K.t(170, 40, v.p || '', 'b ta'); };
  // Restar es caminar con la flecha opuesta; dividir es contar con el recíproco.
  const vDisfraz = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), L = XM.linea(K, 0, 12, 54, { p: 2 }), x = 10 - 4 * c(v.e);
    let h = L.s + K.c(L.X(10), 54, 5, 'fM') + K.ar(L.X(10), 34, L.X(x), 34, 'lf gr') + K.c(L.X(x), 54, 7, 'fA') + K.f(c(v.e), K.t(L.X(8), 22, '10 + (−4) = 6', 'tf'));
    h += K.f(c(v.e - 1), XM.barra(K, 96, [[1, '4', 'fa'], [1, '', 'fc'], [1, '', 'fc']], { h: 28 }) + K.t(170, 140, '12 ÷ 3 = 12 · ⅓ = 4', 's'));
    let quintos = '';
    for (let i = 0; i < 5; i++) quintos += K.r(20 + i * 60, 154, 60, 26, i < 2 ? 'fa' : i < 4 ? 'fg' : 'ff') + K.t(50 + i * 60, 171, '⅕', 's');
    h += K.f(c(v.e - 2), quintos + K.t(170, 198, 'en 1 caben 2½ de ⅖ · en 12, caben 30', 's'));
    return h + K.f(c(v.e - 3), VV.chip(170, 224, '÷ 0: no existe', 'ff'));
  };
  // El área y la balanza: cuándo un producto da cero y qué se puede cancelar.
  const vCero = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), ver = k => c(1 - 2 * Math.abs(v.e - k)), h0 = 90 * (1 - c(v.e));
    let s = K.f(c((1.5 - v.e) * 2), K.r(70, 150 - h0, 200, h0, 'fa', 2) + K.l(70, 150, 270, 150, 'la gr') + K.t(170, 170, 'ancho a', 's tm') +
      K.t(62, 150 - h0 / 2 + 4, h0 > 6 ? 'alto b' : 'alto 0', 's tm', 'end') + VV.num(170, 40, `área = ${Math.round(h0 / 30)} · a`, '', 'ta'));
    s += K.f(ver(2), K.l(40, 110, 150, 110, 'la gr') + K.t(95, 134, 'b = 0', 'ta') + K.l(250, 50, 250, 150, 'lg gr') + K.t(250, 170, 'a = 0', 'tg') + K.t(170, 110, 'o', 'b tm') + K.t(170, 30, 'sin área', 'b'));
    // Balanza: tres x contra tres sietes; se quitan dos grupos a cada lado.
    let bal = K.l(30, 140, 150, 140, '') + K.l(190, 140, 310, 140, '') + K.l(90, 140, 90, 156) + K.l(250, 140, 250, 156) + K.l(90, 156, 250, 156) + K.p([[170, 156], [152, 184], [188, 184]], 'fc');
    for (let k = 0; k < 3; k++) {
      const op = k ? c(1 - v.q * 1.4) + 0.12 : 1, y = 140 - 30 * (k + 1);
      bal += K.f(op, K.r(70, y + 2, 40, 26, 'fa', 6) + K.t(90, y + 20, 'x') + K.r(230, y + 2, 40, 26, 'fg', 6) + K.t(250, y + 20, '7'));
    }
    s += K.f(ver(3), bal + K.t(170, 30, v.q > 0.5 ? 'x = 7' : '3x = 3 · 7', 'b ta') + K.t(170, 214, 'quitar lo mismo no la inclina', 's tm'));
    return s + K.f(c((v.e - 3.5) * 2), K.l(90, 150, 90, 124, 'la gr') + K.l(250, 150, 250, 40, 'lg gr') + K.l(40, 150, 300, 150, 'lm') + K.t(90, 170, 'alto 2', 'ta') + K.t(250, 170, 'alto 9', 'tg') +
      K.t(170, 196, 'ancho 0: las dos áreas son 0', 's') + K.t(170, 218, 'pero 2 ≠ 9', 'tf'));
  };
  xpLec('alg-12c', [
    ['Restar y dividir se deshacen', xpMira('dibujo', 'Empecemos por la idea: restar y dividir son **sumar y multiplicar disfrazados**.', { dib: vDisfraz, v: { e: 0 }, alto: 240 }, [
      ['Restar 4 es sumar su opuesto.', { e: 1 }, '$a - b = a + (-b)$'],
      ['Dividir entre 3 es multiplicar por su recíproco.', { e: 2 }, '$a \\div b = a \\cdot \\tfrac1b$'],
      ['Por eso, dividir entre dos quintos es multiplicar por cinco medios.', { e: 3 }, '$12 \\cdot \\tfrac52 = 30$'],
      ['Y por eso no se divide entre 0: no tiene recíproco.', { e: 4 }, '$a \\div 0 \\ \\text{no existe}$'],
    ], 'Restar: sumar el opuesto. Dividir: multiplicar por el recíproco.'),
    xpFila('Pon cada resultado.', ['8 ÷ 1/2', '6 ÷ 3/4', '−5 − (−9)'], ['16', '8', '4'], ['4.5', '−14', '2'], 'Multiplica por el recíproco; y quitar −9 es sumar 9.', '$8 \\cdot 2$, $6 \\cdot \\tfrac43$ y $-5 + 9$.')],
    ['Por qué menos por menos es más', xpMira('dibujo', 'Segunda idea: multiplicar por −1 **voltea** la flecha.', { dib: giro, v: { x: 3, p: '3' }, alto: 140 }, [
      ['Una flecha de 3 hacia la derecha.', {}],
      ['Por 2: el doble de larga, misma dirección.', { x: 6, p: '2 · 3 = 6' }, '$2 \\cdot 3 = 6$'],
      ['Por −2: el doble de larga y volteada.', { x: -6, p: '−2 · 3 = −6' }, '$-2 \\cdot 3 = -6$'],
      ['Otra vez por −1: se voltea y vuelve a la derecha.', { x: 6, p: '(−1)(−6) = 6' }, '$(-1)(-6) = 6$'],
      ['Dos vueltas dejan la flecha como estaba.', {}, '$(-a)(-b) = ab$'],
    ], 'Cada factor negativo voltea; dos vueltas se anulan.'),
    xpMueve('Lleva la flecha a $(-2)(-4)$.', 200, { x: -4, p: '' }, [xpRegla('x', -8, 8, 'flecha', 2)], { x: 8 }, giro, 'Dos negativos: $8$.', { lee: v => `$${v.x}$` })],
    ['El cero y cancelar', xpMira('dibujo', 'Tercera idea: si un producto da 0, **algún factor es 0**; y se cancela lo que no es 0.', { dib: vCero, v: { e: 0, q: 0 }, alto: 228 }, [
      ['Cero veces cualquier cosa es cero.', { e: 1 }, '$a \\cdot 0 = 0$'],
      ['Si el producto da cero, alguno de los factores lo es.', { e: 2 }, '$ab = 0 \\Rightarrow a = 0 \\text{ o } b = 0$'],
      ['Un factor que no es 0 se puede cancelar a ambos lados.', { e: 3, q: 1 }, '$3x = 3 \\cdot 7$'],
      ['El 0 no se cancela: borraría números distintos.', { e: 4 }, '$0 \\cdot 2 = 0 \\cdot 9$'],
    ], 'Producto 0: algún factor es 0. Se cancela solo lo que no es 0.'),
    xpFila('$(x - 3)(x + 8) = 0$. Pon los valores de x, de menor a mayor.', ['menor', 'mayor'], ['−8', '3'], ['8', '−3', '0'], 'Cada paréntesis puede ser el que vale 0.', '$x = -8$ o $x = 3$.')],
    ['Ahora sí, un problema', xpMueve('Un submarino baja 2 m por minuto: velocidad −2. ¿A qué altura, respecto de ahora, estaba **hace 3 minutos**?', 200, { x: 0, p: '' }, [xpRegla('x', -8, 8, 'altura', 2)], { x: 6 }, giro, '$(-2)(-3) = 6$: seis metros más arriba.', { lee: v => `$${v.x}$` })],
  ], 'Los signos y el cero salen de los axiomas: no hay que creerlos, se deducen.');

  // ---------------------------------------------------------------------------------------------------------- alg-12d
  const ord = (v, K) => { const L = XM.linea(K, -8, 8, 100, { p: 2 }); return L.s + K.c(L.X(v.a), 100, 8, 'fA') + K.t(L.X(v.a), 82, 'a', 'ta') + K.c(L.X(v.b), 100, 8, 'fF') + K.t(L.X(v.b), 82, 'b', 'tf') + K.t(170, 40, v.p || '', 'b'); };
  const tramo = (v, K) => { const L = XM.linea(K, -8, 8, 100, { p: 2 }); return L.s + K.r(L.X(v.c - v.r), 94, L.X(v.c + v.r) - L.X(v.c - v.r), 12, 'fa') + K.c(L.X(v.c), 100, 5, 'fF') + K.l(L.X(v.c), 70, L.X(v.c + v.r), 70, 'lf') + K.t(L.X(v.c + v.r / 2), 62, `${K.sig(v.r)}`, 's tf'); };
  xpLec('alg-12d', [
    ['Quién va a la izquierda', xpMira('dibujo', 'Empecemos por la idea: **menor** es estar a la izquierda.', { dib: ord, v: { a: -4, b: 1, p: 'a < b' }, alto: 140 }, [
      ['a está a la izquierda de b: a es menor.', {}, '$a < b$'],
      ['Sumar lo mismo a los dos los corre juntos: el orden sigue.', { a: -1, b: 4, p: 'a + 3 < b + 3' }, '$a + c < b + c$'],
      ['Por un positivo, se estiran: el orden sigue.', { a: -2, b: 8, p: '' }, '$c > 0: \\ ac < bc$'],
      ['Por un negativo, se voltean como en un espejo: ¡cambia el orden!', { a: 2, b: -8, p: '−a > −b' }, '$c < 0: \\ ac > bc$'],
    ], 'Al multiplicar por un negativo, la desigualdad se voltea.'),
    xpFila('Pon el signo que va.', ['−7 □ −2', '(−1)(−7) □ (−1)(−2)', '−7 + 10 □ −2 + 10'], ['<', '>', '<'], ['='], 'El −1 voltea; sumar no.', 'Solo el producto por un negativo cambia el sentido.')],
    ['La distancia', xpMira('dibujo', 'Segunda idea: el **valor absoluto** es una distancia, y nunca es negativa.', { dib: tramo, v: { c: 0, r: 5 }, alto: 130 }, [
      ['El valor absoluto de −5 es 5: su distancia al cero.', {}, '$|-5| = 5$'],
      ['El de 5 también: están igual de lejos.', {}, '$|5| = 5$'],
      ['La distancia entre dos números es el valor absoluto de su resta.', { c: 2, r: 4 }, '$|6 - 2| = 4$'],
      ['Los que están a 4 del 2 son dos: 6 y −2.', {}, '$|x - 2| = 4$'],
    ], '$|x - c|$ es la distancia de x a c.'),
    xpMueve('Mueve la distancia hasta que los bordes queden en **−7 y 3**.', 200, { c: -2, r: 1 }, [xpRegla('r', 1, 6, 'distancia')], { r: 5 }, tramo, '$|x + 2| = 5$: $-7$ y $3$.', { lee: v => `$|x + 2| = ${v.r}$` })],
    ['Cerca o lejos', xpMira('dibujo', 'Tercera idea: «menor que» es **cerca**; «mayor que» es **lejos**.', { dib: tramo, v: { c: 1, r: 0 }, alto: 130 }, [
      ['Los números a menos de 3 del 1: crece desde el 1.', { r: 3 }, '$|x - 1| < 3$'],
      ['Es un solo tramo: entre −2 y 4.', {}, '$-2 < x < 4$'],
      ['Lejos es lo demás: dos pedazos.', {}, '$|x - 1| > 3: \\ x < -2 \\text{ o } x > 4$'],
      ['Y una distancia menor que −1 no existe.', {}, '$|x| < -1: \\ \\varnothing$'],
    ], 'Cerca: un tramo. Lejos: dos pedazos.'),
    xpMueve('Arma $|x - 2| \\le 4$: pon el centro y la distancia.', 250, { c: 0, r: 1 }, [xpRegla('c', -4, 4, 'centro'), xpRegla('r', 1, 4, 'distancia')], { c: 2, r: 4 }, tramo, 'Centro 2 y distancia 4: de $-2$ a $6$.', { lee: v => `$[${v.c - v.r}, ${v.c + v.r}]$` })],
    ['Ahora sí, un problema', xpMueve('Un horno trabaja bien entre −1 y 7 unidades de su escala. Escríbelo como $|x - c| \\le r$: halla c y r.', 250, { c: 0, r: 1 }, [xpRegla('c', -4, 4, 'centro c'), xpRegla('r', 1, 4, 'distancia r')], { c: 3, r: 4 }, tramo, 'El medio es 3 y los bordes están a 4: $|x - 3| \\le 4$.', { lee: v => `$[${v.c - v.r}, ${v.c + v.r}]$` })],
  ], 'Orden es izquierda o derecha; valor absoluto es distancia.');
}
;
//#archivo js/explora-alg-mundos-3-5.js
// Álgebra · mundos 3 (Escalas y Proporciones), 4 (Exponentes y Radicales) y 5 (Sucesiones y Series), Explora. Ejemplos propios.
{
  // ---------------------------------------------------------------------------------------------------------- alg-12
  const dosB = (v, K) => XM.bolas(K, 40, 50, v.a, 'fa', 24, 10) + XM.bolas(K, 40, 90, v.b, 'fg', 24, 10) + (v.p ? K.t(170, 136, v.p, 'b ta') : '');
  const parte = (v, K) => XM.barra(K, 50, [...Array.from({ length: Math.round(v.a) }, () => [1, '', 'fa']), ...Array.from({ length: Math.round(v.b) }, () => [1, '', 'fg'])], { h: 44 }) + K.t(170, 34, `${Math.round(v.a)} : ${Math.round(v.b)}`, 'b ta');
  xpLec('alg-12', [
    ['Comparar dividiendo', xpMira('dibujo', 'Empecemos por la idea: una **razón** compara dividiendo.', { dib: dosB, v: { a: 8, b: 4, p: '' }, alto: 150 }, [
      ['Un arroz con 8 tazas de agua y 4 de arroz.', {}],
      ['Restando, hay 4 más de agua. Dividiendo, hay el doble.', { p: '8 : 4' }, '$\\tfrac84 = 2$'],
      ['Con 4 de agua y 2 de arroz sabe igual: la razón es la misma.', { a: 4, b: 2, p: '4 : 2 = 2 : 1' }, '$\\tfrac42 = 2$'],
      ['La resta cambió; la razón, no.', {}, '$8 : 4 = 4 : 2$'],
      ['El orden importa: agua a arroz no es arroz a agua.', { p: '2 : 1 ≠ 1 : 2' }, '$2 : 1 \\neq 1 : 2$'],
    ], 'La razón de a a b es $\\tfrac{a}{b}$; se conserva al agrandar las dos partes por igual.'),
    xpMueve('Con **9** tazas de agua, pon el arroz para conservar la razón 3 : 1.', 220, { a: 9, b: 1, p: '' }, [xpRegla('b', 1, 8, 'tazas de arroz')], { b: 3 }, dosB, '$9 : 3 = 3 : 1$.', { lee: v => `$9 : ${v.b}$` })],
    ['Parte y todo', xpMira('dibujo', 'Segunda idea: de una razón salen las **fracciones del todo**.', { dib: parte, v: { a: 2, b: 3 }, alto: 120 }, [
      ['Una pintura lleva 2 partes de rojo por 3 de blanco.', {}, '$2 : 3$'],
      ['Son 5 partes en total.', {}, '$2 + 3 = 5$'],
      ['El rojo es dos quintos del total, no dos tercios.', {}, '$\\tfrac25$'],
      ['Dos tercios compara rojo con blanco.', {}, '$\\tfrac23$'],
    ], 'Si la razón es a : b, la primera parte es $\\tfrac{a}{a+b}$ del todo.'),
    xpFila('La razón de gatos a perros es 3 : 5 y hay 40 animales. Completa.', ['una parte', 'gatos', 'perros'], ['5', '15', '25'], ['8', '24', '16'], 'Son ocho partes iguales.', '$40 \\div 8 = 5$: $15$ gatos y $25$ perros.')],
    ['Por cada uno', xpMira('dibujo', 'Tercera idea: la **tasa** dice cuánto por cada uno.', { dib: (v, K) => XM.barra(K, 50, Array.from({ length: Math.round(v.k) }, () => [1, v.t, 'fa']), { h: 44, T: 4 }) + K.t(170, 34, v.p, 'b ta'), v: { k: 4, t: '', p: '240 km en 4 h' }, alto: 120 }, [
      ['Un tren hace 240 km en 4 horas.', {}, '$\\tfrac{240}{4}$'],
      ['Se reparte en cuatro horas iguales: 60 por hora.', { t: '60' }, '$60 \\ \\tfrac{\\text{km}}{\\text{h}}$'],
      ['En una hora, 60.', { k: 1, p: '60 km en 1 h' }, '$60$'],
      ['En tres horas, tres veces eso.', { k: 3, p: '180 km en 3 h' }, '$3 \\cdot 60 = 180$'],
    ], 'La tasa por unidad permite comparar y calcular cualquier cantidad.'),
    xpFila('A: 6 libras por 24 mil. B: 4 libras por 18 mil. Pon el precio por libra (en miles) y la más barata.', ['A', 'B', 'barata'], ['4', '4.5', 'tienda A'], ['tienda B', '6'], 'Divide pesos entre libras en cada una.', '$24 \\div 6 = 4$ y $18 \\div 4 = 4.5$.')],
    ['Ahora sí, un problema', xpFila('Una mezcla lleva 3 partes de té por 1 de miel. Para 20 vasos, ¿cuántos de cada una?', ['té', 'miel'], ['15', '5'], ['60', '10', '4'], 'Son cuatro partes: ¿de cuántos vasos cada una?', '$20 \\div 4 = 5$: 15 y 5.')],
  ], 'Razón: comparar dividiendo. Se conserva al escalar y reparte el todo.');

  // ---------------------------------------------------------------------------------------------------------- alg-12e
  const rayo = (v, K) => { const P = XM.plano(K, 0, 6, 0, 12, { H: 170, gy: 2 }); return P.s + XM.curva(K, P, x => v.k * x) + K.c(P.X(v.x), P.Y(v.k * v.x), 6, 'fA') + K.t(P.X(v.x) - 10, P.Y(v.k * v.x) - 8, `(${K.sig(v.x)}, ${K.sig(v.k * v.x)})`, 's', 'end'); };
  const hip = (v, K) => { const P = XM.plano(K, 0, 12, 0, 12, { H: 190, g: 2 }); const y = 24 / v.x; return P.s + XM.curva(K, P, x => 24 / x) + `<rect class="xf fa" x="${P.X(0)}" y="${P.Y(y)}" width="${P.X(v.x) - P.X(0)}" height="${P.Y(0) - P.Y(y)}"/>` + K.c(P.X(v.x), P.Y(y), 6, 'fA') + K.t(Math.min(P.X(v.x) + 8, 236), Math.max(18, P.Y(y) - 8), `${K.sig(v.x)} · ${K.sig(y)} = 24`, 's', 'start'); };
  // Dos barras iguales y, en cruz, dos rectángulos de la misma área.
  const vCruz = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x));
    const barra = (y, d, n, tono, rot) => { let s = ''; for (let i = 0; i < d; i++) s += K.r(20 + i * 270 / d, y, 270 / d, 26, i < n && v.e > 0.5 ? tono : 'fc', 2); return s + K.t(298, y + 18, rot, '', 'start'); };
    const reja = (x, y, a, b, tono) => { let s = K.r(x, y, a * 7, b * 7, tono, 2); for (let i = 1; i < a; i++) s += K.l(x + i * 7, y, x + i * 7, y + b * 7, 'lr'); for (let j = 1; j < b; j++) s += K.l(x, y + j * 7, x + a * 7, y + j * 7, 'lr'); return s; };
    let h = barra(14, 6, 4, 'fa', '4/6') + barra(50, 15, 10, 'fg', '10/15') + K.f(c(v.e), K.l(200, 8, 200, 82, 'lf d') + K.t(200, 96, '⅔ las dos', 's tf'));
    h += K.f(c(v.e - 1), reja(30, 130, 15, 4, 'fa') + reja(214, 116, 10, 6, 'fg') + K.t(82, 118, '4 · 15', 'ta') + K.t(249, 108, '6 · 10', 'tg'));
    h += K.f(c(v.e - 2) * c((3.6 - v.e) * 2), K.t(82, 180, '60 cuadros', 's') + K.t(249, 180, '60 cuadros', 's') + K.t(174, 150, '=', 'B'));
    return h + K.f(c((v.e - 3.4) * 2), VV.chip(170, 196, 'a/b = c/d  ⇔  a·d = b·c', 'fa'));
  };
  xpLec('alg-12e', [
    ['Dos razones iguales', xpMira('dibujo', 'Empecemos por la idea: una **proporción** son dos razones iguales.', { dib: vCruz, v: { e: 0 }, alto: 214 }, [
      ['Cuatro sextos y diez quinceavos: las dos valen dos tercios.', { e: 1 }, '$\\tfrac46 = \\tfrac{10}{15}$'],
      ['En cruz: 4 por 15 y 6 por 10.', { e: 2 }, '$4 \\cdot 15 = 6 \\cdot 10$'],
      ['Dan lo mismo. Siempre pasa si las razones son iguales.', { e: 3 }, '$60 = 60$'],
      ['Con eso se halla el que falte.', { e: 4 }, '$\\tfrac{a}{b} = \\tfrac{c}{d} \\Leftrightarrow ad = bc$'],
    ], '$\\tfrac{a}{b} = \\tfrac{c}{d}$ cuando $ad = bc$.'),
    xpFila('Completa: $\\tfrac{6}{9} = \\tfrac{14}{x}$.', ['9 · 14', 'x'], ['126', '21'], ['84', '17', '20'], 'Seis por x es lo mismo que nueve por catorce.', '$x = \\tfrac{126}{6} = 21$.')],
    ['Crecen juntas', xpMira('dibujo', 'Segunda idea: en la **directa**, el cociente no cambia y la gráfica es una recta por el origen.', { dib: rayo, v: { k: 2, x: 1 }, alto: 180 }, [
      ['Cada metro de cinta vale 2 mil: un metro, dos mil.', {}, '$\\tfrac21 = 2$'],
      ['Al doble de metros, el doble de pesos.', { x: 2 }, '$\\tfrac42 = 2$'],
      ['Con 5 metros, 10 mil. El cociente sigue en 2.', { x: 5 }, '$\\tfrac{10}{5} = 2$'],
      ['Todos los puntos caen en una recta que sale del cero.', {}, '$y = 2x$'],
    ], 'Directa: $\\tfrac{y}{x} = k$; si una se multiplica, la otra también.'),
    xpMueve('Mueve la constante hasta que con 4 metros se paguen **6** mil.', 260, { k: 2.5, x: 4 }, [xpRegla('k', 0.5, 2.5, 'miles por metro', 0.5)], { k: 1.5 }, rayo, '$\\tfrac64 = 1.5$.', { lee: v => `$4 \\cdot ${v.k} = ${4 * v.k}$` })],
    ['Una sube y la otra baja', xpMira('dibujo', 'Tercera idea: en la **inversa**, lo que no cambia es el **producto**.', { dib: hip, v: { x: 2 }, alto: 200 }, [
      ['2 pintores tardan 12 horas: 24 horas de trabajo.', {}, '$2 \\cdot 12 = 24$'],
      ['Con el doble de pintores, la mitad del tiempo.', { x: 4 }, '$4 \\cdot 6 = 24$'],
      ['Con 8, tres horas. El área del rectángulo no cambia.', { x: 8 }, '$8 \\cdot 3 = 24$'],
      ['La gráfica baja y nunca toca los ejes.', {}, '$y = \\tfrac{24}{x}$'],
    ], 'Inversa: $x \\cdot y = k$; si una se duplica, la otra queda en la mitad.'),
    xpMueve('El trabajo son 24 horas. ¿Cuántos pintores para terminar en **4** horas?', 280, { x: 2 }, [xpRegla('x', 2, 12, 'pintores')], { x: 6 }, hip, '$24 \\div 4 = 6$.', { lee: v => `$${v.x} \\cdot ${Math.round(2400 / v.x) / 100}$` })],
    ['Ahora sí, un problema', xpFila('Una reserva alcanza para 10 caballos durante 18 días. ¿Cuántas raciones hay y cuánto dura con 12 caballos?', ['raciones', 'días'], ['180', '15'], ['120', '21.6', '20'], 'Más caballos, menos días: se conserva el producto.', '$10 \\cdot 18 = 180$; $180 \\div 12 = 15$.')],
  ], 'Directa conserva el cociente; inversa conserva el producto.');

  // ---------------------------------------------------------------------------------------------------------- alg-12f
  const tabla = (f, v, K) => f.map((r, i) => r.map((t, j) => K.f(v.n - i, K.r(22 + j * 100, 24 + i * 42, 96, 36, i ? 'fc' : 'fa', 6) + K.t(70 + j * 100, 47 + i * 42, t, i ? 'b' : 's'))).join('')).join('');
  // Frascos: de seis a uno y de uno a diez.
  const vFrascos = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), n = Math.round(v.n);
    const frasco = (x, y) => `<path class="xf fa" d="M${x - 17} ${y + 9} Q${x - 17} ${y} ${x - 9} ${y} L${x + 9} ${y} Q${x + 17} ${y} ${x + 17} ${y + 9} L${x + 17} ${y + 40} Q${x + 17} ${y + 46} ${x + 11} ${y + 46} L${x - 11} ${y + 46} Q${x - 17} ${y + 46} ${x - 17} ${y + 40} Z"/>` + K.r(x - 11, y - 9, 22, 7, 'fg', 2) + K.f(c(v.e), K.t(x, y + 29, '45', 's'));
    let h = '';
    for (let i = 0; i < n; i++) { const fila = Math.min(5, n - 5 * Math.floor(i / 5)); h += frasco(170 + (i % 5 - (fila - 1) / 2) * 56, (n > 5 ? 56 : 84) + Math.floor(i / 5) * 62); }
    h += VV.num(170, 32, n * 45, 'gramos', 'ta') + K.t(14, 32, `${n} ${n > 1 ? 'frascos' : 'frasco'}`, 's tm', 'start');
    h += K.f(c(v.e) * c((1.6 - v.e) * 2), K.t(170, 190, '270 ÷ 6 = 45', 'b tg')) + K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(170, 196, '10 · 45 = 450', 'b tg'));
    return h + K.f(c((v.e - 2.4) * 2), VV.chip(170, 196, 'x = 10 · 270 ÷ 6', 'fg'));
  };
  // Grifos y minutos: el área (grifos × minutos) no cambia.
  const vGrifos = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), g = Math.round(v.g), m = Math.round(60 / v.g);
    let h = K.l(20, 70, 20, 196, '') + K.l(20, 196, 160, 196, '') + K.l(160, 196, 160, 70, '') + K.r(22, 150, 136, 44, 'fa', 2) + VV.particulas(24, 154, 132, 36, 8, { r: 2.5, a: 8 });
    for (let i = 0; i < 5; i++) { const x = 34 + i * 28; h += K.r(x - 8, 36, 16, 12, i < g ? 'fg' : 'fc', 3) + K.l(x, 28, x, 36, 'lm'); if (i < g) h += `<line class="xl la gr xv-fluye" x1="${x}" y1="52" x2="${x}" y2="146"/>`; }
    h += K.t(90, 214, `${g} ${g > 1 ? 'grifos' : 'grifo'}`, 'ta') + VV.num(254, 30, m, 'minutos', 'tg');
    const alto = Math.min(144, v.e >= 0 ? 60 / v.g * 2.4 : 0), ancho = v.g * 22;
    return h + K.f(c(v.e), K.r(192, 196 - alto, ancho, alto, 'fg', 3) + K.t(192, 214, 'grifos × minutos = 60', 's tm', 'start'));
  };
  // Doce días de obrero: la cuadrícula cambia de forma y el muro es el mismo.
  const vObra = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), W = 44, H = 24, a = c(v.a);
    let h = '';
    for (let i = 0; i < 12; i++) {
      const x = K.lerp(104 + (i % 3) * W, 126 + (i % 2) * W, a), y = K.lerp(36 + Math.floor(i / 3) * H, 24 + Math.floor(i / 2) * H, a);
      h += K.r(x, y, W - 4, H - 3, v.e > 2.5 && i === 0 ? 'fg' : 'fa', 5) + (v.e > 1.5 ? K.t(x + 20, y + 15, '5 m', 's') : '');
    }
    const x0 = K.lerp(104, 126, a), y0 = K.lerp(36, 24, a), cols = K.lerp(3, 2, a), filas = K.lerp(4, 6, a);
      h += K.l(x0, y0 - 6, x0 + cols * W - 4, y0 - 6, 'lm') + K.l(x0 - 8, y0, x0 - 8, y0 + filas * H - 3, 'lm') + K.t(x0 - 16, y0 + filas * H / 2 + 4, a > 0.5 ? '6 obreros' : '4 obreros', 's tm', 'end') + K.t(x0 + cols * W / 2, y0 - 11, a > 0.5 ? '2 días' : '3 días', 's tm');
    h += K.f(c(v.e), XM.barra(K, 180, Array.from({ length: 12 }, () => [1, '', 'fg']), { h: 20, x: 20, W: 300 }) + VV.num(170, 222, 60, 'metros de muro', 'tg'));
    return h + K.f(c(v.e - 2), K.t(272, 62, 'uno, en', 's tg') + K.t(272, 78, 'un día: 5 m', 's tg'));
  };
  xpLec('alg-12f', [
    ['Pasar por uno', xpMira('dibujo', 'Empecemos por la idea: la **regla de tres** pasa por uno.', { dib: vFrascos, v: { n: 6, e: 0 }, alto: 212 }, [
      ['Seis frascos traen 270 gramos. ¿Cuánto traen diez?', {}, '$6 \\to 270$'],
      ['Uno solo trae la sexta parte: 45.', { n: 1, e: 1 }, '$270 \\div 6 = 45$'],
      ['Diez, diez veces eso.', { n: 10, e: 2 }, '$10 \\cdot 45 = 450$'],
      ['Es lo mismo que la cruz: diez por 270 entre seis.', { e: 3 }, '$x = \\tfrac{10 \\cdot 270}{6}$'],
    ], 'Primero cuánto toca a uno; luego, a los que pidan.'),
    xpFila('8 m de tela valen 56 mil. ¿Cuánto vale 1 m y cuánto 5 m (en miles)?', ['1 m', '5 m'], ['7', '35'], ['40', '8', '30'], 'Reparte 56 en ocho.', '$56 \\div 8 = 7$ y $7 \\cdot 5 = 35$.')],
    ['Primero, ¿directa o inversa?', xpMira('dibujo', 'Segunda idea: antes de la cuenta se pregunta **qué pasa con más**.', { dib: vGrifos, v: { g: 3, e: 0 }, alto: 224 }, [
      ['Tres grifos llenan un tanque en 20 minutos. ¿Y cinco?', {}, '$3 \\to 20$'],
      ['Más grifos, **menos** tiempo: es inversa.', { e: 1 }, '$3 \\cdot 20 = 60$'],
      ['Uno solo tardaría el triple.', { g: 1 }, '$60$'],
      ['Entre cinco, la quinta parte.', { g: 5 }, '$60 \\div 5 = 12$'],
    ], 'Si más trae menos, se multiplica primero: es inversa.'),
    xpFila('4 tractores aran en 15 h. ¿Cuánto tarda 1 y cuánto tardan 6?', ['1 tractor', '6 tractores'], ['60', '10'], ['22.5', '90', '2.5'], 'Más tractores, menos horas.', '$4 \\cdot 15 = 60$; $60 \\div 6 = 10$.')],
    ['Más de dos cantidades', xpMira('dibujo', 'Tercera idea: en la **compuesta** se lleva todo a uno, paso a paso.', { dib: vObra, v: { a: 0, e: 0 }, alto: 234 }, [
      ['Cuatro obreros en 3 días hacen 60 m de muro.', { e: 1 }, '$4 \\cdot 3 = 12$'],
      ['Son doce días de obrero: cada uno vale 5 metros.', { e: 2 }, '$60 \\div 12 = 5$'],
      ['Seis obreros en 2 días son otra vez doce.', { a: 1 }, '$6 \\cdot 2 \\cdot 5 = 60$'],
      ['Cada cantidad se mira por aparte con lo que se pide.', { e: 3 }, '$\\text{uno, en un día}$'],
    ], 'Compuesta: halla lo que hace uno en una unidad y vuelve a armar.'),
    xpFila('3 máquinas en 4 h llenan 240 frascos. ¿Cuántos llena una en 1 h? ¿Y 5 en 2 h?', ['una en 1 h', '5 en 2 h'], ['20', '200'], ['60', '80', '400'], 'Son doce horas de máquina.', '$240 \\div 12 = 20$ y $5 \\cdot 2 \\cdot 20 = 200$.')],
    ['Ahora sí, un problema', xpFila('6 personas comen 36 panes en 3 días. ¿Cuántos panes por persona y día? ¿Cuántos comen 5 en 4 días?', ['por día', 'total'], ['2', '40'], ['6', '30', '24'], 'Son 18 raciones.', '$36 \\div 18 = 2$; $5 \\cdot 4 \\cdot 2 = 40$.')],
  ], 'Directa o inversa primero; después, pasar por uno.');

  // ---------------------------------------------------------------------------------------------------------- alg-13
  const cien = (v, K) => { const n = Math.round(v.k); let h = ''; for (let i = 0; i < 100; i++) h += K.r(80 + (i % 10) * 18, 12 + Math.floor(i / 10) * 14, 16, 12, i < n ? 'fa' : 'fc', 2); return h + (v.p ? K.t(170, 174, v.p, 'ta') : ''); };
  const doble = (v, K) => XM.barra(K, 60, [[v.k, `${K.sig(v.k)} %`, 'fa'], [100 - v.k, '', 'fc']], { h: 40 }) + K.t(20, 48, '0', 's tm') + K.t(320, 48, v.T, 's tm') + K.t(20 + v.k * 3, 120, K.sig(v.k * v.T / 100), 'b ta');
  xpLec('alg-13', [
    ['De cada cien', xpMira('dibujo', 'Empecemos por la idea: **por ciento** es «de cada cien».', { dib: cien, v: { k: 0, p: '' }, alto: 185 }, [
      ['Cien semillas. Germinan 35.', { k: 35 }, '$35\\,\\%$'],
      ['Es la fracción 35 sobre 100.', {}, '$\\tfrac{35}{100} = 0.35$'],
      ['La mitad es 50 de cada cien.', { k: 50 }, '$50\\,\\% = \\tfrac12$'],
      ['El total completo, cien.', { k: 100 }, '$100\\,\\% = 1$'],
      ['Se puede pasar de 100: 150 % es una vez y media.', {}, '$150\\,\\% = 1.5$'],
    ], '$p\\,\\%$ es $\\tfrac{p}{100}$.'),
    xpMueve('Pinta el porcentaje que equivale a $\\tfrac{3}{20}$.', 250, { k: 50, p: '' }, [xpRegla('k', 0, 60, 'por ciento', 5)], { k: 15 }, cien, '$\\tfrac{3}{20} = \\tfrac{15}{100}$.', { lee: v => `$${v.k}\\,\\%$` })],
    ['El porcentaje de algo', xpMira('dibujo', 'Segunda idea: el **10 %** y la **mitad** sirven para casi todo.', { dib: doble, v: { k: 10, T: 80 }, alto: 140 }, [
      ['De 80 sillas, el 10 % son 8.', {}, '$80 \\div 10 = 8$'],
      ['El 30 %, tres veces eso.', { k: 30 }, '$3 \\cdot 8 = 24$'],
      ['El 5 %, la mitad del 10 %.', { k: 5 }, '$4$'],
      ['El 35 %: 30 más 5.', { k: 35 }, '$24 + 4 = 28$'],
      ['O de una: 0.35 por 80.', {}, '$0.35 \\cdot 80 = 28$'],
    ], '$p\\,\\%$ de T es $\\tfrac{p}{100} \\cdot T$; se arma con el 10 % y el 5 %.'),
    xpMueve('Mueve la barra hasta que la parte sea **33** de 60.', 210, { k: 10, T: 60 }, [xpRegla('k', 0, 100, 'por ciento', 5)], { k: 55 }, doble, '50 % son 30 y 5 % son 3.', { lee: v => `$${v.k}\\,\\% \\to ${v.k * 0.6}$` })],
    ['Qué porcentaje y cuál era el todo', xpMira('dibujo', 'Tercera idea: hay tres preguntas con la misma barra.', { dib: doble, v: { k: 20, T: 150 }, alto: 140 }, [
      ['Parte: el 20 % de 150 es 30.', {}, '$0.2 \\cdot 150 = 30$'],
      ['Porcentaje: 60 de 150. Se divide.', { k: 40 }, '$\\tfrac{60}{150} = 40\\,\\%$'],
      ['Todo: si 45 es el 30 %, el 10 % es 15…', { k: 30 }, '$45 \\div 3 = 15$'],
      ['…y el total, diez veces eso.', { k: 100 }, '$150$'],
    ], 'Parte = porcentaje · todo; las otras dos se despejan.'),
    xpFila('18 es el 24 % de un número. Pon el 1 % y el número.', ['1 %', 'el número'], ['0.75', '75'], ['4.32', '43', '0.24'], 'Reparte 18 en veinticuatro.', '$18 \\div 24 = 0.75$ y $100 \\cdot 0.75 = 75$.')],
    ['Ahora sí, un problema', xpFila('De 250 boletas, se vendió el 64 %. ¿Cuántas se vendieron y cuántas faltan?', ['vendidas', 'faltan'], ['160', '90'], ['64', '186', '100'], 'El 1 % son 2.5 boletas; o la mitad (125) más el 14 %.', '$0.64 \\cdot 250 = 160$.')],
  ], 'Un porcentaje es una razón sobre cien: siempre di de qué todo.');

  // ---------------------------------------------------------------------------------------------------------- alg-13c
  const sube = (v, K) => XM.barra(K, 40, [[100, 'antes: 100', 'fa']], { h: 34, W: 200, T: 100 }) + K.r(20, 96, 2 * v.f, 34, 'fg') + K.t(30, 118, `ahora: ${K.sig(v.f)}`, 's', 'start') + K.l(220, 30, 220, 140, 'lm d');
  // Deshacer una rebaja: 48 son cuatro de cinco partes.
  const vVuelta = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x));
    let h = K.t(20, 24, 'precio antes', 's tm', 'start') + VV.num(320, 26, v.e > 2.5 ? 60 : 'x', 'mil', 'ta', 'end');
    h += K.r(20, 40, 300, 38, 'fn', 6) + `<rect class="xf fc d" x="260" y="40" width="60" height="38" rx="6"/>`;
    h += K.f(c(v.e) * c((1.6 - v.e) * 2), K.r(20, 40, 240, 38, 'fa', 6) + K.t(140, 64, '48 mil', 'b'));
    let p = ''; for (let i = 0; i < 4; i++) p += K.r(20 + i * 60, 40, 58, 38, 'fa', 6) + K.t(49 + i * 60, 64, '12', 'b');
    h += K.f(c(v.e - 1), p) + K.f(c((v.e - 1) * c((2.6 - v.e) * 2)), K.t(290, 64, '?', 'b tm')) + K.f(c(v.e - 2), K.r(262, 40, 58, 38, 'fg', 6) + K.t(291, 64, '12', 'b'));
    h += K.t(140, 96, '80 % · se pagó', 's ta') + K.t(290, 96, '20 %', 's tm');
    return h + K.f(c(v.e - 3), K.r(20, 128, 240, 30, 'fa', 6) + K.r(260, 128, 48, 30, 'ff', 6) + K.t(140, 148, '48', '') + K.t(284, 148, '9.6', 's') +
      K.l(320, 120, 320, 168, 'lg d') + K.t(170, 188, '48 · 1.2 = 57.6: no llega a 60', 'tf'));
  };
  xpLec('alg-13c', [
    ['Un solo factor', xpMira('dibujo', 'Empecemos por la idea: subir o bajar es **multiplicar** por un factor.', { dib: sube, v: { f: 100 }, alto: 150 }, [
      ['El precio de antes es el 100 %.', {}, '$100\\,\\%$'],
      ['Sube 30 %: queda el 130 %, o 1.3 veces.', { f: 130 }, '$1 + 0.3 = 1.3$'],
      ['Baja 30 %: queda el 70 %, o 0.7 veces.', { f: 70 }, '$1 - 0.3 = 0.7$'],
      ['Lo que se paga es lo que queda, no lo que se quita.', {}, '$0.7 \\cdot \\text{precio}$'],
    ], 'Subir p %: $\\cdot (1 + \\tfrac{p}{100})$. Bajar p %: $\\cdot (1 - \\tfrac{p}{100})$.'),
    xpMueve('Pon el nuevo valor de 100 después de **bajar 15 %**.', 230, { f: 100 }, [xpRegla('f', 50, 150, 'de cada 100', 5)], { f: 85 }, sube, 'Queda el 85 %: factor $0.85$.', { lee: v => `$\\cdot ${v.f / 100}$` })],
    ['Cuánto cambió', xpMira('dibujo', 'Segunda idea: el cambio se compara con lo **de antes**.', { dib: (v, K) => XM.barra(K, 40, [[v.a, K.sig(v.a), 'fa']], { h: 34, T: 100 }) + XM.barra(K, 90, [[v.b, K.sig(v.b), 'fg']], { h: 34, T: 100 }), v: { a: 50, b: 50 }, alto: 140 }, [
      ['Un club pasó de 50 socios…', {}],
      ['…a 70. Subió 20.', { b: 70 }, '$70 - 50 = 20$'],
      ['De los 50 que había, 20 es el 40 %.', {}, '$\\tfrac{20}{50} = 40\\,\\%$'],
      ['Si vuelve de 70 a 50, baja 20 de 70: menos del 29 %.', { a: 70, b: 50 }, '$\\tfrac{20}{70} \\approx 28.6\\,\\%$'],
    ], 'Cambio porcentual: $\\tfrac{\\text{nuevo} - \\text{viejo}}{\\text{viejo}}$.'),
    xpFila('De 80 a 92. Pon lo que subió y el porcentaje.', ['subió', 'por ciento'], ['12', '15 %'], ['12 %', '13 %', '172'], 'Compara con el 80.', '$\\tfrac{12}{80} = 0.15$.')],
    ['Volver al precio', xpMira('dibujo', 'Tercera idea: para volver atrás se **divide** entre el factor.', { dib: vVuelta, v: { e: 0 }, alto: 200 }, [
      ['Con 20 % de rebaja un libro quedó en 48 mil.', { e: 1 }, '$x \\cdot 0.8 = 48$'],
      ['48 es el 80 %, no el 100 %.', { e: 2 }, '$x = 48 \\div 0.8$'],
      ['Antes del descuento valía 60.', { e: 3 }, '$60$'],
      ['Sumarle el 20 % a 48 da 57.6: no es lo mismo.', { e: 4 }, '$48 \\cdot 1.2 = 57.6$'],
    ], 'El precio anterior es el nuevo dividido entre el factor.'),
    xpFila('Tras subir 25 %, un arriendo quedó en 900 mil. Pon el factor y el valor de antes.', ['factor', 'antes'], ['1.25', '720'], ['0.75', '675', '0.25'], '900 es el 125 %.', '$900 \\div 1.25 = 720$.')],
    ['Ahora sí, un problema', xpFila('Una silla de 160 mil baja 35 %. Pon el factor y lo que se paga.', ['factor', 'se paga'], ['0.65', '104'], ['0.35', '56', '125'], 'Queda el 65 %.', '$160 \\cdot 0.65 = 104$.')],
  ], 'Un cambio es un factor; volver es dividir; comparar, con lo de antes.');

  // ---------------------------------------------------------------------------------------------------------- alg-13d
  const casc = (v, K) => [100, 100 * v.f, 100 * v.f * v.g].map((x, i) => K.r(40 + i * 95, 160 - x * 0.75, 70, x * 0.75, ['fa', 'fg', 'ff'][i]) + K.t(75 + i * 95, 152 - x * 0.75, K.sig(Math.round(x * 10) / 10), 'b')).join('');
  xpLec('alg-13d', [
    ['Los factores se multiplican', xpMira('dibujo', 'Empecemos por la idea: cambios seguidos **se multiplican**, no se suman.', { dib: casc, v: { f: 1, g: 1 }, alto: 170 }, [
      ['El precio empieza en 100.', {}, '$100 \\text{ al principio}$'],
      ['Baja 20 %: quedan 80.', { f: 0.8 }, '$100 \\cdot 0.8 = 80$'],
      ['Baja otro 50 %, pero de 80: quedan 40.', { g: 0.5 }, '$80 \\cdot 0.5 = 40$'],
      ['En total bajó 60 %, no 70 %.', {}, '$0.8 \\cdot 0.5 = 0.4$'],
    ], 'Factor total = producto de los factores.'),
    xpMueve('El primero sube 20 % (120). Mueve el segundo hasta que termine en **90**.', 250, { f: 1.2, g: 1.5 }, [xpRegla('g', 0.5, 1.5, 'segundo factor', 0.25)], { g: 0.75 }, casc, '$1.2 \\cdot 0.75 = 0.9$.', { lee: v => `$1.2 \\cdot ${v.g} = ${Math.round(120 * v.g) / 100}$` })],
    ['Subir y bajar lo mismo', xpMira('dibujo', 'Segunda idea: subir p % y bajar p % **no** deja igual.', { dib: casc, v: { f: 1, g: 1 }, alto: 170 }, [
      ['Sube 30 %: de 100 a 130.', { f: 1.3 }, '$\\cdot 1.3$'],
      ['Baja 30 %, pero de 130: son 39.', { g: 0.7 }, '$\\cdot 0.7$'],
      ['Queda 91: se perdió 9 %.', {}, '$1.3 \\cdot 0.7 = 0.91$'],
      ['El orden no importa: multiplicar es conmutativo.', { f: 0.7, g: 1.3 }, '$0.7 \\cdot 1.3 = 0.91$'],
    ], '$(1 + r)(1 - r) = 1 - r^2$: siempre menos de 1.'),
    xpFila('Sube 10 % y luego baja 10 %. Pon el factor total y el cambio.', ['factor', 'cambio'], ['0.99', '−1 %'], ['1', '0 %', '1.01'], '$1.1 \\cdot 0.9$.', 'Se pierde el 1 %.')],
    ['Repetir el mismo cambio', xpMira('dibujo', 'Tercera idea: el mismo cambio muchas veces es una **potencia**.', { dib: (v, K) => Array.from({ length: Math.round(v.n) + 1 }, (_, i) => K.r(22 + i * 50, 170 - 20 * 1.5 ** i, 40, 20 * 1.5 ** i, 'fa') + K.t(42 + i * 50, 162 - 20 * 1.5 ** i, K.sig(Math.round(20 * 1.5 ** i)), 's')).join(''), v: { n: 0 }, alto: 180 }, [
      ['20 abejas; cada mes hay 50 % más.', {}, '$20 \\text{ abejas}$'],
      ['Un mes: por 1.5.', { n: 1 }, '$20 \\cdot 1.5$'],
      ['Dos meses: por 1.5 otra vez.', { n: 2 }, '$20 \\cdot 1.5^2$'],
      ['A los cuatro meses ya pasan de 100.', { n: 4 }, '$20 \\cdot 1.5^4 \\approx 101$'],
    ], 'n veces el factor f: $\\cdot f^n$.'),
    xpFila('Un valor baja a la mitad tres veces. Pon el factor total y la baja en por ciento.', ['factor', 'baja'], ['1/8', '87.5 %'], ['1/6', '150 %', '12.5 %'], 'Un medio por un medio por un medio.', '$\\tfrac18 = 12.5\\,\\%$ queda.')],
    ['Ahora sí, un problema', xpFila('«20 % de descuento más otro 25 %». De 100, ¿cuánto se paga y de cuánto fue el descuento?', ['se paga', 'descuento'], ['60', '40 %'], ['55', '45 %', '80'], '$0.8 \\cdot 0.75$.', 'No es 45 %: el segundo se toma sobre 80.')],
  ], 'Cambios en cadena: multiplica factores.');

  // ---------------------------------------------------------------------------------------------------------- alg-21a
  const torre = (v, K) => { const b = v.b, e = Math.round(v.e), N = Math.round(b ** e); const c = N > 32 ? 16 : Math.max(1, Math.round(Math.sqrt(N))), u = N > 32 ? 13 : 24; return Array.from({ length: Math.min(N, 130) }, (_, i) => K.r(170 - c * u / 2 + (i % c) * u, 40 + Math.floor(i / c) * u, u - 2, u - 2, 'fa', 2)).join('') + K.t(170, 26, `${b}${['⁰', '¹', '²', '³', '⁴', '⁵', '⁶'][e]} = ${N}`, 'b ta'); };
  // Cada escalón divide entre 5: del cuadrado de 25 a la veinticincoava parte.
  const vBaja = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), U = 10;
    const celdas = (x, y, a, b, u, tono) => { let s = ''; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) s += K.r(x + i * u, y + j * u, u - 1, u - 1, tono, 1); return s; };
    const parte = (x, y, n) => { let s = K.r(x, y, 40, 40, 'fc', 3); if (n === 5) { s += K.r(x, y, 8, 40, 'fg', 1); for (let i = 1; i < 5; i++) s += K.l(x + 8 * i, y, x + 8 * i, y + 40, 'ls'); } else { s += K.r(x, y, 8, 8, 'fg', 1); for (let i = 1; i < 5; i++) s += K.l(x + 8 * i, y, x + 8 * i, y + 40, 'ls') + K.l(x, y + 8 * i, x + 40, y + 8 * i, 'ls'); } return s; };
    const dib = [celdas(8, 40, 5, 5, U, 'fa'), celdas(76, 62, 5, 1, U, 'fa'), celdas(162, 88, 1, 1, U, 'fa'), parte(212, 96, 5), parte(284, 124, 25)];
    const rot = [['5²', '25', 33], ['5¹', '5', 101], ['5⁰', '1', 167], ['5⁻¹', '1/5', 232], ['5⁻²', '1/25', 304]];
    let h = K.f(c(v.n - 2), K.l(171, 88, 212, 96, 'lm d') + K.l(171, 97, 212, 136, 'lm d') + K.t(268, 84, 'la celda 1, con lupa', 's tm'));
    rot.forEach(([e, val, x], k) => {
      h += K.f(c(v.n - k + 1), dib[k] + K.t(x, 184, e, k > 2 ? 'tg' : 'ta') + K.t(x, 204, `= ${val}`, 's'));
      if (k) h += K.f(c(v.n - k + 1), VV.chip((x + rot[k - 1][2]) / 2, 20 + k * 6, '÷5', 'fc', 'tm'));
    });
    return h + K.f(v.f, K.t(170, 226, 'a⁻ⁿ = 1/aⁿ: invierte, no es negativo', 'tg'));
  };
  xpLec('alg-21a', [
    ['Multiplicar repetido', xpMira('dibujo', 'Empecemos por la idea: una **potencia** cuenta factores iguales.', { dib: torre, v: { b: 3, e: 1 }, alto: 190 }, [
      ['Empecemos con un solo factor: el 3.', {}, '$3^1 = 3$'],
      ['Dos factores de 3.', { e: 2 }, '$3^2 = 3 \\cdot 3 = 9$'],
      ['Tres factores: 27, no 9.', { e: 3 }, '$3^3 = 3 \\cdot 3 \\cdot 3 = 27$'],
      ['La base se repite; el exponente dice cuántas veces.', {}, '$a^n$'],
      ['Bajar un exponente divide entre 3. Por eso a la cero da 1.', { e: 0 }, '$3^0 = 1$'],
    ], '$a^n$: n factores iguales a a. Y $a^0 = 1$ si $a \\neq 0$.'),
    xpMueve('¿Qué exponente hace que 2 llegue a **64**?', 240, { b: 2, e: 1 }, [xpRegla('e', 0, 6, 'exponente')], { e: 6 }, torre, '$2^6 = 64$.', { lee: v => `$2^{${v.e}}$` })],
    ['El signo', xpMira('dibujo', 'Segunda idea: con base negativa manda la **cantidad** de factores.', { dib: (v, K) => { const e = Math.round(v.e); return Array.from({ length: e }, (_, i) => K.c(50 + i * 50, 60, 20, 'ff') + K.t(50 + i * 50, 66, v.q > 0.5 ? '2' : '−2', 'b')).join('') + K.t(170, 130, v.q > 0.5 ? '−(2 · 2 · 2 · 2) = −16' : e % 2 ? 'sobra uno: negativo' : 'en parejas: positivo', 'ta'); }, v: { e: 1, q: 0 }, alto: 150 }, [
      ['Un factor −2: negativo.', {}, '$(-2)^1 = -2$'],
      ['Dos: una pareja da positivo.', { e: 2 }, '$(-2)^2 = 4$'],
      ['Con tres factores sobra uno.', { e: 3 }, '$(-2)^3 = -8$'],
      ['Con cuatro hay dos parejas.', { e: 4 }, '$(-2)^4 = 16$'],
      ['Sin paréntesis, el menos no entra en la potencia.', { q: 1 }, '$-2^4 = -16$'],
    ], 'Exponente par: positivo; impar: negativo. Sin paréntesis el signo queda afuera.'),
    xpFila('Pon cada resultado.', ['(−3)²', '−3²', '(−1)⁷'], ['9', '−9', '−1'], ['1', '6', '−6'], '¿El menos está dentro del paréntesis? ¿Cuántos factores hay?', 'El paréntesis mete el signo.')],
    ['Exponentes negativos', xpMira('dibujo', 'Tercera idea: bajar más allá de cero **divide**.', { dib: vBaja, v: { n: 0, f: 0 }, alto: 232 }, [
      ['Cada escalón divide entre 5.', { n: 1 }, '$25 \\div 5 = 5$'],
      ['El siguiente es 1.', { n: 2 }, '$5^0 = 1$'],
      ['Uno más: un quinto.', { n: 3 }, '$5^{-1} = \\tfrac15$'],
      ['Y otro: uno sobre 25.', { n: 4 }, '$5^{-2} = \\tfrac{1}{25}$'],
      ['El exponente negativo no hace negativo: invierte.', { f: 1 }, '$a^{-n} = \\tfrac{1}{a^n}$'],
    ], '$a^{-n} = \\tfrac{1}{a^n}$: invierte, no cambia el signo.'),
    xpFila('Pon cada resultado.', ['2⁻³', '10⁻²', '(1/4)⁻¹'], ['1/8', '1/100', '4'], ['−8', '−4', '1/6'], 'El negativo voltea la fracción.', 'Invertir: $\\tfrac18$, $\\tfrac1{100}$ y 4.')],
    ['Ahora sí, un problema', xpMueve('Una hoja se corta en 3 y cada pedazo otra vez en 3. ¿Cuántas rondas para tener **81** pedazos?', 240, { b: 3, e: 0 }, [xpRegla('e', 0, 4, 'rondas')], { e: 4 }, torre, '$3^4 = 81$.', { lee: v => `$3^{${v.e}}$` })],
  ], 'El exponente cuenta factores; el cero da 1 y el negativo invierte.');

  // ---------------------------------------------------------------------------------------------------------- alg-21b
  const fac = (K, x, y, n, t, c) => Array.from({ length: Math.round(n) }, (_, i) => K.r(x + i * 30, y, 26, 26, c, 5) + K.t(x + 13 + i * 30, y + 19, t, 's')).join('');
  // Paquetes de factores: el exponente de afuera repite el paquete.
  const vPaq = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), ver = k => c(1 - 2 * Math.abs(v.e - k));
    const ficha = (x, y, s, tono) => K.r(x - 15, y - 15, 30, 30, tono, 8) + K.t(x, y + 5, s);
    let xs = '';
    for (let f = 0; f < 3; f++) {
      const op = f ? c(v.e * 1.5) : 1, y = 44 + f * 46;
      xs += K.f(op, K.f(c(2 - v.e), `<rect class="xf fn d" x="78" y="${y - 21}" width="184" height="42" rx="12"/>`) + [0, 1, 2, 3].map(i => ficha(107 + i * 42, y, 'x', 'fa')).join(''));
    }
    const llave = K.f(c(v.e) * c((1.6 - v.e) * 2), K.pl([[272, 26], [282, 26], [282, 154], [272, 154]], 'lg') + K.t(290, 95, '× 3', 'tg', 'start'));
      let h = K.f(c((2.5 - v.e) * 2), llave + xs + K.t(170, 190, v.e < 0.5 ? 'x⁴: cuatro factores' : v.e < 1.5 ? '(x⁴)³: tres paquetes' : '3 · 4 = 12 factores', 'b ta')) + K.f(ver(2), `<rect class="xf fn" x="70" y="16" width="200" height="148" rx="16" style="stroke:var(--gold)"/>`);
    let ab = '';
    for (let i = 0; i < 6; i++) { const esA = i % 2 === 0, k = Math.floor(i / 2), x = K.lerp(62 + i * 43, esA ? 62 + k * 38 : 202 + k * 38, v.q); ab += ficha(x, 88, esA ? 'a' : 'b', esA ? 'fa' : 'fg'); }
    h += K.f(ver(3), ab + K.t(170, 40, '(ab)³', 'b') + K.t(170, 150, v.q > 0.5 ? 'a³ · b³' : 'ab · ab · ab', 'b ta'));
    return h + K.f(c((v.e - 3.5) * 2), K.r(100, 30, 90, 90, 'fa', 2) + K.r(190, 120, 50, 50, 'fa', 2) + K.r(190, 30, 50, 90, 'ff', 2) + K.r(100, 120, 90, 50, 'ff', 2) +
      K.t(145, 80, 'a²') + K.t(215, 150, 'b²') + K.t(215, 80, 'ab', 'tf') + K.t(145, 150, 'ab', 'tf') + K.t(170, 194, '(a + b)² tiene dos piezas más', 'tf'));
  };
  // La coma salta: cada puesto es una potencia de 10.
  const vComa = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), ver = k => c(1 - 2 * Math.abs(v.e - k));
    const cifras = (l, x0) => l.map((d, i) => K.r(x0 + i * 40 - 16, 52, 32, 44, 'fc', 8) + K.t(x0 + i * 40, 82, d, 'b')).join('');
    let h = '';
    const x45 = 270 - 40 * v.p;
    h += K.f(ver(0), cifras(['4', '5', '0', '0', '0'], 90) + K.c(x45, 98, 6, 'fG') + Array.from({ length: Math.floor(v.p + 0.01) }, (_, k) => K.arc(250 - 40 * k, 108, 20, 360, 180, 'lg')).join('') +
      K.t(170, 164, v.p > 3.5 ? '4.5 · 10⁴' : '45 000', 'B ta') + K.f(c(v.p - 3), K.t(170, 188, '4 puestos a la izquierda', 's tm')));
    h += K.f(ver(1), cifras(['0', '0', '5'], 130) + K.c(150 + 40 * v.q, 98, 6, 'fG') + Array.from({ length: Math.floor(v.q + 0.01) }, (_, k) => K.arc(170 + 40 * k, 108, 20, 180, 360, 'lg')).join('') +
      K.t(170, 164, v.q > 1.5 ? '5 · 10⁻²' : '0.05', 'B ta') + K.f(c(v.q - 1), K.t(170, 188, '2 puestos a la derecha', 's tm')));
    let dieces = '';
    for (let i = 0; i < 8; i++) dieces += VV.bola(58 + i * 32 + (i > 2 ? 0 : -14 * (1 - v.r)) + (i > 2 ? 14 * (1 - v.r) : 0), 96, 13, i < 3 ? 'fa' : 'fg', '10');
    return h + K.f(c((v.e - 1.5) * 2), dieces + K.t(170, 46, '(2 · 10³)(4 · 10⁵)', 'b') + K.t(84, 134, '3 dieces', 's ta') + K.t(228, 134, '5 dieces', 's tg') + K.t(170, 176, '8 · 10⁸', 'B'));
  };
  xpLec('alg-21b', [
    ['Juntar y quitar', xpMira('dibujo', 'Empecemos por la idea: las leyes solo **cuentan factores**.', { dib: (v, K) => fac(K, 40, 40, v.a, 'x', 'fa') + fac(K, 40 + v.a * 30 + 6 * v.s, 40, v.b, 'x', 'fg') + K.f(v.d, K.l(30, 80, 300, 80) + fac(K, 40, 90, v.c, 'x', 'ff')), v: { a: 3, b: 2, s: 5, d: 0, c: 2 }, alto: 130 }, [
      ['Tres factores de x y otros dos.', {}, '$x^3 \\cdot x^2$'],
      ['Juntos son cinco: los exponentes se suman.', { s: 0 }, '$x^{3+2} = x^5$'],
      ['Si abajo hay dos, se cancelan dos de arriba.', { d: 1 }, '$\\tfrac{x^5}{x^2}$'],
      ['Quedan tres: los exponentes se restan.', { b: 0, c: 0 }, '$x^{5-2} = x^3$'],
    ], '$x^m x^n = x^{m+n}$ y $\\tfrac{x^m}{x^n} = x^{m-n}$.'),
    xpFila('Pon cada exponente.', ['x⁴ · x³', 'x⁹ ÷ x²', 'x ÷ x⁴'], ['7', '7', '−3'], ['12', '4', '11'], 'Suma al multiplicar y resta al dividir. x es x a la 1.', '$4+3$, $9-2$ y $1-4$.')],
    ['Potencia de potencia', xpMira('dibujo', 'Segunda idea: repetir un paquete **multiplica** exponentes.', { dib: vPaq, v: { e: 0, q: 0 }, alto: 204 }, [
      ['Un paquete de cuatro x.', {}, '$x^4 = x \\cdot x \\cdot x \\cdot x$'],
      ['El cubo son tres paquetes.', { e: 1 }, '$(x^4)^3$'],
      ['Tres por cuatro: doce factores.', { e: 2 }, '$x^{4 \\cdot 3} = x^{12}$'],
      ['El exponente entra a cada factor de un producto.', { e: 3, q: 1 }, '$(ab)^n = a^n b^n$'],
      ['Pero no a una suma.', { e: 4 }, '$(a + b)^2 \\neq a^2 + b^2$'],
    ], '$(x^m)^n = x^{mn}$ y $(ab)^n = a^n b^n$.'),
    xpFila('$(2x^3)^4$: pon el número y el exponente.', ['número', 'exponente'], ['16', '12'], ['8', '7', '2'], 'El 4 entra al 2 y a la x.', '$2^4 x^{12} = 16x^{12}$.')],
    ['Notación científica', xpMira('dibujo', 'Tercera idea: el 10 elevado **corre la coma**.', { dib: vComa, v: { e: 0, p: 0, q: 0, r: 0 }, alto: 200 }, [
      ['Este es un número grande.', {}, '$45\\,000$'],
      ['La coma corre cuatro puestos a la izquierda.', { p: 4 }, '$4.5 \\cdot 10^4$'],
      ['Uno pequeño la corre a la derecha: exponente negativo.', { e: 1, q: 2 }, '$5 \\cdot 10^{-2}$'],
      ['Al multiplicar, se suman los exponentes del 10.', { e: 2, r: 1 }, '$8 \\cdot 10^8$'],
    ], 'El exponente del 10 dice cuántos puestos corre la coma.'),
    xpFila('Pon el exponente del 10.', ['7 200 000', '0.00006', '(3·10⁴)(2·10⁻⁷)'], ['6', '−5', '−3'], ['5', '−4', '−28'], 'Cuenta los puestos hasta dejar una sola cifra antes de la coma.', '$7.2 \\cdot 10^6$, $6 \\cdot 10^{-5}$ y $6 \\cdot 10^{-3}$.')],
    ['Ahora sí, un problema', xpFila('Un cubo tiene arista $3a^2$. Su volumen es $(3a^2)^3$: pon el número y el exponente.', ['número', 'exponente'], ['27', '6'], ['9', '5', '8'], 'Tres veces el paquete.', '$27a^6$.')],
  ], 'Juntar suma, quitar resta, repetir multiplica.');

  // ---------------------------------------------------------------------------------------------------------- alg-22a
  const cuad = (v, K) => { const s = v.s * 20; return XM.reja(K, 90, 14, v.s, v.s, 20) + K.t(90 + s / 2, 30 + s, `lado ${K.sig(v.s)}`, 's') + K.t(300, 60, `área ${K.sig(v.s * v.s)}`, 'ta', 'end'); };
  // Medio exponente es el lado del cuadrado.
  const vMedio = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), ver = k => c(1 - 2 * Math.abs(v.e - k)), X = t => 50 + 240 * t;
    let h = K.l(X(0), 50, X(1), 50, 'lm') + [0, 1].map(t => K.l(X(t), 44, X(t), 56) + K.t(X(t), 72, `x^${t}`.replace('x^0', '1').replace('x^1', 'x'), 's tm')).join('');
    h = K.f(c((2.6 - v.e) * 2), h);
    h += K.f(c(v.e) * c((2.6 - v.e) * 2), `<path class="xl la gr" d="M${X(0)} 50 Q${X(0.25)} 8 ${X(0.5)} 50"/><path class="xl lg gr" d="M${X(0.5)} 50 Q${X(0.75)} 8 ${X(1)} 50"/>` + K.c(X(0.5), 50, 5, 'fA') + K.t(X(0.25), 20, '½', 'b ta') + K.t(X(0.75), 20, '½', 'b tg'));
    h += K.f(c(v.e - 1) * c((2.6 - v.e) * 2), K.r(115, 90, 110, 110, 'fa', 4) + K.t(170, 150, 'área x', 'b') + K.l(115, 210, 225, 210, 'lg gr') + K.t(170, 228, 'lado x^½ = √x', 'tg'));
    let n = ''; for (let i = 0; i < 3; i++) n += K.r(40 + i * 88, 100, 84, 40, i < 2 ? 'fa' : 'fc', 6);
    h += K.f(ver(3), n + K.t(170, 66, 'x^(m/n)', 'B ta') + K.t(170, 168, 'abajo: la raíz, en 3 partes', 's tm') + K.t(170, 190, 'arriba: la potencia, 2 de ellas', 's ta'));
    return h + K.f(c((v.e - 3.5) * 2), K.caja([110, 178], 40, 2, 2, 2, 'fa') + K.t(250, 100, 'volumen 8', '', 'start') + K.t(250, 130, 'arista 2', 'tg', 'start') + K.t(250, 160, 'cara 4', 'b ta', 'start') + K.t(170, 222, '8^(⅔) = 2² = 4', 'b'));
  };
  // En un producto la raíz se reparte; en una suma, no: el atajo es la hipotenusa.
  const vEntra = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), ver = k => c(1 - 2 * Math.abs(v.e - k));
    let cu = ''; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) cu += K.r(108 + i * 62, 30 + j * 62, 60, 60, (i + j) % 2 ? 'fg' : 'fa', 4) + K.t(138 + i * 62, 65 + j * 62, '25', 's');
    let h = K.f(c((1.5 - v.e) * 2), cu + K.cota(108, 164, 230, 164, 'lado 10 = 2 · 5', 'ta') + K.t(170, 204, '√(4 · 25) = √4 · √25', 'b'));
    const A = [90, 150], B = [210, 150], C = [210, 60];   // catetos 4 (abajo) y 3 (lado)
    h += K.f(c((v.e - 1.5) * 2) * c((3.5 - v.e) * 2), K.p([A, B, C], 'fa') + K.t(150, 170, '√16 = 4', 's tg') + K.t(220, 110, '√9 = 3', 's tg', 'start') + K.l(A[0], A[1], C[0], C[1], 'la gr') + K.t(132, 94, '5', 'B ta') +
      K.t(170, 30, '√(9 + 16) = √25 = 5', 'b') + K.f(c(v.e - 2), K.pl([A, B, C], 'lf gr d') + K.t(170, 200, 'por los lados son 7: no es igual', 'tf')));
    let q = ''; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) q += K.r(116 + i * 36, 36 + j * 36, 34, 34, i < 2 && j > 0 ? 'fa' : 'fc', 3);
    return h + K.f(c((v.e - 3.5) * 2), q + K.cota(116, 150, 186, 150, '⅔', 'ta') + K.t(170, 190, '√(4/9) = √4 / √9 = ⅔', 'b') + K.t(170, 214, 'con una resta tampoco se reparte', 's tm'));
  };
  xpLec('alg-22a', [
    ['Deshacer la potencia', xpMira('dibujo', 'Empecemos por la idea: la **raíz** pregunta por el lado.', { dib: cuad, v: { s: 2 }, alto: 190 }, [
      ['Un cuadrado de lado 2 tiene área 4.', {}, '$2^2 = 4$'],
      ['Con área 25, el lado es 5.', { s: 5 }, '$\\sqrt{25} = 5$'],
      ['La raíz cúbica pregunta por la arista de un cubo.', {}, '$\\sqrt[3]{27} = 3$'],
      ['El cuadrado borra el signo: raíz de x² es |x|.', {}, '$\\sqrt{x^2} = |x|$'],
      ['De un negativo no hay raíz cuadrada real; cúbica sí.', {}, '$\\sqrt[3]{-8} = -2$'],
    ], '$\\sqrt[n]{a} = b$ si $b^n = a$ (con índice par, $b \\ge 0$).'),
    xpMueve('Halla $\\sqrt{49}$: mueve el lado.', 250, { s: 3 }, [xpRegla('s', 1, 8, 'lado')], { s: 7 }, cuad, '$7^2 = 49$.', { lee: v => `$${v.s}^2 = ${v.s ** 2}$` })],
    ['El exponente fracción', xpMira('dibujo', 'Segunda idea: la raíz es un **exponente partido**.', { dib: vMedio, v: { e: 0 }, alto: 236 }, [
      ['¿Qué exponente, sumado consigo mismo, da 1? Un medio.', { e: 1 }, '$x^{1/2} \\cdot x^{1/2} = x$'],
      ['Por eso elevar a un medio es sacar raíz cuadrada.', { e: 2 }, '$x^{1/2} = \\sqrt{x}$'],
      ['Abajo va el índice; arriba, la potencia.', { e: 3 }, '$x^{m/n} = \\sqrt[n]{x^m}$'],
      ['Ocho a los dos tercios: raíz cúbica y luego al cuadrado.', { e: 4 }, '$8^{2/3} = 2^2 = 4$'],
    ], '$x^{m/n} = \\sqrt[n]{x^m}$: abajo el índice.'),
    xpFila('Pon cada resultado.', ['81^½', '27^⅔', '16^¾'], ['9', '9', '8'], ['40', '18', '12'], 'Primero la raíz que dice abajo; luego la potencia.', '$9$, $3^2 = 9$ y $2^3 = 8$.')],
    ['La raíz de un producto', xpMira('dibujo', 'Tercera idea: la raíz **entra en productos**, no en sumas.', { dib: vEntra, v: { e: 0 }, alto: 222 }, [
      ['Raíz de 4 por 25: se puede separar.', { e: 1 }, '$\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$'],
      ['Con una suma, primero se suma.', { e: 2 }, '$\\sqrt{9 + 16} = 5$'],
      ['Separarla daría 7: no es igual.', { e: 3 }, '$\\sqrt{9} + \\sqrt{16} = 7$'],
      ['Lo mismo con cocientes: sí; con restas: no.', { e: 4 }, '$\\sqrt{\\tfrac{a}{b}} = \\tfrac{\\sqrt a}{\\sqrt b}$'],
    ], 'La raíz se reparte en productos y cocientes, nunca en sumas.'),
    xpFila('Pon cada resultado.', ['√(36 · 4)', '√(100/25)', '√(64 + 36)'], ['12', '2', '10'], ['14', '4', '20'], 'Solo la última no se separa.', '$6 \\cdot 2$, $10 \\div 5$ y $\\sqrt{100}$.')],
    ['Ahora sí, un problema', xpMueve('Un mosaico cuadrado usa **36** baldosas. ¿Cuántas van en cada lado?', 250, { s: 2 }, [xpRegla('s', 1, 8, 'por lado')], { s: 6 }, cuad, '$\\sqrt{36} = 6$.', { lee: v => `$${v.s}^2 = ${v.s ** 2}$` })],
  ], 'La raíz deshace la potencia y es un exponente fraccionario.');

  // ---------------------------------------------------------------------------------------------------------- alg-22b
  const sacar = (v, K) => XM.pasos(K, v, v.l || [], 44, 38);
  // Del techo de la raíz sale uno por cada grupo completo.
  const vSale = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), cubo = c((v.e - 2.5) * 2), techo = x => `<path class="xl gr" d="M${x} 96 L${x + 10} 92 L${x + 22} 122 L${x + 40} 48 L318 48"/>`;
    const bola = (x, y, s, t) => VV.bola(x, y, 19, t, s);
    let h = techo(80) + K.f(cubo, K.t(78, 68, '3', 'tg'));
    let a = K.f(c(1 - 3 * v.e), bola(200, 88, '50', 'fa'));
    a += K.f(c(v.e), bola(164, 88, '2', 'fc') + [0, 1].map(i => K.f(i ? 1 - v.p * 1.2 : 1, bola(K.lerp(214 + i * 48, 44, v.p), 88, '5', 'fg'))).join(''));
    h += K.f(1 - cubo, a + K.f(c(v.p * 2 - 1), K.t(44, 130, 'pareja', 's tg')) + K.f(c(v.e - 1), K.t(170, 168, '√50 = 5√2', 'B ta')));
    let b = bola(150, 88, '2', 'fc') + [0, 1, 2].map(i => K.f(i ? 1 - v.r * 1.2 : 1, bola(K.lerp(194 + i * 44, 38, v.r), 88, '3', 'fg'))).join('');
    return h + K.f(cubo, b + K.f(c(v.r * 2 - 1), K.t(40, 130, 'trío', 's tg') + K.t(170, 168, '∛54 = 3 · ∛2', 'B ta')));
  };
  // Raíces iguales por dentro son barras del mismo pedazo.
  const vJunta = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), U = 30, R = Math.sqrt(3) * U, ver = c((3.6 - v.e) * 2);
    const trozos = (x, y, n, tono) => Array.from({ length: n }, (_, i) => K.r(x + i * R, y, R - 2, 30, tono, 5) + K.t(x + i * R + R / 2, y + 20, '√3', 's')).join('');
    const x2 = K.lerp(20, 20 + 2 * R, v.q), y2 = K.lerp(104, 48, v.q);
    let h = K.f(c(2 - v.e), K.r(20, 48, 2 * R - 2, 30, 'fa', 5) + K.t(20 + R, 68, '√12') + K.r(20, 104, 3 * R - 2, 30, 'fg', 5) + K.t(20 + 1.5 * R, 124, '√27'));
    h += K.f(c(v.e - 1) * ver, trozos(20, 48, 2, 'fa') + trozos(x2, y2, 3, 'fg') + K.t(170, 172, v.q > 0.5 ? '5√3' : '2√3 + 3√3', 'B ta'));
    return h + K.f(c((v.e - 3.4) * 2), K.r(20, 40, 1.414 * U * 1.6, 28, 'fa', 5) + K.t(20 + 1.13 * U, 59, '√2', 's') + K.r(20 + 2.263 * U, 40, 1.732 * U * 1.6, 28, 'fg', 5) + K.t(20 + 3.65 * U, 59, '√3', 's') +
      K.r(20, 100, 2.236 * U * 1.6, 28, 'ff', 5) + K.t(20 + 1.79 * U, 119, '√5', 's') + K.l(20 + 5.034 * U, 30, 20 + 5.034 * U, 140, 'lm d') + K.t(170, 172, '√2 + √3 ≠ √5', 'b tf'));
  };
  // Multiplicar por el conjugado: del cuadrado de área 5 se quita el de área 4.
  const vConj = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), U = 56, A = Math.sqrt(5) * U, B = 2 * U, d = A - B, x0 = 70, y0 = 40;
    let h = K.f(c(v.e) * c((1.6 - v.e) * 2), Array.from({ length: 2 }, (_, i) => K.r(36 + i * 104, 74, 102, 36, 'fa', 6) + K.t(87 + i * 104, 98, '√3')).join('') + K.cota(36, 128, 244, 128, '6 ÷ √3 = 2√3', 'ta') + K.t(170, 44, 'arriba y abajo por √3', 's tm'));
    const q = c(v.q);
    let fig = K.f(1 - q, `<rect class="xf fn d" x="${x0}" y="${y0}" width="${K.n(A)}" height="${K.n(A)}" rx="2"/>`) + K.f(1 - q, K.r(x0, y0 + d, B, B, 'fc', 2) + K.t(x0 + B / 2, y0 + d + B / 2, 'quitar 4', 's tm'));
    const L = K.lerp;
    fig += K.r(L(x0, 50, q), L(y0, 190, q), A, d + 3, 'fa', 1) + K.r(L(x0 + B, 50 + A, q), L(y0 + d + 3, 190, q), L(d, B, q), L(B - 3, d + 3, q), 'fg', 1);
    h += K.f(c(v.e - 1) * c((3.6 - v.e) * 2), fig + K.f(1 - q, K.t(170, 24, 'de un área 5…', 's ta')) + K.f(q, K.t(170, 160, '(√5 − 2)(√5 + 2)', 'b') + K.t(170, 222, 'área 5 − 4 = 1', 'tg')));
    return h + K.f(c((v.e - 3.4) * 2), K.r(60, 70, 220, 34, 'fg', 8) + K.t(170, 92, '√5 + 2') + K.l(50, 118, 290, 118, 'gr') + K.r(60, 132, 220, 34, 'fg', 8) + K.t(170, 154, '√5 + 2') + K.t(170, 204, '= 1: el valor no cambia', 'b ta'));
  };
  xpLec('alg-22b', [
    ['Sacar del radical', xpMira('dibujo', 'Empecemos por la idea: de una raíz cuadrada sale **uno por cada pareja**.', { dib: vSale, v: { e: 0, p: 0, r: 0 }, alto: 184 }, [
      ['Se parte 50 en factores primos.', { e: 1 }, '$50 = 2 \\cdot 5 \\cdot 5$'],
      ['Los dos cincos hacen pareja: sale uno.', { p: 1 }, '$\\sqrt{5 \\cdot 5} = 5$'],
      ['El 2 no tiene pareja: se queda.', { e: 2 }, '$5\\sqrt2$'],
      ['En la raíz cúbica salen de a tríos.', { e: 3, r: 1 }, '$\\sqrt[3]{54} = 3\\sqrt[3]{2}$'],
    ], 'Índice n: sale uno por cada grupo de n factores iguales.'),
    xpFila('$\\sqrt{72}$ simplificada al máximo: pon lo que sale y lo que queda.', ['afuera', 'adentro'], ['6', '2'], ['3', '8', '9'], '72 es 36 por 2.', '$\\sqrt{72} = 6\\sqrt2$.')],
    ['Sumar raíces', xpMira('dibujo', 'Segunda idea: solo se suman raíces **iguales por dentro**.', { dib: vJunta, v: { e: 1, q: 0 }, alto: 188 }, [
      ['Parecen distintas. Simplifiquemos cada una.', {}, '$\\sqrt{12} + \\sqrt{27}$'],
      ['Las dos traen raíz de tres.', { e: 2 }, '$2\\sqrt3 + 3\\sqrt3$'],
      ['Dos y tres de lo mismo: cinco.', { e: 3, q: 1 }, '$5\\sqrt3$'],
      ['Raíz de 2 más raíz de 3 no se junta.', { e: 4 }, '$\\sqrt2 + \\sqrt3 \\neq \\sqrt5$'],
    ], 'Simplifica y suma los de la misma raíz.'),
    xpFila('$\\sqrt{8} + \\sqrt{18}$: simplifica cada una y suma.', ['√8', '√18', 'suma'], ['2√2', '3√2', '5√2'], ['√26', '6√2', '4√2'], '8 es 4 por 2; 18 es 9 por 2.', 'Cinco de $\\sqrt2$.')],
    ['Racionalizar', xpMira('dibujo', 'Tercera idea: se multiplica por **un uno bien escogido** para limpiar el denominador.', { dib: vConj, v: { e: 0, q: 0 }, alto: 232 }, [
      ['Con una sola raíz, por ella misma.', { e: 1 }, '$\\tfrac{6}{\\sqrt3} = 2\\sqrt3$'],
      ['Con una resta, por su conjugado: la misma con más.', { e: 2 }, '$(a - b)(a + b) = a^2 - b^2$'],
      ['Los cuadrados borran la raíz.', { e: 3, q: 1 }, '$5 - 4 = 1$'],
      ['El valor no cambió: se multiplicó por 1.', { e: 4 }, '$\\tfrac{\\sqrt5 + 2}{\\sqrt5 + 2} = 1$'],
    ], 'Una raíz: por ella. Suma o resta: por el conjugado.'),
    xpFila('$\\tfrac{4}{\\sqrt7 - \\sqrt3}$: pon el denominador que queda y el resultado.', ['abajo', 'resultado'], ['4', '√7 + √3'], ['10', '√7 − √3', '16'], 'Por el conjugado: $7 - 3$.', 'El 4 se cancela.')],
    ['Ahora sí, un problema', xpFila('Un lote cuadrado mide 80 m². Pon su lado simplificado y su perímetro.', ['lado', 'perímetro'], ['4√5', '16√5'], ['8√10', '20√5', '2√20'], '80 es 16 por 5.', '$\\sqrt{80} = 4\\sqrt5$; por cuatro lados, $16\\sqrt5$.')],
  ], 'Sacar grupos, sumar iguales y limpiar el denominador.');

  // ---------------------------------------------------------------------------------------------------------- alg-14
  const esc = (v, K) => Array.from({ length: Math.round(v.n) }, (_, i) => { const x = v.a + v.d * i; return K.r(24 + i * 50, 170 - x * 6, 40, Math.max(2, x * 6), 'fa') + K.t(44 + i * 50, 162 - x * 6, K.sig(x), 'b'); }).join('');
  xpLec('alg-14', [
    ['La diferencia', xpMira('dibujo', 'Empecemos por la idea: en una **aritmética** se suma siempre lo mismo.', { dib: esc, v: { a: 4, d: 3, n: 1 }, alto: 180 }, [
      ['El primero es 4.', {}, '$a_1 = 4$'],
      ['Se suma 3: 7, 10, 13…', { n: 4 }, '$d = 3$'],
      ['Para llegar al sexto se dan cinco saltos.', { n: 6 }, '$a_6 = 4 + 5 \\cdot 3 = 19$'],
      ['Siempre un salto menos que el puesto.', {}, '$a_n = a_1 + (n - 1)d$'],
    ], '$a_n = a_1 + (n-1)d$.'),
    xpMueve('El primero es 5. Mueve la diferencia hasta que el **quinto** sea 21.', 250, { a: 5, d: 1, n: 5 }, [xpRegla('d', 1, 5, 'diferencia')], { d: 4 }, esc, '$5 + 4 \\cdot 4 = 21$.', { lee: v => `$5 + 4 \\cdot ${v.d} = ${5 + 4 * v.d}$` })],
    ['Con dos términos basta', xpMira('dibujo', 'Segunda idea: dos términos y los **saltos que los separan** dan la diferencia.', { dib: (v, K) => { const L = XM.linea(K, 3, 8, 110, {}); return L.s + K.t(L.X(3), 80, '11', 'b ta') + K.t(L.X(8), 80, '31', 'b ta') + Array.from({ length: Math.round(v.k) }, (_, i) => K.pl([[L.X(3 + i), 100], [L.X(3.5 + i), 86], [L.X(4 + i), 100]], 'la')).join(''); }, v: { k: 0 }, alto: 150 }, [
      ['El tercero es 11 y el octavo, 31.', {}, '$a_3 = 11, \\ a_8 = 31$'],
      ['Del 3 al 8 hay cinco saltos.', { k: 5 }, '$8 - 3 = 5$'],
      ['Subió 20 en cinco saltos: 4 cada uno.', {}, '$d = \\tfrac{20}{5} = 4$'],
      ['Hacia atrás dos saltos: el primero es 3.', {}, '$11 - 2 \\cdot 4 = 3$'],
    ], '$d = \\tfrac{a_m - a_k}{m - k}$.'),
    xpFila('$a_4 = 17$ y $a_{10} = 47$. Pon los saltos, d y $a_1$.', ['saltos', 'd', 'primero'], ['6', '5', '2'], ['30', '7', '10'], 'De 4 a 10; luego, tres saltos hacia atrás.', '$30 \\div 6 = 5$; $17 - 15 = 2$.')],
    ['¿Está en la lista?', xpMira('dibujo', 'Tercera idea: un número está si cae en un **salto entero**.', { dib: (v, K) => { const L = XM.linea(K, 0, 40, 100, { p: 5 }); return L.s + [0, 1, 2, 3, 4, 5].map(i => K.c(L.X(2 + 7 * i), 100, 6, 'fa')).join('') + K.c(L.X(v.x), 70, 7, 'fF'); }, v: { x: 30 }, alto: 140 }, [
      ['2, 9, 16, 23, 30, 37…: suma 7.', {}, '$a_n = 2 + 7(n-1)$'],
      ['¿El 30? Faltan 28: cuatro saltos justos.', {}, '$28 \\div 7 = 4$'],
      ['¿El 33? Faltan 31: no son saltos enteros.', { x: 33 }, '$31 \\div 7 = 4.4\\ldots$'],
      ['Entonces 33 no está en la lista.', {}],
    ], 'Está si $\\tfrac{x - a_1}{d}$ es un entero no negativo.'),
    xpFila('En 6, 11, 16, … ¿cuántos saltos hay hasta 91 y qué puesto ocupa?', ['saltos', 'puesto'], ['17', '18'], ['16', '91', '15'], 'Faltan 85, de a cinco.', '$85 \\div 5 = 17$; puesto 18.')],
    ['Ahora sí, un problema', xpMueve('Un sendero tiene 3 farolas en la primera cuadra y en cada una siguiente suma las mismas. En la **sexta** hay 18. ¿Cuántas suma?', 250, { a: 3, d: 1, n: 6 }, [xpRegla('d', 1, 4, 'suma')], { d: 3 }, esc, '$3 + 5 \\cdot 3 = 18$.', { lee: v => `$3 + 5 \\cdot ${v.d}$` })],
  ], 'Primero más los saltos: un salto menos que el puesto.');

  // ---------------------------------------------------------------------------------------------------------- alg-14b
  const par = (v, K) => { const n = 6; let h = ''; for (let i = 0; i < n; i++) { const a = 2 + i * 2, b = 2 + (n - 1 - i) * 2; h += K.r(50 + i * 42, 160 - a * 8, 34, a * 8, 'fa') + K.f(v.g, K.r(50 + i * 42, 160 - (a + b) * 8, 34, b * 8, 'fg')); } return h; };
  // Los saltos de 4 en 4: uno menos que los términos.
  const vSaltos = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), X = k => 20 + k * 30;
    let h = K.l(10, 104, 330, 104, 'lm');
    for (let k = 0; k <= 10; k++) {
      const op = c(v.j - k + 1) + (k === 10 && v.j < 9 ? 1 : 0);
      h += K.f(op, K.c(X(k), 104, 7, v.e > 0.5 ? 'fA' : 'fa') + K.t(X(k), 128, 7 + 4 * k, 's') + K.f(c(v.e) * c((1.6 - v.e) * 2), K.t(X(k), 148, k + 1, 's tg')));
      if (k) h += K.f(c(v.j - k + 1), K.arc(X(k) - 15, 104, 15, 180, 0, 'lg gr') + (k === 1 ? K.t(X(k) - 15, 78, '+4', 's tg') : ''));
    }
    h += K.f(c(v.j - 8) * c((0.6 - v.e) * 2), K.t(170, 40, '(47 − 7) ÷ 4 = 10 saltos', 'b tg')) + K.f(c(1 - 2 * Math.abs(v.e - 1)), K.t(170, 40, '11 términos: un puesto más', 'b ta') + K.t(170, 174, 'términos contados abajo', 's tm'));
    return h + K.f(c((v.e - 1.4) * 2), [0, 1, 2, 3, 4].map(k => `<path class="xl ${k % 2 ? 'la' : 'lf'}" d="M${X(k)} 94 Q170 ${-4 + k * 22} ${X(10 - k)} 94"/>`).join('') + K.t(170, 174, '11 · 54 ÷ 2 = 297', 'B ta'));
  };
  xpLec('alg-14b', [
    ['La escalera doble', xpMira('dibujo', 'Empecemos por la idea: dos escaleras iguales hacen **un rectángulo**.', { dib: par, v: { g: 0 }, alto: 175 }, [
      ['Sumar 2 + 4 + 6 + 8 + 10 + 12: una escalera.', {}, '$S$'],
      ['Se pone otra igual, volteada, encima.', { g: 1 }, '$2S$'],
      ['Todas las columnas miden lo mismo: 14.', {}, '$2 + 12 = 14$'],
      ['Seis columnas de 14 son dos escaleras.', {}, '$S = \\tfrac{6 \\cdot 14}{2} = 42$'],
      ['Cuántos, por primero más último, sobre dos.', {}, '$S_n = \\tfrac{n(a_1 + a_n)}{2}$'],
    ], '$S_n = \\tfrac{n(a_1 + a_n)}{2}$.'),
    xpFila('$5 + 8 + 11 + \\cdots + 32$ tiene 10 términos. Pon el primero más el último y la suma.', ['1.º + último', 'suma'], ['37', '185'], ['370', '27', '160'], 'Diez columnas de ese alto, la mitad.', '$\\tfrac{10 \\cdot 37}{2} = 185$.')],
    ['Contar los términos', xpMira('dibujo', 'Segunda idea: antes de sumar hay que saber **cuántos son**.', { dib: vSaltos, v: { j: 2, e: 0 }, alto: 190 }, [
      ['De 7 a 47, de cuatro en cuatro.', {}, '$d = 4$'],
      ['Son 40 de diferencia: diez saltos.', { j: 10 }, '$40 \\div 4 = 10$'],
      ['Y un término más que saltos.', { e: 1 }, '$n = 11$'],
      ['Ahora sí, la suma.', { e: 2 }, '$\\tfrac{11 \\cdot 54}{2} = 297$'],
    ], 'Términos = saltos + 1.'),
    xpFila('$10 + 13 + \\cdots + 40$. Pon los saltos, los términos y la suma.', ['saltos', 'términos', 'suma'], ['10', '11', '275'], ['30', '250', '12'], 'De 10 a 40, de a tres.', '$\\tfrac{11 \\cdot 50}{2} = 275$.')],
    ['El promedio', xpMira('dibujo', 'Tercera idea: la suma es el **promedio** por cuántos hay.', { dib: (v, K) => [3, 5, 7, 9, 11].map((a, i) => { const y = K.lerp(a, 7, v.t); return K.r(60 + i * 46, 160 - y * 11, 38, y * 11, 'fa') + K.t(79 + i * 46, 152 - y * 11, K.sig(Math.round(y)), 's'); }).join(''), v: { t: 0 }, alto: 170 }, [
      ['3, 5, 7, 9, 11: cinco barras.', {}, '$n = 5$'],
      ['Se emparejan: lo que sobra a las altas cubre las bajas.', { t: 1 }, '$\\tfrac{3 + 11}{2} = 7$'],
      ['Quedan cinco de siete.', {}, '$5 \\cdot 7 = 35$'],
      ['El promedio es la mitad del primero y el último.', {}, '$\\tfrac{a_1 + a_n}{2}$'],
    ], 'Suma = promedio de los extremos · cantidad.'),
    xpFila('9 términos que van de 4 a 36 en aritmética. Pon el promedio y la suma.', ['promedio', 'suma'], ['20', '180'], ['40', '360', '16'], 'La mitad de 4 más 36.', '$9 \\cdot 20 = 180$.')],
    ['Ahora sí, un problema', xpFila('Un coro tiene 12 filas: la primera con 8 sillas y cada una suma 2. Pon la última fila y el total.', ['última', 'total'], ['30', '228'], ['32', '240', '456'], 'Once saltos de dos; luego, doce columnas.', '$8 + 22 = 30$; $\\tfrac{12 \\cdot 38}{2} = 228$.')],
  ], 'Dos escaleras hacen un rectángulo: $n$ por primero más último, la mitad.');

  // ---------------------------------------------------------------------------------------------------------- alg-14c
  const geo = (v, K) => Array.from({ length: Math.round(v.n) }, (_, i) => { const x = v.a * v.r ** i, h = Math.min(140, x * v.u); return K.r(24 + i * 50, 170 - h, 40, h, 'fa') + K.t(44 + i * 50, 162 - h, K.sig(x), 's'); }).join('');
  // Del segundo al quinto: tres saltos multiplican por 8.
  const vRaiz = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), X = k => 44 + k * 63, val = [5, 10, 20, 40, 80], H = n => n * 1.1;
    let h = K.l(10, 172, 330, 172, 'lm');
    val.forEach((n, k) => {
      const op = k === 1 || k === 4 ? 1 : k === 0 ? c(v.e - 3) : c(v.e - 2);
      h += K.f(op, K.r(X(k) - 20, 172 - H(n), 40, H(n), k === 0 ? 'fg' : 'fa', 5) + K.t(X(k), 166 - H(n), n, 's')) + K.t(X(k), 190, `a${'₁₂₃₄₅'[k]}`, 's tm');
      if (k === 2 || k === 3) h += K.f(c(3 - v.e), K.t(X(k), 150, '?', 'b tm'));
    });
    const salto = (a, b, y, rot, cls) => `<path class="xl ${cls} gr" d="M${X(a)} ${y} Q${(X(a) + X(b)) / 2} ${y - 36} ${X(b)} ${y}"/>` + K.t((X(a) + X(b)) / 2, y - 24, rot, cls.replace('l', 't'));
    h += K.f(c(v.e) * c((1.6 - v.e) * 2), [1, 2, 3].map(k => salto(k, k + 1, 54, '?', 'la')).join(''));
    h += K.f(c(1 - 2 * Math.abs(v.e - 2)), salto(1, 4, 54, '× 8', 'lg'));
    h += K.f(c((v.e - 2.4) * 2), [1, 2, 3].map(k => salto(k, k + 1, 54, '× 2', 'lg')).join(''));
    return h + K.f(c(v.e - 3), salto(1, 0, 138, '÷ 2', 'lf'));
  };
  xpLec('alg-14c', [
    ['La razón', xpMira('dibujo', 'Empecemos por la idea: en una **geométrica** se multiplica siempre por lo mismo.', { dib: geo, v: { a: 2, r: 3, n: 1, u: 0.8 }, alto: 180 }, [
      ['El primer término es 2.', {}, '$a_1 = 2 \\text{ primero}$'],
      ['Por 3 cada vez: 6, 18, 54…', { n: 4 }, '$r = 3$'],
      ['El quinto: cuatro veces por 3.', { n: 5 }, '$2 \\cdot 3^4 = 162$'],
      ['Un salto menos que el puesto, pero ahora en el exponente.', {}, '$a_n = a_1 r^{n-1}$'],
    ], '$a_n = a_1 \\cdot r^{\\,n-1}$.'),
    xpMueve('Empieza en 3. ¿Qué razón lleva al **cuarto** a 24?', 250, { a: 3, r: 1, n: 4, u: 1 }, [xpRegla('r', 1, 3, 'razón')], { r: 2 }, geo, '$3 \\cdot 2^3 = 24$.', { lee: v => `$3 \\cdot ${v.r}^3 = ${3 * v.r ** 3}$` })],
    ['Crecer, encoger y alternar', xpMira('dibujo', 'Segunda idea: la **razón** decide cómo se mueve.', { dib: (v, K) => { const P = XM.plano(K, 0, 6, -8, 8, { H: 180, gy: 4 }); return P.s + [0, 1, 2, 3, 4, 5].map(i => { const y = v.a * v.r ** i; return Math.abs(y) <= 8 ? K.c(P.X(i + 0.3), P.Y(y), 6, 'fA') + K.l(P.X(i + 0.3), P.Y(0), P.X(i + 0.3), P.Y(y), 'la') : ''; }).join(''); }, v: { a: 1, r: 1.5 }, alto: 190 }, [
      ['Razón mayor que 1: crece.', {}, '$r > 1$'],
      ['Entre 0 y 1: se encoge hacia cero.', { a: 8, r: 0.5 }, '$0 < r < 1$'],
      ['Negativa: salta de un lado a otro.', { a: 8, r: -0.75 }, '$r < 0$'],
      ['Igual a 1: no se mueve.', { a: 5, r: 1 }, '$r = 1$'],
    ], 'El tamaño de r dice si crece; su signo, si alterna.'),
    xpMueve('Mueve la razón para que, desde 8, los puntos **alternen y se encojan** a la cuarta parte.', 270, { a: 8, r: 1 }, [xpRegla('r', -1, 1, 'razón', 0.25)], { r: -0.25 }, (v, K) => { const P = XM.plano(K, 0, 6, -8, 8, { H: 180, gy: 4 }); return P.s + [0, 1, 2, 3, 4, 5].map(i => { const y = 8 * v.r ** i; return K.c(P.X(i + 0.3), P.Y(y), 6, 'fA') + K.l(P.X(i + 0.3), P.Y(0), P.X(i + 0.3), P.Y(y), 'la'); }).join(''); }, '$r = -\\tfrac14$.', { lee: v => `$r = ${v.r}$` })],
    ['Con dos términos', xpMira('dibujo', 'Tercera idea: entre dos términos se **divide** y se saca la raíz de los saltos.', { dib: vRaiz, v: { e: 0 }, alto: 200 }, [
      ['Del segundo al quinto hay tres saltos.', { e: 1 }, '$5 - 2 = 3$'],
      ['Se multiplicó por 8 en tres saltos.', { e: 2 }, '$r^3 = 8$'],
      ['Cada salto es por 2.', { e: 3 }, '$r = \\sqrt[3]{8} = 2$'],
      ['Un salto atrás, el primero.', { e: 4 }, '$a_1 = 5$'],
    ], '$r^{\\,m-k} = \\tfrac{a_m}{a_k}$.'),
    xpFila('$a_2 = 12$ y $a_4 = 108$, con razón positiva. Pon $r^2$, r y $a_1$.', ['r²', 'r', 'primero'], ['9', '3', '4'], ['96', '48', '6'], 'Divide 108 entre 12.', '$r = 3$ y $12 \\div 3 = 4$.')],
    ['Ahora sí, un problema', xpMueve('Un rumor empieza con 4 personas y cada hora se multiplica igual. A las 2 horas lo saben **36** (tercer término). ¿Por cuánto?', 250, { a: 4, r: 1, n: 3, u: 1 }, [xpRegla('r', 1, 4, 'razón')], { r: 3 }, geo, '$4 \\cdot 3^2 = 36$.', { lee: v => `$4 \\cdot ${v.r}^2 = ${4 * v.r ** 2}$` })],
  ], 'Se multiplica por la razón en cada salto.');

  // ---------------------------------------------------------------------------------------------------------- alg-14d
  const cinta = (v, K) => { let x = 20, h = '', w = 150; for (let i = 0; i < Math.round(v.n); i++) { h += K.r(x, 60, w, 50, ['fa', 'fg', 'ff', 'fo'][i % 4]) + (w > 30 ? K.t(x + w / 2, 90, `1/${2 ** (i + 1)}`, 's') : ''); x += w; w /= 2; } return h + K.r(20, 60, 300, 50, 'fn') + K.t(170, 140, v.p, 'b ta'); };
  // S y 3S corrida un puesto: al restar quedan las puntas.
  const vCorre = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), X = k => 70 + k * 56;
    const ficha = (x, y, s, t) => K.r(x - 25, y - 17, 50, 34, t, 8) + K.t(x, y + 5, s);
    let h = K.t(24, 49, 'S', 'b ta') + [2, 6, 18, 54].map((n, k) => ficha(X(k), 44, n, 'fa')).join('');
    h += K.f(c(v.e - 1), K.t(24, 109, '3S', 'b tg') + [6, 18, 54, 162].map((n, k) => ficha(X(k + v.q), 104, n, 'fg') + K.ar(X(k), 64, X(k + v.q), 84, 'lm')).join(''));
    h += K.f(c(v.e - 2), [1, 2, 3].map(k => K.l(X(k) - 24, 122, X(k) + 24, 26, 'lf gr')).join('') + K.c(X(0), 44, 29, 'fn') + K.c(X(4), 104, 29, 'fn'));
    return h + K.f(c(1 - 2 * Math.abs(v.e - 3)), K.t(170, 164, '3S − S = 162 − 2', 'b')) + K.f(c(1 - 2 * Math.abs(v.e - 4)), K.t(170, 164, '2S = 160 → S = 80', 'b to')) +
      K.f(c((v.e - 4.4) * 2), VV.chip(170, 164, 'Sₙ = a₁ (rⁿ − 1) / (r − 1)', 'fa'));
  };
  // Cada acercamiento repite el 27 % de la ventana.
  const vZoom = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), filas = [[30, '0 a 1', '27/100'], [86, 'de 0.27 a 0.28', '27/10 000'], [142, 'de 0.27 27 a 0.27 28', '27/1 000 000']];
    let h = '';
    filas.forEach(([y, rango, val], k) => {
      h += K.f(c(v.e - k + 1), K.t(20, y - 6, rango, 's tm', 'start') + K.r(20, y, 300, 22, 'fc', 4) + K.r(20, y, 81, 22, k % 2 ? 'fg' : 'fa', 4) + K.t(320, y - 6, `+ ${val}`, 's ta', 'end') +
        (k ? K.l(101, y - 34, 20, y - 18, 'lm d') + K.l(104, y - 34, 320, y - 18, 'lm d') : ''));
    });
    return K.f(c((3.6 - v.e) * 2), h) + K.f(c(v.e - 1) * c((3.6 - v.e) * 2), K.t(170, 200, 'cada vez, 100 veces más pequeño', 's tg')) +
      K.f(c((v.e - 3.4) * 2), Array.from({ length: 11 }, (_, i) => K.r(20 + i * 300 / 11, 70, 300 / 11 - 2, 40, i < 3 ? 'fa' : 'fc', 4)).join('') + K.t(170, 48, '0.27 27 27… = 27/99 = 3/11', 'b ta') + K.t(170, 140, 'tres de once partes', 's tm'));
  };
  xpLec('alg-14d', [
    ['Multiplicar y restar', xpMira('dibujo', 'Empecemos por la idea: si se multiplica por r y se resta, **casi todo se cancela**.', { dib: vCorre, v: { e: 1, q: 0 }, alto: 186 }, [
      ['Una suma geométrica de razón 3.', {}, '$S$'],
      ['Por 3, cada término se corre un puesto.', { e: 2, q: 1 }, '$3S$'],
      ['Al restar solo sobreviven los de las puntas.', { e: 3 }, '$2S = 162 - 2$'],
      ['Y de ahí se despeja.', { e: 4 }, '$S = 80$'],
      ['Con letras, la fórmula.', { e: 5 }, '$S_n = a_1\\tfrac{r^n - 1}{r - 1}$'],
    ], '$S_n = a_1\\tfrac{r^n - 1}{r - 1}$, si $r \\neq 1$.'),
    xpFila('$S = 2 + 8 + 32 + 128$. Pon el término que sobra al hacer 4S, la resta y S.', ['sobra', '3S', 'S'], ['512', '510', '170'], ['128', '168', '126'], 'El siguiente sería 128 por 4; menos 2.', '$510 \\div 3 = 170$.')],
    ['Infinitos y una suma finita', xpMira('dibujo', 'Segunda idea: si cada pedazo se encoge, infinitos pedazos **caben**.', { dib: cinta, v: { n: 0, p: '' }, alto: 160 }, [
      ['Una cinta de largo 1. Se pinta la mitad.', { n: 1 }, '$\\tfrac12$'],
      ['Luego la mitad de lo que falta.', { n: 2 }, '$\\tfrac12 + \\tfrac14$'],
      ['Y así. Siempre falta, pero cada vez menos.', { n: 6 }, '$\\tfrac12 + \\tfrac14 + \\tfrac18 + \\cdots$'],
      ['El total al que se acerca es 1.', { n: 8, p: '→ 1' }, '$S = 1$'],
      ['Si la razón está entre −1 y 1, hay suma.', {}, '$S = \\tfrac{a_1}{1 - r}$'],
    ], 'Si $|r| < 1$: $S = \\tfrac{a_1}{1 - r}$.'),
    xpFila('$12 + 3 + \\tfrac34 + \\cdots$ Pon r, $1 - r$ y la suma.', ['r', '1 − r', 'suma'], ['1/4', '3/4', '16'], ['4', '9', '48'], 'Cada uno es un cuarto del anterior.', '$12 \\div \\tfrac34 = 16$.')],
    ['Decimales periódicos', xpMira('dibujo', 'Tercera idea: un decimal periódico es una **suma infinita**.', { dib: vZoom, v: { e: 0 }, alto: 212 }, [
      ['Cero punto 27 que se repite.', { e: 1 }, '$0.\\overline{27}$'],
      ['Es 27 centésimas, más 27 diezmilésimas…', { e: 2 }, '$\\tfrac{27}{100} + \\tfrac{27}{10\\,000} + \\cdots$'],
      ['Geométrica de razón un centésimo.', { e: 3 }, '$r = \\tfrac{1}{100}$'],
      ['La suma es 27 sobre 99.', { e: 4 }, '$\\tfrac{27}{99} = \\tfrac{3}{11}$'],
    ], 'El período sobre tantos nueves como cifras.'),
    xpFila('Pon cada fracción simplificada.', ['0.555…', '0.3636…'], ['5/9', '4/11'], ['55/100', '36/90', '5/10'], 'Cinco novenos y treinta y seis noventa y nueveavos.', '$\\tfrac59$ y $\\tfrac{36}{99} = \\tfrac{4}{11}$.')],
    ['Ahora sí, un problema', xpFila('Un péndulo recorre 20 cm y cada vez el 80 % del anterior. Pon $1 - r$ y el recorrido total (cm).', ['1 − r', 'total'], ['0.2', '100'], ['0.8', '25', '36'], 'La razón es 0.8.', '$20 \\div 0.2 = 100$ cm.')],
  ], 'Multiplicar y restar cancela; con $|r| < 1$ hay suma infinita.');

  // ---------------------------------------------------------------------------------------------------------- alg-15
  // Sigma: una barra por cada k y al final se apilan.
  const vSigma = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), U = 6, base = 186, val = [2, 5, 8, 11], j = v.j > 0.5 ? 'j' : 'k';
    let h = K.t(46, 120, 'Σ', 'B ta') + K.t(46, 88, '4', 's tg') + K.t(46, 142, `${j} = 1`, 's tg') + K.t(46, 170, `3${j} − 1`, '');
    h += K.f(c(v.e) * c((1.6 - v.e) * 2), K.ar(98, 74, 62, 84, 'lg') + K.t(102, 74, 'hasta aquí', 's tg', 'start') + K.ar(110, 152, 76, 140, 'lg') + K.t(114, 160, 'desde aquí', 's tg', 'start'));
    let acum = 0;
    val.forEach((n, i) => {
      const op = c(v.n - i), x = K.lerp(114 + i * 48, 292, v.s), y = K.lerp(base - n * U, base - (acum + n) * U, v.s);
      h += K.f(op, K.r(x, y, 36, n * U - 1, i % 2 ? 'fg' : 'fa', 4) + (v.s < 0.5 ? K.t(x + 18, y - 6, n, '') + K.t(x + 18, base + 16, `${j}=${i + 1}`, 's tm') : ''));
      acum += n;
    });
    return h + K.f(c(v.s * 2 - 1), VV.num(196, 120, 26, '', 'ta') + K.t(196, 142, '2 + 5 + 8 + 11', 's tm'));
  };
  // Cada término es 2k y 5: se separan las dos familias.
  const vParte = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), U = 4.6, base = 150;
    let h = '';
    for (let k = 1; k <= 10; k++) {
      const x = 18 + (k - 1) * 31, a = 2 * k * U;
      h += K.r(x, base - a, 24, a - 1, 'fa', 3) + K.r(x, K.lerp(base - a - 5 * U, base + 14, v.q), 24, 5 * U - 1, 'fg', 3) + K.t(x + 12, base + (v.q > 0.5 ? 52 : 16), k, 's tm');
    }
    h = K.f(c((3.6 - v.e) * 2), h);
    h += K.f(c(1 - 2 * Math.abs(v.e - 1)), K.t(18, 22, v.q > 0.5 ? '2 · Σk  +  Σ5' : 'Σ (2k + 5)', 'b ta', 'start'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(18, 22, '2 · 55 = 110', 'b ta', 'start') + K.t(18, 46, '10 · 5 = 50', 'b tg', 'start'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 3)), K.t(18, 30, '110 + 50 = 160', 'B', 'start'));
    return h + K.f(c((v.e - 3.4) * 2), K.r(40, 60, 30, 30, 'fa', 2) + K.r(80, 60, 60, 60, 'fa', 2) + K.t(90, 144, '1·1 + 2·2 = 5', '') + K.r(200, 36, 90, 90, 'fg', 2) + K.l(230, 36, 230, 126, 'lm') + K.l(200, 66, 290, 66, 'lm') +
      K.t(245, 144, '(1+2)(1+2) = 9', '') + K.t(170, 186, 'un producto no se parte', 'b tf'));
  };
  // Los pedazos se encadenan y solo quedan las puntas; Π multiplica.
  const vCancela = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), X = t => 20 + 300 * t, A = c((2.6 - v.e) * 2);
    let h = K.l(X(0), 100, X(1), 100, 'lm') + K.t(X(0), 124, '0', 's tm') + K.t(X(1), 124, '1', 's');
    [[0.5, 1, 'fa', '1 − ½'], [1 / 3, 0.5, 'fg', '½ − ⅓'], [0.25, 1 / 3, 'ff', '']].forEach(([a, b, t, rot], i) => {
      h += K.f(c(v.n - i), K.r(X(a), 88, X(b) - X(a), 24, t, 3) + (rot ? K.t(X((a + b) / 2), 72, rot, 's') : ''));
    });
    h += K.f(c(v.n - 2), K.t(X(0.29), 54, '⅓ − ¼', 's tf'));
    h += K.t(X(0.5), 128, '½', 's tm') + K.t(X(1 / 3) + 4, 128, '⅓', 's tm') + K.t(X(0.25) - 6, 128, '¼', 's');
    h += K.f(c(v.e - 1), K.c(X(1), 100, 8, 'fA') + K.c(X(0.25), 100, 8, 'fG') + K.t(170, 164, 'quedan las puntas: 1 − ¼', 'b ta'));
    h = K.f(A, h);
    let cad = '';
    [1, 1, 2, 6, 24, 120].forEach((n, i) => {
      const x = 26 + i * 57.6;
      cad += VV.nodo(x, 90, 21, n, i ? 'fa' : v.e > 3.5 ? 'fg' : 'fc') + (i ? VV.flecha(x - 34, 90, x - 24, 90, 'lm') + K.t(x - 29, 62, `×${i}`, 's tg') : '');
    });
    h += K.f(c((v.e - 2.4) * 2), cad + K.f(c(1 - 2 * Math.abs(v.e - 3)), K.t(170, 160, '∏ de 1 a 5 = 5! = 120', 'b ta')));
    return h + K.f(c((v.e - 3.4) * 2), K.t(26, 130, '0!', 'tg') + K.t(170, 160, 'sin factores queda 1: 0! = 1', 'b tg'));
  };
  xpLec('alg-15', [
    ['Sumar con instrucciones', xpMira('dibujo', 'Empecemos por la idea: **sigma** es una orden de sumar.', { dib: vSigma, v: { e: 0, n: 0, s: 0, j: 0 }, alto: 210 }, [
      ['Abajo dice dónde empieza k; arriba, dónde acaba.', { e: 1 }, '$\\sum_{k=1}^{4}(3k - 1)$'],
      ['k vale 1: el término es 2.', { n: 1, e: 2 }, '$3 \\cdot 1 - 1 = 2$'],
      ['k vale 2, 3 y 4: 5, 8 y 11.', { n: 4 }, '$5, 8, 11$'],
      ['Al final se suman todos.', { s: 1 }, '$2 + 5 + 8 + 11 = 26$'],
      ['La letra k no importa: puede ser cualquiera.', { j: 1 }, '$\\sum_{j=1}^{4}(3j - 1)$'],
    ], 'Sigma: pon cada k en la receta y suma.'),
    xpFila('$\\sum_{k=2}^{4} k^2$: pon los términos y la suma.', ['k = 2', 'k = 3', 'k = 4', 'suma'], ['4', '9', '16', '29'], ['30', '6', '8'], 'Empieza en 2, no en 1.', '$4 + 9 + 16 = 29$.')],
    ['Partir y sacar', xpMira('dibujo', 'Segunda idea: la suma se **parte** y el número sale.', { dib: vParte, v: { e: 0, q: 0 }, alto: 208 }, [
      ['Diez términos, cada uno con un 2k y un 5.', { e: 0.01 }, '$\\sum_{k=1}^{10}(2k + 5)$'],
      ['Se agrupan: el 2 sale y los cincos se suman aparte.', { e: 1, q: 1 }, '$2\\sum k + \\sum 5$'],
      ['La suma de 1 a 10 es 55; diez cincos, 50.', { e: 2 }, '$\\sum_{k=1}^{n} k = \\tfrac{n(n+1)}{2}$'],
      ['En total son 160.', { e: 3 }, '$110 + 50$'],
      ['Un producto no se parte: solo sumas.', { e: 4 }, '$\\sum ab \\neq \\sum a \\sum b$'],
    ], '$\\sum (ca_k + d) = c\\sum a_k + nd$.'),
    xpFila('$\\sum_{k=1}^{8}(3k + 2)$: pon $\\sum k$, la suma de los 2 y el total.', ['Σ k', 'los 2', 'total'], ['36', '16', '124'], ['52', '2', '110'], 'De 1 a 8; ocho veces 2; y tres por la primera.', '$3 \\cdot 36 + 16 = 124$.')],
    ['Telescopios y productos', xpMira('dibujo', 'Tercera idea: a veces los de en medio **se cancelan**; y con Π se multiplica.', { dib: vCancela, v: { e: 0, n: 0 }, alto: 188 }, [
      ['Cada pedazo quita lo que el siguiente pone.', { n: 3 }, '$\\sum (\\tfrac1k - \\tfrac{1}{k+1})$'],
      ['Sobreviven el primero y el último.', { e: 2 }, '$1 - \\tfrac14$'],
      ['La letra pi mayúscula manda a multiplicar.', { e: 3 }, '$\\prod_{k=1}^{5} k = 5!$'],
      ['El factorial de 0 es 1, por acuerdo.', { e: 4 }, '$0! = 1$'],
    ], 'Telescópica: quedan las puntas. $\\prod$ multiplica.'),
    xpFila('$\\sum_{k=1}^{9}(\\tfrac1k - \\tfrac{1}{k+1})$: pon el primero, lo que se resta al final y la suma.', ['queda', 'se resta', 'suma'], ['1', '1/10', '9/10'], ['1/9', '8/9', '0'], 'El último término lleva 1/(9 + 1).', '$1 - \\tfrac{1}{10}$.')],
    ['Ahora sí, un problema', xpFila('Un taller paga 4k + 1 miles el día k, durante 6 días. Pon $\\sum k$, la suma de los 1 y el pago total.', ['Σ k', 'los 1', 'total'], ['21', '6', '90'], ['25', '85', '24'], 'De 1 a 6 la suma es 21.', '$4 \\cdot 21 + 6 = 90$.')],
  ], 'Sigma ordena sumar: se parte, se saca el número y a veces se cancela.');
}
;
//#archivo js/explora-lectura.js
// Explora · escena «hoja» para las lecciones de comprensión lectora (spec 2026-11-24-lectura-explora): el texto es la escena.
//   { cab: [título, autor, fuente, fecha], paras: [[trozos…]…], tapa, unidos }   trozos: 't','a','f','d' los bordes; 0, 1, 2… el texto
//   piezas: [pieza | null por párrafo] dibuja ese párrafo (discontinuo-kit.js): la pieza entera es su único trozo y `paras` la describe.
//   figura: pieza (o lista) que se mira encima de los párrafos; no se toca. En matemáticas, la figura del problema se dibuja
//   con las piezas de las escenas `dibujo`: figura: { dib: (K, n) => SVG de 340 de ancho, alto, alt }; un momento con `fig: n`
//   la redibuja (n = 0 al empezar).
// En las explicaciones cada momento cambia la hoja (y lo demás se queda como estaba):
//   luz [trozos] (solo ese momento) · tacha [trozos] · nota { párrafo: rótulo } · tapa true | false · sello { trozo: rótulo }
// En la práctica: modo 'toca' (subrayar los que cumplen; meta [trozos]), 'tacha' (igual, pero se quitan) o 'margen'
// (arrastrar o tocar rótulos al margen de cada párrafo; rotulos, meta [rótulo por párrafo]). Va después de explora-escenas.js.
XP.hoja = {
  ini: p => (p.modo === 'margen' ? { n: p.paras.map(() => -1) } : { m: [] }),
  ok(s, p) {
    if (p.modo === 'margen') return s.n.join() === p.meta.join();
    return [...s.m].map(String).sort().join() === p.meta.map(String).sort().join();
  },
  sol: p => (p.modo === 'margen' ? { n: [...p.meta] } : { m: p.meta.map(String) }),
  lee: () => '',
  dice(s, p) {
    if (p.modo === 'margen') { const f = s.n.filter(x => x < 0).length; return f === s.n.length ? 'Arrastra cada rótulo a su párrafo, o tócalo y luego toca el párrafo.' : f ? `${f === 1 ? 'Falta un párrafo' : `Faltan ${f} párrafos`}.` : XP.hoja.ok(s, p) ? 'Cada uno con su rótulo.' : 'Todos con rótulo: mira si cada uno corresponde.'; }
    const n = s.m.length, v = p.modo === 'tacha' ? ['Toca lo que sobra para tacharlo.', 'tachada', 'tachadas'] : ['Toca un trozo para subrayarlo; otro toque lo suelta.', 'subrayada', 'subrayadas'];
    return !n ? v[0] : `${n} de ${p.meta.length} ${n === 1 ? 'marca' : 'marcas'}.`;
  },
};

XPD.hoja = (stage, p, s, api) => {
  const mira = !!p.momentos, toca = !mira && p.modo !== 'margen';
  let k = 0, v = { luz: [], tacha: [], nota: {}, sello: {}, tapa: !!p.tapa, fig: 0 }, figYa = 0, sel = null, timer = 0, dedo = null, tecla = null;
  const tr = (id, t, cls = '') => `<span class="hj-t ${cls}" data-k="${id}"${toca && !p.quietos?.includes(id) ? ' role="button" tabindex="0"' : ''}>${HOJA.fmt(t)}</span>`;
  const cab = p.cab ? `<header class="hj-cab"><h4>${tr('t', p.cab[0])}</h4><p>${['a', 'f', 'd'].map((id, i) => tr(id, p.cab[i + 1])).join('<i>·</i>')}</p></header>` : '';
  const xd = !!p.figura && typeof p.figura.dib === 'function';
  const figura = xd ? `<div class="hj-fig hj-fig-xd"><svg class="xp-svg xd" viewBox="0 0 340 ${p.figura.alto || 150}" role="img" aria-label="${HOJA.esc(p.figura.alt || 'La figura del problema')}">${p.figura.dib(XPK, 0)}</svg></div>` : p.figura ? `<div class="hj-fig">${[].concat(p.figura).map(z => DIB.pieza(z)).join('')}</div>` : '';
  const dibujada = (z, l) => { const id = k++; return `<div class="hj-t dib-t" data-k="${id}" ${toca && !p.quietos?.includes(id) ? 'role="button" tabindex="0"' : 'role="img"'} aria-label="${HOJA.esc(l.join(' ').replace(/\*\*/g, ''))}">${DIB.pieza(z, null, { alt: false })}</div>`; };
  const parrafo = (l, i) => { const z = p.piezas?.[i]; return `<div class="hj-p${z ? ' hj-dib' : ''}" data-p="${i}"><b class="hj-n">${p.letras?.[i] || i + 1}</b><span class="hj-marg"></span>${z ? dibujada(z, l) : `<p>${l.map(t => tr(k++, t)).join(p.unidos ? '' : ' ')}</p>`}</div>`; };
  stage.innerHTML = `<div class="hj hj-mira ${toca ? `hj-toca hj-${p.modo === 'tacha' ? 'tacha' : 'subraya'}` : ''}"><article class="hj-hoja${p.piezas || p.figura ? ' dibujada' : ''}">${cab}${figura}${p.paras.map(parrafo).join('')}</article>${p.modo === 'margen' ? '<div class="hj-band"></div>' : ''}</div>`;
  const root = stage.firstChild, T = id => root.querySelector(`.hj-t[data-k="${id}"]`), P = i => root.querySelector(`.hj-p[data-p="${i}"]`);
  const chip = (i, en) => `<button type="button" class="hj-f${sel === i ? ' hj-sel' : ''}" data-r="${i}" data-en="${en}">${HOJA.esc(p.rotulos[i])}</button>`;

  function pintaMira() {
    if (xd && v.fig !== figYa) { figYa = v.fig; root.querySelector('.hj-fig-xd svg').innerHTML = p.figura.dib(XPK, v.fig); }
    root.querySelectorAll('.hj-t').forEach(t => {
      const id = t.dataset.k, en = l => l.map(String).includes(id);
      t.classList.toggle('on', en(v.luz)); t.classList.toggle('tachado', en(v.tacha));
      t.dataset.sello = v.sello[id] || ''; t.classList.toggle('con-sello', !!v.sello[id]);
    });
    root.classList.toggle('foco', v.luz.length > 0);
    root.classList.toggle('tapada', v.tapa);
    p.paras.forEach((_, i) => { const m = P(i).querySelector('.hj-marg'), t = v.nota[i] || ''; if (m.textContent !== t) m.innerHTML = t ? `<em class="hj-nota">${HOJA.esc(t)}</em>` : ''; });
  }
  function pinta() {
    if (mira) return pintaMira();
    if (toca) return root.querySelectorAll('.hj-t').forEach(t => { const on = s.m.includes(t.dataset.k); t.classList.toggle('on', on); if (t.getAttribute('role')) t.setAttribute('aria-pressed', on); });
    root.querySelector('.hj-band').innerHTML = p.rotulos.map((_, i) => (s.n.includes(i) ? '' : chip(i, -1))).join('');
    p.paras.forEach((_, i) => { P(i).querySelector('.hj-marg').innerHTML = s.n[i] >= 0 ? chip(s.n[i], i) : '<em class="hj-hueco">?</em>'; });
    root.querySelectorAll('[data-r]').forEach(b => { b.onkeydown = tecla; });
    root.classList.toggle('hj-lleva', sel != null);
  }
  // Al completar las marcas sin cumplir, se avisa (sin decir cuál).
  const fin = lleno => { XS.pop(); xpTick(); api.nota(''); api.set(s); pinta(); if (lleno && !XP.hoja.ok(s, p)) { XS.nope(); api.nota(p.pista || 'Casi: algo no cumple. Vuelve a leer y cambia una marca.'); } };
  if (toca) {
    const pon = t => {
      const id = t.dataset.k, l = s.m.includes(id) ? s.m.filter(x => x !== id) : s.m.length >= p.meta.length ? [...s.m.slice(1), id] : [...s.m, id];
      s = { m: l }; fin(l.length === p.meta.length);
    };
    const cual = e => e.target.closest?.('.hj-t[role=button]');
    root.onclick = e => { const t = cual(e); if (t) pon(t); };
    root.querySelectorAll('.hj-t[role=button]').forEach(t => { t.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pon(t); } }; });
  }
  if (p.modo === 'margen' && !mira) {
    const pon = (r, i) => {
      const n = s.n.map(x => (x === r ? -1 : x)), de = s.n.indexOf(r);
      if (i >= 0) { if (n[i] >= 0 && de >= 0) n[de] = n[i]; n[i] = r; }
      sel = null; s = { n }; fin(n.every(x => x >= 0));
    };
    // Un toque elige el rótulo y otro en el párrafo lo pone; arrastrar hace lo mismo.
    root.onpointerdown = e => { const b = e.target.closest('[data-r]'); if (!b || dedo) return; dedo = { id: e.pointerId, r: +b.dataset.r, en: +b.dataset.en, b, x: e.clientX, y: e.clientY, g: null }; };
    const mueve = e => {
      if (!dedo || e.pointerId !== dedo.id) return;
      if (!dedo.g) {
        if (Math.hypot(e.clientX - dedo.x, e.clientY - dedo.y) < 7) return;
        const r = dedo.b.getBoundingClientRect();
        dedo.g = dedo.b.cloneNode(true); dedo.g.classList.add('exq-ghost'); Object.assign(dedo.g.style, { width: `${r.width / zk()}px`, left: `${r.left / zk()}px`, top: `${r.top / zk()}px` });
        dedo.ox = e.clientX - r.left; dedo.oy = e.clientY - r.top; document.body.appendChild(dedo.g); dedo.b.classList.add('lift');
      }
      e.preventDefault();
      dedo.g.style.left = `${(e.clientX - dedo.ox) / zk()}px`; dedo.g.style.top = `${(e.clientY - dedo.oy) / zk()}px`;
      const q = document.elementFromPoint(e.clientX, e.clientY)?.closest('.hj-p');
      root.querySelectorAll('.over').forEach(o => o !== q && o.classList.remove('over'));
      if (q && root.contains(q)) q.classList.add('over');
      const st = root.closest('.xp-step'), r = st?.getBoundingClientRect();
      if (r) { if (e.clientY < r.top + 46) st.scrollTop -= 8; else if (e.clientY > r.bottom - 46) st.scrollTop += 8; }
    };
    const deja = e => {
      if (!dedo || e.pointerId !== dedo.id) return;
      const d = dedo; dedo = null; d.g?.remove(); d.b.classList.remove('lift');
      root.querySelectorAll('.over').forEach(o => o.classList.remove('over'));
      if (e.type === 'pointercancel') return;
      const q = document.elementFromPoint(e.clientX, e.clientY)?.closest('.hj-p');
      if (d.g) { if (q && root.contains(q)) pon(d.r, +q.dataset.p); else if (d.en >= 0) pon(d.r, -1); return; }
      if (sel != null && d.en >= 0 && sel !== d.r) return pon(sel, d.en);
      sel = sel === d.r ? null : d.r; XS.tick(2); pinta();
    };
    root.onclick = e => { const q = e.target.closest('.hj-p'); if (q && sel != null && !e.target.closest('[data-r]')) pon(sel, +q.dataset.p); };
    tecla = e => {   // la explicación solo deja pasar las teclas al manejador del propio botón
      const b = e.currentTarget; if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault(); const r = +b.dataset.r, en = +b.dataset.en;   // con teclado: de la bandeja al primer párrafo libre, y de vuelta
      pon(r, en >= 0 ? -1 : Math.max(0, s.n.indexOf(-1)));
      (root.querySelector('.hj-band [data-r]') || root.querySelector('[data-r]'))?.focus({ preventScroll: true });
    };
    window.addEventListener('pointermove', mueve, { passive: false }); window.addEventListener('pointerup', deja); window.addEventListener('pointercancel', deja);
    timer = () => { window.removeEventListener('pointermove', mueve); window.removeEventListener('pointerup', deja); window.removeEventListener('pointercancel', deja); dedo?.g?.remove(); };
  }
  pinta();
  const aplica = m => {
    v = { luz: m.luz || [], tacha: [...v.tacha, ...(m.tacha || [])], nota: { ...v.nota, ...m.nota }, sello: { ...v.sello, ...m.sello }, tapa: m.tapa ?? v.tapa, fig: m.fig ?? v.fig };
    if (m.limpia) v = { ...v, tacha: m.tacha || [], nota: m.nota || {}, sello: m.sello || {} };
  };
  let t = 0;
  return Object.assign(() => { clearTimeout(t); if (typeof timer === 'function') timer(); }, {
    anima(m, done) {
      aplica(m); pinta();
      if (m.tacha) XS.tick(-6); else if (m.luz || m.nota || m.sello) XS.pop();
      const q = m.luz?.length ? T(m.luz[0]) : m.nota ? P(Object.keys(m.nota)[0]) : null, st = root.closest('.xp-step');
      // En pantallas pequeñas la hoja puede ser más alta que el paso: lo que se nombra queda a la vista.
      if (q && st && st.scrollHeight > st.clientHeight + 4) { const a = q.getBoundingClientRect(), b = st.getBoundingClientRect(); if (a.bottom > b.bottom - 10 || a.top < b.top + 10) st.scrollBy({ top: (a.top - b.top - b.height * 0.45) / zk(), behavior: xpStill() ? 'auto' : 'smooth' }); }
      t = setTimeout(done, xpStill() ? 0 : 750);
      return () => clearTimeout(t);
    },
    salta(l) { l.forEach(aplica); v.luz = []; pinta(); },
  });
};
;
//#archivo js/explora-voces.js
// GENERADO por tools/subir-voz.js: no editar a mano. Lecciones narradas → su lista de audios en Bunny (EXPLORA_VOZ).
const EXPLORA_VOCES = {
  "alg-0a": "voz-044eb34ff255.json",
  "alg-0b": "voz-06bfe551936c.json",
  "icf-cn-atomo-1": "voz-7a068e25fc18.json",
  "icf-cn-atomo-2": "voz-3f2aa25b6752.json",
  "icf-cn-celula-1": "voz-f5fb4447fc7e.json",
  "icf-cn-celula-2": "voz-e54374d8977d.json",
  "icf-cn-celula-3": "voz-e7824a6e8de9.json",
  "icf-cn-ecosistemas-1": "voz-d652d19e94d2.json",
  "icf-cn-energia-1": "voz-3620cac3c0df.json",
  "icf-cn-energia-2": "voz-47d9e8675e8d.json",
  "icf-cn-indaga-1": "voz-eaee421b5a8f.json",
  "icf-cn-indaga-2": "voz-5b6ed118841b.json",
  "icf-cn-materia-1": "voz-8a68f075e64f.json",
  "icf-cn-materia-2": "voz-67efcdd247a1.json",
  "icf-cn-materia-3": "voz-e0859a51cbef.json",
  "icf-cn-medir-1": "voz-186ec99652bd.json",
  "icf-cn-medir-2": "voz-4349004dd1ce.json",
  "icf-cn-medir-3": "voz-f14dbd05a166.json",
  "icf-cn-medir-4": "voz-0f009af7c0d4.json",
  "icf-cn-movimiento-1": "voz-6362e7a16f0d.json",
  "icf-cn-movimiento-2": "voz-06b9e58f141d.json",
  "icf-cn-movimiento-3": "voz-75eca08c2a7d.json",
  "icf-cn-organelos-1": "voz-3da4cd6d3e6a.json",
  "icf-cn-organelos-2": "voz-38bccee2fc53.json",
  "icf-cn-organelos-3": "voz-8db029f4b27e.json",
  "icf-cn-organelos-4": "voz-b28a98f148e7.json",
  "icf-cn-particulas-1": "voz-3ad919ad927f.json",
  "icf-cn-particulas-2": "voz-b32e4826343f.json",
  "icf-cn-particulas-3": "voz-9f7dd4530179.json",
  "icf-cn-reacciones-1": "voz-946c658db4d8.json",
  "icf-cn-reacciones-2": "voz-4d5fa7b7d9d2.json",
  "icf-cn-reacciones-3": "voz-882b0ffd530c.json",
  "icf-ma-argumenta-1": "voz-deadc0aee6e3.json",
  "icf-ma-argumenta-2": "voz-004bc0c70b97.json",
  "icf-ma-argumenta-3": "voz-252e4ba87256.json",
  "icf-ma-azar-1": "voz-8e6bc00f135f.json",
  "icf-ma-azar-2": "voz-403f8fe66f65.json",
  "icf-ma-azar-3": "voz-c1788b9174c6.json",
  "icf-ma-azar-4": "voz-9cdf7b536d37.json",
  "icf-ma-base-1": "voz-f5dc67fe4566.json",
  "icf-ma-base-2": "voz-7d3a9a7017e5.json",
  "icf-ma-base-3": "voz-f2d2e92ec3ee.json",
  "icf-ma-base-4": "voz-584691bc2db5.json",
  "icf-ma-cuentas-1": "voz-12b0d9ab5728.json",
  "icf-ma-cuentas-2": "voz-b1f6802c03ae.json",
  "icf-ma-cuentas-3": "voz-82a4c5a5808a.json",
  "icf-ma-curvas-1": "voz-44db7fcf46ee.json",
  "icf-ma-curvas-2": "voz-806415e8d0d2.json",
  "icf-ma-curvas-3": "voz-efae1ab226c7.json",
  "icf-ma-curvas-4": "voz-a249cc0cd0c6.json",
  "icf-ma-datos-1": "voz-f8fa1aa80798.json",
  "icf-ma-datos-2": "voz-040c523b6896.json",
  "icf-ma-datos-3": "voz-f94212871b8b.json",
  "icf-ma-dispersion-1": "voz-150c97ec1de5.json",
  "icf-ma-dispersion-2": "voz-ce5cf21fb95a.json",
  "icf-ma-dispersion-3": "voz-a09f209b7ccc.json",
  "icf-ma-ecuaciones-1": "voz-277d03e79a2c.json",
  "icf-ma-ecuaciones-2": "voz-a01eade7b2a3.json",
  "icf-ma-ecuaciones-3": "voz-3a6259722242.json",
  "icf-ma-ecuaciones-4": "voz-bf72a2e3b08b.json",
  "icf-ma-espacio-1": "voz-97bf3e6b841c.json",
  "icf-ma-espacio-2": "voz-2979b85453da.json",
  "icf-ma-espacio-3": "voz-d7bef3a93a63.json",
  "icf-ma-finanzas-1": "voz-d5cb391f25d8.json",
  "icf-ma-finanzas-2": "voz-37722cee3ce3.json",
  "icf-ma-forma-1": "voz-b8b21332ef27.json",
  "icf-ma-forma-2": "voz-6cf5d3325136.json",
  "icf-ma-forma-3": "voz-cc3e60d07414.json",
  "icf-ma-forma-4": "voz-1476360bc01e.json",
  "icf-ma-frecuencias-1": "voz-14cc19dbe9d7.json",
  "icf-ma-frecuencias-2": "voz-06033220bec7.json",
  "icf-ma-frecuencias-3": "voz-e977e004230b.json",
  "icf-ma-lineal-1": "voz-74fb3941475e.json",
  "icf-ma-lineal-2": "voz-61d17e9177a4.json",
  "icf-ma-lineal-3": "voz-f5c90959cbd0.json",
  "icf-ma-medida-1": "voz-269881d17240.json",
  "icf-ma-medida-2": "voz-441fda6ea89f.json",
  "icf-ma-medida-3": "voz-f7c363d7d9c0.json",
  "icf-ma-numeros-1": "voz-78e9bead798e.json",
  "icf-ma-numeros-2": "voz-14cf12ce45bd.json",
  "icf-ma-numeros-3": "voz-c4213310a202.json",
  "icf-ma-potencias-1": "voz-47e7d94c8f8b.json",
  "icf-ma-potencias-2": "voz-7b7748e9d71b.json",
  "icf-ma-potencias-3": "voz-533b90e8073b.json",
  "icf-ma-proporcion-1": "voz-7881c9a594f5.json",
  "icf-ma-proporcion-2": "voz-f5bd01eeb2ef.json",
  "icf-ma-proporcion-3": "voz-eeaf6f75e6ee.json",
  "icf-ma-proporcion-4": "voz-0d52c67cb5ac.json",
  "pu-cm-1": "voz-05c26a14b48f.json",
  "pu-cm-2": "voz-d32f237d2c4f.json",
  "pu-cm-3": "voz-a5cfb42918fa.json",
  "pu-cm-4": "voz-cd3065d83bd1.json"
};
;
//#archivo js/explora-pu-cm-2.js
// Preuniversitario · pu-cm-2 «Fracciones»: explicación interactiva (spec 2026-11-23-explora-leccion-interactiva; escena «barras»
// en js/explora-numeros.js). Cada capítulo abre explicando, sigue «tu turno» y el problema va al final. Los ejemplos no son los
// de los ejercicios de la lección (tabla de quintos, 6/9, entre 1/2 y 3/5, 11/12, 7/8 − 1/2, 1/3 de 3/4, 3/5 = 21, 1/4 + 2/3…).
EXPLORA['pu-cm-2'] = {
  caps: ['Partes iguales', 'Fracciones equivalentes', 'Comparar y sumar', 'La fracción de una cantidad', 'Ahora sí, un problema'],
  pasos: [
    // ---- Partes iguales ----
    { cap: 0, tipo: 'muestra', escena: 'barras', en: {},
      texto: 'Mira esta barra: con ella vas a descubrir **qué es una fracción**.',
      momentos: [
        { barras: [{ n: 0, d: 1 }], dice: 'Está entera, todavía sin cortar. Una fracción aparece cuando la partimos en pedazos iguales.' },
        { barras: [{ n: 0, d: 8 }], dice: 'Aquí la cortamos en 8. Ese número se escribe abajo y se llama **denominador**.' },
        { barras: [{ n: 3, d: 8 }], cuenta: '$\\tfrac38$', dice: 'Si tomamos 3 pedazos, el 3 va arriba: es el **numerador**. Tenemos tres octavos.' },
        { barras: [{ n: 8, d: 8 }], cuenta: '$\\tfrac88 = 1$', dice: '¿Y si los tomamos todos? Volvemos a la barra completa: ocho octavos son 1.' },
        { barras: [{ n: 3, d: 8 }], cuenta: '$\\tfrac38$', dice: 'Eso sí, los pedazos deben ser iguales; con uno más grande, no sabríamos cuánto es tres octavos.' },
      ],
      idea: 'El denominador dice en cuántas partes **iguales** se corta; el numerador, cuántas se toman.' },
    { cap: 0, tipo: 'barras', meta: [4, 7], d: 7,
      texto: '**Tu turno.** Esta barra viene cortada en séptimos. Arrastra sobre ella hasta tomar cuatro.',
      idea: 'Cuatro de siete partes iguales: $\\tfrac47$.' },

    // ---- Fracciones equivalentes ----
    { cap: 1, tipo: 'muestra', escena: 'barras', en: {},
      texto: 'Dos fracciones pueden verse muy distintas y valer **la misma cantidad**. Fíjate.',
      momentos: [
        { barras: [{ n: 1, d: 2, label: '1/2' }], cuenta: '$\\tfrac12$', dice: 'Aquí tenemos media barra, o sea, un medio.' },
        { barras: [{ n: 1, d: 2, label: '1/2' }, { n: 2, d: 4, label: '2/4' }], cuenta: '$\\tfrac12 = \\tfrac24$',
          dice: 'Cortamos cada mitad en dos. Ahora son dos cuartos, pero ¡mide exactamente lo mismo!' },
        { barras: [{ n: 1, d: 2, label: '1/2' }, { n: 2, d: 4, label: '2/4' }, { n: 4, d: 8, label: '4/8' }], cuenta: '$\\tfrac12 = \\tfrac24 = \\tfrac48$',
          dice: 'Otro corte más y quedan cuatro octavos. Multiplicar arriba y abajo por lo mismo no cambia el valor.' },
        { barras: [{ n: 10, d: 12, label: '10/12' }, { n: 5, d: 6, label: '5/6' }], cuenta: '$\\tfrac{10}{12} = \\tfrac56$',
          dice: 'Simplificar es devolverse: si dividimos arriba y abajo entre 2, diez doceavos se vuelven cinco sextos.' },
      ],
      idea: 'Multiplicar o dividir arriba y abajo por el mismo número da una fracción **equivalente**: la misma cantidad.' },
    { cap: 1, tipo: 'barras', meta: [1, 3], d: 3, cortar: true, dpide: 12,
      texto: '**Tu turno.** ¿Cómo se vería un tercio en una barra de 12 pedazos? Córtala con la regla de abajo y llénala.',
      idea: 'Un tercio son cuatro doceavos: $\\tfrac13 = \\tfrac{4}{12}$.' },

    // ---- Comparar y sumar ----
    { cap: 2, tipo: 'muestra', escena: 'barras', en: {},
      texto: 'Para comparar o sumar fracciones hay un truco: usar **partes del mismo tamaño**.',
      momentos: [
        { barras: [{ n: 5, d: 6, label: '5/6' }, { n: 4, d: 5, label: '4/5' }], dice: '¿Cuál es mayor, 5/6 o 4/5? A simple vista cuesta decidir, porque los pedazos no miden igual.' },
        { barras: [{ n: 25, d: 30, label: '25/30' }, { n: 24, d: 30, label: '24/30' }], cuenta: '$\\tfrac56 = \\tfrac{25}{30} \\quad \\tfrac45 = \\tfrac{24}{30}$',
          dice: 'Cortemos las dos barras en treinta partes iguales. Ahora basta con contar: 25 contra 24.' },
        { barras: [{ n: 25, d: 30, label: '25/30' }, { n: 24, d: 30, label: '24/30' }], cuenta: '$\\tfrac56 > \\tfrac45$',
          dice: 'Gana 5/6, por muy poquito. Un atajo es multiplicar en cruz: 5 por 5 da 25, y 4 por 6 da 24.' },
        { barras: [{ n: 1, d: 2, label: '1/2' }, { n: 1, d: 3, label: '1/3' }], cuenta: '$\\tfrac12 + \\tfrac13$',
          dice: 'Con la suma ocurre igual: un medio y un tercio no se pueden juntar así, porque son pedazos distintos.' },
        { barras: [{ n: 3, d: 6, label: '3/6' }, { n: 2, d: 6, label: '2/6' }, { n: 5, d: 6, label: '5/6' }], cuenta: '$\\tfrac36 + \\tfrac26 = \\tfrac56$',
          dice: 'En sextos sale fácil: tres más dos, cinco sextos. Sumar arriba y abajo daría 2/5, y eso está mal.' },
      ],
      idea: 'Para comparar o sumar, primero partes del mismo tamaño (el mismo denominador); luego se cuentan.' },
    { cap: 2, tipo: 'barras', meta: [7, 10], d: 2, cortar: true,
      texto: '**Tu turno.** Suma un medio y un quinto. Busca un corte en el que quepan los dos y llena el resultado.',
      idea: 'En décimos: $\\tfrac12 + \\tfrac15 = \\tfrac{5}{10} + \\tfrac{2}{10} = \\tfrac{7}{10}$.' },

    // ---- La fracción de una cantidad ----
    { cap: 3, tipo: 'muestra', escena: 'barras', en: {},
      texto: 'Ahora la barra va a valer algo. Así se calcula **la fracción de una cantidad**.',
      momentos: [
        { barras: [{ n: 0, d: 1, total: 20 }], dice: 'Imagina que son 20 dulces y quieres tres cuartos. ¿Cuántos te tocan?' },
        { barras: [{ n: 0, d: 4, total: 20 }], cuenta: '$20 \\div 4 = 5$', dice: 'Los repartimos en 4 grupos iguales: quedan 5 en cada uno.' },
        { barras: [{ n: 3, d: 4, total: 20 }], cuenta: '$\\tfrac34 \\text{ de } 20 = 3 \\cdot 5 = 15$',
          dice: 'Tomas 3 grupos: son 15 dulces. Dividimos entre el de abajo y multiplicamos por el de arriba.' },
        { barras: [{ n: 3, d: 4, total: 20 }], cuenta: '$\\tfrac34 \\cdot 20 = \\tfrac{60}{4} = 15$',
          dice: 'Si prefieres, multiplica primero y divide después: llegas al mismo resultado.' },
      ],
      idea: 'La fracción de una cantidad: se divide entre el denominador y se multiplica por el numerador.' },
    { cap: 3, tipo: 'barras', meta: [5, 6], d: 6, total: 42,
      texto: '**Tu turno.** En un viaje de 42 km ya recorriste cinco sextos. Marca esa parte y descubre cuántos kilómetros llevas.',
      idea: 'Cada sexto son 7 km: $\\tfrac56 \\text{ de } 42 = 35$.' },

    // ---- Ahora sí, un problema ----
    { cap: 4, tipo: 'barras', meta: [2, 3], d: 1, cortar: true, total: 24,
      texto: 'Ana se lleva dos tercios de una cinta de 24 m. Corta la cinta y toma su parte: ¿cuántos metros le tocan?',
      idea: 'Cada tercio son 8 m: Ana se lleva $\\tfrac23 \\text{ de } 24 = 16$ m.' },
    { cap: 4, tipo: 'cierre', clave: 'pu-cm-2', real: '',
      texto: 'Eso es todo lo que construiste. Con estas ideas ya puedes con los ejercicios.',
      idea: 'Partes iguales, fracciones equivalentes, comparar y sumar con el mismo denominador, y la fracción de una cantidad.' },
  ],
};
;
//#archivo js/explora-pu-cm-3.js
// Preuniversitario · pu-cm-3 «Decimales y porcentajes»: explicación interactiva (spec 2026-11-23-explora-leccion-interactiva;
// escena «cien» en js/explora-numeros.js). Los ejemplos no son los de los ejercicios de la lección (2/5, 0.625, 5/6, 21 de 60,
// 75 % de 16, 15 % de 40, 25 % de 120, 3/5, el 80 % y el 45 % de una elección, el tanque con 14 litros…).
EXPLORA['pu-cm-3'] = {
  caps: ['De cada 100', 'Fracción, decimal y porcentaje', 'El porcentaje de una cantidad', 'Subir y bajar', 'Ahora sí, un problema'],
  pasos: [
    // ---- De cada 100 ----
    { cap: 0, tipo: 'muestra', escena: 'cien', en: {},
      texto: '¿Qué significa **por ciento**? Significa «de cada 100», y aquí lo vas a ver.',
      momentos: [
        { k: 0, dice: 'Esta cuadrícula tiene 100 casillas y todas juntas forman el total.' },
        { k: 30, cuenta: '$30\\,\\%$', dice: 'Si pintamos 30, tenemos el 30 por ciento. Así de simple.' },
        { k: 100, cuenta: '$100\\,\\% = 1$', dice: 'Cuando se pintan todas llegamos al 100 %, que es el total completo.' },
        { k: 50, cuenta: '$50\\,\\% = \\tfrac12$', dice: 'Y con 50 casillas pintadas queda justo la mitad: el 50 %.' },
      ],
      idea: 'Por ciento es «de cada 100»: el $100\\,\\%$ es el total.' },
    { cap: 0, tipo: 'cien', meta: 45,
      texto: '**Tu turno.** Ahora pinta el 45 %, arrastrando sobre la cuadrícula.',
      idea: '45 de cada 100 casillas: $45\\,\\%$.' },

    // ---- Fracción, decimal y porcentaje ----
    { cap: 1, tipo: 'muestra', escena: 'cien', en: {},
      texto: 'Lo curioso es que una misma cantidad se puede escribir de **tres formas**.',
      momentos: [
        { k: 20, cuenta: '$\\tfrac15 = \\tfrac{20}{100} = 20\\,\\%$', dice: 'Un quinto de la cuadrícula ocupa 20 casillas, o sea, el 20 %.' },
        { k: 20, cuenta: '$20\\,\\% = 0.20$', dice: 'También son 20 centésimas. Con decimales se escribe 0.20, que es lo mismo que 0.2.' },
        { k: 36, cuenta: '$\\tfrac{9}{25} = \\tfrac{36}{100} = 36\\,\\%$', dice: '¿Y si son 9 de cada 25? Multiplicamos los dos números por 4 y quedan 36 de cada 100: el 36 %.' },
        { k: 36, cuenta: '$9 \\div 25 = 0.36$', dice: 'Dividir también sirve: 9 entre 25 da 0.36. Corremos el punto dos lugares y sale 36 %.' },
      ],
      idea: 'Fracción, decimal y porcentaje son tres formas de lo mismo: $\\tfrac15 = 0.2 = 20\\,\\%$.' },
    { cap: 1, tipo: 'cien', meta: 65,
      texto: '**Tu turno.** Intenta pintar 13 de cada 20 casillas de la cuadrícula. ¿Qué porcentaje es?',
      idea: '$\\tfrac{13}{20} = \\tfrac{65}{100} = 65\\,\\%$.' },

    // ---- El porcentaje de una cantidad ----
    { cap: 2, tipo: 'muestra', escena: 'cien', en: {},
      texto: 'Veamos cómo sacar **el porcentaje de una cantidad**. Digamos que la cuadrícula vale 50 000 pesos.',
      momentos: [
        { k: 100, cuenta: '$50\\,000 \\div 100 = 500$', dice: 'Repartimos ese dinero entre las 100 casillas, y a cada una le tocan 500 pesos.' },
        { k: 10, cuenta: '$10\\,\\% \\text{ de } 50\\,000 = 5\\,000$', dice: 'Para el 10 % tomamos 10 casillas: 5 000 pesos. Es la décima parte del total.' },
        { k: 15, cuenta: '$15\\,\\% = 5\\,000 + 2\\,500 = 7\\,500$', dice: 'Con eso armamos el 15 %: al 10 % le sumamos su mitad, el 5 %. Son 7 500 pesos.' },
        { k: 15, cuenta: '$0.15 \\cdot 50\\,000 = 7\\,500$', dice: 'Hay un camino directo: escribir el porcentaje como decimal y multiplicarlo por la cantidad.' },
        { k: 25, cuenta: '$12 \\div 48 = 0.25 = 25\\,\\%$', dice: 'Al revés también funciona. ¿Qué porcentaje es 12 de 48? Dividimos 12 entre 48: da 0.25, el 25 %.' },
      ],
      idea: 'El porcentaje de una cantidad: el porcentaje en decimal por la cantidad. El $10\\,\\%$ corre el punto.' },
    { cap: 2, tipo: 'cien', meta: 30, total: 240,
      texto: '**Tu turno.** Esta vez la cuadrícula vale 240. Pinta el 30 % y mira cuánto es.',
      idea: '$0.30 \\cdot 240 = 72$.' },

    // ---- Subir y bajar ----
    { cap: 3, tipo: 'muestra', escena: 'cien', en: {},
      texto: 'Los precios suben y bajan todo el tiempo. Vas a ver que **subir y bajar** un porcentaje es multiplicar.',
      momentos: [
        { k: 100, dice: 'Unos tenis cuestan 200 000 pesos y les hacen un descuento del 20 %.' },
        { k: 100, quita: 20, cuenta: '$200\\,000 \\cdot 0.8 = 160\\,000$', dice: 'Quitamos 20 casillas y queda el 80 %. Por eso, bajar un 20 % es multiplicar por 0.8.' },
        { k: 80, cuenta: '$\\times 1.1$', dice: 'Después, el precio sube un 10 %. Ojo: ese 10 % sale del precio rebajado, no del original.' },
        { k: 88, cuenta: '$0.8 \\cdot 1.1 = 0.88$', dice: 'El 10 % de 80 son 8 casillas, y quedamos en 88 %. ¡No es lo mismo que bajar 10!' },
        { k: 80, cuenta: '$160\\,000 \\div 0.8 = 200\\,000$', dice: '¿Cómo volver al precio original? Si 160 000 es el 80 %, dividimos entre 0.8.' },
        { k: 100, cuenta: '$80 \\cdot 1.25 = 100$', dice: 'Y para volver de 80 a 100 se suben 20, la cuarta parte de 80: un 25 %, ¡no un 20 %!' },
      ],
      idea: 'Bajar un porcentaje es multiplicar por menos de 1; subir, por más de 1. Los cambios seguidos se multiplican.' },
    { cap: 3, tipo: 'cien', meta: 60, k: 100,
      texto: '**Tu turno.** Una batería llena pierde el 40 % de su carga. Deja pintado solo lo que queda.',
      idea: 'Perder el $40\\,\\%$ deja el $60\\,\\%$: se multiplica por $0.6$.' },

    // ---- Ahora sí, un problema ----
    { cap: 4, tipo: 'cien', meta: 55, total: 600,
      texto: 'De 600 hinchas en el estadio, el 55 % llevaba la camiseta local. La cuadrícula representa a los 600: pinta ese porcentaje. ¿Cuántos son?',
      idea: 'Cada casilla son 6 hinchas: $0.55 \\cdot 600 = 330$.' },
    { cap: 4, tipo: 'cierre', clave: 'pu-cm-3', real: '',
      texto: 'Eso es todo lo que construiste. Con estas ideas ya puedes con los ejercicios.',
      idea: 'De cada 100, las tres formas de escribirlo, el porcentaje de una cantidad y subir o bajar multiplicando.' },
  ],
};
;
//#archivo js/explora-pu-cm-4.js
// Preuniversitario · pu-cm-4 «Potencias, raíces y estimación»: explicación interactiva (spec
// 2026-11-23-explora-leccion-interactiva; escena «potencia» en js/explora-numeros.js). Los ejemplos no son los de los
// ejercicios de la lección (81 por reenvíos, la torre del 2 con 2⁶, 3⁵/3³, 0.36 m², 20, √30, 25 y −27, 2⁹·5⁶, 3⁴·3²/(3²)³, 90 cm²…).
EXPLORA['pu-cm-4'] = {
  caps: ['Multiplicar repetido', 'Al cuadrado: un área', 'Contar factores', 'Raíces', 'Ahora sí, un problema'],
  pasos: [
    // ---- Multiplicar repetido ----
    { cap: 0, tipo: 'muestra', escena: 'potencia', en: { base: 2 },
      texto: '¿Qué es una potencia? Es **multiplicar repetido**: el mismo número, varias veces.',
      momentos: [
        { base: 2, e: 1, cuenta: '$2^1 = 2$', dice: 'Tomemos el 2. Uno solo son dos puntos.' },
        { base: 2, e: 3, cuenta: '$2^3 = 2 \\cdot 2 \\cdot 2 = 8$', dice: 'Si multiplicamos 2 por 2 por 2, los puntos se van duplicando y llegan a 8. Eso es 2 a la 3.' },
        { base: 2, e: 5, cuenta: '$2^5 = 32$', dice: 'Cada 2 que se agrega duplica todo lo anterior. Con cinco, ya vamos en 32.' },
        { base: 2, e: 3, cuenta: '$2^3 \\neq 2 \\cdot 3$', dice: 'Ojo: 2 a la 3 no es lo mismo que 2 por 3. Da 8, no 6.' },
        { base: 5, e: 0, cuenta: '$5^0 = 1$', dice: 'Y si el exponente es cero, todavía no hemos multiplicado nada: queda el 1 del que partimos.' },
      ],
      idea: 'Una potencia es multiplicar repetido: $b^n$ son $n$ factores iguales a $b$. Y $b^0 = 1$.' },
    { cap: 0, tipo: 'potencia', base: 3, meta: 3, max: 5,
      texto: '**Tu turno.** Ahora arrastra el exponente hasta que el 3 llegue a 27.',
      idea: 'Tres treses: $3^3 = 27$.' },

    // ---- Al cuadrado: un área ----
    { cap: 1, tipo: 'muestra', escena: 'potencia', en: { modo: 'lado' },
      texto: 'La expresión **al cuadrado** viene de una figura: el área de un cuadrado con ese lado.',
      momentos: [
        { s: 3, cuenta: '$3^2 = 9$', dice: 'Este tiene lado 3: son 3 filas de 3 casillas, 9 en total. Por eso 3 al cuadrado es 9.' },
        { s: 6, cuenta: '$6^2 = 36$', dice: 'Al duplicar el lado, de 3 a 6, uno esperaría el doble de casillas. Pero son 36, ¡el cuádruple!' },
        { s: 10, cuenta: '$10^2 = 100$', dice: 'Con lado 10 llegamos a 100 casillas. El área siempre es lado por lado.' },
        { s: 9, cuenta: '$(3 \\cdot 3)^2 = 9 \\cdot 9 = 81$', dice: '¿Y al triplicar el lado, de 3 a 9? Pasamos de 9 casillas a 81: nueve veces más área.' },
        { s: 3, cuenta: '$0.3^2 = 0.09$', dice: 'También sirve con decimales. Si las 100 casillas valen 1, un lado de 0.3 cubre 9: el área es 0.09.' },
      ],
      idea: 'Elevar al cuadrado es el área de un cuadrado: $n^2 = n \\cdot n$.' },
    { cap: 1, tipo: 'potencia', modo: 'lado', meta: 7, max: 10,
      texto: '**Tu turno.** Mueve el lado hasta que el cuadrado tenga 49 casillas.',
      idea: 'Lado 7: $7^2 = 49$.' },

    // ---- Contar factores ----
    { cap: 2, tipo: 'muestra', escena: 'potencia', en: { base: 2 },
      texto: 'Las leyes de las potencias no hay que memorizarlas: **salen de contar**.',
      momentos: [
        { base: 2, grupos: [3, 4], cuenta: '$2^3 \\cdot 2^4$', dice: 'Mira estos dos grupos: en uno el 2 está tres veces; en el otro, cuatro.' },
        { base: 2, grupos: [3, 4], junta: true, cuenta: '$2^3 \\cdot 2^4 = 2^7$', dice: 'Cuando los multiplicamos se juntan, y el 2 queda siete veces. Por eso se suman los exponentes.' },
        { base: 5, grupos: [2, 2, 2], cuenta: '$(5^2)^3$', dice: 'Veamos otro caso: tres grupos iguales, y en cada uno el 5 está dos veces.' },
        { base: 5, grupos: [2, 2, 2], junta: true, cuenta: '$(5^2)^3 = 5^6$', dice: 'Tres grupos de dos son seis. Al elevar una potencia, los exponentes se multiplican.' },
      ],
      idea: 'Con la misma base, al multiplicar potencias los exponentes se suman; al elevar una potencia, se multiplican.' },
    { cap: 2, tipo: 'casillas', filas: [{ tex: '$3^2 \\cdot 3^5$', r: '3⁷' }, { tex: '$(7^2)^4$', r: '7⁸' }], fichas: ['3¹⁰', '7⁸', '3⁷', '7⁶'],
      pista: 'Cuenta los factores: en el primero se juntan, en el segundo hay grupos iguales.',
      texto: '**Tu turno.** Toca la ficha de cada resultado. Basta con contar los factores, sin calcular nada.',
      idea: '$3^2 \\cdot 3^5 = 3^7$ y $(7^2)^4 = 7^8$.' },

    // ---- Raíces ----
    { cap: 3, tipo: 'muestra', escena: 'potencia', en: { modo: 'lado' },
      texto: 'Hagamos la pregunta al revés: eso es la **raíz cuadrada**.',
      momentos: [
        { s: 1, dice: 'Esta vez conocemos el área, 81 casillas, y queremos saber cuánto mide el lado.' },
        { s: 9, ms: 1800, cuenta: '$\\sqrt{81} = 9$', dice: 'Hacemos crecer el cuadrado hasta las 81 casillas, y el lado mide 9. Esa es la raíz de 81.' },
        { s: 8, cuenta: '$8^2 = 64 < 70$', dice: 'Probemos con la raíz de 70. Un lado de 8 da 64 casillas: todavía no alcanza.' },
        { s: 9, cuenta: '$64 < 70 < 81$', dice: 'Uno de 9 da 81 y se pasa. Entonces la raíz de 70 está entre 8 y 9, más cerca del 8.' },
        { s: 6, cuenta: '$\\sqrt{0.36} = 0.6$', dice: 'Para la raíz de 0.36 pintamos 36 casillas de 100. El lado mide 6 décimas: la raíz es 0.6.' },
        { s: 10, cuenta: '$71 \\cdot 19 \\approx 70 \\cdot 20 = 1\\,400$', dice: 'Estimar también ayuda. En vez de 71 por 19, pensamos en 70 por 20: da cerca de 1 400.' },
      ],
      idea: 'La raíz cuadrada busca el lado: $\\sqrt{81} = 9$ porque $9^2 = 81$. Si no es exacta, se acorrala entre dos cuadrados.' },
    { cap: 3, tipo: 'potencia', modo: 'lado', meta: 8, max: 10,
      texto: '**Tu turno.** Encuentra la raíz de 64: mueve el lado hasta que el cuadrado tenga 64 casillas.',
      idea: '$\\sqrt{64} = 8$ porque $8^2 = 64$.' },

    // ---- Ahora sí, un problema ----
    { cap: 4, tipo: 'potencia', base: 10, meta: 5, max: 7,
      texto: 'En un juego, cada nivel multiplica los puntos por 10 y se empieza con 1. ¿Cuántos niveles hay que pasar para llegar a 100 000? Arrastra.',
      idea: 'Cinco veces por 10: $10^5 = 100\\,000$, un 1 con cinco ceros.' },
    { cap: 4, tipo: 'cierre', clave: 'pu-cm-4', real: '',
      texto: 'Eso es todo lo que construiste. Con estas ideas ya puedes con los ejercicios.',
      idea: 'Multiplicar repetido, el cuadrado como área, contar factores y la raíz como la pregunta al revés.' },
  ],
};
;
//#archivo js/explora-pu-cm-1.js
// Preuniversitario · pu-cm-1 «Enteros, signos y jerarquía»: explicación interactiva que reemplaza el video
// (spec 2026-11-23-explora-leccion-interactiva; tipos de paso en js/explora.js). Primero se explica y después se pide:
// cada capítulo abre con una explicación animada (`muestra`), sigue «tu turno» con la misma escena, y el problema va
// al final. Los ejemplos no repiten los de los ejercicios de la lección (js/courses/preuda-r-calculo.js).
EXPLORA['pu-cm-1'] = {
  caps: ['La recta', 'Sumar y restar', 'El menos da la vuelta', 'Las capas', 'Ahora sí, un problema'],
  pasos: [
    // ---- La recta ----
    { cap: 0, tipo: 'muestra', escena: 'recta', en: { modo: 'llegar', min: -8, max: 8, desde: 0 },
      texto: 'Empecemos por la idea: **dónde viven los enteros**. Piensa en un termómetro acostado.',
      momentos: [
        { de: 0, a: 0, marcas: [0], dice: 'El 0 es como el punto donde el agua se congela: la frontera entre dos lados.' },
        { de: 0, a: 5, ms: 1800, zona: 'pos', dice: 'Si la temperatura sube, avanzamos a la derecha: 1, 2, 3… Son los **positivos**.' },
        { de: 5, a: -5, ms: 2600, zona: 'ambas', dice: 'Si baja del 0, seguimos a la izquierda: −1, −2, −3… Son los **negativos**.' },
        { de: -5, a: -5, zona: 'ambas', marcas: [-5, -2], cuenta: '$-5 < -2$', dice: '¿Qué es más frío, −5 o −2? −5: está más lejos del 0, hacia la izquierda.' },
        { de: -5, a: -5, zona: 'ambas', cuenta: '$-5 < -2 < 0 < 3$', dice: 'Regla de oro: en la recta, el **menor** es siempre el que está más a la izquierda.' },
      ],
      idea: 'A la izquierda del 0 están los negativos; a la derecha, los positivos. Es menor el que está más a la izquierda.' },
    { cap: 0, tipo: 'recta', modo: 'llegar', min: -8, max: 8, desde: 3, meta: -2,
      texto: '**Tu turno.** Arrastra la ficha hasta $-2$.',
      idea: 'Cada entero tiene su lugar: $-2$ está dos pasos a la izquierda del 0.' },
    { cap: 0, tipo: 'muestra', escena: 'recta', en: { modo: 'espejo', min: -8, max: 8, desde: 1 },
      texto: 'Segunda idea: **el opuesto**. Imagina que en el 0 hay un espejo.',
      momentos: [
        { de: 1, a: 4, ms: 1400, cuenta: '$-(4) = -4$', dice: 'Cada número tiene un reflejo al otro lado del espejo. El reflejo del 4 es −4.' },
        { de: 4, a: 4, marcas: [4, -4], cuenta: '$-(4) = -4$', dice: '4 y −4 están a 4 pasos del 0, uno a cada lado. Se llaman **opuestos**.' },
        { de: 4, a: -6, ms: 2400, cuenta: '$-(-6) = 6$', dice: 'El reflejo de −6 es 6. Por eso −(−6) = 6: el reflejo de un reflejo vuelve al original.' },
        { de: -6, a: 0, ms: 1600, cuenta: '$-(0) = 0$', dice: '¿Y el 0? Está justo sobre el espejo: es su propio opuesto.' },
        { de: 0, a: 3, ms: 1300, cuenta: '$3 + (-3) = 0$', dice: 'Un número más su opuesto siempre da 0: ir 3 pasos y volver 3 deja en el mismo sitio.' },
      ],
      idea: 'Un número y su opuesto están igual de lejos del 0 y suman 0. Dos menos se cancelan: $-(-6) = 6$.' },
    { cap: 0, tipo: 'recta', modo: 'espejo', min: -8, max: 8, desde: 2, meta: 5,
      texto: '**Tu turno.** Mueve la ficha y déjala donde su reflejo caiga en $5$.',
      idea: 'El opuesto de $-5$ es $5$: $-(-5) = 5$.' },
    { cap: 0, tipo: 'muestra', escena: 'recta', en: { modo: 'distancia', min: -8, max: 8, ancla: -2, desde: -2 },
      texto: 'Tercera idea: **la distancia**. Cuántos pasos hay que caminar de un número a otro.',
      momentos: [
        { de: -2, a: 3, ms: 2000, cuenta: '$|3 - (-2)| = 5$', dice: 'Caminemos de −2 a 3 y contemos cada paso que da la ficha.' },
        { de: 3, a: 3, marcas: [0], cuenta: '$|3 - (-2)| = 5$', dice: 'Son 2 pasos hasta el 0 y 3 más del otro lado: 5 en total. Cruzar el 0 no cuesta nada extra.' },
        { de: 3, a: 3, cuenta: '$|3 - (-2)| = 5$', dice: 'Se escribe con barras, |3 − (−2)|. Las barras dicen: «cuenta los pasos, sin importar el sentido».' },
        { de: 3, a: -6, ms: 2400, cuenta: '$|{-6} - (-2)| = 4$', dice: 'Hacia la izquierda también se cuentan pasos: de −2 a −6 hay 4.' },
        { de: -6, a: -6, cuenta: '$|{-6} - (-2)| = 4$', dice: 'Por eso una distancia **nunca es negativa**: los pasos se cuentan, no se deben.' },
      ],
      idea: 'La distancia es cuántos pasos separan dos números. Se escribe con barras y nunca es negativa.' },
    { cap: 0, tipo: 'recta', modo: 'distancia', min: -8, max: 8, ancla: -3, desde: -3, meta: 4,
      texto: '**Tu turno.** Arrastra la ficha desde $-3$ hasta $4$ y mira cuántos pasos recorre.',
      idea: 'De $-3$ a $4$ hay 7 pasos: $|4 - (-3)| = 7$.' },
    { cap: 0, tipo: 'recta', modo: 'dos', min: -8, max: 8, ancla: 1, dist: 4, metas: [-3, 5],
      texto: 'Como la distancia se cuenta hacia los dos lados, a 4 pasos del $1$ hay **dos** lugares. Toca los dos.',
      idea: 'A una misma distancia hay dos lugares: $1 - 4$ y $1 + 4$, uno a cada lado del 1.' },

    // ---- Sumar y restar ----
    { cap: 1, tipo: 'muestra', escena: 'recta', en: { modo: 'salto', min: -8, max: 8, desde: -4 },
      texto: 'Ahora las operaciones. **Sumar es caminar** por la recta.',
      momentos: [
        { de: -4, a: -4, cuenta: '$-4$', dice: 'Salimos de −4. El número que sumamos dice hacia dónde y cuánto caminar.' },
        { de: -4, a: 1, ms: 1800, cuenta: '$-4 + 5 = 1$', dice: 'Sumar 5, un positivo, es dar 5 pasos a la **derecha**: llegamos a 1.' },
        { de: 1, a: -4, ms: 1000, cuenta: '$-4$', dice: 'Volvamos al punto de partida, el −4.' },
        { de: -4, a: -7, ms: 1500, cuenta: '$-4 + (-3) = -7$', dice: 'Sumar −3, un negativo, es dar 3 pasos a la **izquierda**: llegamos a −7.' },
        { de: -7, a: -7, cuenta: '$-4 + (-3) = -7$', dice: 'El signo dice el sentido y el número, cuántos pasos. Como ganar o gastar dinero.' },
      ],
      idea: 'Sumar es moverse: un positivo lleva a la derecha y un negativo, a la izquierda.' },
    { cap: 1, tipo: 'recta', modo: 'salto', min: -8, max: 8, desde: -4, suma: 6, meta: 2,
      texto: '**Tu turno.** Sales de $-4$: arrastra la ficha para sumar $6$.',
      idea: 'Seis pasos a la derecha: $-4 + 6 = 2$.' },
    { cap: 1, tipo: 'recta', modo: 'salto', min: -8, max: 8, desde: 2, suma: -5, meta: -3,
      texto: 'Ahora suma $-5$ saliendo de $2$.',
      idea: 'Cinco pasos a la izquierda: $2 + (-5) = -3$.' },
    { cap: 1, tipo: 'muestra', escena: 'recta', en: { modo: 'salto', min: -8, max: 8, desde: 3 },
      texto: '¿Y restar? **Restar es caminar al revés** de lo que harías al sumar.',
      momentos: [
        { de: 3, a: 3, cuenta: '$3$', dice: 'Partimos de 3. Sumar 5 nos llevaría 5 pasos a la derecha…' },
        { de: 3, a: -2, ms: 1800, cuenta: '$3 - 5 = -2$', dice: '…así que restar 5 es ir 5 pasos al revés, a la izquierda: llegamos a −2.' },
        { de: -2, a: 3, ms: 1000, cuenta: '$3$', dice: 'Volvamos al 3. Ahora la pregunta difícil: ¿qué es restar −4?' },
        { de: 3, a: 7, ms: 1700, cuenta: '$3 - (-4) = 7$', dice: 'Sumar −4 iría a la izquierda. Restarlo es al revés: 4 pasos a la **derecha**.' },
        { de: 7, a: 7, marcas: [7], cuenta: '$3 - (-4) = 7$', dice: 'Piénsalo como dinero: si te perdonan una deuda de 4, tu saldo **sube** 4.' },
        { de: 7, a: 7, cuenta: '$3 - (-4) = 3 + 4 = 7$', dice: 'La regla: restar es sumar el opuesto. Dos menos seguidos se vuelven un más.' },
      ],
      idea: 'Restar es sumar el opuesto. Restar un negativo sube: $3 - (-4) = 3 + 4 = 7$.' },
    { cap: 1, tipo: 'recta', modo: 'salto', min: -8, max: 8, desde: 3, resta: 7, meta: -4,
      texto: '**Tu turno.** Haz $3 - 7$ con la ficha.',
      idea: 'Siete pasos a la izquierda: $3 - 7 = 3 + (-7) = -4$.' },
    { cap: 1, tipo: 'recta', modo: 'salto', min: -8, max: 8, desde: -2, resta: -6, meta: 4,
      texto: 'Y ahora $-2 - (-6)$: sal de $-2$ y camina al revés de sumar $-6$.',
      idea: 'Quitar seis deudas es ganar seis: $-2 - (-6) = -2 + 6 = 4$.' },

    // ---- El menos da la vuelta ----
    { cap: 2, tipo: 'muestra', escena: 'saltos', en: { a: -3, min: -15, max: 15, meta: 12, desde: 1 },
      texto: 'Multiplicar. La idea: **repetir saltos iguales**, como una rana que siempre salta lo mismo.',
      momentos: [
        { de: -3, a: -3, cuenta: '$(-3) \\cdot 1 = -3$', dice: 'Este salto mide −3: tres pasos hacia la izquierda.' },
        { de: -3, a: -12, ms: 2200, cuenta: '$(-3) \\cdot 4 = -12$', dice: 'Multiplicar por 4 es repetir el mismo salto 4 veces. Mira cada salto.' },
        { de: -12, a: -12, cuenta: '$(-3) \\cdot 4 = -12$', dice: 'Es como deber 3 a cuatro amigos: en total debes 12.' },
        { de: -12, a: 12, ms: 3000, cuenta: '$(-3) \\cdot (-4) = 12$', dice: 'Ahora las veces son −4. El menos de las veces hace que toda la cadena **dé la vuelta** en el 0.' },
        { de: 12, a: 12, cuenta: '$(-3) \\cdot (-4) = 12$', dice: 'Dar la vuelta a algo negativo lo vuelve positivo: menos por menos da más.' },
      ],
      idea: 'Multiplicar es repetir saltos. Multiplicar por un negativo **da la vuelta** en el 0: $(-3)(-4) = 12$.' },
    { cap: 2, tipo: 'saltos', a: 2, min: -12, max: 12, meta: -8,
      texto: '**Tu turno.** Cada salto mide $2$. Lleva la punta hasta el aro.',
      idea: 'Cuatro saltos de $2$ y una vuelta: $2 \\cdot (-4) = -8$.' },
    { cap: 2, tipo: 'saltos', a: -4, min: -16, max: 16, meta: 12,
      texto: 'Ahora los saltos miden $-4$. Lleva la punta hasta el aro.',
      idea: 'Tres saltos de $-4$ y una vuelta: $(-4)(-3) = 12$.' },
    { cap: 2, tipo: 'muestra', escena: 'signos', en: { factores: [2, 3, 2], menos: 9 },
      texto: 'Con varios factores, **cada signo menos es una vuelta**. Mira cómo cambia el resultado.',
      momentos: [
        { dice: 'Multiplicamos 2 · 3 · 2. Sin signos menos nadie da la vuelta: el producto es positivo.' },
        { i: 0, dice: 'Un menos: el producto da una vuelta y queda mirando al lado negativo.' },
        { i: 1, dice: 'Dos menos: dos vueltas. Una deshace la otra y vuelve a ser positivo.' },
        { i: 2, dice: 'Tres menos: otra vuelta más. Negativo otra vez.' },
        { dice: 'No importa **cuál** factor sea negativo, sino **cuántos**: par da positivo, impar da negativo.' },
      ],
      idea: 'Número **par** de signos menos: positivo. Número **impar**: negativo.' },
    { cap: 2, tipo: 'signos', factores: [2, 3, 1, 2], menos: 3,
      texto: '**Tu turno.** Toca los factores para volverlos negativos y deja **tres** signos menos.',
      idea: 'Tres signos menos, impar: el producto es negativo.' },

    // ---- Las capas ----
    { cap: 3, tipo: 'muestra', escena: 'capas', en: { expr: '5 + 3 * ( 2 - 6 ) ^ 2' },
      texto: 'Última idea: en una cuenta larga **el orden importa**. Se resuelve por capas, como pelar una cebolla.',
      momentos: [
        { cuenta: '$2 - 6 = -4$', dice: 'Primero, lo que está dentro del paréntesis: es una caja que se abre antes que todo.' },
        { cuenta: '$(-4)^2 = 16$', dice: 'Luego, la potencia. El menos está dentro del paréntesis, así que también se eleva.' },
        { cuenta: '$3 \\cdot 16 = 48$', dice: 'Después, multiplicaciones y divisiones: 3 por 16 da 48.' },
        { cuenta: '$5 + 48 = 53$', dice: 'Al final, sumas y restas. Si hubieras sumado 5 + 3 primero, saldría otro número.' },
      ],
      idea: 'Primero paréntesis, luego potencias, después × y ÷, y al final + y −.' },
    { cap: 3, tipo: 'capas', expr: '6 + 2 * ( 1 - 4 ) ^ 2',
      texto: '**Tu turno.** Toca la operación que va primero; el resultado se funde solo. Sigue hasta que quede un número.',
      idea: 'Capa por capa: $6 + 2 \\cdot (1 - 4)^2 = 6 + 2 \\cdot 9 = 24$.' },
    { cap: 3, tipo: 'capas', expr: '18 / 3 * 2 - 7',
      texto: '× y ÷ están en la **misma** capa: entre ellas va primero la que está más a la izquierda. Toca en orden.',
      idea: 'En $18 \\div 3 \\cdot 2$ va primero la división, por estar a la izquierda: da $12$, no $3$.' },
    { cap: 3, tipo: 'casillas', filas: [{ tex: '$-3^2$', r: '−9' }, { tex: '$(-3)^2$', r: '9' }], fichas: ['9', '−6', '−9', '6'],
      pista: 'Mira si el menos está dentro del paréntesis: solo entonces se eleva.',
      texto: 'Un detalle: en $-3^2$ la potencia va antes que el menos, que está **afuera**. En $(-3)^2$ se eleva todo. Toca cada resultado.',
      idea: 'En $(-3)^2$ el menos está adentro y se eleva: $9$. En $-3^2$ se queda afuera: $-9$.' },

    // ---- Ahora sí, un problema ----
    { cap: 4, tipo: 'recta', modo: 'distancia', min: -8, max: 8, ancla: -2, desde: -2, meta: 6,
      texto: 'Un equipo empezó el torneo con diferencia de gol $-2$ y lo terminó con $+6$. ¿En cuánto mejoró? Mídelo con la ficha.',
      idea: 'De $-2$ a $6$ hay $|6 - (-2)| = 8$: el equipo mejoró en 8 goles.' },
    { cap: 4, tipo: 'cierre', clave: 'gol', real: '8',
      texto: 'Eso es todo lo que construiste. Con estas ideas ya puedes con los ejercicios.',
      idea: 'Enteros en la recta, opuestos, distancia, sumar y restar, signos y capas.' },
  ],
};
;
//#archivo js/explora-alg-0a.js
// Álgebra · alg-0a «¿Qué es un conjunto? Notación y pertenencia»: explicación interactiva que reemplaza el video
// (spec 2026-11-23-explora-leccion-interactiva; motor en js/explora.js, escena «conjunto»). Mismo formato que pu-cm-1:
// cada capítulo abre con una explicación que corre sola (`muestra`), sigue «tu turno» y el problema va al final.
// Los ejemplos (bandera, semáforo, vocales, dado, pares, COLOMBIA, TOMATE, heladería) no salen en los ejercicios.
EXPLORA['alg-0a'] = {
  caps: ['¿Qué es un conjunto?', 'Pertenecer', 'Dos formas de escribirlo', 'Sin repetidos ni orden', 'Ahora sí, un problema'],
  pasos: [
    // ---- ¿Qué es un conjunto? ----
    { cap: 0, tipo: 'muestra', escena: 'conjunto', en: { nombre: 'B', items: ['verde', 'amarillo', 'negro', 'azul', 'blanco', 'rojo'] },
      texto: 'Empecemos por la idea más básica de las matemáticas: **qué es un conjunto**.',
      momentos: [
        { dice: 'Un conjunto es una colección de objetos. A cada objeto que está en él se le llama **elemento**.' },
        { pon: ['amarillo', 'azul', 'rojo'], cuenta: '$B = \\{\\text{amarillo}, \\text{azul}, \\text{rojo}\\}$',
          dice: 'B: los colores de la bandera de Colombia. Entran el amarillo, el azul y el rojo.' },
        { marca: 'verde', cuenta: '$B = \\{\\text{amarillo}, \\text{azul}, \\text{rojo}\\}$',
          dice: '¿Y el verde? No está en la bandera, así que se queda afuera. Nadie lo discute.' },
        { cuenta: '$B = \\{\\text{amarillo}, \\text{azul}, \\text{rojo}\\}$',
          dice: 'Eso es estar **bien definido**: ante cualquier objeto se sabe, sin discutir, si entra o no.' },
        { cuenta: '$B = \\{\\text{amarillo}, \\text{azul}, \\text{rojo}\\}$',
          dice: '«Los colores más bonitos» no sería un conjunto: cada persona elegiría distinto.' },
      ],
      idea: 'Un conjunto es una colección **bien definida** de objetos; cada objeto es un **elemento**.' },
    { cap: 0, tipo: 'conjunto', nombre: 'S', items: ['azul', 'rojo', 'negro', 'verde', 'blanco', 'amarillo'], meta: ['rojo', 'amarillo', 'verde'],
      texto: '**Tu turno.** Arma S, el conjunto de las luces de un semáforo: arrastra adentro cada color que le corresponde.',
      idea: 'Una regla clara decide qué entra: $S = \\{\\text{rojo}, \\text{amarillo}, \\text{verde}\\}$.' },

    // ---- Pertenecer ----
    { cap: 1, tipo: 'muestra', escena: 'conjunto', en: { nombre: 'V', items: ['m', 'a', 'e', 's', 'i', 'o', 'u', 'r'] },
      texto: 'Segunda idea: **pertenecer**. Para decir si algo está o no en un conjunto hay un símbolo.',
      momentos: [
        { pon: ['a', 'e', 'i', 'o', 'u'], cuenta: '$V = \\{a, e, i, o, u\\}$', dice: 'V es el conjunto de las vocales. Sus cinco elementos entran uno por uno.' },
        { marca: 'e', cuenta: '$e \\in V$', dice: 'La e está adentro. Se escribe e ∈ V y se lee «e pertenece a V».' },
        { marca: 'm', cuenta: '$m \\notin V$', dice: 'La m se queda afuera: m ∉ V, «m no pertenece a V». Es el mismo símbolo, tachado.' },
        { cuenta: '$e \\in V, \\quad m \\notin V$', dice: 'Costumbre: los conjuntos se nombran con mayúscula y sus elementos, casi siempre, con minúscula.' },
      ],
      idea: '$\\in$ se lee «pertenece a» y $\\notin$, «no pertenece a». Los conjuntos se nombran con mayúscula.' },
    { cap: 1, tipo: 'conjunto', nombre: 'D', items: ['1', '2', '3', '4', '5', '6'], meta: ['5', '6'],
      texto: '**Tu turno.** D es el conjunto de las caras de un dado mayores que 4. Arrastra adentro solo las que pertenecen.',
      idea: '$5 \\in D$ y $6 \\in D$, pero $4 \\notin D$.' },

    // ---- Dos formas de escribirlo ----
    { cap: 2, tipo: 'muestra', escena: 'conjunto', en: { nombre: 'P', items: ['1', '2', '3', '4', '5', '6', '7', '8', '9'] },
      texto: 'Tercera idea: un conjunto se puede escribir **de dos formas**.',
      momentos: [
        { dice: 'La primera forma es la más directa: nombrar todos sus elementos, uno por uno.' },
        { pon: ['2', '4', '6', '8'], cuenta: '$P = \\{2, 4, 6, 8\\}$', dice: 'Por **extensión**: los elementos entre llaves y separados por comas.' },
        { cuenta: '$P = \\{x : x \\text{ es par},\\ 0 < x < 10\\}$', dice: 'Por **comprensión**: se escribe la regla que cumplen. Los dos puntos se leen «tal que».' },
        { marca: '6', cuenta: '$6 \\in P$', dice: 'Se lee: «los x tales que x es par y está entre 0 y 10». El 6 cumple: está adentro.' },
        { marca: '7', cuenta: '$7 \\notin P$', dice: 'El 7 no es par: no cumple la regla, así que se queda afuera.' },
        { cuenta: '$\\{x : x \\text{ es par}\\}$', dice: 'Si quitamos el tope de 10 es otro conjunto, con infinitos pares: solo se puede escribir por comprensión.' },
      ],
      idea: 'Por **extensión** se nombran los elementos; por **comprensión** se da la regla. «:» se lee «tal que».' },
    { cap: 2, tipo: 'conjunto', nombre: 'T', items: ['1', '2', '3', '4', '5', '6', '7', '8', '9'], meta: ['3', '6', '9'],
      texto: '**Tu turno.** Escribe por extensión $T = \\{x : x \\text{ es múltiplo de } 3,\\ 0 < x < 10\\}$ arrastrando adentro sus elementos.',
      idea: 'Por extensión, $T = \\{3, 6, 9\\}$.' },

    // ---- Sin repetidos ni orden ----
    { cap: 3, tipo: 'muestra', escena: 'conjunto', en: { nombre: 'K', items: ['c', 'o', 'l', 'o', 'm', 'b', 'i', 'a'] },
      texto: 'Cuarta idea: en un conjunto **nada se repite** y **el orden no importa**.',
      momentos: [
        { dice: 'K es el conjunto de las letras de la palabra COLOMBIA. Metamos las letras una por una.' },
        { pon: ['c', 'o', 'l'], cuenta: '$K = \\{c, o, l\\}$', dice: 'Entran la c, la o y la l…' },
        { pon: ['o'], cuenta: '$K = \\{c, o, l\\}$', dice: '¡Otra o! Ya estaba adentro, así que se funde con la primera: en un conjunto nada se repite.' },
        { pon: ['m', 'b', 'i', 'a'], cuenta: '$K = \\{c, o, l, m, b, i, a\\}$', dice: 'Entran las demás. La palabra tiene ocho letras, pero el conjunto tiene siete elementos.' },
        { mezcla: true, cuenta: '$\\{c, o, l, m, b, i, a\\} = \\{a, b, c, i, l, m, o\\}$', dice: 'Si los ordenamos de otra forma, sigue siendo el mismo conjunto: el orden no importa.' },
        { cuenta: '$n(K) = 7$', dice: 'El número de elementos se llama **cardinal** y se escribe n(K). Aquí, n(K) = 7.' },
      ],
      idea: 'En un conjunto no hay repetidos ni importa el orden. El **cardinal** $n(A)$ es cuántos elementos tiene.' },
    { cap: 3, tipo: 'conjunto', nombre: 'R', items: ['t', 'o', 'u', 'm', 'a', 't', 'p', 'e'], meta: ['t', 'o', 'm', 'a', 'e'], cardinal: true,
      texto: '**Tu turno.** Arma R, el conjunto de las letras de TOMATE. Mete las dos t y mira qué pasa; deja afuera lo que no está en la palabra.',
      idea: '$R = \\{t, o, m, a, e\\}$ y $n(R) = 5$, aunque TOMATE tenga seis letras.' },
    { cap: 3, tipo: 'casillas', filas: [{ tex: '$n(\\{1, 1, 2\\})$', r: '2' }, { tex: '$n(\\{x, y, z, x\\})$', r: '3' }], fichas: ['3', '2', '4', '1'],
      pista: 'Cuenta los elementos distintos: lo repetido cuenta una sola vez.',
      texto: 'El cardinal no cuenta repetidos. Toca la ficha con el cardinal de cada conjunto.',
      idea: 'Lo repetido cuenta una sola vez: $n(\\{1, 1, 2\\}) = 2$.' },

    // ---- Ahora sí, un problema ----
    { cap: 4, tipo: 'conjunto', nombre: 'H', items: ['fresa', 'vainilla', 'coco', 'fresa', 'mora', 'vainilla', 'limón', 'fresa', 'mora'], meta: ['fresa', 'vainilla', 'mora'], cardinal: true,
      texto: 'Pedidos de hoy en una heladería: fresa, vainilla, fresa, mora, vainilla, fresa, mora. Arma H, el conjunto de sabores vendidos. ¿Cuántos son?',
      idea: 'Siete pedidos, pero $H = \\{\\text{fresa}, \\text{vainilla}, \\text{mora}\\}$ y $n(H) = 3$.' },
    { cap: 4, tipo: 'cierre', clave: 'alg-0a', real: '',
      texto: 'Eso es todo lo que construiste. Con estas ideas ya puedes con los ejercicios.',
      idea: 'Conjunto y elemento, $\\in$ y $\\notin$, extensión y comprensión, sin repetidos ni orden, y el cardinal.' },
  ],
};
;
//#archivo js/explora-lab.js
// Explora · ilustraciones realistas para Ciencias, Sociales e Inglés (spec 2026-11-28-preicfes-paso-a-paso). Piezas SVG con luz,
// sombra y volumen (vidrio, líquidos, madera, papel viejo, metal) para dibujar experimentos y escenas «como en una foto» dentro de la
// escena `dibujo` (ancho 340). Todo va dentro de un marco con su propio fondo (`XLAB.foto`), como una fotografía: por eso sus colores
// son fijos y se ven igual en tema claro y oscuro; los rótulos sobre la foto van en placas (`XLAB.rot`).
//   dib: (v, K) => XLAB.foto(XLAB.vaso(110, 160, 60, 80, v.n, 'agua') + XLAB.rot(110, 186, 'con sal'), 200, 'lab')
// Va después de explora-escenas.js.
const XLAB = (() => {
  const n = x => Math.round(x * 100) / 100;
  const LIQ = { agua: ['#9fd8f5', '#4aa3d8'], te: ['#e0a560', '#9a5a1e'], leche: ['#ffffff', '#e4e0d6'], rojo: ['#f4877d', '#c0392b'],
    azul: ['#7aa7ff', '#2949b8'], verde: ['#9be08a', '#3e9b35'], morado: ['#c79bf0', '#6c3aa8'], aceite: ['#ffe27a', '#d6a419'],
    turbio: ['#c9b48c', '#8a7350'], cafe: ['#a0703f', '#4b2b12'] };
  const id = 'xlb';
  const DEFS = `<defs>
    <linearGradient id="${id}-vidrio" x1="0" x2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".18" stop-color="#e8f4fb" stop-opacity=".18"/><stop offset=".75" stop-color="#e8f4fb" stop-opacity=".1"/><stop offset="1" stop-color="#ffffff" stop-opacity=".45"/></linearGradient>
    <linearGradient id="${id}-pared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe6ea"/><stop offset="1" stop-color="#b9c4cb"/></linearGradient>
    <linearGradient id="${id}-mesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5764a"/><stop offset=".12" stop-color="#8a5a30"/><stop offset="1" stop-color="#5e3a1c"/></linearGradient>
    <linearGradient id="${id}-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb8e6"/><stop offset="1" stop-color="#d6ecf7"/></linearGradient>
    <linearGradient id="${id}-pasto" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fae4a"/><stop offset="1" stop-color="#4b7a2a"/></linearGradient>
    <linearGradient id="${id}-papel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3e6c4"/><stop offset=".6" stop-color="#e8d5a6"/><stop offset="1" stop-color="#cfb27a"/></linearGradient>
    <linearGradient id="${id}-metal" x1="0" x2="1"><stop offset="0" stop-color="#8d969c"/><stop offset=".45" stop-color="#e9eef0"/><stop offset="1" stop-color="#6f787e"/></linearGradient>
    <linearGradient id="${id}-llama" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2f6bff"/><stop offset=".35" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff6a1a" stop-opacity=".2"/></linearGradient>
    <linearGradient id="${id}-hoja" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fd16a"/><stop offset="1" stop-color="#2f7d2a"/></linearGradient>
    <linearGradient id="${id}-seca" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e3c35a"/><stop offset="1" stop-color="#9c7a22"/></linearGradient>
    <linearGradient id="${id}-barro" x1="0" x2="1"><stop offset="0" stop-color="#b4552e"/><stop offset=".5" stop-color="#d9754a"/><stop offset="1" stop-color="#8f3f1f"/></linearGradient>
    <linearGradient id="${id}-ladrillo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e2d4"/><stop offset="1" stop-color="#c8bca6"/></linearGradient>
    <radialGradient id="${id}-sol"><stop offset="0" stop-color="#fff7c2"/><stop offset=".55" stop-color="#ffd84a"/><stop offset="1" stop-color="#ffb020" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}-luz"><stop offset="0" stop-color="#fffbe0"/><stop offset=".5" stop-color="#ffe680" stop-opacity=".8"/><stop offset="1" stop-color="#ffe680" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}-celula" cx=".4" cy=".35"><stop offset="0" stop-color="#fbe7f0"/><stop offset="1" stop-color="#e7a9c4"/></radialGradient>
    <radialGradient id="${id}-cel-v" cx=".4" cy=".35"><stop offset="0" stop-color="#e6f7d6"/><stop offset="1" stop-color="#a9d98a"/></radialGradient>
    <radialGradient id="${id}-nucleo" cx=".35" cy=".35"><stop offset="0" stop-color="#b98be0"/><stop offset="1" stop-color="#6a3c9a"/></radialGradient>
    <radialGradient id="${id}-piel" cx=".4" cy=".35"><stop offset="0" stop-color="#e9b48c"/><stop offset="1" stop-color="#a86b45"/></radialGradient>
    <filter id="${id}-sombra" x="-20%" y="-20%" width="140%" height="160%"><feGaussianBlur stdDeviation="2.2"/></filter>
  </defs>`;
  const g = (s, extra = '') => `<g ${extra}>${s}</g>`;
  const sombra = (x, y, w) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(w / 2)}" ry="${n(Math.max(2, w / 12))}" fill="#000" opacity=".28" filter="url(#${id}-sombra)"/>`;
  const L = (x1, y1, x2, y2, c = '#333', w = 1.2, extra = '') => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${c}" stroke-width="${w}" ${extra}/>`;
  const T = (x, y, s, c = '#1d2328', tam = 11, a = 'middle', peso = 600) => `<text x="${n(x)}" y="${n(y)}" fill="${c}" font-size="${tam}" font-weight="${peso}" style="text-anchor:${a};font-family:Jost,system-ui,sans-serif">${s}</text>`;
  const liq = k => LIQ[k] || LIQ.agua;
  const lg = (k, x1 = 0, y1 = 0, x2 = 0, y2 = 1) => { const [a, b] = liq(k); return `<linearGradient id="${id}-l-${k}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`; };
  const LDEFS = `<defs>${Object.keys(LIQ).map(k => lg(k)).join('')}</defs>`;

  const X = {
    LIQ: Object.keys(LIQ),
    // Marco de foto: fondo 'lab' (pared y mesa), 'campo', 'ciudad', 'papel', 'mesa', 'noche' o 'agua'. H = alto del dibujo.
    foto(cuerpo, H = 200, fondo = 'lab', yMesa = H - 34) {
      let f = '';
      if (fondo === 'lab' || fondo === 'mesa') {
        f = `<rect x="0" y="0" width="340" height="${H}" fill="url(#${id}-pared)"/>`;
        if (fondo === 'lab') for (let y = 18; y < yMesa - 10; y += 22) f += L(0, y, 340, y, '#ffffff', 0.6, 'opacity=".35"') + L(0, y + 1, 340, y + 1, '#8e9aa2', 0.5, 'opacity=".25"');
        f += `<rect x="0" y="${n(yMesa)}" width="340" height="${n(H - yMesa)}" fill="url(#${id}-mesa)"/>` + L(0, yMesa, 340, yMesa, '#c79a6a', 1.5);
        for (let k = 0; k < 6; k++) f += `<path d="M0 ${n(yMesa + 8 + k * 5)} Q170 ${n(yMesa + 5 + k * 6)} 340 ${n(yMesa + 9 + k * 5)}" stroke="#4a2c12" stroke-width=".5" fill="none" opacity=".35"/>`;
      } else if (fondo === 'campo') {
        f = `<rect width="340" height="${H}" fill="url(#${id}-cielo)"/><path d="M0 ${n(yMesa - 30)} Q60 ${n(yMesa - 70)} 130 ${n(yMesa - 40)} T260 ${n(yMesa - 50)} T340 ${n(yMesa - 34)} V${H} H0Z" fill="#8fae9a" opacity=".7"/>` +
          `<rect x="0" y="${n(yMesa)}" width="340" height="${n(H - yMesa)}" fill="url(#${id}-pasto)"/>`;
      } else if (fondo === 'ciudad') {
        f = `<rect width="340" height="${H}" fill="url(#${id}-cielo)"/>`;
        [[0, 60, 70], [52, 40, 100], [86, 54, 58], [150, 46, 90], [204, 70, 64], [262, 40, 110], [300, 50, 76]].forEach(([x, w, h]) => {
          f += `<rect x="${x}" y="${n(yMesa - h)}" width="${w}" height="${h}" fill="#8796a3"/>`;
          for (let yy = yMesa - h + 8; yy < yMesa - 8; yy += 12) for (let xx = x + 6; xx < x + w - 6; xx += 10) f += `<rect x="${xx}" y="${n(yy)}" width="5" height="6" fill="#d9e4ec" opacity=".75"/>`;
        });
        f += `<rect x="0" y="${n(yMesa)}" width="340" height="${n(H - yMesa)}" fill="#6f7479"/>` + L(0, yMesa + (H - yMesa) / 2, 340, yMesa + (H - yMesa) / 2, '#f2f2f2', 2, 'stroke-dasharray="14 10"');
      } else if (fondo === 'papel') {
        f = `<rect width="340" height="${H}" fill="#5b4a36"/>`;
      } else if (fondo === 'noche') {
        f = `<rect width="340" height="${H}" fill="#121a2b"/>` + [[30, 20], [90, 44], [150, 16], [220, 36], [290, 22], [318, 60], [60, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2" fill="#fff" opacity=".8"/>`).join('');
      } else if (fondo === 'agua') {
        f = `<rect width="340" height="${H}" fill="#2a6f97"/><rect width="340" height="${n(H * 0.25)}" fill="#5fa8d3" opacity=".6"/>`;
      }
      // En las lecciones vivas (Matemáticas y Ciencias, spec explicaciones-vivas) el fondo de foto se cambia por una superficie
      // lisa del tema con su línea de suelo: lo decide css/explora.css.
      const suelo = /^(lab|mesa|campo|ciudad)$/.test(fondo) ? L(16, yMesa, 324, yMesa, '#8a969c', 1.4, 'class="xlab-suelo"') : '';
      const plano = `<g class="xlab-plano xlab-p-${fondo}"><rect x="1" y="1" width="338" height="${H - 2}" rx="14" fill="none"/>${suelo}</g>`;
      return `<g class="xlab">${DEFS}${LDEFS}<clipPath id="${id}-marco-${H}"><rect x="1" y="1" width="338" height="${H - 2}" rx="10"/></clipPath>` +
        `<g clip-path="url(#${id}-marco-${H})"><g class="xlab-fondo">${f}</g>${plano}${cuerpo}</g><rect class="xlab-borde" x="1" y="1" width="338" height="${H - 2}" rx="10" fill="none" stroke="#000" stroke-opacity=".25"/></g>`;
    },
    // Placa con texto (rótulo sobre la foto).
    rot(x, y, s, tono = 'claro') {
      const w = Math.max(26, String(s).replace(/<[^>]+>/g, '').length * 6.4 + 14), osc = tono === 'oscuro';
      return `<rect x="${n(x - w / 2)}" y="${n(y - 12)}" width="${n(w)}" height="17" rx="8.5" fill="${osc ? '#1d2328' : '#ffffff'}" fill-opacity=".92" stroke="#000" stroke-opacity=".15"/>` + T(x, y + 1, s, osc ? '#ffffff' : '#1d2328', 11);
    },
    // Flecha sobre la foto.
    flecha(x1, y1, x2, y2, c = '#ffffff') {
      const a = Math.atan2(y2 - y1, x2 - x1), q = d => `${n(x2 - 9 * Math.cos(a + d))} ${n(y2 - 9 * Math.sin(a + d))}`;
      return L(x1, y1, x2, y2, '#000', 3.6, 'opacity=".35" stroke-linecap="round"') + L(x1, y1, x2, y2, c, 2, 'stroke-linecap="round"') + `<path d="M${q(0.45)} L${n(x2)} ${n(y2)} L${q(-0.45)}" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    },
    // Vaso de precipitado: base en (x, y), ancho w, alto h, nivel 0 a 1. o: { hielo, burbujas, marcas, solido (0 a 1, al fondo) }.
    vaso(x, y, w, h, nivel = 0.5, k = 'agua', o = {}) {
      const x0 = x - w / 2, top = y - h, ly = y - 3 - (h - 10) * Math.max(0, Math.min(1, nivel));
      let s = sombra(x, y + 1, w * 1.05);
      if (nivel > 0.01) s += `<path d="M${n(x0 + 3)} ${n(ly)} H${n(x0 + w - 3)} V${n(y - 4)} Q${n(x0 + w - 3)} ${n(y - 1)} ${n(x0 + w - 6)} ${n(y - 1)} H${n(x0 + 6)} Q${n(x0 + 3)} ${n(y - 1)} ${n(x0 + 3)} ${n(y - 4)}Z" fill="url(#${id}-l-${k})" opacity=".88"/>` +
        `<ellipse cx="${n(x)}" cy="${n(ly)}" rx="${n(w / 2 - 3)}" ry="2.4" fill="#ffffff" opacity=".45"/>`;
      if (o.solido) s += `<path d="M${n(x0 + 4)} ${n(y - 2)} Q${n(x)} ${n(y - 2 - 14 * o.solido)} ${n(x0 + w - 4)} ${n(y - 2)}Z" fill="#f4f1ea" stroke="#bdb6a6" stroke-width=".6"/>`;
      for (let i = 0; i < (o.hielo || 0); i++) s += X.hielo(x0 + 12 + (i % 3) * (w - 24) / 2, ly - 2 + Math.floor(i / 3) * 9, 13, (i * 23) % 30 - 15);
      for (let i = 0; i < (o.burbujas || 0); i++) s += `<circle cx="${n(x0 + 8 + ((i * 37) % (w - 16)))}" cy="${n(y - 8 - ((i * 53) % Math.max(4, y - ly - 10)))}" r="${1.4 + (i % 3) * 0.7}" fill="none" stroke="#ffffff" stroke-width=".9" opacity=".85"/>`;
      s += `<path d="M${n(x0 - 3)} ${n(top)} Q${n(x0)} ${n(top)} ${n(x0)} ${n(top + 4)} V${n(y - 4)} Q${n(x0)} ${n(y)} ${n(x0 + 4)} ${n(y)} H${n(x0 + w - 4)} Q${n(x0 + w)} ${n(y)} ${n(x0 + w)} ${n(y - 4)} V${n(top)}" fill="url(#${id}-vidrio)" stroke="#5d7684" stroke-width="1.3" stroke-opacity=".8"/>`;
      if (o.marcas !== false) for (let k = 1; k <= 4; k++) { const yy = y - 3 - (h - 10) * k / 5; s += L(x0 + w - 13, yy, x0 + w - 3, yy, '#ffffff', 1, 'opacity=".8"'); }
      s += L(x0 + 4, top + 8, x0 + 4, y - 8, '#ffffff', 2.2, 'opacity=".6" stroke-linecap="round"');
      return g(s);
    },
    // Tubo de ensayo vertical en (x, y = fondo), alto h.
    tubo(x, y, h = 70, nivel = 0.4, k = 'agua', o = {}) {
      const r = o.r || 8, top = y - h, ly = y - (h - r) * nivel;
      let s = '';
      if (nivel > 0.01) s += `<path d="M${n(x - r + 1.5)} ${n(ly)} V${n(y - r)} A${r - 1.5} ${r - 1.5} 0 0 0 ${n(x + r - 1.5)} ${n(y - r)} V${n(ly)}Z" fill="url(#${id}-l-${k})" opacity=".9"/>`;
      s += `<path d="M${n(x - r)} ${n(top)} V${n(y - r)} A${r} ${r} 0 0 0 ${n(x + r)} ${n(y - r)} V${n(top)}" fill="url(#${id}-vidrio)" stroke="#5d7684" stroke-width="1.2"/>` +
        `<rect x="${n(x - r - 2)}" y="${n(top - 3)}" width="${n(2 * r + 4)}" height="4" rx="2" fill="#dfe9ef" stroke="#5d7684" stroke-width=".8"/>` + L(x - r + 2.5, top + 6, x - r + 2.5, y - r - 2, '#fff', 1.6, 'opacity=".6"');
      for (let i = 0; i < (o.burbujas || 0); i++) s += `<circle cx="${n(x - 3 + (i * 5) % 7)}" cy="${n(y - 8 - i * 7)}" r="1.5" fill="none" stroke="#fff" stroke-width=".8"/>`;
      return g(s);
    },
    // Gradilla con tubos: lista de [nivel, líquido].
    gradilla(x, y, tubos) {
      const w = tubos.length * 26 + 16;
      let s = sombra(x, y + 1, w);
      tubos.forEach(([nv, k], i) => { s += X.tubo(x - w / 2 + 21 + i * 26, y - 6, 62, nv, k); });
      s += `<rect x="${n(x - w / 2)}" y="${n(y - 34)}" width="${n(w)}" height="7" rx="2" fill="#c9965f" stroke="#7a5229" stroke-width=".8"/><rect x="${n(x - w / 2)}" y="${n(y - 7)}" width="${n(w)}" height="7" rx="2" fill="#b07d48" stroke="#7a5229" stroke-width=".8"/>`;
      return g(s);
    },
    // Probeta graduada en (x, y = base).
    probeta(x, y, h = 120, nivel = 0.5, k = 'agua', et = '') {
      const w = 22, top = y - h, ly = y - 8 - (h - 16) * nivel;
      let s = sombra(x, y + 1, 40) + `<path d="M${n(x - 20)} ${n(y)} H${n(x + 20)} L${n(x + 14)} ${n(y - 6)} H${n(x - 14)}Z" fill="#dfe9ef" stroke="#5d7684"/>`;
      if (nivel > 0.01) s += `<path d="M${n(x - w / 2 + 2)} ${n(ly + 2)} Q${n(x)} ${n(ly + 5)} ${n(x + w / 2 - 2)} ${n(ly + 2)} V${n(y - 7)} H${n(x - w / 2 + 2)}Z" fill="url(#${id}-l-${k})" opacity=".9"/>`;
      s += `<rect x="${n(x - w / 2)}" y="${n(top)}" width="${w}" height="${n(h - 6)}" fill="url(#${id}-vidrio)" stroke="#5d7684" stroke-width="1.2"/>`;
      for (let i = 1; i < 10; i++) { const yy = y - 8 - (h - 16) * i / 10; s += L(x - w / 2, yy, x - w / 2 + (i % 5 ? 5 : 9), yy, '#33424b', 0.8); }
      if (et) s += X.rot(x + 34, ly + 4, et);
      return g(s);
    },
    // Erlenmeyer en (x, y = base), tamaño s (≈ 1).
    matraz(x, y, s = 1, nivel = 0.4, k = 'agua', o = {}) {
      const w = 70 * s, h = 86 * s, cu = 12 * s, top = y - h, hb = h * 0.62, ly = y - 3 - hb * nivel;
      const ancho = yy => (yy > y - hb ? cu / 2 + (w / 2 - cu / 2) * (1 - (y - yy) / hb) : cu / 2);
      let q = sombra(x, y + 1, w);
      if (nivel > 0.01) q += `<path d="M${n(x - ancho(ly) + 2)} ${n(ly)} H${n(x + ancho(ly) - 2)} L${n(x + w / 2 - 3)} ${n(y - 3)} H${n(x - w / 2 + 3)}Z" fill="url(#${id}-l-${k})" opacity=".88"/>`;
      for (let i = 0; i < (o.burbujas || 0); i++) q += `<circle cx="${n(x - w / 4 + (i * 13) % (w / 2))}" cy="${n(y - 6 - (i * 9) % Math.max(4, y - ly - 8))}" r="1.6" fill="none" stroke="#fff" stroke-width=".9"/>`;
      q += `<path d="M${n(x - cu / 2)} ${n(top)} V${n(y - hb)} L${n(x - w / 2)} ${n(y - 3)} Q${n(x - w / 2)} ${n(y)} ${n(x - w / 2 + 4)} ${n(y)} H${n(x + w / 2 - 4)} Q${n(x + w / 2)} ${n(y)} ${n(x + w / 2)} ${n(y - 3)} L${n(x + cu / 2)} ${n(y - hb)} V${n(top)}" fill="url(#${id}-vidrio)" stroke="#5d7684" stroke-width="1.3"/>` +
        `<rect x="${n(x - cu / 2 - 2)}" y="${n(top - 3)}" width="${n(cu + 4)}" height="4" rx="2" fill="#dfe9ef" stroke="#5d7684" stroke-width=".8"/>`;
      if (o.tapon) q += `<rect x="${n(x - cu / 2 - 1)}" y="${n(top - 10)}" width="${n(cu + 2)}" height="12" rx="2" fill="#7b4f2a"/>`;
      if (o.globo) q += `<path d="M${n(x - cu / 2)} ${n(top + 2)} C${n(x - 26 * o.globo - 6)} ${n(top - 40 * o.globo)} ${n(x + 26 * o.globo + 6)} ${n(top - 40 * o.globo)} ${n(x + cu / 2)} ${n(top + 2)}Z" fill="#e8434f" stroke="#a51f2a" stroke-width=".8"/>`;
      return g(q);
    },
    // Mechero con llama 0 a 1.
    mechero(x, y, llama = 1) {
      let s = sombra(x, y + 1, 46) + `<path d="M${n(x - 20)} ${n(y)} H${n(x + 20)} L${n(x + 14)} ${n(y - 8)} H${n(x - 14)}Z" fill="url(#${id}-metal)" stroke="#4d565c" stroke-width=".8"/>` +
        `<rect x="${n(x - 5)}" y="${n(y - 44)}" width="10" height="37" fill="url(#${id}-metal)" stroke="#4d565c" stroke-width=".8"/>`;
      if (llama > 0.01) s += `<path d="M${n(x)} ${n(y - 44 - 34 * llama)} C${n(x + 9)} ${n(y - 58)} ${n(x + 7)} ${n(y - 46)} ${n(x)} ${n(y - 44)} C${n(x - 7)} ${n(y - 46)} ${n(x - 9)} ${n(y - 58)} ${n(x)} ${n(y - 44 - 34 * llama)}Z" fill="url(#${id}-llama)"/>` +
        `<circle cx="${n(x)}" cy="${n(y - 56)}" r="${n(22 * llama)}" fill="url(#${id}-luz)" opacity=".5"/>`;
      return g(s);
    },
    // Soporte universal con aro a la altura ya (lo que se apoya va encima).
    soporte(x, y, h = 140, ya = 80) {
      return g(sombra(x + 20, y + 1, 70) + `<rect x="${n(x - 16)}" y="${n(y - 6)}" width="72" height="6" rx="2" fill="#3e464c"/>` + `<rect x="${n(x - 3)}" y="${n(y - h)}" width="5" height="${n(h - 6)}" fill="url(#${id}-metal)"/>` +
        L(x, y - ya, x + 36, y - ya, '#59626a', 3) + `<ellipse cx="${n(x + 52)}" cy="${n(y - ya)}" rx="18" ry="4" fill="none" stroke="#59626a" stroke-width="3"/>`);
    },
    // Termómetro vertical: valor 0 a 1 y texto de la lectura.
    termometro(x, y, h = 110, val = 0.5, et = '') {
      const top = y - h, ly = y - 12 - (h - 22) * val;
      let s = `<rect x="${n(x - 6)}" y="${n(top)}" width="12" height="${n(h - 8)}" rx="6" fill="#f6f8f9" stroke="#7d8b93"/>` + `<circle cx="${n(x)}" cy="${n(y - 6)}" r="9" fill="#d7263d" stroke="#8b1222"/>` +
        `<rect x="${n(x - 2.2)}" y="${n(ly)}" width="4.4" height="${n(y - 8 - ly)}" fill="#d7263d"/>`;
      for (let i = 1; i < 10; i++) { const yy = y - 12 - (h - 22) * i / 10; s += L(x + 6, yy, x + (i % 5 ? 9 : 12), yy, '#56646c', 0.8); }
      if (et) s += X.rot(x + 30, ly + 4, et);
      return g(s);
    },
    // Balanza digital con su pantalla.
    balanza(x, y, lectura = '0.0 g') {
      return g(sombra(x, y + 1, 104) + `<path d="M${n(x - 50)} ${n(y)} H${n(x + 50)} L${n(x + 44)} ${n(y - 22)} H${n(x - 44)}Z" fill="#e9edef" stroke="#7a868d"/>` +
        `<rect x="${n(x - 42)}" y="${n(y - 30)}" width="84" height="8" rx="2" fill="url(#${id}-metal)" stroke="#6b757b"/>` +
        `<rect x="${n(x - 26)}" y="${n(y - 18)}" width="52" height="13" rx="2" fill="#1f2b22"/>` + T(x, y - 8, lectura, '#9cff8a', 10, 'middle', 600));
    },
    // Cubo de hielo.
    hielo(x, y, s = 14, rot = 0) {
      return `<g transform="rotate(${rot} ${n(x)} ${n(y)})"><rect x="${n(x - s / 2)}" y="${n(y - s / 2)}" width="${n(s)}" height="${n(s)}" rx="3" fill="#eaf7ff" fill-opacity=".85" stroke="#9cc7de"/>` +
        L(x - s / 2 + 3, y - s / 2 + 3, x - s / 2 + s * 0.6, y - s / 2 + 3, '#ffffff', 1.4) + `</g>`;
    },
    // Planta en maceta: alto h, salud 0 (seca) a 1 (verde), o: { hojas, flor }.
    planta(x, y, h = 60, salud = 1, o = {}) {
      const hj = o.hojas ?? 6, col = salud > 0.5 ? `${id}-hoja` : `${id}-seca`, inc = (1 - salud) * 18;
      let s = sombra(x, y + 1, 50) + `<path d="M${n(x - 20)} ${n(y - 34)} H${n(x + 20)} L${n(x + 15)} ${n(y)} H${n(x - 15)}Z" fill="url(#${id}-barro)"/>` +
        `<rect x="${n(x - 23)}" y="${n(y - 38)}" width="46" height="7" rx="2" fill="#c4643a"/><ellipse cx="${n(x)}" cy="${n(y - 37)}" rx="19" ry="3" fill="#4a3120"/>`;
      const top = y - 38 - h;
      s += `<path d="M${n(x)} ${n(y - 37)} Q${n(x + 4 + inc / 2)} ${n((y - 37 + top) / 2)} ${n(x + inc)} ${n(top)}" stroke="#3d7a2c" stroke-width="3" fill="none"/>`;
      for (let i = 0; i < hj; i++) {
        const t = (i + 1) / (hj + 1), yy = y - 37 - h * t, xx = x + inc * t * t, lado = i % 2 ? 1 : -1, cai = (1 - salud) * 30;
        s += `<path d="M${n(xx)} ${n(yy)} q${n(lado * 12)} ${n(-10 + cai / 3)} ${n(lado * 24)} ${n(-2 + cai)} q${n(-lado * 12)} ${n(6)} ${n(-lado * 24)} ${n(2 - cai)}Z" fill="url(#${col})" stroke="#2a5a1e" stroke-width=".6"/>`;
      }
      if (o.flor) s += `<g>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="${n(x + inc + 7 * Math.cos(a * Math.PI / 180))}" cy="${n(top - 4 + 7 * Math.sin(a * Math.PI / 180))}" rx="6" ry="4" transform="rotate(${a} ${n(x + inc + 7 * Math.cos(a * Math.PI / 180))} ${n(top - 4 + 7 * Math.sin(a * Math.PI / 180))})" fill="#f5a3c7"/>`).join('')}<circle cx="${n(x + inc)}" cy="${n(top - 4)}" r="4" fill="#ffd23f"/></g>`;
      return g(s);
    },
    sol: (x, y, r = 22) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r * 2)}" fill="url(#${id}-sol)"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r * 0.7)}" fill="#ffe25a"/>`,
    // Lámpara de escritorio apuntando abajo; on 0 a 1.
    lampara(x, y, on = 1) {
      return g(`<rect x="${n(x - 18)}" y="${n(y - 5)}" width="36" height="5" rx="2" fill="#2f3539"/>` + L(x, y - 5, x - 10, y - 70, '#3b4247', 3) + L(x - 10, y - 70, x + 30, y - 96, '#3b4247', 3) +
        `<path d="M${n(x + 22)} ${n(y - 104)} L${n(x + 50)} ${n(y - 90)} L${n(x + 40)} ${n(y - 76)}Z" fill="#2f6f8f"/>` + (on > 0.01 ? `<path d="M${n(x + 45)} ${n(y - 83)} L${n(x + 95)} ${n(y)} L${n(x + 5)} ${n(y)}Z" fill="#fff3a8" opacity="${n(0.35 * on)}"/>` : ''));
    },
    // Resorte colgado de (x, y) con largo largo y una pesa abajo con su texto.
    resorte(x, y, largo = 60, pesa = '') {
      let d = `M${n(x)} ${n(y)} v6`, k = 10, paso = (largo - 12) / k;
      for (let i = 0; i < k; i++) d += ` l${i % 2 ? -9 : 9} ${n(paso / 2)} l${i % 2 ? 9 : -9} ${n(paso / 2)}`;
      d += ' v6';
      let s = `<rect x="${n(x - 40)}" y="${n(y - 8)}" width="80" height="8" fill="url(#${id}-metal)"/>` + `<path d="${d}" stroke="#6e7b83" stroke-width="2" fill="none"/>`;
      if (pesa) s += `<rect x="${n(x - 16)}" y="${n(y + largo)}" width="32" height="26" rx="3" fill="url(#${id}-metal)" stroke="#4d565c"/>` + T(x, y + largo + 17, pesa, '#1d2328', 10);
      return g(s);
    },
    // Imán de barra con N (rojo) y S (azul), ancho w, girado rot grados.
    iman(x, y, w = 90, rot = 0) {
      return `<g transform="rotate(${rot} ${n(x)} ${n(y)})">${sombra(x, y + 13, w)}<rect x="${n(x - w / 2)}" y="${n(y - 10)}" width="${n(w / 2)}" height="20" fill="#d63a3a"/><rect x="${n(x)}" y="${n(y - 10)}" width="${n(w / 2)}" height="20" fill="#3a5fd6"/>` +
        L(x - w / 2 + 2, y - 7, x + w / 2 - 2, y - 7, '#fff', 1.4, 'opacity=".45"') + T(x - w / 4, y + 4, 'N', '#fff', 12) + T(x + w / 4, y + 4, 'S', '#fff', 12) + `</g>`;
    },
    // Pila con + y −.
    pila(x, y, et = '1.5 V') {
      return g(sombra(x, y + 14, 60) + `<rect x="${n(x - 28)}" y="${n(y - 11)}" width="56" height="22" rx="4" fill="#2b2f33"/><rect x="${n(x + 6)}" y="${n(y - 11)}" width="22" height="22" rx="0" fill="#d9a400"/>` +
        `<rect x="${n(x + 28)}" y="${n(y - 4)}" width="5" height="8" fill="url(#${id}-metal)"/>` + L(x - 26, y - 8, x + 26, y - 8, '#fff', 1.2, 'opacity=".4"') + T(x - 10, y + 4, et, '#fff', 9) + T(x + 17, y + 4, '+', '#2b2f33', 12));
    },
    // Bombillo encendido de 0 a 1.
    bombillo(x, y, on = 1) {
      return g((on > 0.01 ? `<circle cx="${n(x)}" cy="${n(y)}" r="${n(36 * on)}" fill="url(#${id}-luz)"/>` : '') +
        `<path d="M${n(x - 9)} ${n(y + 12)} C${n(x - 22)} ${n(y)} ${n(x - 14)} ${n(y - 20)} ${n(x)} ${n(y - 20)} C${n(x + 14)} ${n(y - 20)} ${n(x + 22)} ${n(y)} ${n(x + 9)} ${n(y + 12)}Z" fill="${on > 0.3 ? '#fff6b8' : '#eef3f5'}" fill-opacity=".9" stroke="#8a969c"/>` +
        `<path d="M${n(x - 4)} ${n(y + 10)} L${n(x - 3)} ${n(y - 4)} L${n(x + 3)} ${n(y - 4)} L${n(x + 4)} ${n(y + 10)}" stroke="${on > 0.3 ? '#ff9b1a' : '#7d878c'}" stroke-width="1.2" fill="none"/>` +
        `<rect x="${n(x - 9)}" y="${n(y + 12)}" width="18" height="12" rx="2" fill="url(#${id}-metal)" stroke="#5b646a"/>`);
    },
    // Cable por una lista de puntos.
    cable: (pts, c = '#c0392b') => `<polyline points="${pts.map(q => q.map(n).join(',')).join(' ')}" stroke="#000" stroke-opacity=".3" stroke-width="4" fill="none" stroke-linejoin="round"/><polyline points="${pts.map(q => q.map(n).join(',')).join(' ')}" stroke="${c}" stroke-width="2.4" fill="none" stroke-linejoin="round"/>`,
    // Microscopio de perfil, tamaño s.
    microscopio(x, y, s = 1) {
      const P = (a, b) => `${n(x + a * s)} ${n(y + b * s)}`;
      return g(sombra(x, y + 1, 80 * s) + `<path d="M${P(-36, 0)} H${n(x + 36 * s)} L${P(30, -10)} H${n(x - 30 * s)}Z" fill="#2f3539"/>` +
        `<path d="M${P(14, -10)} C${P(30, -40)} ${P(30, -90)} ${P(8, -110)}" stroke="#3b4247" stroke-width="${n(12 * s)}" fill="none" stroke-linecap="round"/>` +
        `<rect x="${n(x - 26 * s)}" y="${n(y - 52 * s)}" width="${n(44 * s)}" height="${n(5 * s)}" fill="#4a5258"/>` +
        `<path d="M${P(-6, -112)} L${P(2, -66)} L${P(-10, -64)} L${P(-18, -110)}Z" fill="url(#${id}-metal)" stroke="#4d565c"/>` +
        `<rect x="${n(x - 22 * s)}" y="${n(y - 126 * s)}" width="${n(14 * s)}" height="${n(18 * s)}" rx="2" transform="rotate(-12 ${P(-15, -117).replace(' ', ' ')})" fill="#2f3539"/>` +
        `<circle cx="${n(x - 4 * s)}" cy="${n(y - 30 * s)}" r="${n(6 * s)}" fill="#fff3a8" stroke="#8a969c"/>`);
    },
    // Célula vista al microscopio: tipo 'animal' o 'vegetal'.
    celula(x, y, r = 50, tipo = 'animal') {
      let s = '';
      if (tipo === 'vegetal') {
        s += `<rect x="${n(x - r)}" y="${n(y - r * 0.8)}" width="${n(2 * r)}" height="${n(1.6 * r)}" rx="8" fill="url(#${id}-cel-v)" stroke="#4f8a2e" stroke-width="4"/>` +
          `<rect x="${n(x - r * 0.55)}" y="${n(y - r * 0.45)}" width="${n(r * 0.9)}" height="${n(r * 0.8)}" rx="14" fill="#d7efe9" opacity=".8"/>`;
        for (let i = 0; i < 7; i++) s += `<ellipse cx="${n(x - r * 0.8 + ((i * 41) % (r * 1.6)))}" cy="${n(y - r * 0.6 + ((i * 29) % (r * 1.2)))}" rx="7" ry="4" fill="#3e9b35" stroke="#256b20" stroke-width=".6"/>`;
        s += `<circle cx="${n(x + r * 0.55)}" cy="${n(y + r * 0.3)}" r="${n(r * 0.22)}" fill="url(#${id}-nucleo)"/>`;
      } else {
        s += `<path d="M${n(x - r)} ${n(y)} C${n(x - r)} ${n(y - r * 0.9)} ${n(x + r * 0.7)} ${n(y - r)} ${n(x + r)} ${n(y - r * 0.2)} C${n(x + r * 1.1)} ${n(y + r * 0.7)} ${n(x - r * 0.3)} ${n(y + r)} ${n(x - r)} ${n(y)}Z" fill="url(#${id}-celula)" stroke="#b5527d" stroke-width="1.6"/>`;
        for (let i = 0; i < 6; i++) s += `<ellipse cx="${n(x - r * 0.6 + ((i * 37) % (r * 1.3)))}" cy="${n(y - r * 0.4 + ((i * 23) % (r * 0.9)))}" rx="6" ry="3" fill="#f08a4b" opacity=".8"/>`;
        s += `<circle cx="${n(x + r * 0.05)}" cy="${n(y + r * 0.05)}" r="${n(r * 0.26)}" fill="url(#${id}-nucleo)"/>`;
      }
      return g(s);
    },
    // Lupa: aro en (x, y) de radio r, mango hacia abajo a la derecha.
    lupa(x, y, r = 26) {
      return g(L(x + r * 0.7, y + r * 0.7, x + r * 1.6, y + r * 1.6, '#3b2a1c', 7, 'stroke-linecap="round"') + `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="#dff3ff" fill-opacity=".35" stroke="#3b4247" stroke-width="4"/>` +
        `<path d="M${n(x - r * 0.6)} ${n(y - r * 0.2)} A${n(r * 0.7)} ${n(r * 0.7)} 0 0 1 ${n(x - r * 0.1)} ${n(y - r * 0.65)}" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/>`);
    },
    // Cronómetro con su texto.
    cronometro(x, y, r = 22, et = '00:10') {
      return g(sombra(x, y + r + 2, r * 2) + `<rect x="${n(x - 4)}" y="${n(y - r - 8)}" width="8" height="7" fill="#5b646a"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="url(#${id}-metal)" stroke="#4d565c" stroke-width="1.5"/>` +
        `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r - 5)}" fill="#f7f9fa"/>` + T(x, y + 4, et, '#1d2328', 10));
    },
    // Regla de madera: largo en px y marcas cada `cada` px.
    regla(x, y, largo = 200, cada = 20) {
      let s = `<rect x="${n(x)}" y="${n(y)}" width="${n(largo)}" height="16" rx="2" fill="#f0d08a" stroke="#a37a2c"/>`;
      for (let k = 0; k * cada <= largo; k++) s += L(x + k * cada, y, x + k * cada, y + (k % 5 ? 5 : 9), '#5a4214', 0.8);
      return g(s);
    },
    gota: (x, y, s = 10, k = 'agua') => `<path d="M${n(x)} ${n(y - s)} C${n(x + s * 0.8)} ${n(y)} ${n(x + s * 0.7)} ${n(y + s * 0.8)} ${n(x)} ${n(y + s * 0.8)} C${n(x - s * 0.7)} ${n(y + s * 0.8)} ${n(x - s * 0.8)} ${n(y)} ${n(x)} ${n(y - s)}Z" fill="url(#${id}-l-${k})" stroke="#2c6f99" stroke-width=".6"/>`,
    // Árbol de copa redonda.
    arbol(x, y, s = 1, salud = 1) {
      const c = salud > 0.5 ? ['#5c9e3c', '#3a7424'] : ['#c9a441', '#8a6d1f'];
      return g(sombra(x, y + 1, 50 * s) + `<path d="M${n(x - 4 * s)} ${n(y)} L${n(x - 3 * s)} ${n(y - 34 * s)} L${n(x + 3 * s)} ${n(y - 34 * s)} L${n(x + 4 * s)} ${n(y)}Z" fill="#6b4423"/>` +
        [[0, -52, 22], [-14, -40, 16], [14, -42, 17], [0, -36, 15]].map(([a, b, r], i) => `<circle cx="${n(x + a * s)}" cy="${n(y + b * s)}" r="${n(r * s)}" fill="${c[i % 2]}"/>`).join('') +
        `<circle cx="${n(x - 6 * s)}" cy="${n(y - 58 * s)}" r="${n(6 * s)}" fill="#fff" opacity=".15"/>`);
    },
    // Pez de lado, mirando a la derecha.
    pez(x, y, s = 1, c = '#f39c32') {
      return g(`<path d="M${n(x - 22 * s)} ${n(y)} C${n(x - 10 * s)} ${n(y - 14 * s)} ${n(x + 14 * s)} ${n(y - 12 * s)} ${n(x + 22 * s)} ${n(y)} C${n(x + 14 * s)} ${n(y + 12 * s)} ${n(x - 10 * s)} ${n(y + 14 * s)} ${n(x - 22 * s)} ${n(y)}Z" fill="${c}"/>` +
        `<path d="M${n(x - 20 * s)} ${n(y)} L${n(x - 32 * s)} ${n(y - 10 * s)} L${n(x - 30 * s)} ${n(y + 10 * s)}Z" fill="${c}"/><circle cx="${n(x + 13 * s)}" cy="${n(y - 3 * s)}" r="${n(2.2 * s)}" fill="#1d2328"/>` +
        `<path d="M${n(x - 4 * s)} ${n(y - 9 * s)} Q${n(x + 2 * s)} ${n(y)} ${n(x - 4 * s)} ${n(y + 9 * s)}" stroke="#fff" stroke-opacity=".4" fill="none"/>`);
    },
    // ---------------------------------------------------------------------------------------------------- sociales e inglés
    // Documento antiguo con renglones de texto (lista de cadenas cortas) y sello.
    documento(x, y, w = 150, h = 120, lineas = [], o = {}) {
      let s = sombra(x + w / 2, y + h + 2, w) + `<path d="M${n(x)} ${n(y + 4)} Q${n(x + w / 2)} ${n(y - 3)} ${n(x + w)} ${n(y + 2)} L${n(x + w - 2)} ${n(y + h)} Q${n(x + w / 2)} ${n(y + h + 4)} ${n(x + 2)} ${n(y + h - 2)}Z" fill="url(#${id}-papel)" stroke="#9c7b45" stroke-width=".8"/>`;
      if (o.titulo) s += T(x + w / 2, y + 20, o.titulo, '#3b2a12', 12, 'middle', 600);
      lineas.forEach((t, i) => { s += T(x + 12, y + (o.titulo ? 38 : 22) + i * 15, t, '#3b2a12', 10, 'start', 500); });
      if (o.sello) s += `<circle cx="${n(x + w - 26)}" cy="${n(y + h - 24)}" r="14" fill="#a3242a"/><circle cx="${n(x + w - 26)}" cy="${n(y + h - 24)}" r="9" fill="none" stroke="#e7a2a2" stroke-width="1"/>` + T(x + w - 26, y + h - 20, o.sello, '#f3d3d3', 8);
      if (o.fecha) s += T(x + 12, y + h - 10, o.fecha, '#6b4f22', 9, 'start', 500);
      return g(s);
    },
    // Hoja de periódico con titular y columnas.
    periodico(x, y, w = 150, h = 110, titular = '', o = {}) {
      let s = sombra(x + w / 2, y + h + 2, w) + `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="#f2f0ea" stroke="#9a978e"/>` +
        T(x + w / 2, y + 14, o.nombre || 'EL DIARIO', '#1d2328', 11, 'middle', 600) + L(x + 6, y + 19, x + w - 6, y + 19, '#1d2328', 1.2) + T(x + 8, y + 34, titular, '#1d2328', 11, 'start', 600);
      const cols = 3, cw = (w - 16 - (cols - 1) * 6) / cols;
      for (let c = 0; c < cols; c++) for (let r = 0; r < Math.floor((h - 50) / 7); r++) s += L(x + 8 + c * (cw + 6), y + 46 + r * 7, x + 8 + c * (cw + 6) + cw * (r % 4 === 3 ? 0.6 : 1), y + 46 + r * 7, '#8d8a82', 1.6);
      if (o.foto) s += `<rect x="${n(x + 8)}" y="${n(y + 44)}" width="${n(cw)}" height="30" fill="#b8c3c9"/>`;
      return g(s);
    },
    // Urna de votación con un voto entrando (entra 0 a 1).
    urna(x, y, s = 1, entra = 0.5) {
      const w = 70 * s, h = 60 * s;
      return g(sombra(x, y + 1, w * 1.1) + `<rect x="${n(x - w / 2)}" y="${n(y - h)}" width="${n(w)}" height="${n(h)}" rx="3" fill="#e9f1f7" fill-opacity=".75" stroke="#6d8696" stroke-width="1.4"/>` +
        `<rect x="${n(x - w / 2 - 3)}" y="${n(y - h - 6)}" width="${n(w + 6)}" height="7" rx="2" fill="#3f5d73"/><rect x="${n(x - 14 * s)}" y="${n(y - h - 4)}" width="${n(28 * s)}" height="3" fill="#0e1b24"/>` +
        `<rect x="${n(x - 11 * s)}" y="${n(y - h - 4 - 26 * s * (1 - entra))}" width="${n(22 * s)}" height="${n(28 * s)}" fill="#fffdf6" stroke="#9a978e" transform="rotate(-4 ${n(x)} ${n(y - h)})"/>` +
        T(x, y - h / 2 + 4, 'VOTO', '#3f5d73', 11) + `<rect x="${n(x - w / 2 + 4)}" y="${n(y - h + 3)}" width="5" height="${n(h - 8)}" fill="#fff" opacity=".5"/>`);
    },
    // Edificio: 'capitolio', 'fabrica', 'casa', 'colegio', 'hospital'. Base en (x, y), ancho w.
    edificio(x, y, w = 110, tipo = 'casa', o = {}) {
      let s = sombra(x, y + 1, w * 1.05);
      if (tipo === 'capitolio') {
        const h = w * 0.55;
        s += `<rect x="${n(x - w / 2)}" y="${n(y - 8)}" width="${n(w)}" height="8" fill="#cfc6b4"/><rect x="${n(x - w / 2 + 6)}" y="${n(y - h)}" width="${n(w - 12)}" height="${n(h - 8)}" fill="url(#${id}-ladrillo)"/>`;
        for (let k = 0; k < 8; k++) s += `<rect x="${n(x - w / 2 + 12 + k * (w - 30) / 7)}" y="${n(y - h + 8)}" width="6" height="${n(h - 18)}" fill="#f7f3ea" stroke="#b5ab96" stroke-width=".6"/>`;
        s += `<path d="M${n(x - w / 2)} ${n(y - h)} L${n(x)} ${n(y - h - w * 0.2)} L${n(x + w / 2)} ${n(y - h)}Z" fill="#e3dccd" stroke="#b5ab96"/>`;
        if (o.bandera !== false) s += L(x, y - h - w * 0.2, x, y - h - w * 0.2 - 26, '#555', 1.4) + `<rect x="${n(x)}" y="${n(y - h - w * 0.2 - 26)}" width="18" height="5" fill="#fcd116"/><rect x="${n(x)}" y="${n(y - h - w * 0.2 - 21)}" width="18" height="2.5" fill="#003893"/><rect x="${n(x)}" y="${n(y - h - w * 0.2 - 18.5)}" width="18" height="2.5" fill="#ce1126"/>`;
      } else if (tipo === 'fabrica') {
        const h = w * 0.4;
        s += `<rect x="${n(x - w / 2)}" y="${n(y - h)}" width="${n(w)}" height="${n(h)}" fill="#9a6b52"/>` + [0, 1, 2].map(k => `<path d="M${n(x - w / 2 + k * w / 3)} ${n(y - h)} l${n(w / 3)} ${n(-h * 0.4)} v${n(h * 0.4)}Z" fill="#7d533e"/>`).join('') +
          `<rect x="${n(x + w / 2 - 24)}" y="${n(y - h - 50)}" width="14" height="50" fill="#8a5c45"/>`;
        for (let k = 0; k < 4; k++) s += `<rect x="${n(x - w / 2 + 10 + k * (w - 20) / 4)}" y="${n(y - h / 2)}" width="12" height="10" fill="#e8d9a8"/>`;
        if (o.humo !== 0) for (let k = 0; k < 4; k++) s += `<circle cx="${n(x + w / 2 - 17 + k * 9)}" cy="${n(y - h - 58 - k * 12)}" r="${8 + k * 3}" fill="#7d7f82" opacity="${n((o.humo ?? 1) * (0.55 - k * 0.1))}"/>`;
      } else if (tipo === 'colegio' || tipo === 'hospital') {
        const h = w * 0.5;
        s += `<rect x="${n(x - w / 2)}" y="${n(y - h)}" width="${n(w)}" height="${n(h)}" fill="${tipo === 'hospital' ? '#eef3f6' : '#f0d9a8'}" stroke="#9aa3a8"/>`;
        for (let r = 0; r < 2; r++) for (let k = 0; k < 5; k++) s += `<rect x="${n(x - w / 2 + 8 + k * (w - 16) / 5)}" y="${n(y - h + 8 + r * h * 0.42)}" width="${n((w - 16) / 5 - 6)}" height="${n(h * 0.28)}" fill="#a9c7da"/>`;
        s += tipo === 'hospital' ? `<rect x="${n(x - 4)}" y="${n(y - h - 22)}" width="8" height="20" fill="#d7263d"/><rect x="${n(x - 10)}" y="${n(y - h - 16)}" width="20" height="8" fill="#d7263d"/>` : `<path d="M${n(x - w / 2 - 4)} ${n(y - h)} L${n(x)} ${n(y - h - 20)} L${n(x + w / 2 + 4)} ${n(y - h)}Z" fill="#b24a30"/>`;
      } else {
        const h = w * 0.5;
        s += `<rect x="${n(x - w / 2)}" y="${n(y - h)}" width="${n(w)}" height="${n(h)}" fill="#f2e6cf" stroke="#b3a27f"/><path d="M${n(x - w / 2 - 6)} ${n(y - h)} L${n(x)} ${n(y - h - w * 0.32)} L${n(x + w / 2 + 6)} ${n(y - h)}Z" fill="#b5492b"/>` +
          `<rect x="${n(x - 9)}" y="${n(y - h * 0.55)}" width="18" height="${n(h * 0.55)}" fill="#7a4b26"/><rect x="${n(x - w / 2 + 10)}" y="${n(y - h * 0.7)}" width="18" height="14" fill="#a9c7da"/><rect x="${n(x + w / 2 - 28)}" y="${n(y - h * 0.7)}" width="18" height="14" fill="#a9c7da"/>`;
      }
      return g(s);
    },
    // Persona de pie, tamaño s, color de la ropa, o: { cartel: 'texto' }.
    persona(x, y, s = 1, ropa = '#3f6fb5', o = {}) {
      const P = (a, b) => `${n(x + a * s)} ${n(y + b * s)}`;
      let q = sombra(x, y + 1, 26 * s) + `<path d="M${P(-5, 0)} L${P(-4, -26)} L${P(4, -26)} L${P(5, 0)}" stroke="#2b3440" stroke-width="${n(5 * s)}" fill="none"/>` +
        `<path d="M${P(-10, -24)} Q${P(-11, -50)} ${P(0, -52)} Q${P(11, -50)} ${P(10, -24)}Z" fill="${ropa}"/>` +
        `<circle cx="${n(x)}" cy="${n(y - 60 * s)}" r="${n(8 * s)}" fill="url(#${id}-piel)"/><path d="M${P(-8, -62)} Q${P(0, -73)} ${P(8, -62)}" fill="#2a1c12"/>`;
      if (o.cartel) q += L(x + 12 * s, y - 30 * s, x + 12 * s, y - 86 * s, '#6b4423', 2) + `<rect x="${n(x + 12 * s - 26)}" y="${n(y - 108 * s)}" width="52" height="24" rx="2" fill="#fffdf6" stroke="#9a978e"/>` + T(x + 12 * s, y - 92 * s, o.cartel, '#1d2328', 9);
      return g(q);
    },
    // Moneda y billete.
    moneda: (x, y, r = 14, et = '$') => g(`<circle cx="${n(x)}" cy="${n(y + 2)}" r="${n(r)}" fill="#8a6d1f"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="#e2b93b" stroke="#9c7a22"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r - 4)}" fill="none" stroke="#b8901f"/>` + T(x, y + 4, et, '#6b4f12', 10)),
    billete: (x, y, w = 90, et = '$ 50 000') => g(sombra(x + w / 2, y + w * 0.45 + 2, w) + `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(w * 0.45)}" rx="3" fill="#bfe0c8" stroke="#4d8a5c"/><circle cx="${n(x + w * 0.25)}" cy="${n(y + w * 0.22)}" r="${n(w * 0.13)}" fill="#8cc29c"/>` + T(x + w * 0.66, y + w * 0.28, et, '#24543a', 10)),
    // Río sinuoso de izquierda a derecha a la altura y.
    rio: (y, ancho = 16) => `<path d="M0 ${n(y)} C90 ${n(y - 20)} 150 ${n(y + 24)} 230 ${n(y)} S320 ${n(y - 10)} 340 ${n(y + 4)}" stroke="#4f97c9" stroke-width="${ancho}" fill="none"/><path d="M0 ${n(y - 3)} C90 ${n(y - 23)} 150 ${n(y + 21)} 230 ${n(y - 3)}" stroke="#bfe3f7" stroke-width="1.4" fill="none" opacity=".7"/>`,
    // Aviso realista (para Inglés): tipo 'metal' (gris con tornillos), 'verde', 'peligro' (amarillo), 'papel' (nota pegada), 'rojo'.
    aviso(x, y, w = 170, h = 80, lineas = [], tipo = 'metal', o = {}) {
      const C = { metal: ['#e9eef0', '#56646c', '#1d2328'], verde: ['#1f7a4a', '#0f4d2d', '#ffffff'], peligro: ['#ffd23f', '#1d2328', '#1d2328'], papel: ['#fff7b8', '#c9b85a', '#2b2b2b'], rojo: ['#c62828', '#7f1515', '#ffffff'], azul: ['#1f5fae', '#0f3a6e', '#ffffff'] }[tipo] || ['#e9eef0', '#56646c', '#1d2328'];
      let s = '';
      if (o.poste) s += `<rect x="${n(x + w / 2 - 4)}" y="${n(y + h)}" width="8" height="${n(o.poste)}" fill="url(#${id}-metal)"/>`;
      s += sombra(x + w / 2, y + h + 3, w) + (tipo === 'papel' ? `<path d="M${n(x)} ${n(y)} H${n(x + w)} V${n(y + h - 8)} L${n(x + w - 10)} ${n(y + h)} H${n(x)}Z" fill="${C[0]}" stroke="${C[1]}"/><rect x="${n(x + w / 2 - 18)}" y="${n(y - 6)}" width="36" height="11" fill="#e9eef0" fill-opacity=".7"/>`
        : `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="6" fill="${C[0]}" stroke="${C[1]}" stroke-width="2"/><rect x="${n(x + 5)}" y="${n(y + 5)}" width="${n(w - 10)}" height="${n(h - 10)}" rx="4" fill="none" stroke="${C[2]}" stroke-opacity=".5"/>`);
      if (tipo === 'peligro') s += `<path d="M${n(x + 22)} ${n(y + 14)} L${n(x + 36)} ${n(y + 38)} H${n(x + 8)}Z" fill="#1d2328"/>` + T(x + 22, y + 35, '!', '#ffd23f', 14);
      if (tipo === 'metal' || tipo === 'verde' || tipo === 'azul' || tipo === 'rojo') [[8, 8], [w - 8, 8], [8, h - 8], [w - 8, h - 8]].forEach(([a, b]) => { s += `<circle cx="${n(x + a)}" cy="${n(y + b)}" r="2" fill="url(#${id}-metal)" stroke="#555" stroke-width=".4"/>`; });
      const x0 = tipo === 'peligro' ? x + 44 + (w - 44) / 2 : x + w / 2, dy = h / (lineas.length + 1);
      lineas.forEach((t, i) => { s += T(x0, y + dy * (i + 1) + 4, t, C[2], i === 0 ? 12 : 10, 'middle', i === 0 ? 600 : 500); });
      return g(s);
    },
  };
  return X;
})();
;
//#archivo js/explora-bio.js
// Ilustraciones naturalistas de seres vivos para las explicaciones de biología (pedido del 2026-12-03: «lo más reales posibles»).
//   BIO.<nombre>(opciones)            el dibujo, centrado en (0, 0), mirando a la derecha, en una caja de unos 44 × 34
//   BIO.en(x, y, s, nombre, opciones) el mismo dibujo puesto en (x, y) a escala s
// Son cadenas de SVG hechas por código: anatomía reconocible, colores naturales (los únicos colores escritos son los de este
// archivo), volumen con degradados, luz de arriba a la izquierda, ojo con brillo y sombra de contacto. Cada figura va en un
// <g class="xlab" data-bio> (el boceto a mano y el robot de la gama no la tocan; el motor VIVA la hace entrar entera) y trae sus propios degradados, con ids estables
// `bio-…` que dependen solo del color: si dos figuras repiten uno, es el mismo. Las variantes de color son un parámetro
// (`BIO.pez('rojo')`, `BIO.flor({ v: 'rosada', tallo: 19 })`), nunca una clase. Sin texto. Va después de explora-lab.js.
const BIO = (() => {
  const n = x => Math.round(x * 100) / 100;
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const hex = c => `#${c.map(x => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join('')}`;
  const mez = (a, b, t) => { const p = rgb(a), q = rgb(b); return hex(p.map((x, i) => x + (q[i] - x) * t)); };
  const claro = (c, t = 0.35) => mez(c, '#ffffff', t), oscuro = (c, t = 0.35) => mez(c, '#14110f', t);
  const op = o => (typeof o === 'string' ? { v: o } : o || {});
  // Gira los pares «x y» de un trazado escrito con órdenes absolutas (M, L, C, Q): así la luz no gira con la pieza.
  const giro = (d, g) => { const a = g * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${n(x * c - y * s)} ${n(+x * s + y * c)}`); };

  // ------------------------------------------------------------------------------------------------------ piezas
  const P = (d, fill, o = 1, extra = '') => `<path d="${d}" fill="${fill}"${o < 1 ? ` opacity="${o}"` : ''} ${extra}/>`;
  const L = (d, c, w = 0.6, o = 1, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o}"` : ''} ${extra}/>`;
  // Óvalo como trazado (con giro g en grados): las figuras no usan <circle> ni <ellipse>, solo trazados en su propio sistema.
  const ov = (x, y, rx, ry = rx, g = 0) => { const a = g * Math.PI / 180, dx = rx * Math.cos(a), dy = rx * Math.sin(a), r = `A${n(rx)} ${n(ry)} ${g} 1 0 `; return `M${n(x - dx)} ${n(y - dy)}${r}${n(x + dx)} ${n(y + dy)}${r}${n(x - dx)} ${n(y - dy)}Z`; };
  const C = (x, y, r, fill, o = 1) => P(ov(x, y, r), fill, o);
  const EL = (x, y, rx, ry, fill, o = 1, g = 0) => P(ov(x, y, rx, ry, g), fill, o);
  const sombra = (x, y, rx) => P(ov(x, y, rx, Math.max(1.2, rx * 0.13)), '#05070a', 0.22);
  // Ojo: iris (si lo hay), pupila y el brillo arriba a la izquierda.
  const ojo = (x, y, r, iris, aro) => (aro ? C(x, y, r * 1.3, aro) : '')
    + (iris ? P(ov(x, y, r), iris, 1, `stroke="#1a1410" stroke-width="${n(r * 0.2)}"`) + C(x + r * 0.08, y, r * 0.55, '#14110f') : C(x, y, r, '#17130f'))
    + C(x - r * 0.32, y - r * 0.34, r * 0.32, '#ffffff');
  // Hoja puntiaguda de la base a la punta, con media anchura w.
  const hojaD = (x0, y0, x1, y1, w) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), px = -dy / l * w, py = dx / l * w, mx = x0 + dx * 0.45, my = y0 + dy * 0.45;
    return `M${n(x0)} ${n(y0)}Q${n(mx + px)} ${n(my + py)} ${n(x1)} ${n(y1)}Q${n(mx - px)} ${n(my - py)} ${n(x0)} ${n(y0)}Z`;
  };

  // Una figura: `dib(F)` devuelve el SVG; F reparte los degradados que se usen y los declara una sola vez.
  function fig(dib) {
    const defs = {};
    const F = {
      // Volumen: del tono claro (arriba a la izquierda) al oscuro.
      v(c) { const id = `bio-v-${c.slice(1)}`; defs[id] = `<radialGradient id="${id}" cx=".34" cy=".26" r=".82"><stop offset="0" stop-color="${claro(c, 0.42)}"/><stop offset=".48" stop-color="${c}"/><stop offset="1" stop-color="${oscuro(c, 0.4)}"/></radialGradient>`; return `url(#${id})`; },
      // De arriba abajo (lomo y vientre).
      d(a, b) { const id = `bio-d-${a.slice(1)}-${b.slice(1)}`; defs[id] = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".45" stop-color="${mez(a, b, 0.3)}"/><stop offset="1" stop-color="${b}"/></linearGradient>`; return `url(#${id})`; },
      // Resplandor que se apaga hacia afuera.
      luz(c) { const id = `bio-l-${c.slice(1)}`; defs[id] = `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity=".85"/><stop offset=".55" stop-color="${c}" stop-opacity=".35"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`; return `url(#${id})`; },
      // Forma con volumen y su borde fino (un tono más oscuro del mismo color).
      S: (d, c, w = 0.7, fill) => `<path d="${d}" fill="${fill || F.v(c)}" stroke="${oscuro(c, 0.58)}" stroke-width="${w}" stroke-linejoin="round"/>`,
      E: (x, y, rx, ry, c, g = 0, w = 0.7) => F.S(ov(x, y, rx, ry, g), c, w),
      // Tubo: un trazo grueso con su borde (cuellos, tallos, culebras).
      T: (d, w, c, extra = '') => L(d, oscuro(c, 0.58), w + 1.3, 1, extra) + L(d, c, w, 1, extra) + L(d, claro(c, 0.45), w * 0.3, 0.55, `transform="translate(${n(-w * 0.12)} ${n(-w * 0.2)})" ${extra}`),
    };
    const s = dib(F), ids = Object.keys(defs);
    return `<g class="xlab" data-bio="">${ids.length ? `<defs>${ids.map(k => defs[k]).join('')}</defs>` : ''}${s}</g>`;
  }
  // Pata corta de un cuadrúpedo, de y0 a y1, con su casco o su pie.
  const pata = (F, x, y0, y1, w, c, pie) => F.S(`M${n(x - w * 1.15)} ${y0}Q${n(x - w * 0.6)} ${n((y0 + y1) / 2)} ${n(x - w * 0.8)} ${n(y1 - 1)}Q${n(x)} ${n(y1 + 0.6)} ${n(x + w * 0.9)} ${n(y1 - 1)}Q${n(x + w * 0.6)} ${n((y0 + y1) / 2)} ${n(x + w * 1.15)} ${y0}Z`, c, 0.6)
    + (pie ? P(`M${n(x - w * 0.75)} ${n(y1 - 2.2)}L${n(x - w * 0.8)} ${n(y1 - 1)}Q${n(x)} ${n(y1 + 0.6)} ${n(x + w * 0.9)} ${n(y1 - 1)}L${n(x + w * 0.85)} ${n(y1 - 2.2)}Z`, pie) : '');

  const PEZ = { azul: '#3f8fd2', gris: '#7f8d99', rojo: '#d9512f', dorado: '#d6a23a', verde: '#5f9e56', plata: '#9fb4c4' };
  const RAPAZ = { gris: '#7c838c', dorado: '#b98a4c', pardo: '#7d5a3c' };
  const FLOR = { roja: '#d42f3c', rosada: '#f191b4', blanca: '#f7f4ec', amarilla: '#f2c12e', morada: '#9463c4' };
  const TOMATE = { rojo: '#d8362b', amarillo: '#f0b72c', verde: '#8fb043' };
  const SALTA = { verde: '#62ab3c', pardo: '#b08a50', grillo: '#7d5c38' };
  const CONCHA = { dorado: '#dba93f', rojizo: '#c9603c', morado: '#916a96', verde: '#93a24c', pardo: '#a57a4e' };
  const LIEBRE = { blanca: '#f2f0ea', parda: '#a8845a' };
  const HOJA = { verde: '#4f9e3c', seca: '#b98d3c' };

  const X = {
    // ---------------------------------------------------------------------------------------------------- plantas y hongos
    pasto: () => fig(F => {
      const V = ['#3f8a34', '#62b041', '#4a9a38', '#77bf4c', '#3f8a34', '#62b041', '#4a9a38'];
      const br = [[-13, -19.5, -8, 2], [-8.5, -11.5, -15, 2.3], [-4, -5, -11, 1.9], [0, 1.2, -18, 2.5], [4.5, 9, -13, 2.1], [9, 15, -10, 2.3], [13, 20.5, -4.5, 1.9]];
      return sombra(0.5, 12.6, 19) + br.map(([x0, x1, y1, w], i) => F.S(`M${n(x0 - w)} 12Q${n(x0 - w * 0.9)} ${n((y1 + 12) * 0.3)} ${x1} ${y1}Q${n(x0 + w * 1.3)} ${n((y1 + 12) * 0.42)} ${n(x0 + w)} 12Z`, V[i], 0.5)).join('')
        + L('M-12.5 11C-13 6 -15 -1 -18 -6M0.3 11C0.8 2 1 -8 1.1 -15M9.6 11C10.5 5 12.5 -3 14.2 -8', '#b9e08a', 0.4, 0.6)
        + P('M-18 12.2Q0 9.8 19.5 12.2Q0 14 -18 12.2Z', '#6b4a2b', 0.9);
    }),
    mata: () => fig(F => {
      const hj = (x0, y0, x1, y1, w, c) => F.S(hojaD(x0, y0, x1, y1, w), c, 0.6) + L(`M${x0} ${y0}L${n(x0 + (x1 - x0) * 0.86)} ${n(y0 + (y1 - y0) * 0.86)}`, claro(c, 0.55), 0.45, 0.8);
      return F.T('M0 14Q-1.2 2 0 -12', 1.5, '#4c8a34') + hj(0, 8, 12.5, 2.5, 3.3, '#4a9638') + hj(0, 5, -16, -6.5, 4.8, '#55a53e') + hj(0, 0, 16, -11.5, 4.8, '#4a9638')
        + hj(0, -8, -8.5, -20.5, 3.8, '#62b446') + hj(0, -11.5, 6.5, -20, 3, '#6dbd4c');
    }),
    alga: () => fig(F => {
      const fr = (d, m, c) => F.S(d, c, 0.55) + L(m, claro(c, 0.5), 0.45, 0.7);
      return fr('M-10.5 13C-16.5 6 -13.5 0 -11.5 -4C-9.5 -8 -11.5 -12 -9 -17C-5.5 -12 -5 -8 -6.5 -4C-8 0 -11 6 -6 13Z', 'M-8.4 12C-12.6 5 -10.4 0 -9 -4C-7.6 -8 -9 -12 -9 -15', '#5f8f3c')
        + fr('M6 13C2 7 6 3 7.5 -1C9 -5 7 -9 8.5 -13.5C12.4 -9 12.8 -5 11.6 -1C10.4 3 7.4 7 10.8 13Z', 'M8.4 12C5.4 7 8.6 3 9.6 -1C10.6 -5 9 -9 8.8 -12', '#7c9a34')
        + fr('M-2.6 13C3 6 -2 0 -1.6 -5C-1.2 -10 -1.2 -14 1 -19C4.2 -14 3.4 -10 2.8 -5C2.2 0 7.4 6 2.6 13Z', 'M0 12C4.6 6 0.4 0 0.6 -5C0.8 -10 0.6 -14 1 -17', '#4f8a48')
        + C(-13.5, -9, 1.1, '#cfe9f6', 0.7) + C(5, -15, 0.8, '#cfe9f6', 0.7) + P('M-12 13.2Q0 11.4 12 13.2Q0 14.6 -12 13.2Z', '#7a6a4a', 0.85);
    }),
    arbol: () => fig(F => sombra(0, 16.3, 12)
      + F.S('M-5.5 16.2C-3.2 11 -2.6 6 -2.6 -1L2.6 -1C2.6 6 3.2 11 5.5 16.2Q0 14.6 -5.5 16.2Z', '#7b5330', 0.6) + L('M-0.8 14L-0.6 3M1.2 12L1 4', '#4d321c', 0.35, 0.6)
      + F.S('M-11 3C-19.5 4 -22.5 -4 -17.5 -8.5C-20.5 -15.5 -13 -21.5 -7 -19.5C-4 -25.5 6 -25.5 9 -19.5C16 -21.5 21.5 -14.5 18 -8.5C22.5 -3 18 4.2 11 3C7 6 -6 6 -11 3Z', '#4b9839', 0.6)
      + C(9.5, -3.5, 5.6, '#2c6a28', 0.4) + C(0.5, 0.2, 4.4, '#2c6a28', 0.38) + C(13.5, -11, 3.4, '#2c6a28', 0.32) + C(-9, -2.5, 3.6, '#2c6a28', 0.25)
      + C(-7.5, -13, 5.2, '#86c95e', 0.5) + C(3, -17.5, 4.2, '#86c95e', 0.45) + C(-13.5, -6.5, 3.2, '#86c95e', 0.4) + C(8.5, -11.5, 3, '#86c95e', 0.3)),
    hoja: o => fig(F => {
      const c = HOJA[op(o).v] || HOJA.verde, nv = claro(c, 0.55);
      return L('M-24.5 0.6L-20 0', oscuro(c, 0.3), 1.5) + F.S('M-21 0C-14 -11.5 6 -14 23.5 -1C8 13.5 -13 11.5 -21 0Z', c)
        + P('M-20 -0.4C-13 -10.5 6 -12.8 22 -1.4C8 -3.6 -8 -2.6 -20 -0.4Z', claro(c, 0.35), 0.4)
        + L('M-21 0Q0 -2.6 23 -1', nv, 0.75) + L('M-13 -0.7L-8 -6.6M-5 -1.4L1 -8.8M3 -1.8L9 -8.2M11 -1.7L15.5 -5.6M-12 -0.3L-7 5.6M-4 -1L2 7.2M4 -1.4L10 6.6M12 -1.3L16 3.6', nv, 0.4, 0.85);
    }),
    // Flor de cinco pétalos; `tallo` es su largo (0: sin tallo). El centro de la flor queda en (0, 0).
    flor: o => fig(F => {
      const q = op(o), c = FLOR[q.v] || FLOR.roja, t = q.tallo || 0, pet = 'M0 -0.8C-5.6 -3.4 -6.2 -10 0 -12.6C6.2 -10 5.6 -3.4 0 -0.8Z';
      return (t ? F.T(`M0 6Q-1.6 ${n(6 + t / 2)} 0 ${n(8 + t)}`, 1.5, '#4c8a34') + F.S(hojaD(0, 8 + t * 0.62, 9.5, 8 + t * 0.3, 2.8), '#55a53e', 0.5) + F.S(hojaD(-0.4, 8 + t * 0.8, -8, 8 + t * 0.55, 2.4), '#4a9638', 0.5) : '')
        + [144, 216, 72, 288, 0].map(g => F.S(giro(pet, g), c, 0.55) + L(giro('M0 -3.4L0 -9.4M-1.6 -4.4L-2.6 -8.4M1.6 -4.4L2.6 -8.4', g), oscuro(c, 0.3), 0.3, 0.45)).join('')
        + F.S(ov(0, 0, 3.5), '#f0b429', 0.5) + [0, 60, 120, 180, 240, 300].map(g => C(1.9 * Math.cos(g * Math.PI / 180), 1.9 * Math.sin(g * Math.PI / 180), 0.55, '#a2620c')).join('') + C(-0.9, -1, 0.7, '#fff3c0', 0.8);
    }),
    tomate: o => fig(F => {
      const c = TOMATE[op(o).v] || TOMATE.rojo;
      return sombra(0, 11.4, 10) + F.S('M0 -10.5C7 -11.6 12.6 -6.5 12.6 0C12.6 7 7 11.2 0 11.2C-7 11.2 -12.6 7 -12.6 0C-12.6 -6.5 -7 -11.6 0 -10.5Z', c)
        + L('M-3.2 -9.6Q-8.4 0 -4.2 10.2M3.6 -9.6Q8.6 0 4.6 10.2', oscuro(c, 0.3), 0.45, 0.35) + EL(-5.4, -4.6, 2.8, 1.5, '#ffffff', 0.6, -36) + C(-7.6, -1, 0.7, '#ffffff', 0.5)
        + F.S('M0 -9.9L-2 -12.6L-1 -9.6L-6.6 -10.6L-2.2 -8L-5.2 -5.4L-0.5 -7.6L1.5 -4.4L1.8 -7.8L6.6 -7L2.8 -9.3L6 -12.2L1.2 -10Z', '#43903a', 0.45) + L('M0.2 -9.4Q0.6 -12.6 2.8 -13.8', '#2f6e2a', 1.3);
    }),
    hongo: () => fig(F => sombra(0, 13.3, 10)
      + F.S('M-3.6 13C-3 8 -2.8 4 -3 0L3 0C2.8 4 3 8 3.9 13Q0 14.3 -3.6 13Z', '#efe5cf', 0.6) + L('M-3 5.4Q0 7 3.1 5.4', '#b9a98a', 0.9)
      + F.S('M-13.5 0.6Q0 4.4 13.5 0.6Q0 -1.4 -13.5 0.6Z', '#c7ab84', 0.5) + L('M-9 1.2L-7.5 2.6M-5 1.4L-4.2 3.2M5 1.4L4.2 3.2M9 1.2L7.5 2.6M0 1.4L0 3.4', '#8a7150', 0.3, 0.8)
      + F.S('M-15.6 1C-15.2 -11 -7 -17.6 0 -17.6C7 -17.6 15.2 -11 15.6 1C10 2.6 -10 2.6 -15.6 1Z', '#b9632d')
      + EL(-6, -8.5, 2.3, 1.6, '#f7edd8', 0.92, -20) + EL(3, -12.6, 1.9, 1.3, '#f7edd8', 0.92) + EL(7.5, -5.4, 2.1, 1.4, '#f7edd8', 0.92, 18) + EL(-10.5, -2.6, 1.5, 1, '#f7edd8', 0.9, -30) + EL(-0.5, -4, 1.4, 0.95, '#f7edd8', 0.9)),

    // ---------------------------------------------------------------------------------------------------- insectos y otros pequeños
    saltamontes: o => fig(F => {
      const c = SALTA[op(o).v] || SALTA.verde, b = oscuro(c, 0.36);
      return sombra(-1, 11.2, 14) + L('M12.6 -5Q17 -13 21.5 -12M11.6 -5.6Q13 -14 17.8 -15.8', b, 0.5) + L('M5 3L6.6 7.2L5.4 10.8M8.6 2.6L11 6.6L10.4 10.8', b, 0.85)
        + F.S('M-17.5 1.6C-12 -2.6 -2 -4 6 -3.6L7 3.6C0 5.6 -10 5.2 -17.5 1.6Z', c, 0.55) + L('M-11.6 -1L-12 3.4M-7.4 -2.2L-7.8 4.4M-3.2 -3L-3.6 4.8', b, 0.35, 0.6)
        + F.S('M5 -4.3C-3 -6.8 -13 -4.4 -20 -0.4C-12 -1 -3 -1.4 5 -1.2Z', mez(c, '#e3d59a', 0.4), 0.5)
        + F.S('M4 -5.2C7 -6.3 10 -5.8 10.6 -3.2L10.2 3.3C8 4.3 5.5 4.1 4 3.3Z', oscuro(c, 0.1), 0.55)
        + F.S('M10 -5.6C13 -7.2 15.7 -5.2 15.7 -2C15.7 1.6 13.6 3.9 11.6 3.9C10 3.9 9.6 0 10 -5.6Z', c, 0.55) + ojo(13.2, -3.5, 1.35)
        + F.S('M1.4 2.8C-2 -3 -7 -9.2 -10.8 -10.9C-10.4 -7 -6 0 -1.6 4.8Z', claro(c, 0.12), 0.55) + L('M-1 2L-7.6 -7', b, 0.3, 0.5) + L('M-10.6 -10.4L-14.8 8.4L-12 10.6', b, 0.95);
    }),
    grillo: () => X.saltamontes('grillo'),
    hormiga: () => fig(F => {
      const c = '#7d3f24', b = oscuro(c, 0.22);
      return sombra(0, 9.4, 11) + L('M-1.5 1L-4.5 5L-8 9M1 1.5L1.6 5.4L1 9M3 0.6L7 3.2L11 8.4', oscuro(c, 0.4), 0.55, 0.9) + L('M-2 1L-6.4 -3.6L-10.6 5.6M0 1.5L-1 5L-3.2 9.2M2 1L5.6 4.6L8.2 9.2', b, 0.7)
        + F.E(-8.6, -0.6, 5.3, 3.9, c, -8, 0.5) + L('M-10.6 -4Q-11.4 -0.6 -10.4 3M-7 -4.4Q-7.6 -0.6 -6.8 3', b, 0.3, 0.5) + F.E(-3.1, 0.7, 1.3, 1.3, c, 0, 0.4) + F.E(1.1, 0, 3.5, 2.4, c, -6, 0.5)
        + F.E(7.6, -1.6, 3.3, 3, c, 0, 0.5) + ojo(8.7, -2.3, 0.75) + L('M9 -4.2L12 -8.2L15.6 -6.6M8 -4.4L9.6 -9.2L13.2 -9.8', b, 0.5) + L('M10.4 -0.4L12.8 0.9', b, 0.7);
    }),
    garrapata: () => fig(F => {
      const c = '#8d4a2c', b = oscuro(c, 0.5), lado = 'M-4 -3L-9 -7.2L-11.6 -5M-5 -1L-11 -2L-13.2 0.6M-5 1.6L-11 3.6L-12.6 6.6M-4 4L-8.6 8.6L-9 11.6';
      return L(lado, b, 0.85) + L(lado.replace(/([ML])(-?[\d.]+)/g, (_, k, x) => `${k}${-x}`), b, 0.85)
        + F.S('M0 -5.6C4.6 -5.6 7.2 -1.6 7.2 2.6C7.2 6.6 4 9.2 0 9.2C-4 9.2 -7.2 6.6 -7.2 2.6C-7.2 -1.6 -4.6 -5.6 0 -5.6Z', c)
        + F.S('M0 -5.3C2.8 -5.3 4.3 -3 4.1 -0.8C3 0.9 -3 0.9 -4.1 -0.8C-4.3 -3 -2.8 -5.3 0 -5.3Z', oscuro(c, 0.3), 0.4) + L('M-5 6.4Q0 9 5 6.4M-2.4 8.2L-2.2 6.4M0 8.9L0 6.8M2.4 8.2L2.2 6.4', b, 0.3, 0.6)
        + F.S('M-1.7 -5L-1.1 -8.7L1.1 -8.7L1.7 -5Z', oscuro(c, 0.42), 0.4) + EL(-2.4, 2.4, 1.6, 2.2, '#ffffff', 0.18, -20);
    }),
    abeja: () => fig(F => {
      const am = '#eab42c', ng = '#4a3c30', ala = (d) => `<path d="${d}" fill="#e6f4fc" fill-opacity=".72" stroke="#6f93a8" stroke-width=".4"/>`;
      return ala('M2 -4.4C3 -11.4 8.4 -14 10 -10.8C10.6 -7 6 -5 2 -4.4Z') + ala('M1 -4C-3 -11.4 -10.4 -13.4 -11.6 -9.8C-11.6 -6 -4 -4 1 -4Z') + L('M0.4 -4.6Q-4 -8.6 -9.6 -9.4M2.4 -5Q5 -9 8.6 -10.4', '#6f93a8', 0.25, 0.7)
        + L('M-1 4L-2 8.2M2 4.6L2.6 8.6M5 4L7.2 7.6', ng, 0.65)
        + F.S('M-12.4 1.6C-11.8 -3 -6 -5.1 -1 -4.6L-0.4 5.1C-5 6.6 -10.6 5.6 -12.4 1.6Z', am, 0.55)
        + P('M-9 -3.5C-10 -1 -9.8 3 -8.8 5.2L-6.7 5.6C-7.5 3 -7.6 -1.5 -6.9 -4.3Z', ng, 0.92) + P('M-4.7 -4.6C-5.3 -1.5 -5.1 3 -4.5 5.6L-2.4 5.4C-3 2.5 -3 -2 -2.6 -4.7Z', ng, 0.92) + L('M-12.4 1.6L-14.2 2.2', ng, 0.5)
        + F.E(2.6, 0, 3.9, 4.3, '#b5832a', 0, 0.55) + L('M0.6 -3.4l-.5 -.9M2.6 -4.2l0 -1M4.6 -3.6l.5 -.9', '#8a611c', 0.3) + F.E(8.1, 0.4, 3, 3.3, '#3d322a', 0, 0.5) + ojo(9.1, -0.4, 1.15, null, '#6b5a4c')
        + L('M9.6 -2.5L12.6 -6.2L14.6 -5.6M8.6 -2.8L10 -7.2', ng, 0.5);
    }),
    bacteria: () => fig(F => {
      const c = '#57b199', b = oscuro(c, 0.3);
      return L('M8.6 0q3 -4.4 6 0t6 0', b, 0.65) + L('M-6 -4.7l-.8 -1.9M-2 -4.7l0 -2.1M2 -4.7l.6 -2M-5 4.7l-.8 1.9M0 4.7l0 2.1M4 4.7l.8 1.8', b, 0.35, 0.8)
        + `<path d="M-6 -4.7h10a4.7 4.7 0 0 1 0 9.4h-10a4.7 4.7 0 0 1 0 -9.4Z" fill="${claro(c, 0.5)}" fill-opacity=".5" stroke="${b}" stroke-width=".5"/>`
        + F.S('M-5.6 -3.2h9.2a3.2 3.2 0 0 1 0 6.4h-9.2a3.2 3.2 0 0 1 0 -6.4Z', c, 0.4) + L('M-4.4 0.6q2 -2.6 4 0t4 -0.6', oscuro(c, 0.5), 0.7, 0.75) + C(-5.4, -1, 0.5, '#ffffff', 0.6) + C(5, 1.2, 0.45, oscuro(c, 0.4), 0.7);
    }),
    lombriz: () => fig(F => {
      const d = 'M-19 7Q-13 -8 -5 2T9 0Q14 -4 19 -8', c = '#e6b3a3';
      return F.T(d, 3.6, c) + L(d, oscuro(c, 0.4), 3.6, 0.3, 'stroke-dasharray=".5 2.6" stroke-linecap="butt"') + C(19, -8, 0.6, oscuro(c, 0.5));
    }),
    caracol: o => fig(F => {
      const c = CONCHA[op(o).v] || CONCHA.dorado, cu = '#cdbb9c', pts = [];
      for (let i = 0; i <= 30; i++) { const a = -0.6 + i / 30 * Math.PI * 4.2, r = 0.7 + i / 30 * 8.2; pts.push(`${n(r * Math.cos(a))} ${n(r * Math.sin(a))}`); }
      return `<g transform="translate(-5 -1.5)">${sombra(4, 10.8, 16)}`
        + F.S('M-12.5 9.6C-8 7 4 6.6 12 7C14 3 16.6 0.6 19.6 1C22.2 2 22.2 6 20 8.6C17 10.7 0 11 -12.5 9.6Z', cu, 0.6) + L('M-9 9.4Q4 10.4 18 8.6', oscuro(cu, 0.3), 0.3, 0.6)
        + L('M19.4 1.6L21.8 -5M17.2 2L17.6 -3.4', oscuro(cu, 0.45), 1.4) + L('M19.4 1.6L21.8 -5M17.2 2L17.6 -3.4', cu, 0.8) + C(21.8, -5.2, 0.95, '#2a2018') + C(17.6, -3.6, 0.85, '#2a2018')
        + F.S(ov(0, 0, 10), c) + L(`M${pts.join('L')}`, oscuro(c, 0.48), 0.85, 0.9)
        + L('M-9.4 -2.4Q-7 -6.4 -3 -9.2M9.6 2Q9 6 5.6 8.4M-8.4 4.6Q-5 8 -0.6 9.6', oscuro(c, 0.3), 0.4, 0.5) + EL(-3.8, -5.4, 2.8, 1.4, '#ffffff', 0.45, -36) + '</g>';
    }),

    // ---------------------------------------------------------------------------------------------------- peces, anfibios y reptiles
    // `patas`: aletas carnosas que ya son patas cortas (un pez de transición).
    pez: o => fig(F => {
      const q = op(o), c = PEZ[q.v] || PEZ.azul, dk = oscuro(c, 0.22), b = oscuro(c, 0.58);
      const pat = x => F.S(`M${x} 5.4L${x + 1.4} 10.4L${x + 5.6} 11L${x + 5.2} 9.2L${x + 3.6} 8.8L${x + 3.6} 5.2Z`, dk, 0.5);
      return F.S('M-9.5 -1.6L-20.5 -9.6Q-16.4 0 -20.5 9.6L-9.5 1.8Z', dk, 0.6) + L('M-18.6 -6.4L-12 -1M-18.2 0L-12 0.2M-18.6 6.4L-12 1.4', b, 0.3, 0.5)
        + F.S('M-4 -6L2 -12.6Q7 -9.4 8.6 -5.6Z', dk, 0.6) + L('M-0.6 -8.6L1.4 -6.2M2.6 -10.6L4.4 -6', b, 0.3, 0.5)
        + (q.patas ? pat(-9) + pat(3.4) : F.S('M-6 5.6L-9 10.6L-1 7Z', dk, 0.55) + F.S('M3.6 6.4L2 11.4L8.6 6Z', dk, 0.55))
        + `<path d="M19 0.6C14 -6.6 2 -9.6 -10 -2.2L-10 2.6C2 9.2 14 6.6 19 0.6Z" fill="${F.d(oscuro(c, 0.18), claro(c, 0.72))}" stroke="${b}" stroke-width=".7" stroke-linejoin="round"/>`
        + P('M16 -1.6C11 -6 3 -8 -6 -3.6C3 -6.4 10 -5.6 16 -1.6Z', '#ffffff', 0.28) + L('M7 -0.4Q-2 -1.8 -9.6 0.2', claro(c, 0.5), 0.35, 0.7)
        + L('M-4 -3.6q1.4 1.6 0 3.2M-0.6 -4.4q1.4 2 0 4M2.8 -4.6q1.4 2 0 4M-7 -2.4q1.2 1.2 0 2.6', b, 0.25, 0.4)
        + L('M9.8 -4.6Q7.2 0 9.8 4.6', b, 0.5) + F.S('M7 1L1.4 5.6Q4.4 6.2 8 3.2Z', dk, 0.5) + ojo(13.6, -1.6, 1.75, '#f1e3a8') + L('M18.8 0.8L16.6 1.6', b, 0.45);
    }),
    rana: () => fig(F => {
      const c = '#5aa646', b = oscuro(c, 0.55);
      return sombra(0, 12.9, 15)
        + F.S('M-15 7C-15 0 -6 -5 3 -7.6C6 -11.2 13 -11.7 16.6 -7C19.2 -4 18.6 0 14.6 2.6C12 7 7 10 1 10.6L-10 10.6C-13.6 10.6 -15 9.6 -15 7Z', c)
        + P('M15.6 1.2C12.6 6.6 7 9.9 1 10.3L-7 10.3C1 8.6 9 5 13.2 -0.4Z', '#eef0c2', 0.9) + C(-4, -1.2, 1.6, b, 0.35) + C(1.6, -3.4, 1.15, b, 0.35) + C(-9.4, 1.6, 1.3, b, 0.35) + C(-1, 3, 1, b, 0.3)
        + L('M18.2 -2.6Q14 -0.4 9.4 -2.2', b, 0.5) + C(6.4, -3.8, 1.5, oscuro(c, 0.3), 0.75) + C(18, -5.6, 0.4, b)
        + F.E(10.4, -9.6, 3.5, 3.2, c, 0, 0.6) + ojo(10.9, -9.7, 2.15, '#dba520')
        + F.E(-7, 5.4, 7.2, 4, c, -18, 0.6) + F.S('M-13.6 9.6C-9 8.6 -3 10 2.6 11.3L5.4 12.9L-12 12.9C-14.2 12.6 -14.6 10.6 -13.6 9.6Z', oscuro(c, 0.1), 0.55) + L('M-1 12.6L2 11.6M-4.6 12.6L-1.6 11', b, 0.3, 0.6)
        + F.S('M9 4C10.6 6 10.9 9 10.6 11.2L14.6 12.9L7.4 12.9C8 10 7.5 7 6.5 5Z', c, 0.55);
    }),
    anfibio: () => fig(F => {
      const c = '#7f9a45', b = oscuro(c, 0.55), pt = (d, k) => L(d, b, 2.6) + L(d, k, 1.5);
      return sombra(0, 8.9, 18) + pt('M-5 2L-3 6.4L0.6 7.6M11.6 2L13.6 6.4L17 7.4', oscuro(c, 0.2))
        + F.S('M-8 -2.8C-14 -3.2 -19 -1 -22.5 4C-17 3.8 -12 4.2 -8 3.6Z', oscuro(c, 0.08), 0.6)
        + F.S('M-9 -3C-3 -5.2 6 -5.2 12 -3.6C16 -5.2 21.4 -3.6 21.9 -0.4C21.9 2.6 17 4.2 12.6 3.6C6 4.7 -3 4.7 -9 3.6Z', c)
        + P('M20.6 1.6C17 3.6 13 3.4 12 3.3C6 4.4 -3 4.4 -8.6 3.4C0 2.6 12 2.4 20.6 1.6Z', '#e9e6b4', 0.75) + C(-4, -1.6, 1.1, b, 0.35) + C(1, -2.6, 0.9, b, 0.35) + C(6, -1.8, 1.1, b, 0.35) + C(-12, 0.4, 0.9, b, 0.35) + C(10.4, -2.8, 0.7, b, 0.35)
        + pt('M-7.4 2.6L-9.8 7.2L-6 8.4M9 2.6L8 7.2L11.8 8.4', c) + ojo(17.6, -2.7, 1.05, '#e8c53a') + L('M21.6 0.4Q18 1.7 14.6 1.5', b, 0.4);
    }),
    culebra: () => fig(F => {
      const d = 'M-21 9Q-15 -6 -8 4T6 4T15.5 -4.4', c = '#7c9440';
      return sombra(-3, 10.6, 17) + F.T(d, 4, c) + L(d, oscuro(c, 0.5), 4, 0.55, 'stroke-dasharray="1.5 3.6" stroke-linecap="butt"')
        + F.S('M13.4 -6.4C16 -9.2 22 -8.4 24 -5.6C23 -3 17.6 -1.5 14 -2.4Z', c, 0.6) + ojo(19.4, -6, 0.95, '#e8c53a') + L('M24 -5.4L26.6 -5.8L28 -7.2M26.6 -5.8L28.2 -4.7', '#c0392b', 0.5);
    }),

    // ---------------------------------------------------------------------------------------------------- aves
    garza: () => fig(F => {
      const w = '#f4f3ec', pico = '#e2a82e', pa = '#4b473d';
      return sombra(1, 20.7, 9) + L('M-1.5 6L-2.6 13L-2 20M-2 20L1.6 20.7M-2 20L-4 20.9M3 6L5.2 13L4 20M4 20L7.6 20.7M4 20L2 20.9', pa, 0.9)
        + F.T('M6 -2C15.5 -6 3 -15 9.4 -23', 2.9, w)
        + F.S('M-17.5 5.4C-12 -3 -3 -7.6 5 -5C9 -3.6 10.2 1 7 4.6C3 8 -6 8.6 -11 6.6Z', w) + P('M-14 4.4C-8 -1.6 -1 -4 4 -2.6C5 1.6 0 5.6 -7 6Z', '#b9c0c8', 0.5) + L('M-12 4.6Q-5 3.6 2.6 -1.4M-9 5.6Q-2 5 3.6 0.6', '#8f98a2', 0.3, 0.7)
        + F.S('M12.6 -26.4L25 -23.4L12.6 -22.6Z', pico, 0.5) + F.E(10.3, -24.8, 3.6, 2.9, w, 0, 0.6) + L('M8 -26.6Q5 -27.6 3.6 -25.6', '#d9d9d2', 0.6) + ojo(11.4, -25.3, 0.95, '#ecc93c');
    }),
    // Ave rapaz en vuelo, con las alas en alto.
    rapaz: o => fig(F => {
      const c = RAPAZ[op(o).v] || RAPAZ.gris, dk = oscuro(c, 0.28), cr = '#eadbb8', b = oscuro(c, 0.58);
      return F.S('M6 -3.6C8 -10 12 -15 17.4 -18.2L16.8 -15L19.4 -14.6L17.6 -12L19.8 -10.8L16.6 -8.6C13 -6 10 -3.6 8 -2Z', dk, 0.6) + L('M16 -14.4L10.6 -6.6M17 -11.4L11.6 -5', b, 0.3, 0.5)
        + F.S('M-10 -0.4L-22.4 -2L-21.6 1.2L-23 3.6L-20.8 5.8L-9 4.2Z', dk, 0.6) + L('M-19.4 -0.6L-18.6 4.6M-16 -0.4L-15.4 4.4', cr, 0.7, 0.7)
        + L('M2 4.4L3.2 7.4L5.8 7.9M-2 4.8L-1.2 7.6L1.4 8.2', '#d9a528', 0.9)
        + F.S('M-12 1C-8 -3.6 2 -5.2 9 -4.6C12 -6.7 16.2 -6.2 17.2 -3.5C17.7 -1.4 16 0.6 13 1.1C9 4.6 0 5.6 -7 4.6Z', c)
        + P('M13 1.1C9 4.5 0 5.5 -7 4.5C-1 3.4 6 1.6 10.6 -1.6Z', cr, 0.9) + L('M2 2.2l1 .5M-1.6 3l1 .5M5.4 1.2l1 .5M8.4 -0.2l1 .5', dk, 0.45, 0.8)
        + F.S('M5 -3.2C3 -10 -2 -16.2 -8.2 -19.8L-8.8 -16.6L-11.8 -17.2L-11.2 -13.9L-14.3 -13.7L-12.8 -10.7L-15.5 -9.7L-13 -7L-14.8 -5.2C-10 -3 -5 -0.5 -1 1.3Z', c, 0.6)
        + L('M-9.4 -16L-2.6 -4.4M-11.6 -13L-4.6 -3.4M-13 -9.8L-6.6 -2.4', b, 0.3, 0.55) + L('M2.4 -5.6C0.6 -10 -2.6 -14.4 -6.6 -17.4', claro(c, 0.4), 0.9, 0.5)
        + F.S('M16.7 -4.7Q20.9 -4.5 20.6 -1.1Q18.7 -2.4 16.4 -2Z', '#e0ae2c', 0.45) + ojo(14.5, -3.9, 0.95, '#f0c234');
    }),
    // Pájaro pequeño posado, de los que cazan insectos.
    pajaro: () => fig(F => {
      const lomo = '#7a5c42', pecho = '#e2a15c', b = oscuro(lomo, 0.55);
      return sombra(0, 15.3, 10) + F.S('M-10 2L-25 9L-23.4 3.4L-12 -3Z', oscuro(lomo, 0.2), 0.6) + L('M-2 8L-2.6 14L-5.2 15M-2.6 14L0 15M4 8L4.6 14L2 15M4.6 14L7.2 15', '#8a6a40', 0.75)
        + F.S('M-13 -1C-9 -8.2 2 -10.2 9 -6C13.2 -3 13.2 4 8 7.6C2 10.6 -8 9 -13 -1Z', pecho) + F.S('M-13.2 -1.6C-8 -8.8 2 -9.8 7 -6.6C6 0 -1 4.2 -11.4 2Z', lomo, 0.55) + L('M-10 0.6Q-3 0 3.6 -4.6M-7.6 2Q-1 1.6 4.6 -2.4', b, 0.3, 0.6)
        + F.S('M17 -9.8L26.4 -6.6L17 -4.8Z', '#4a4038', 0.5) + F.E(12, -8, 6, 5.6, lomo, 0, 0.6) + P('M9 -4.6C11 -2.8 15 -3 17.4 -5.4C15 -5.2 11.6 -5.4 9 -4.6Z', '#f0dcb4', 0.85) + ojo(14.2, -9.2, 1.35);
    }),

    // ---------------------------------------------------------------------------------------------------- mamíferos
    raton: () => fig(F => {
      const c = '#9a8c81', rosa = '#e3a79c';
      return sombra(1, 11.4, 15) + L('M-11 5C-19 8.4 -24.4 2 -22 -6', oscuro(rosa, 0.4), 1.7) + L('M-11 5C-19 8.4 -24.4 2 -22 -6', rosa, 0.95)
        + F.E(-5, 10.4, 3, 1.2, rosa, 0, 0.4) + F.E(7.4, 10.5, 2.6, 1.1, rosa, 0, 0.4)
        + F.S('M-12.4 5C-13.4 -3 -5 -7.7 3 -6.1C8 -5.6 12 -2.6 15 1C17.6 2.6 19.7 4 19.7 5.3C19.7 6.6 17.6 7.1 15 7.1C12 9.6 6 10.3 -2 10.3C-8 10.3 -11.6 9 -12.4 5Z', c)
        + P('M15 7C12 9.4 6 10.1 -2 10.1C2 8.6 9 7.6 13.4 5.4Z', '#ece3d8', 0.85) + F.E(8, -5.6, 3.7, 4.1, mez(c, rosa, 0.35), 0, 0.55) + EL(8.4, -5.3, 2.1, 2.6, rosa, 0.9)
        + ojo(13.6, 1.1, 1.15) + C(19.5, 5.1, 0.9, '#c9837a') + L('M17.6 5.5L22.4 3.4M17.6 6L22.8 6.6M17.6 6.4L21.8 9', '#b9b0a8', 0.3, 0.9);
    }),
    cuy: () => fig(F => {
      const c = '#c58a4b', bl = '#f4ede1';
      return sombra(1, 11.4, 16) + F.E(-7.6, 10.2, 2.7, 1.4, '#e2b9a2', 0, 0.4) + F.E(8.6, 10.2, 2.7, 1.4, '#e2b9a2', 0, 0.4)
        + F.S('M-15.4 3C-15.4 -5 -8 -8.7 0 -8.7C8 -8.7 14 -7.6 17.6 -3.6C19.8 -1 19.8 3 17.6 5.6C15 8.6 9 10.1 0 10.1C-9 10.1 -15.4 9 -15.4 3Z', c)
        + P('M-2.4 -8.5C2 -8.7 5 -8.3 7.4 -7.6C6 -2 6.6 5 5 9.7C2.6 10 0 10 -3.4 9.9C-1.6 4 -3.4 -3 -2.4 -8.5Z', bl, 0.93) + P('M17.4 -3.4C19.5 -1 19.5 3 17.4 5.4C15.4 4 15 -1 17.4 -3.4Z', bl, 0.9)
        + L('M-11 -6Q-12.6 0 -11 7M-7 -7.6Q-8 0 -7 9', oscuro(c, 0.3), 0.3, 0.4)
        + F.S('M8.4 -7.6C8.8 -10.8 12.6 -10.8 13.2 -7.6C12 -6 10 -6 8.4 -7.6Z', oscuro(c, 0.22), 0.5) + ojo(14.2, -2.6, 1.25) + C(19.2, 0.6, 0.75, '#b9776a') + L('M19.4 2.2Q18 3.4 16.4 3', oscuro(c, 0.5), 0.35);
    }),
    chiguiro: () => fig(F => {
      const c = '#a97a44', dk = oscuro(c, 0.3), b = oscuro(c, 0.58);
      return sombra(1, 14.6, 18) + pata(F, -7, 5, 14, 2.1, dk) + pata(F, 7.6, 5, 14, 2.1, dk)
        + F.S('M-17.4 1C-18 -6 -10 -9.7 -1 -9.7C4 -9.7 8 -9.2 11 -8.2L13.4 5C10 8.7 3 9.7 -4 9.7C-12 9.7 -16.8 7 -17.4 1Z', c) + L('M-12 -6Q-13.6 0 -12 6.6M-6 -8.4Q-7.4 0 -6 8.6M1 -8.6Q0 0 1 8.6', b, 0.3, 0.3)
        + pata(F, -11.4, 5.6, 14.4, 2.3, c, '#4a3524') + pata(F, 10.6, 5.6, 14.4, 2.3, c, '#4a3524')
        + F.S('M6.6 -9C10 -12.7 17 -13.2 21 -11.7C23.7 -10.6 24.7 -8 24.7 -4.5C24.7 -1.4 23.6 0.6 21 1.1L15 2.1C10 2.1 5.6 -2 6.6 -9Z', claro(c, 0.06))
        + F.S('M9 -11.6C9 -14.3 12.2 -14.5 12.7 -11.9Z', oscuro(c, 0.25), 0.5) + ojo(14.6, -8.7, 1.05) + EL(23.7, -7, 0.7, 1, '#3a2a1c', 0.9) + L('M24.2 -2.4Q21 -1.4 18.4 -2.3', b, 0.45);
    }),
    hipo: () => fig(F => {
      const c = '#8d8892', rosa = '#c9a09a', dk = oscuro(c, 0.28), b = oscuro(c, 0.58);
      return sombra(2, 13.9, 21) + L('M-18.6 -3Q-21.4 -0.4 -20.6 3.4', b, 1) + pata(F, -8, 5, 13.2, 2.6, dk) + pata(F, 7, 5, 13.2, 2.6, dk)
        + F.S('M-19.4 1C-20 -8 -11 -11.7 -1 -11.7C5 -11.7 10 -10.7 13 -9.2L15.4 6C11 10.2 3 10.7 -4 10.7C-13 10.7 -18.8 8 -19.4 1Z', c) + P('M13 7.6C9 10.2 2 10.5 -4 10.5C-11 10.5 -16 9 -18 5.6C-10 8.4 4 8.6 13 7.6Z', rosa, 0.6)
        + pata(F, -13, 6, 13.6, 2.9, c, '#5a5560') + pata(F, 11, 6.4, 13.6, 2.9, c, '#5a5560')
        + F.S('M8.6 -10C12 -13.2 16 -12.7 18 -10.6C21 -11.7 26.2 -10.6 27.7 -6.5C28.7 -2.5 27.6 3 24 5.6C20 7.7 14 6.6 11 3.6C8.4 0.6 7.6 -6 8.6 -10Z', c)
        + P('M19 -3C23 -5.2 27.6 -4 27.9 -1C27.6 3 25 5.3 22 5.9C19 5 18 0 19 -3Z', rosa, 0.7) + L('M27 1.6Q23.6 4 19.6 3', b, 0.45)
        + F.S('M9.8 -11.6C9.8 -14.3 12.9 -14.3 13.2 -11.8Z', c, 0.5) + F.E(15.6, -9.9, 1.9, 1.7, c, 0, 0.5) + ojo(15.8, -9.8, 0.95) + EL(25.6, -8.2, 0.9, 0.65, '#3d3a42', 0.9);
    }),
    vaca: () => fig(F => {
      const bl = '#f3efe6', ma = '#4c3a30', rosa = '#e2a79c', lej = '#cfc8bb';
      return sombra(1, 16.6, 18) + L('M-15.6 -5Q-20 0 -18.4 7', '#8a8378', 1.1) + EL(-18.2, 8.6, 1.3, 2.3, ma) + pata(F, -8, 5, 16, 1.9, lej, ma) + pata(F, 6.6, 5, 16, 1.9, lej, ma)
        + F.E(-5.4, 8.8, 3.3, 2.3, rosa, 0, 0.5)
        + F.S('M-16.4 -6C-12 -9.7 6 -9.7 11 -8.2C14 -6 14.7 2 12.6 6.6C8 9.7 -9 9.7 -14.6 7.1C-17.2 3 -17.8 -3 -16.4 -6Z', bl)
        + P('M-11 -8.3C-6 -9.3 -1 -8.6 0 -5C0.5 -1 -4 1.6 -8 0C-11.6 -1.5 -12.6 -5 -11 -8.3Z', ma, 0.95) + P('M3 2C6 0 10 1 10.6 4.5C10 7.6 6 8.6 3.5 7C2 5.5 2 3.5 3 2Z', ma, 0.95) + P('M-16.2 -2C-14.6 -1 -14 2 -15.3 4.5C-16.9 3 -17.1 0 -16.2 -2Z', ma, 0.95)
        + pata(F, -12, 5.6, 16.4, 2, bl, ma) + pata(F, 10.4, 5.6, 16.4, 2, bl, ma)
        + F.S('M12.6 -10C10 -11.7 8.4 -10.6 8.7 -9C10 -8.1 11.6 -8.4 12.6 -9.2Z', bl, 0.5)
        + F.S('M9 -8.6C12 -11.7 17 -12.2 20 -10.1L24.6 -3C25.6 -1 24.6 1.6 22 1.6L18.4 1C15 0.5 12.4 -2 11.4 -5Z', bl) + P('M12.4 -9.6C15 -11.3 18 -11 19.5 -9.8L20.6 -7C17 -6 14 -7 12.4 -9.6Z', ma, 0.95)
        + F.S('M21 -1.9C22.6 -3.6 25.2 -2.9 25.2 -0.6C25 1.4 22.8 1.9 21.3 1.3Z', rosa, 0.5) + C(24, -1.2, 0.4, '#8a5a52')
        + F.S('M15 -11.3Q14.4 -14.7 17 -15.7Q16.5 -13 17.3 -11.4Z', '#e9dfc2', 0.45) + ojo(18.3, -7.1, 0.95);
    }),
    liebre: o => fig(F => {
      const c = LIEBRE[op(o).v] || LIEBRE.parda, b = oscuro(c, 0.58);
      return sombra(-1, 14.5, 15) + F.E(-14.6, 6.4, 2.9, 2.7, '#f7f5ef', 0, 0.5)
        + F.S('M-15 6C-15 -3 -8 -7.6 0 -6.6C5 -6 9 -3 10.6 1C12 5 11 11 8 14.2L-9 14.2C-13 13 -15 10 -15 6Z', c) + L('M-4.6 12C-10 10 -10.4 4.6 -5.6 2.2C-3 1 -0.4 1.6 1 3.4', b, 0.5, 0.4)
        + F.S('M-9.4 12.1L4 12.1C6.2 12.3 6.4 14.1 4.6 14.3L-9.4 14.3Z', c, 0.55) + F.S('M7 3C9 6 9.6 10 9 12.6L11.8 14.3L6.4 14.3C7 11 6.5 7 5 4.5Z', c, 0.55)
        + F.S('M9 -9C6.4 -14 6.4 -19.6 8.5 -21.2C10.6 -19 11.6 -14 11.6 -9.5Z', oscuro(c, 0.14), 0.55) + F.S('M11.5 -9.5C10 -15 11 -20.2 13.6 -21.2C15.7 -19 15.7 -13.5 14.6 -9Z', c, 0.55) + P('M12.6 -10.6C11.9 -14.5 12.4 -18 13.6 -19.3C14.5 -17.5 14.5 -13.5 13.9 -10.2Z', '#e8b3a6', 0.85)
        + F.S('M7 -6C7 -10.6 11 -12.6 14.6 -11.6C18 -10.6 20.7 -7.5 20.7 -5C20.7 -3 18.6 -1.4 15.6 -1.4C11 -1.4 7.5 -2.4 7 -6Z', c) + ojo(15.2, -7.6, 1.25) + C(20.5, -5.2, 0.75, '#c98a80') + L('M19 -3.6L23 -4.4M19 -3L23 -2', '#b9b0a8', 0.3, 0.9);
    }),
    // Un niño, de busto y de frente.
    persona: () => fig(F => {
      const piel = '#d9a273', pelo = '#3a2a1e';
      return F.S('M-10.4 15C-10.8 6 -7 2 -2.6 1L2.6 1C7 2 10.8 6 10.4 15Z', '#3f7fc0') + L('M-3 1.4Q0 4.6 3 1.4', '#2a5a8c', 0.5)
        + F.S('M-2.1 -3.4L-2.3 1.6Q0 3.8 2.3 1.6L2.1 -3.4Z', oscuro(piel, 0.12), 0.5) + F.E(-5.8, -8.4, 1.1, 1.7, piel, 0, 0.45) + F.E(5.8, -8.4, 1.1, 1.7, piel, 0, 0.45) + F.E(0, -9, 5.8, 6.5, piel, 0, 0.6)
        + F.S('M-6 -9.4C-7.2 -15.6 -2 -17.6 1 -17.1C5.6 -17.1 7.2 -13 6 -9.4C4.6 -12.4 1 -13.6 -2.6 -13C-4.6 -12.5 -5.6 -11 -6 -9.4Z', pelo, 0.5)
        + C(-2.2, -8.4, 0.75, '#2a1c14') + C(2.2, -8.4, 0.75, '#2a1c14') + C(-2.45, -8.65, 0.25, '#ffffff') + C(1.95, -8.65, 0.25, '#ffffff') + L('M-1.8 -5.5Q0 -4.2 1.8 -5.5', '#8a4a35', 0.5) + L('M0 -7.6L-0.5 -6.5', oscuro(piel, 0.3), 0.35);
    }),

    // ---------------------------------------------------------------------------------------------------- lo que no está vivo
    sol: () => fig(F => {
      const rayo = 'M-1.5 -10.6L0 -17.6L1.5 -10.6Z', corto = 'M-1.3 -10.6L0 -14.8L1.3 -10.6Z';
      return P(ov(0, 0, 19), F.luz('#ffd95a')) + [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((g, i) => P(giro(i % 2 ? corto : rayo, g), '#ffb82e', 1, 'stroke="#d98a10" stroke-width=".35" stroke-linejoin="round"')).join('')
        + F.S(ov(0, 0, 8.8), '#ffc72c', 0.6);
    }),
    // `vapor`: una nube tenue, que deja leer lo que se escriba encima.
    nube: o => fig(F => {
      const d = 'M-14 9C-22.4 9 -22.8 -1 -14 -3C-13.6 -12.6 0 -15.6 5.6 -8C11 -12 19.6 -8 18 -1.6C24.2 0 23 9 15 9Z';
      if (op(o).vapor) return `<path d="${d}" fill="#dfe8f0" fill-opacity=".26" stroke="#9fb0c0" stroke-opacity=".8" stroke-width=".6"/>` + L('M-8 -1.6Q-3 -6.6 3 -3M6 0Q11 -4 15 0', '#9fb0c0', 0.45, 0.6);
      return `<path d="${d}" fill="${F.d('#ffffff', '#c3cfdb')}" stroke="#8f9fb0" stroke-width=".6" stroke-linejoin="round"/>` + L('M-8 -1.6Q-3 -6.6 3 -3M6 0Q11 -4 15 0M-15 3Q-12 0.6 -9 2', '#aab8c6', 0.5, 0.75) + EL(-6, -8, 4.4, 1.8, '#ffffff', 0.7, -18);
    }),
    gota: () => fig(F => F.S('M0 -13C5 -5 8.2 0 8.2 5A8.2 8.2 0 0 1 -8.2 5C-8.2 0 -5 -5 0 -13Z', '#3f9fe2') + L('M-4.4 3C-5 6 -3.6 8.6 -1.4 9.6', '#ffffff', 1, 0.7) + C(-2.6, -2.6, 0.9, '#ffffff', 0.6)),
    piedra: () => fig(F => sombra(0, 9.7, 16) + F.S('M-15 8C-17.2 0 -12 -7 -4 -9.2C5 -11.2 13 -7 15.6 0C17.7 6 13 9.6 7 9.6L-9 9.6C-12 9.6 -14 9.2 -15 8Z', '#8d9196')
      + P('M-12 -2.6C-8 -8 2 -9.7 8 -7C2 -6 -5 -4.4 -12 -2.6Z', '#ffffff', 0.28) + L('M2 -9L4.2 -3L1 2L3.6 6.4M4.2 -3L9 -1.4M-8 0L-5 4.6L-7 8.6', '#4d5257', 0.45, 0.55) + P('M-14 5C-11 2.6 -8 3 -6.4 5.4C-9 7 -12 7 -14 5Z', '#6f9a4c', 0.55)),
    termo: () => fig(F => `<path d="M-3 -14a3 3 0 0 1 6 0L3 3.6a6.2 6.2 0 1 1 -6 0Z" fill="#eef4f7" fill-opacity=".92" stroke="#74838d" stroke-width=".7"/>`
      + L('M0 8L0 -5', '#d8342b', 2.3) + F.S(ov(0, 9, 4.2), '#d8342b', 0.4) + L('M3.5 -10h2.6M3.5 -6h1.7M3.5 -2h2.6M3.5 2h1.7', '#74838d', 0.5) + L('M-1.5 -13L-1.5 2', '#ffffff', 0.6, 0.8)),
    fuego: () => fig(F => P(ov(0, 2, 15), F.luz('#ff9a2e'), 0.55)
      + F.S('M0 -17C2 -11 9 -6 8.6 2.6C8 9 4 12.2 0 12.2C-4.6 12.2 -8.6 9 -8.6 3C-8.6 -1 -6 -4 -4.6 -8C-3 -5 -2 -4 -1 -4.6C0.6 -8 -1 -12 0 -17Z', '#ef531c', 0.6, F.d('#f7401c', '#ff8a1e'))
      + P('M0.6 -8C2 -4 6 -1 5.6 4.6C5.2 9 3 11 0 11C-3.2 11 -5.6 8.6 -5.4 5C-5.2 2 -3.4 0.6 -2.6 -2C-1.6 0 -0.6 0.4 0 -0.4C0.8 -3 0 -5 0.6 -8Z', '#ffb52a') + P('M0.2 1C1.4 3.4 3 5 2.8 7.6C2.6 9.6 1.4 10.4 0 10.4C-1.6 10.4 -2.8 9.4 -2.8 7.4C-2.8 5.6 -1.4 4.4 -1 3C-0.4 3.8 0 3 0.2 1Z', '#fff1a6')),
  };

  X.en = (x, y, s, nombre, o) => `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s)})">${X[nombre](o)}</g>`;
  // Los nombres de las figuras (para galerías y pruebas).
  X.lista = Object.keys(X).filter(k => k !== 'en');
  return X;
})();
;
//#archivo js/explora-viva.js
// Explicaciones vivas (spec 2026-11-30-explicaciones-vivas): en matemáticas y ciencias los dibujos se ven y se
// mueven como los laboratorios virtuales.
//   VIVA  el motor: en vez de borrar y volver a pintar un dibujo, cambia solo lo que cambió; las piezas nuevas entran (las líneas
//         se trazan, las figuras crecen, el texto sube) y las que sobran se desvanecen. Así los halos y el movimiento continuo
//         (clases xv-*) no se reinician en cada cuadro. Las escenas lo usan solas: no hay que llamarlo.
//   VV    piezas planas para dibujar escenas nuevas junto a las de XPK (son cadenas de SVG; ancho de lienzo 340).
// Va después de explora-escenas.js y explora-lab.js.
const VIVA = (() => {
  const NS = 'http://www.w3.org/2000/svg';
  const V = {
    prefijos: ['icf-ma-', 'icf-cn-', 'alg-', 'trig-', 'geo-', 'euc-',
      'pu-ct-', 'pu-cm-', 'pu-ge-', 'pu-nu-', 'pu-cj-', 'pu-ec-', 'pu-ar-', 'pu-op-', 'pu-lo-', 'pu-gr-', 'pu-cd-', 'pu-se-', 'pu-es-', 'pu-co-', 'pu-pr-', 'pu-or-', 'pu-pb-'],
    aplica: id => typeof id === 'string' && V.prefijos.some(p => id.startsWith(p)),
    // Para cada pieza nueva, la vieja que se conserva (o −1): en orden, buscando la primera de la misma clave algo más adelante.
    empareja(viejas, nuevas, ventana = 16) {
      let j = 0;
      return nuevas.map(c => {
        for (let k = j; k < Math.min(viejas.length, j + ventana); k++) if (viejas[k] === c) { j = k + 1; return k; }
        return -1;
      });
    },
    // El texto sin sus cifras: si solo cambia un número (a mitad de un recorrido) no se vuelve a anunciar.
    esqueleto: t => String(t).replace(/[−-]?\d+(?:[.,]\d+)?/g, '#'),
  };
  if (typeof document === 'undefined') return V;

  const quieto = () => typeof xpStill === 'function' && xpStill();
  const clave = el => `${el.tagName}.${el.getAttribute('class') || ''}.${el.getAttribute('data-casa') ?? ''}.${el.getAttribute('data-slot') ?? ''}`;
  const vivas = el => [...el.children].filter(n => !n.hasAttribute('data-xv-sale'));
  const FIJAS = /^(defs|clipPath|style|title)$/;

  // Una pieza entra: `i` es su turno dentro de lo que apareció a la vez.
  function entra(el, turno) {
    if (FIJAS.test(el.tagName) || !el.animate) return turno;
    if (/\bdrag\b/.test(el.getAttribute('class') || '')) return turno;   // la ficha que va en el dedo no «nace»
    if (el.hasAttribute('data-bio')) {   // una ilustración de BIO (un ser vivo) entra entera, no pieza por pieza
      el.setAttribute('data-xv', '');
      const a = el.animate([{ opacity: 0, scale: '0.7' }, { opacity: 1, scale: '1' }], { duration: 420, delay: Math.min(turno * 26, 620), easing: 'cubic-bezier(.3,1.3,.5,1)', fill: 'backwards' });
      a.onfinish = () => el.removeAttribute('data-xv');
      return turno + 1;
    }
    if (el.tagName === 'g') { for (const h of el.children) turno = entra(h, turno); return turno; }
    const delay = Math.min(turno * 26, 620), cls = el.getAttribute('class') || '';
    const trazo = /^(line|path|polyline)$/.test(el.tagName) && /\bxl\b/.test(cls) && !/\b(d|xv-fluye)\b/.test(cls) && !el.hasAttribute('stroke-dasharray');
    let largo = 0;
    if (trazo) { try { largo = el.getTotalLength(); } catch (e) { largo = 0; } }
    if (largo > 12) el.animate([{ strokeDasharray: `${largo} ${largo}`, strokeDashoffset: largo }, { strokeDasharray: `${largo} ${largo}`, strokeDashoffset: 0 }], { duration: 560, delay, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'backwards' });
    else if (el.tagName === 'text') el.animate([{ opacity: 0, translate: '0px 7px' }, { opacity: 1, translate: '0px 0px' }], { duration: 380, delay, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
    else if (el.hasAttribute('transform') || /\bxv-/.test(cls)) el.animate([{ opacity: 0 }, { opacity: getComputedStyle(el).opacity || 1 }], { duration: 360, delay, fill: 'backwards' });
    else {
      el.setAttribute('data-xv', '');   // css: crece desde su centro
      const a = el.animate([{ opacity: 0, scale: '0.55' }, { opacity: 1, scale: '1' }], { duration: 430, delay, easing: 'cubic-bezier(.3,1.45,.5,1)', fill: 'backwards' });
      a.onfinish = () => el.removeAttribute('data-xv');
    }
    return turno + 1;
  }

  function sale(el) {
    if (FIJAS.test(el.tagName) || !el.animate || quieto() || /\bdrag\b/.test(el.getAttribute('class') || '')) return el.remove();
    el.setAttribute('data-xv-sale', '');
    el.style.pointerEvents = 'none';
    const a = el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' });
    a.onfinish = a.oncancel = () => el.remove();
  }

  // Pone en `viejo` (que está en pantalla) lo que dice `nuevo`, pieza por pieza.
  function morph(viejo, nuevo, turno) {
    const a = vivas(viejo), b = [...nuevo.children], de = V.empareja(a.map(clave), b.map(clave)), usadas = new Set(de);
    a.forEach((el, k) => { if (!usadas.has(k)) sale(el); });
    let ancla = null;   // se recorre de atrás hacia adelante: cada nueva entra antes de la que le sigue
    const nuevas = [];
    for (let i = b.length - 1; i >= 0; i--) {
      if (de[i] < 0) { viejo.insertBefore(b[i], ancla); nuevas.unshift(b[i]); ancla = b[i]; continue; }
      const el = a[de[i]];
      ancla = el;
      turno = parcha(el, b[i], turno);
    }
    if (!quieto()) for (const el of nuevas) turno = entra(el, turno);
    return turno;
  }

  function parcha(el, de, turno) {
    for (const { name, value } of [...de.attributes]) if (el.getAttribute(name) !== value) el.setAttribute(name, value);
    for (const { name } of [...el.attributes]) if (!de.hasAttribute(name) && name !== 'data-xv') el.removeAttribute(name);
    if (/^(text|tspan|style|defs|clipPath)$/.test(el.tagName)) {
      if (el.innerHTML !== de.innerHTML) {
        const antes = V.esqueleto(el.textContent);
        el.innerHTML = de.innerHTML;
        if (el.tagName === 'text' && antes !== V.esqueleto(el.textContent) && el.animate && !quieto()) el.animate([{ opacity: 0.1 }, { opacity: 1 }], { duration: 300 });
      }
      return turno;
    }
    return morph(el, de, turno);
  }

  V.vivo = svg => { const l = svg.closest?.('.lesson[data-leccion]'); return !!l && V.aplica(l.dataset.leccion); };
  // Devuelve false si el dibujo no es de una lección viva (entonces se pinta como siempre).
  V.pinta = (svg, h) => {
    if (!V.vivo(svg)) return false;
    try {
      const caja = document.createElementNS(NS, 'svg');
      caja.innerHTML = h;
      morph(svg, caja, 0);
    } catch (e) { svg.innerHTML = h; }
    return true;
  };
  return V;
})();

// ------------------------------------------------------------------------------------------------------------ piezas
const VV = (() => {
  const n = x => Math.round(x * 100) / 100;
  const largoDe = s => String(s).replace(/<[^>]+>/g, '').length;
  const azar = k => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };   // fijo: no tiembla al repintar
  const P = {
    // Flecha; o: { fluye } hace correr el trazo.
    flecha(x1, y1, x2, y2, cls = 'la', o = {}) {
      if (Math.hypot(x2 - x1, y2 - y1) < 3) return '';
      const a = Math.atan2(y2 - y1, x2 - x1), q = d => `${n(x2 - 9 * Math.cos(a + d))} ${n(y2 - 9 * Math.sin(a + d))}`;
      return `<line class="xl ${cls}${o.fluye ? ' xv-fluye' : ''}" x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}"/><path class="xl ${cls}" d="M${q(0.45)} L${n(x2)} ${n(y2)} L${q(-0.45)}"/>`;
    },
    // Ejes de una gráfica con esquina inferior izquierda en (x, y), de w × h. o: { xmax, ymax, xmin, ymin, xl, yl, xp, yp (cada cuánto marca) }.
    // Devuelve { h: el dibujo, px(v), py(v) }.
    ejes(x, y, w, h, o = {}) {
      const x0 = o.xmin || 0, y0 = o.ymin || 0, x1 = o.xmax ?? 10, y1 = o.ymax ?? 10;
      const px = v => n(x + (v - x0) / (x1 - x0) * w), py = v => n(y - (v - y0) / (y1 - y0) * h);
      let s = '';
      if (o.yp) for (let v = y0 + o.yp; v <= y1 + 1e-9; v += o.yp) s += `<line class="xl ls" x1="${n(x)}" y1="${py(v)}" x2="${n(x + w)}" y2="${py(v)}"/><text class="xt s tm" x="${n(x - 6)}" y="${n(py(v) + 4)}" style="text-anchor:end">${n(v)}</text>`;
      if (o.xp) for (let v = x0 + o.xp; v <= x1 + 1e-9; v += o.xp) s += `<line class="xl lm" x1="${px(v)}" y1="${n(y)}" x2="${px(v)}" y2="${n(y + 4)}"/><text class="xt s tm" x="${px(v)}" y="${n(y + 18)}" style="text-anchor:middle">${n(v)}</text>`;
      s += `<line class="xl lm" x1="${n(x)}" y1="${n(y)}" x2="${n(x + w + 6)}" y2="${n(y)}"/><line class="xl lm" x1="${n(x)}" y1="${n(y)}" x2="${n(x)}" y2="${n(y - h - 6)}"/>`;
      if (o.xl) s += `<text class="xt s tm" x="${n(x + w + 6)}" y="${n(y + (o.xp ? 32 : 18))}" style="text-anchor:end">${o.xl}</text>`;
      if (o.yl) s += `<text class="xt s tm" x="${n(x - 2)}" y="${n(y - h - 14)}" style="text-anchor:start">${o.yl}</text>`;
      return { h: s, px, py };
    },
    curva: (pts, cls = 'la gr') => (pts.length < 2 ? '' : `<polyline class="xl ${cls}" points="${pts.map(q => `${n(q[0])},${n(q[1])}`).join(' ')}"/>`),
    // Punto que late (lo que está pasando ahora). tono: 'fA' hielo, 'fG' oro, 'fF' naranja.
    punto: (x, y, tono = 'fA', r = 5.5) => `<circle class="xf fn xv-late" cx="${n(x)}" cy="${n(y)}" r="${n(r + 5)}" style="stroke:var(--c-ink);opacity:.35"/><circle class="xf ${tono}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`,
    // Número grande en vivo con su unidad.
    num: (x, y, v, unidad = '', cls = 'ta', a = 'middle') => `<text class="xt B ${cls}" x="${n(x)}" y="${n(y)}" style="text-anchor:${a}">${v}${unidad ? `<tspan class="xt s tm" dx="4">${unidad}</tspan>` : ''}</text>`,
    // Barra horizontal que se llena (f de 0 a 1), con su rótulo a la izquierda arriba y el valor a la derecha.
    barra(x, y, w, h, f, tono = 'fA', rot = '', valor = '') {
      const k = Math.max(0, Math.min(1, f));
      return `<rect class="xf fc" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(h / 2)}"/>` +
        `<rect class="xf ${tono}" x="${n(x)}" y="${n(y)}" width="${n(Math.max(h * (k > 0), w * k))}" height="${n(h)}" rx="${n(h / 2)}" opacity="${k > 0 ? 1 : 0}"/>` +
        (rot ? `<text class="xt s tm" x="${n(x + 2)}" y="${n(y - 7)}" style="text-anchor:start">${rot}</text>` : '') +
        (valor !== '' ? `<text class="xt s" x="${n(x + w - 2)}" y="${n(y - 7)}" style="text-anchor:end">${valor}</text>` : '');
    },
    // Suelo: una línea con rayitas.
    suelo(y, x1 = 14, x2 = 326) {
      let s = `<line class="xl lm" x1="${n(x1)}" y1="${n(y)}" x2="${n(x2)}" y2="${n(y)}"/>`;
      for (let x = x1 + 8; x < x2 - 4; x += 18) s += `<line class="xl ls" x1="${n(x)}" y1="${n(y + 2)}" x2="${n(x - 7)}" y2="${n(y + 9)}"/>`;
      return s;
    },
    // Carro visto de lado, apoyado en (x = centro, y = suelo). o: { w, tono, rueda (grados) }.
    carro(x, y, o = {}) {
      const w = o.w || 58, t = o.tono || 'fa', g = o.rueda || 0, r = w * 0.13;
      const rueda = cx => `<circle class="xf fc" cx="${n(cx)}" cy="${n(y - r)}" r="${n(r)}" style="stroke:var(--ink)"/><line class="xl" x1="${n(cx - r * Math.cos(g * Math.PI / 180))}" y1="${n(y - r - r * Math.sin(g * Math.PI / 180))}" x2="${n(cx + r * Math.cos(g * Math.PI / 180))}" y2="${n(y - r + r * Math.sin(g * Math.PI / 180))}"/>`;
      return `<path class="xf ${t}" d="M${n(x - w / 2)} ${n(y - r)} L${n(x - w / 2)} ${n(y - r - w * 0.2)} L${n(x - w * 0.24)} ${n(y - r - w * 0.22)} L${n(x - w * 0.12)} ${n(y - r - w * 0.4)} L${n(x + w * 0.2)} ${n(y - r - w * 0.4)} L${n(x + w * 0.32)} ${n(y - r - w * 0.22)} L${n(x + w / 2)} ${n(y - r - w * 0.17)} L${n(x + w / 2)} ${n(y - r)} Z"/>` + rueda(x - w * 0.28) + rueda(x + w * 0.28);
    },
    bloque: (x, y, w, h, rot = '', tono = 'fa') => `<rect class="xf ${tono}" x="${n(x - w / 2)}" y="${n(y - h)}" width="${n(w)}" height="${n(h)}" rx="7"/>` + (rot !== '' ? `<text class="xt" x="${n(x)}" y="${n(y - h / 2 + 5)}" style="text-anchor:middle">${rot}</text>` : ''),
    bola: (x, y, r = 12, tono = 'fa', rot = '') => `<circle class="xf ${tono}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>` + (rot !== '' ? `<text class="xt s" x="${n(x)}" y="${n(y + 4)}" style="text-anchor:middle">${rot}</text>` : ''),
    // Etiqueta redondeada del tamaño de su texto, centrada en (x, y).
    chip(x, y, s, tono = 'fc', cls = '') {
      const w = Math.max(30, largoDe(s) * 7.4 + 18);
      return `<rect class="xf ${tono}" x="${n(x - w / 2)}" y="${n(y - 13)}" width="${n(w)}" height="26" rx="13"/><text class="xt s ${cls}" x="${n(x)}" y="${n(y + 4)}" style="text-anchor:middle">${s}</text>`;
    },
    // Tarjeta con un título corto y hasta tres renglones cortos. (x, y) = esquina superior izquierda.
    tarjeta(x, y, w, titulo, lineas = [], tono = 'fc') {
      const h = 30 + lineas.length * 18;
      return `<rect class="xf ${tono}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="12"/><text class="xt" x="${n(x + w / 2)}" y="${n(y + 21)}" style="text-anchor:middle">${titulo}</text>` +
        lineas.map((l, i) => `<text class="xt s tm" x="${n(x + w / 2)}" y="${n(y + 40 + i * 18)}" style="text-anchor:middle">${l}</text>`).join('');
    },
    // Nodo de un diagrama (círculo con texto dentro o debajo).
    nodo(x, y, r, s = '', tono = 'fa', abajo = '') {
      return `<circle class="xf ${tono}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>` + (s !== '' ? `<text class="xt" x="${n(x)}" y="${n(y + 5)}" style="text-anchor:middle">${s}</text>` : '') +
        (abajo ? `<text class="xt s tm" x="${n(x)}" y="${n(y + r + 16)}" style="text-anchor:middle">${abajo}</text>` : '');
    },
    // Flecha entre dos nodos: sale del borde de uno y llega al borde del otro (r1, r2 = sus radios).
    arista(a, b, r1 = 20, r2 = 20, cls = 'la', o = {}) {
      const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (d <= r1 + r2 + 6) return '';
      const ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d;
      return P.flecha(a[0] + ux * (r1 + 3), a[1] + uy * (r1 + 3), b[0] - ux * (r2 + 3), b[1] - uy * (r2 + 3), cls, o);
    },
    // Partículas que se mueven solas dentro de la caja. o: { tono, r, t (segundos de ida), a (cuánto se mueven), semilla }.
    particulas(x, y, w, h, cuantas, o = {}) {
      const r = o.r || 5, t = o.t || 1.6, a = o.a ?? 18, sem = o.semilla || 1, tono = o.tono || 'fa';
      const cols = Math.max(1, Math.ceil(Math.sqrt(cuantas * w / Math.max(1, h)))), filas = Math.max(1, Math.ceil(cuantas / cols));
      let s = '';
      for (let i = 0; i < Math.round(cuantas); i++) {
        const cx = x + r + (w - 2 * r) * ((i % cols) + 0.2 + 0.6 * azar(i + sem)) / cols;
        const cy = y + r + (h - 2 * r) * (Math.floor(i / cols) + 0.2 + 0.6 * azar(i * 3 + sem)) / filas;
        const mx = Math.max(x + r - cx, Math.min(x + w - r - cx, (azar(i * 7 + sem) - 0.5) * 2 * a));
        const my = Math.max(y + r - cy, Math.min(y + h - r - cy, (azar(i * 11 + sem) - 0.5) * 2 * a));
        s += `<circle class="xf ${tono} xv-p" cx="${n(cx)}" cy="${n(cy)}" r="${r}" style="--dx:${n(mx)}px;--dy:${n(my)}px;--t:${n(t * (0.7 + 0.6 * azar(i * 5 + sem)))}s;--xd:${n(-t * azar(i * 13 + sem))}s"/>`;
      }
      return s;
    },
    // Una persona de medio cuerpo, centrada en (x, y), con su nombre debajo. fantasma: no está (contorno punteado).
    persona(x, y, nombre = '', tono = 'fa', fantasma = false) {
      const t = fantasma ? 'fn d' : tono;
      return `<circle class="xf ${t}" cx="${n(x)}" cy="${n(y - 14)}" r="8"/><path class="xf ${t}" d="M${n(x - 15)} ${n(y + 9)} C${n(x - 15)} ${n(y - 9)} ${n(x + 15)} ${n(y - 9)} ${n(x + 15)} ${n(y + 9)} Z"/>` +
        (nombre !== '' ? `<text class="xt s${fantasma ? ' tm' : ''}" x="${n(x)}" y="${n(y + 25)}" style="text-anchor:middle">${nombre}</text>` : '');
    },
    // Dónde va algo que camina por unos puestos: s = −1 en su banca, 0 en puestos[0], 1.5 a medio camino entre el 1 y el 2.
    camino(s, banca, puestos) {
      const ult = puestos.length - 1, k = Math.max(-1, Math.min(ult, s)), i = Math.floor(k), f = k - i;
      const a = i < 0 ? banca : puestos[i], b = puestos[Math.min(ult, i + 1)];
      return [n(a[0] + (b[0] - a[0]) * f), n(a[1] + (b[1] - a[1]) * f)];
    },
    // Onda desde x hasta x + w alrededor de y. fase en vueltas (anímala con un valor de `v`).
    onda(x, y, w, amp, lambda, fase = 0, cls = 'la gr') {
      const pts = [], paso = Math.max(2, lambda / 16);
      for (let k = 0; k <= w + 0.01; k += paso) pts.push([x + k, y - amp * Math.sin(2 * Math.PI * (k / lambda - fase))]);
      return P.curva(pts, cls);
    },
  };
  return P;
})();
;
//#archivo js/explora-atmosfera.js
// Atmósfera de la lección (spec 2026-12-04-matematicas-lista): detrás de la explicación, cada mundo de Matemáticas del Preicfes
// lleva un motivo propio dibujado a línea fina (rectas que suben, parábolas, cubos, una balanza…) que se mueve muy despacio y
// se desplaza un poco al pasar de paso. Es adorno: no lleva texto, no recibe toques y se queda quieto con «reducir movimiento».
// Los colores salen de la lección (clases .atm-*, final de css/explora.css): aquí no se escribe ninguno.
// Va después de explora-viva.js.
const ATM = (() => {
  const W = 360, H = 640;
  const n = v => Math.round(v * 10) / 10;
  const L = (x1, y1, x2, y2, c = '') => `<line class="atm-l ${c}" x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}"/>`;
  const P = (d, c = '', at = '') => `<path class="atm-l ${c}"${at ? ' ' + at : ''} d="${d}"/>`;
  const C = (x, y, r, c = 'atm-p', at = '') => `<circle class="${c}"${at ? ' ' + at : ''} cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
  const R = (x, y, w, h, c = 'atm-l', at = '') => `<rect class="${c}"${at ? ' ' + at : ''} x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="2"/>`;
  const G = (c, s, st = '') => `<g class="${c}"${st ? ` style="${st}"` : ''}>${s}</g>`;
  const rep = (k, f) => Array.from({ length: k }, (_, i) => f(i)).join('');
  // Azar que no cambia: la misma lámina cada vez.
  const azar = s => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const curva = (f, x0, x1, paso = 8) => { let d = ''; for (let x = x0; x <= x1; x += paso) d += `${d ? 'L' : 'M'}${n(x)} ${n(f(x))}`; return d; };
  const cubo = (x, y, a) => { const h = a * 0.5, w = a * 0.87; return P(`M${n(x)} ${n(y)}l${n(w)} ${n(-h)}l${n(w)} ${n(h)}l${n(-w)} ${n(h)}zM${n(x)} ${n(y)}v${n(a)}l${n(w)} ${n(h)}l${n(w)} ${n(-h)}v${n(-a)}M${n(x + w)} ${n(y + h)}v${n(a)}`); };

  // Los puntos de cada cara de un dado (del 1 al 5), sobre una cuadrícula de 3 × 3.
  const CARAS = [[4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8]];

  const motivos = {
    // Valor posicional: columnas de bloques, cada una más alta que la anterior.
    cuentas: () => rep(4, i => G('atm-respira', rep(3 + i * 2, j => R(40 + i * 84, 560 - j * 26 - i * 30, 46, 18)), `--atm-d:${i * 0.9}s`)),
    // La recta numérica y sus saltos.
    numeros: () => G('atm-deriva', L(-20, 470, 380, 470) + rep(13, i => L(i * 30, 462, i * 30, 478)) + rep(5, i => P(`M${60 + i * 60} 470q30 ${-58 - i * 10} 60 0`, 'atm-s'))) + rep(6, i => C(40 + i * 62, 150 + (i % 2) * 40, 3 + (i % 3))),
    // Cuadrados que se duplican.
    potencias: () => G('atm-gira', rep(5, i => R(180 - 12 * 2 ** i / 2, 330 - 12 * 2 ** i / 2, 12 * 2 ** i, 12 * 2 ** i)), 'transform-origin:180px 330px;--atm-t:140s'),
    // Dos barras con las mismas partes: la misma razón a otra escala.
    proporcion: () => G('atm-deriva', R(30, 150, 120, 16) + rep(3, i => L(60 + i * 30, 150, 60 + i * 30, 166)) + R(30, 500, 300, 40) + rep(3, i => L(105 + i * 75, 500, 105 + i * 75, 540)) + L(30, 166, 30, 500, 'atm-s') + L(150, 166, 330, 500, 'atm-s')),
    // Cien casillas.
    base: () => rep(10, i => rep(10, j => C(45 + i * 30, 185 + j * 30, (i + j) % 7 === 0 ? 4 : 1.6, (i * 3 + j) % 11 === 0 ? 'atm-p atm-respira' : 'atm-p'))),
    // Rayitas de conteo que se vuelven barras.
    frecuencias: () => rep(5, i => G('atm-respira', rep(4, j => L(34 + i * 64 + j * 9, 150, 34 + i * 64 + j * 9, 182)) + L(28 + i * 64, 178, 70 + i * 64, 154) + R(34 + i * 64, 560 - [70, 130, 190, 110, 50][i], 36, [70, 130, 190, 110, 50][i]), `--atm-d:${i * 0.7}s`)),
    // Barras y la línea del centro.
    datos: () => rep(7, i => R(28 + i * 46, 540 - [60, 120, 210, 260, 190, 110, 50][i], 30, [60, 120, 210, 260, 190, 110, 50][i])) + L(10, 540, 350, 540) + L(180, 240, 180, 560, 'atm-s atm-respira'),
    // Una nube de puntos alrededor de una tendencia.
    dispersion: () => { const r = azar(7); return L(20, 560, 340, 180, 'atm-s') + rep(34, i => { const x = 30 + r() * 300; return C(x, 570 - x * 1.15 + (r() - 0.5) * 150, 2.2 + r() * 2.4, i % 9 ? 'atm-p' : 'atm-p atm-respira'); }); },
    // Dados y lo que cae.
    azar: () => { const r = azar(11); return rep(5, i => { const x = 40 + r() * 250, y = 130 + i * 92, a = 44; return G('atm-flota', R(x, y, a, a) + CARAS[(i * 2) % 5].map(k => C(x + 11 + (k % 3) * 11, y + 11 + Math.floor(k / 3) * 11, 2.6)).join(''), `--atm-d:${i * 0.8}s`); }); },
    // La regla y el transportador.
    medida: () => L(24, 120, 24, 600) + rep(25, i => L(24, 120 + i * 20, i % 5 ? 34 : 44, 120 + i * 20)) + P('M70 520a130 130 0 0 1 260 0', 'atm-s') + G('atm-vaiven', L(200, 520, 290, 430), 'transform-origin:200px 520px') + rep(7, i => L(200 + 122 * Math.cos(Math.PI * (i + 1) / 8), 520 - 122 * Math.sin(Math.PI * (i + 1) / 8), 200 + 130 * Math.cos(Math.PI * (i + 1) / 8), 520 - 130 * Math.sin(Math.PI * (i + 1) / 8))),
    // El triángulo rectángulo con sus tres cuadrados.
    forma: () => G('atm-vaiven', P('M120 400h120v-90z') + R(120, 400, 120, 120) + R(240, 310, 90, 90) + P('M120 400l-90 -120l120 -90l90 120', 'atm-s'), 'transform-origin:180px 400px;--atm-a:3deg'),
    // Cubos apilados, en isométrico.
    espacio: () => G('atm-flota', cubo(96, 330, 56) + cubo(144.7, 358, 56) + cubo(144.7, 302, 56) + cubo(48, 420, 40) + cubo(232, 250, 34)),
    // Rectas con la misma pendiente y una que la cambia.
    lineal: () => G('atm-deriva', rep(6, i => L(-20, 660 - i * 70, 380, 380 - i * 70, i === 2 ? '' : 'atm-s')) + L(-20, 600, 380, 90) + rep(4, i => C(60 + i * 80, 558 - i * 56 + 0, 3))),
    // La balanza: los dos lados pesan lo mismo.
    ecuaciones: () => L(180, 300, 180, 520) + P('M130 520h100') + G('atm-vaiven', L(60, 300, 300, 300) + L(60, 300, 60, 360) + L(300, 300, 300, 360) + P('M30 360h60') + P('M270 360h60') + R(44, 334, 14, 24) + R(62, 334, 14, 24) + C(300, 346, 12, 'atm-l'), 'transform-origin:180px 300px;--atm-a:4deg'),
    // Parábolas de una misma familia.
    curvas: () => G('atm-deriva', rep(5, i => P(curva(x => 560 - (0.9 + i * 0.45) * (1 - ((x - 180) / (170 - i * 22)) ** 2) * 160, 180 - (170 - i * 22), 180 + (170 - i * 22)), i === 2 ? '' : 'atm-s')) + L(0, 560, 360, 560)),
    // El dinero que crece cada período un poco más.
    finanzas: () => P(curva(x => 560 - 46 * 1.0064 ** x, 10, 350)) + rep(7, i => G('atm-respira', R(22 + i * 46, 560 - 46 * 1.0064 ** (22 + i * 46), 30, 46 * 1.0064 ** (22 + i * 46), 'atm-l atm-s'), `--atm-d:${i * 0.5}s`)) + rep(3, i => C(280 + i * 14, 150 + i * 10, 15, 'atm-l')),
    // Razones que llevan a una conclusión.
    argumenta: () => { const N = [[90, 180], [270, 180], [180, 300], [90, 430], [270, 430], [180, 540]]; const E = [[0, 2], [1, 2], [2, 3], [2, 4], [3, 5], [4, 5]]; return E.map(([a, b]) => L(N[a][0], N[a][1] + 16, N[b][0], N[b][1] - 16, 'atm-s atm-fluye')).join('') + N.map(([x, y], i) => C(x, y, 16, i === 5 ? 'atm-l atm-respira' : 'atm-l')).join(''); },
  };

  // ── Ciencias Naturales (spec 2026-12-04-ciencias-lista): el aparato o la estructura de cada mundo. ──
  const elip = (cx, cy, rx, ry, c = '') => P(`M${n(cx - rx)} ${n(cy)}a${n(rx)} ${n(ry)} 0 1 0 ${n(2 * rx)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-2 * rx)} 0z`, c);
  const polar = (cx, cy, r, g) => [cx + r * Math.cos(g * Math.PI / 180), cy + r * Math.sin(g * Math.PI / 180)];
  const ciencias = {
    // La probeta graduada con su menisco, una gota y la regla.
    medir: () => P('M140 170v330a12 12 0 0 0 12 12h56a12 12 0 0 0 12 -12v-330') + rep(15, i => L(220, 200 + i * 20, i % 5 ? 208 : 198, 200 + i * 20)) + G('atm-respira', P('M141 330q39 12 78 0')) + G('atm-flota', P('M180 104q-13 22 0 28q13 -6 0 -28z')) + L(30, 584, 330, 584) + rep(16, i => L(30 + i * 20, 584, 30 + i * 20, i % 5 ? 576 : 568)),
    // Tres tubos con distinto nivel (uno es el control), la lupa y la tabla de datos.
    indaga: () => rep(3, i => P(`M${90 + i * 70} 300v150a16 16 0 0 0 32 0v-150`, i ? '' : 'atm-s') + L(86 + i * 70, 300, 126 + i * 70, 300) + L(90 + i * 70, 410 - i * 34, 122 + i * 70, 410 - i * 34)) + G('atm-flota', C(250, 180, 34, 'atm-l') + L(274, 204, 304, 234)) + rep(4, i => L(60, 522 + i * 22, 300, 522 + i * 22)) + L(140, 522, 140, 588) + L(220, 522, 220, 588),
    // Moléculas de agua: un oxígeno y dos hidrógenos, a 104.5°.
    particulas: () => [[80, 170], [262, 214], [150, 322], [284, 404], [88, 470], [212, 546]].map(([x, y], i) => { const g = i * 50, a = polar(x, y, 24, g + 37.75), b = polar(x, y, 24, g + 142.25); return G('atm-flota', L(x, y, a[0], a[1]) + L(x, y, b[0], b[1]) + C(x, y, 13, 'atm-l', 'data-a="O"') + C(a[0], a[1], 7, 'atm-l', 'data-a="H"') + C(b[0], b[1], 7, 'atm-l', 'data-a="H"'), `--atm-d:${i * 1.3}s`); }).join(''),
    // Los tres estados: partículas en red, juntas y sueltas.
    materia: () => { const r = azar(5); return rep(4, i => rep(6, j => C(105 + j * 30, 482 + i * 26, 9, 'atm-l'))) + G('atm-flota', rep(11, () => C(96 + r() * 168, 330 + r() * 90, 9, 'atm-l'))) + G('atm-deriva', rep(6, () => { const x = 70 + r() * 220, y = 130 + r() * 130, g = r() * 360, p = polar(x, y, 24, g); return C(x, y, 9, 'atm-l') + L(x, y, p[0], p[1], 'atm-s'); })); },
    // Un lanzamiento: la posición a tiempos iguales y la velocidad en cada una.
    movimiento: () => G('atm-deriva', P(curva(x => 520 - ((x - 30) / 38 * 8 - ((x - 30) / 38) ** 2) * 22, 30, 334, 4), 'atm-s') + rep(9, t => C(30 + t * 38, 520 - (t * 8 - t * t) * 22, 5) + L(30 + t * 38, 520 - (t * 8 - t * t) * 22, 49 + t * 38, 520 - (t * 8 - t * t) * 22 - (8 - 2 * t) * 5.5))) + L(0, 526, 360, 526),
    // El átomo de sodio: 2, 8 y 1 electrones por capa.
    atomo: () => C(180, 330, 11) + [2, 8, 1].map((k, c) => C(180, 330, 50 + c * 50, 'atm-l atm-s') + G('atm-gira', rep(k, e => { const p = polar(180, 330, 50 + c * 50, e * 360 / k + c * 25); return C(p[0], p[1], 4.5, 'atm-p', `data-capa="${c + 1}"`); }), `transform-origin:180px 330px;--atm-t:${90 + c * 60}s`)).join(''),
    // El péndulo y la rampa: la energía cambia de forma.
    energia: () => L(120, 150, 240, 150) + P('M89 400a266 266 0 0 0 182 0', 'atm-s') + G('atm-vaiven', L(180, 150, 180, 400) + C(180, 416, 16, 'atm-l'), 'transform-origin:180px 150px;--atm-a:14deg') + P('M30 500q80 120 170 70t130 -60') + L(30, 600, 330, 600) + rep(3, i => L(30 + i * 150, 600, 30 + i * 150, [500, 594, 524][i], 'atm-s')),
    // La membrana: dos capas de fosfolípidos y un canal por donde pasa lo que no cabe entre ellos.
    celula: () => rep(11, i => { const x = 20 + i * 32; return i === 5 ? R(166, 238, 28, 124) : C(x, 250, 9, 'atm-l') + L(x - 3, 259, x - 3, 294) + L(x + 3, 259, x + 3, 294) + C(x, 350, 9, 'atm-l') + L(x - 3, 341, x - 3, 306) + L(x + 3, 341, x + 3, 306); }) + G('atm-flota', C(180, 190, 4) + C(180, 300, 4) + C(180, 420, 4)) + rep(5, i => C(50 + i * 66, 150 + (i % 2) * 30, 3)) + rep(3, i => C(90 + i * 90, 470 + (i % 2) * 40, 3)),
    // La mitocondria con sus crestas y el cloroplasto con sus pilas de tilacoides.
    organelos: () => G('atm-flota', elip(180, 230, 124, 60) + rep(8, i => P(`M${96 + i * 24} ${i % 2 ? 186 : 274}v${i % 2 ? 52 : -52}`))) + G('atm-flota', elip(180, 450, 132, 64) + rep(4, i => G('atm-respira', rep(3, j => R(92 + i * 48, 430 + j * 13, 32, 8)), `--atm-d:${i * 0.8}s`)), '--atm-d:4s'),
    // El matraz: burbujas que suben mientras la reacción avanza.
    reacciones: () => P('M150 180h60M160 180v110l-70 190a14 14 0 0 0 12 20h156a14 14 0 0 0 12 -20l-70 -190v-110') + L(112, 420, 248, 420, 'atm-s') + rep(6, i => G('atm-flota', C(140 + (i * 37) % 84, 440 + (i * 23) % 44, 3 + (i % 3) * 1.5, 'atm-l'), `--atm-d:${i * 1.1}s`)) + L(60, 580, 300, 580, 'atm-fluye') + P('M290 572l10 8l-10 8'),
    // La pirámide trófica: cada nivel recibe menos energía que el de abajo.
    ecosistemas: () => rep(4, i => R(40 + i * 38, 520 - i * 70, 280 - i * 76, 56, 'atm-l', `data-nivel="${i}"`)) + rep(3, i => L(180, 518 - i * 70, 180, 508 - i * 70, 'atm-fluye')) + G('atm-respira', C(290, 130, 24, 'atm-l') + rep(8, i => { const a = polar(290, 130, 32, i * 45), b = polar(290, 130, 42, i * 45); return L(a[0], a[1], b[0], b[1]); })) + L(268, 152, 200, 300, 'atm-s atm-fluye'),
    // El gas en su cilindro: el émbolo sube y baja con los choques.
    gases: () => { const r = azar(3); return P('M110 160v380h140v-380') + G('atm-flota', L(110, 250, 250, 250) + L(180, 250, 180, 150) + L(150, 150, 210, 150)) + G('atm-deriva', rep(12, () => { const x = 126 + r() * 108, y = 290 + r() * 230, p = polar(x, y, 16, r() * 360); return C(x, y, 5) + L(x, y, p[0], p[1], 'atm-s'); })); },
    // La doble hélice: dos hebras y los peldaños que las unen.
    herencia: () => { const h = s => { let d = ''; for (let y = 90; y <= 570; y += 6) d += `${d ? 'L' : 'M'}${n(180 + s * 62 * Math.sin(y / 38))} ${y}`; return d; }; return G('atm-deriva', P(h(1), '', 'data-hebra') + P(h(-1), '', 'data-hebra') + rep(24, i => { const y = 96 + i * 20, w = 62 * Math.sin(y / 38); return Math.abs(w) < 14 ? '' : L(180 - w, y, 180 + w, y, i % 2 ? 'atm-s' : ''); })); },
    // Tres ondas: a mayor frecuencia, menor longitud; y los frentes que salen de una fuente.
    ondas: () => G('atm-deriva', rep(3, i => P(curva(x => 170 + i * 130 + 30 * Math.sin(x / (30 - i * 9)), -20, 380, 4), i === 1 ? '' : 'atm-s'))) + rep(4, i => G('atm-respira', C(300, 590, 20 + i * 28, 'atm-l'), `--atm-d:${i * 0.9}s`)),
    // Un circuito cerrado: la pila, la resistencia y el bombillo; la corriente da la vuelta.
    electrico: () => P('M70 220h220v240h-220z', 'atm-fluye', 'data-circuito') + L(168, 202, 168, 238) + L(186, 211, 186, 229) + P('M130 460l8 -12l14 24l14 -24l14 24l14 -24l14 24l8 -12') + G('atm-respira', C(290, 340, 20, 'atm-l') + P('M278 328l24 24M302 328l-24 24')) + rep(3, i => L(40, 540 + i * 26, 320, 540 + i * 26, 'atm-s')) + C(70, 340, 4),
    // El planeta, un satélite que lo rodea y un engranaje: ciencia y tecnología sobre el mismo mundo.
    cts: () => C(180, 320, 90, 'atm-l') + elip(180, 320, 38, 90, 'atm-s') + L(90, 320, 270, 320, 'atm-s') + P('M104 270q76 26 152 0M104 370q76 -26 152 0', 'atm-s') + C(180, 320, 140, 'atm-l atm-s') + G('atm-gira', R(312, 312, 16, 16) + L(304, 320, 296, 320) + L(328, 320, 336, 320), 'transform-origin:180px 320px;--atm-t:150s') + G('atm-gira', C(70, 560, 20, 'atm-l') + C(70, 560, 6) + rep(8, i => { const a = polar(70, 560, 20, i * 45), b = polar(70, 560, 30, i * 45); return L(a[0], a[1], b[0], b[1]); }), 'transform-origin:70px 560px;--atm-t:100s'),
  };

  const A = {
    W, H, motivos, ciencias,
    // El mundo de una lección de Matemáticas o de Ciencias del Preicfes («icf-ma-<mundo>-N», «icf-cn-<mundo>-N»), o null.
    de: id => { const m = /^icf-(ma|cn)-([a-z]+)-\d+$/.exec(String(id)); return m && (m[1] === 'ma' ? motivos : ciencias)[m[2]] ? m[2] : null; },
    svg: mundo => (motivos[mundo] || ciencias[mundo] ? `<svg class="atm" data-atm="${mundo}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><g class="atm-capa">${(motivos[mundo] || ciencias[mundo])()}</g></svg>` : ''),
    // Pone el motivo detrás de la explicación (una sola vez).
    pon(root, id) {
      const m = A.de(id);
      if (!m || !root || root.querySelector('.atm')) return null;
      root.insertAdjacentHTML('afterbegin', A.svg(m));
      root.classList.add('con-atm');
      return root.firstElementChild;
    },
    // Al cambiar de paso, el motivo se corre un poco: se siente que se avanza por un lugar.
    mueve(root, i) { const s = root && root.querySelector('.atm-capa'); if (s) s.style.setProperty('--atm-x', -((i * 7) % 28) + 'px'); },
  };
  return A;
})();
;
//#archivo js/explora-simula.js
// Explora · simulaciones dentro de la explicación (spec 2026-12-01-preicfes-mejoras-aprendizaje). Va después de explora-viva.js.
// El estudiante mueve una variable y la escena responde en vivo: el dibujo cambia, la cuenta se escribe sola (`lee`) y una
// frase dice qué pasó (`dice`). Con `predice`, antes de mover nada elige qué cree que va a pasar; al llegar a la meta se le
// dice si lo vio venir y por qué (predecir, mirar, explicar: así se corrige el error típico y no solo se marca).
//   SIM.modelos[nombre] = { alto, v, mandos: { k: { min, max, paso, et, rot? } }, calc(v) → lo que se deduce,
//                           dib(v, K, c) → SVG de 340 × alto, lee(v, c) → TeX, dice(v, c) → frase (≤ 110 letras) }
//   simHaz(nombre, texto, { v, mueve: [mandos], hasta: (c, v) → bool, sol: { k: valor }, predice: { q, ops, bien, porque } }, idea)
//   simMira(nombre, texto, v, momentos, idea)      la misma escena en una explicación que corre sola
//   xpSuma(id, { 'Capítulo que ya está': [pasos] })  añade práctica al final de un capítulo de una lección ya escrita
//   xpLinea(texto, { hitos: [[año, ficha]…], sobra, pista }, idea)   línea de tiempo que se arma arrastrando (Sociales)
// El paso es de tipo `simula` y se dibuja con el motor de `dibujo` (manijas, teclado, VIVA): un modelo nuevo solo trae datos.
const SIM = { modelos: {} };
const XP_SUMA = {};   // lecciones con práctica añadida (el empaquetador las reconoce por aquí)
const XP_CAMBIA = {};   // lecciones con pasos cambiados por xpCambia (también las reconoce el empaquetador)
const XP_CAMBIA_FALLA = [];   // lo que xpCambia no pudo cambiar: ma-hilo exige que quede vacía

// Cambia pasos de una explicación ya escrita (spec 2026-12-03-ma-hilo), sin tocar su archivo. La clave es un trozo del texto
// del paso viejo que aparece en un solo paso; el valor, el paso nuevo, una lista (para meter pasos antes o después) o una
// función (viejo) → paso | lista | null (null lo quita). Cada paso nuevo queda en el capítulo del viejo; si el viejo empezaba
// con «Tu turno.», el nuevo también. La clave '^' añade al principio (después de la primera explicación) y '$', antes del cierre.
function xpCambia(id, cambios) {
  const L = EXPLORA[id];
  if (!L) return void XP_CAMBIA_FALLA.push(`${id} no tiene explicación`);   // una prueba que carga solo parte de las explicaciones
  const turno = '**Tu turno.** ';
  for (const [clave, nuevo] of Object.entries(cambios)) {
    let i, quita = 1;
    if (clave === '^') { i = 1; quita = 0; } else if (clave === '$') { i = L.pasos.findIndex(p => p.tipo === 'cierre'); quita = 0; if (i < 0) i = L.pasos.length; } else {
      const hay = L.pasos.map((p, k) => ((p.texto || '').includes(clave) ? k : -1)).filter(k => k >= 0);
      if (hay.length !== 1) { XP_CAMBIA_FALLA.push(`«${clave}» aparece en ${hay.length} pasos de ${id}`); continue; }
      i = hay[0];
    }
    const viejo = quita ? L.pasos[i] : null, cap = viejo ? viejo.cap : (L.pasos[Math.max(0, i - 1)] || {}).cap || 0;
    const r = typeof nuevo === 'function' ? nuevo(viejo) : nuevo;
    const lista = (Array.isArray(r) ? r : [r]).filter(Boolean).map(p => {
      if (p === viejo) return p;
      const q = { ...p, cap: p.cap ?? cap };
      if (viejo && (viejo.texto || '').startsWith(turno) && q.texto && !q.texto.startsWith(turno) && q.tipo !== 'muestra') q.texto = turno + q.texto;
      return q;
    });
    L.pasos.splice(i, quita, ...lista);
  }
  const hilo = L.pasos.find(p => p.conecta);   // la lección que recuerda el paso del hilo es la que cuenta como anterior
  if (hilo && L.amplia) L.amplia.conecta = hilo.conecta;
  XP_CAMBIA[id] = (XP_CAMBIA[id] || 0) + 1;
}

function xpSuma(id, porCap) {
  const L = EXPLORA[id];
  if (!L) throw new Error(`xpSuma: ${id} no tiene explicación`);
  let n = 0;
  for (const [titulo, nuevos] of Object.entries(porCap)) {
    const c = L.caps.indexOf(titulo);
    if (c < 0 || c === L.caps.length - 1) throw new Error(`xpSuma: ${id} no tiene el capítulo «${titulo}» (o es el problema final)`);
    const fin = L.pasos.reduce((k, p, i) => (p.cap === c ? i : k), -1);
    L.pasos.splice(fin + 1, 0, ...nuevos.map(p => ({ ...p, cap: c, texto: `**Tu turno.** ${p.texto}` })));
    n += nuevos.length;
  }
  XP_SUMA[id] = (XP_SUMA[id] || 0) + n;
}

const simCasi = (a, b) => Math.abs(a - b) < 1e-9;
const simX = x => String(Math.round(x * 100) / 100);                       // en TeX
const simV = x => simX(x).replace('-', '−');                               // en pantalla
const simMil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');   // 10 000

function simHaz(nombre, texto, o, idea) {
  const M = SIM.modelos[nombre];
  if (!M) throw new Error(`simHaz: no hay modelo «${nombre}»`);
  const manijas = (o.mueve || Object.keys(M.mandos)).map(k => ({ k, ...M.mandos[k] }));
  return { tipo: 'simula', sim: nombre, texto, idea, alto: M.alto + 54 * manijas.length + 6, sep: 54, v: { ...M.v, ...o.v }, manijas,
    dib: (v, K) => M.dib(v, K, M.calc(v)), lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)),
    cumple: v => !!o.hasta(M.calc(v), v), sol: o.sol, predice: o.predice || null };
}
function simMira(nombre, texto, v, momentos, idea) {
  const M = SIM.modelos[nombre];
  return xpMira('dibujo', texto, { alto: M.alto, v: { ...M.v, ...v }, dib: (x, K) => M.dib(x, K, M.calc(x)) }, momentos, idea);
}

XP.simula = {
  ini: p => ({ v: { ...p.v }, pred: null }),
  ok: (s, p) => (!p.predice || s.pred != null) && p.cumple(s.v),
  sol: p => ({ v: { ...p.v, ...p.sol }, pred: p.predice ? p.predice.bien : null }),
  lee: (s, p) => p.lee(s.v),
  dice(s, p) {
    if (p.predice && s.pred == null) return 'Antes de mover nada, elige qué crees que va a pasar.';
    if (p.predice && p.cumple(s.v)) return `${s.pred === p.predice.bien ? 'Lo viste venir.' : 'No era eso.'} ${p.predice.porque}`;
    return p.dice(s.v);
  },
};

XPD.simula = (stage, p, s, api) => {
  const pre = p.predice;
  stage.innerHTML = `${pre ? `<div class="xs-pre"><p>${tex(pre.q)}</p><div class="xs-ops">${pre.ops.map((o, k) => `<button type="button" class="xs-op" data-k="${k}">${tex(o)}</button>`).join('')}</div></div>` : ''}<div class="xs-esc"></div>`;
  const box = stage.lastElementChild;
  const pinta = () => {
    if (!pre) return;
    const fin = XP.simula.ok(s, p);
    stage.querySelectorAll('.xs-op').forEach((b, k) => {
      b.classList.toggle('on', s.pred === k); b.disabled = s.pred != null;
      b.classList.toggle('bien', fin && k === pre.bien); b.classList.toggle('mal', fin && s.pred === k && k !== pre.bien);
    });
    box.classList.toggle('xs-espera', s.pred == null); box.inert = s.pred == null;
  };
  const limpia = XPD.dibujo(box, p, { v: { ...s.v } }, { ...api, set(ns, vivo) { s = { ...s, v: ns.v }; api.set(s, vivo); if (!vivo) pinta(); } });
  stage.onclick = e => {
    const b = e.target.closest('.xs-op'); if (!b || s.pred != null) return;
    s = { ...s, pred: +b.dataset.k }; xpTick(); XS.pop(); api.set(s); pinta();
    box.querySelector('svg')?.focus?.({ preventScroll: true });
  };
  pinta();
  return () => limpia?.();
};

// ------------------------------------------------------------------------------------------------- línea de tiempo
// Los hitos van en su orden verdadero; las fichas salen revueltas. Los años ya están en la línea: se ordena por causa.
function xpLinea(texto, o, idea) {
  const n = o.hitos.length, w = Math.min(136, 480 / (n - 1) - 20), x = i => 50 + i * 240 / (n - 1), cx = i => xpClamp(x(i), w / 2 + 2, 338 - w / 2), y = i => (i % 2 ? 150 : 42);
  const fichas = o.hitos.map((_, i) => o.hitos[(i + 2) % n][1]);   // revueltas, siempre igual
  return xpHaz('fichas', texto, { linea: o.hitos, alto: 192, v: {}, pista: o.pista,
    slots: o.hitos.map((h, i) => ({ x: cx(i), y: y(i), w, h: 40 })),
    fichas: [...fichas, ...(o.sobra || [])], meta: o.hitos.map(h => h[1]),
    fondo: K => K.ar(16, 96, 326, 96, 'lm') + o.hitos.map((h, i) => K.l(x(i), i % 2 ? 96 : 62, x(i), i % 2 ? 130 : 96, 'la') + K.c(x(i), 96, 4.5, 'fA')
      + K.t(x(i), i % 2 ? 86 : 116, h[0], 's')).join(''),
    lee: q => (q.every((l, i) => l[0] === o.hitos[i][1]) ? `De ${o.hitos[0][0]} a ${o.hitos[n - 1][0]}: $${o.hitos[n - 1][0] - o.hitos[0][0]}$ años` : '') }, idea);
}

// ------------------------------------------------------------------------------------------------------- modelos
// Circuito de una pila y un bombillo: I = V / R, P = V · I.
SIM.modelos.circuito = {
  alto: 150, v: { V: 6, R: 3 },
  mandos: { V: { min: 1, max: 12, paso: 1, et: 'Voltaje de la pila (V)' }, R: { min: 1, max: 6, paso: 1, et: 'Resistencia (Ω)' } },
  calc: v => ({ I: v.V / v.R, P: v.V * v.V / v.R }),
  dib(v, K, c) {
    const luz = Math.min(1, c.I / 6), t = K.n(Math.max(0.22, 1.5 / c.I));
    let h = `<path class="xl la xv-fluye" d="M60 122 L60 34 L280 34 L280 122 Z" style="animation-duration:${t}s"/>`;
    h += K.r(46, 64, 28, 28, 'fop', 0) + K.l(46, 72, 74, 72) + K.l(53, 84, 67, 84, 'gr') + K.t(40, 83, `${v.V} V`, 's', 'end');
    h += K.r(138, 26, 64, 16, 'fop', 0) + K.pl([[138, 34], [146, 26], [158, 42], [170, 26], [182, 42], [194, 26], [202, 34]], 'lf') + K.t(170, 16, `${v.R} Ω`, 's tf');
    h += K.r(264, 62, 32, 32, 'fop', 0) + `<circle class="xf fG sn" cx="280" cy="78" r="${K.n(14 + 15 * luz)}" opacity="${K.n(0.12 + 0.4 * luz)}"/>` + K.c(280, 78, 13, 'fg');
    h += K.t(170, 76, 'corriente', 's tm') + VV.num(170, 104, simV(c.I), 'A') + K.t(170, 140, `potencia ${simV(c.P)} W`, 's tm');
    return h;
  },
  lee: (v, c) => `$I = \\dfrac{V}{R} = \\dfrac{${v.V}}{${v.R}} = ${simX(c.I)}\\ \\text{A}$`,
  dice: (v, c) => (c.I >= 4 ? 'Mucha corriente: el bombillo brilla fuerte.' : c.I <= 1 ? 'Poca corriente: el bombillo apenas alumbra.' : 'Más voltaje empuja más; más resistencia estorba más.'),
};

// Onda en una cuerda donde siempre viaja a 8 m/s: λ = v / f. Se ven 8 m de cuerda.
SIM.modelos.onda = {
  alto: 150, v: { f: 2, A: 2 },
  mandos: { f: { min: 1, max: 8, paso: 1, et: 'Frecuencia (ondas por segundo)' }, A: { min: 1, max: 4, paso: 1, et: 'Amplitud (cuadros)' } },
  calc: v => ({ lam: 8 / v.f }),
  dib(v, K, c) {
    const X = m => 20 + m * 37.5, y0 = 70, u = 12;
    let h = '';
    for (let k = -4; k <= 4; k++) h += K.l(20, y0 + k * u, 320, y0 + k * u, k ? 'ls' : 'lm d');
    const pts = []; for (let m = 0; m <= 8.001; m += 0.04) pts.push([X(m), y0 - v.A * u * Math.sin(2 * Math.PI * m / c.lam)]);
    h += VV.curva(pts) + K.cota(X(0), 130, X(c.lam), 130, '') + K.t(Math.max(52, (X(0) + X(c.lam)) / 2), 147, `una onda: ${simV(c.lam)} m`, 's');
    return h + K.t(320, 147, 'rapidez: 8 m/s', 's tm', 'end');
  },
  lee: (v, c) => `$\\lambda = \\dfrac{v}{f} = \\dfrac{8}{${v.f}} = ${simX(c.lam)}\\ \\text{m}$`,
  dice: v => `En 8 m caben ${v.f} ${v.f === 1 ? 'onda' : 'ondas'}. La amplitud cambia la altura, no la longitud.`,
};

// Un bloque en agua: flota si su densidad (masa entre volumen) es menor que 1 g/cm³.
SIM.modelos.flota = {
  alto: 160, v: { m: 60, vol: 100 },
  mandos: { m: { min: 20, max: 200, paso: 20, et: 'Masa del bloque (g)' }, vol: { min: 50, max: 200, paso: 50, et: 'Volumen del bloque (cm³)' } },
  calc: v => ({ d: v.m / v.vol, hunde: v.m / v.vol > 1 }),
  dib(v, K, c) {
    const lado = 26 + v.vol * 0.17, sup = 60, fondo = 152, top = c.hunde ? fondo - lado : sup - lado * (1 - c.d);
    let h = K.r(100, sup, 160, fondo - sup, 'fa sn', 0) + K.pl([[100, 40], [100, fondo], [260, fondo], [260, 40]]);
    h += K.r(180 - lado / 2, top, lado, lado, c.hunde ? 'fz' : 'fg', 5) + K.t(180, top + lado / 2 + 5, `${v.m} g`, 's');
    h += K.t(50, 62, 'densidad', 's tm') + VV.num(50, 92, simV(c.d)) + K.t(50, 110, 'g/cm³', 's tm');
    return h + K.t(300, 120, 'agua:', 's tm') + K.t(300, 136, '1 g/cm³', 's tm');
  },
  lee: (v, c) => `$d = \\dfrac{m}{V} = \\dfrac{${v.m}}{${v.vol}} = ${simX(c.d)}\\ \\text{g/cm}^3$`,
  dice: (v, c) => (c.hunde ? 'Más densa que el agua: se hunde hasta el fondo.' : simCasi(c.d, 1) ? 'Igual de densa que el agua: queda justo bajo la superficie.'
    : `Menos densa que el agua: flota, con el ${Math.round(c.d * 100)} % bajo el agua.`),
};

// La escala de pH: cada unidad es un factor de 10.
SIM.modelos.ph = {
  alto: 150, v: { pH: 7 },
  mandos: { pH: { min: 0, max: 14, paso: 1, et: 'pH de la sustancia' } },
  calc: v => ({ veces: 10 ** Math.abs(7 - v.pH), lado: v.pH < 7 ? 'ácida' : v.pH > 7 ? 'básica' : 'neutra' }),
  dib(v, K, c) {
    let h = '';
    for (let k = 0; k <= 14; k++) h += `<rect class="xf ${k < 7 ? 'fF' : k > 7 ? 'fA' : 'fo'} sn" x="${20 + k * 20}" y="98" width="19" height="18" rx="3" opacity="${k === 7 ? 1 : K.n(0.2 + 0.8 * Math.abs(k - 7) / 7)}"/>`;
    const x = 29.5 + v.pH * 20;
    h += K.p([[x - 7, 84], [x + 7, 84], [x, 95]], 'fk') + K.t(20, 136, '0 · muy ácido', 's tm', 'start') + K.t(170, 136, '7', 's tm') + K.t(320, 136, 'muy básico · 14', 's tm', 'end');
    h += v.pH === 7 ? VV.num(170, 44, 'neutra') + K.t(170, 66, 'como el agua pura', 's tm')
      : VV.num(170, 44, `× ${simMil(c.veces)}`, '', v.pH < 7 ? 'tf' : 'ta') + K.t(170, 66, `veces más ${c.lado} que el agua pura`, 's tm');
    return h;
  },
  lee: v => (v.pH === 7 ? '$\\text{pH } 7$' : `$10^{${Math.abs(7 - v.pH)}} = ${simMil(10 ** Math.abs(7 - v.pH)).replace(/ /g, '\\,')}$`),
  dice: (v, c) => (v.pH === 7 ? 'Ni ácida ni básica. Cada paso que te alejes del 7 multiplica por 10.' : `A ${Math.abs(7 - v.pH)} ${Math.abs(7 - v.pH) === 1 ? 'paso' : 'pasos'} del 7: un 10 por cada paso. Es ${c.lado}.`),
};

// Ácido más base: cada H⁺ se junta con un OH⁻ y forma agua. Lo que sobra decide.
SIM.modelos.neutraliza = {
  alto: 150, v: { ac: 6, ba: 0 },
  mandos: { ac: { min: 1, max: 8, paso: 1, et: 'Gotas de ácido' }, ba: { min: 0, max: 10, paso: 1, et: 'Gotas de base' } },
  calc: v => ({ sobra: v.ac - v.ba, agua: Math.min(v.ac, v.ba) }),
  dib(v, K, c) {
    const tono = c.sobra > 0 ? 'ff' : c.sobra < 0 ? 'fa' : 'fo';
    let h = K.r(86, 50, 168, 90, `${tono} sn`, 0) + K.pl([[86, 30], [86, 140], [254, 140], [254, 30]]);
    for (let i = 0; i < Math.max(v.ac, v.ba); i++) {
      const x = 106 + (i % 5) * 32, y = 74 + Math.floor(i / 5) * 40, par = i < c.agua;
      h += K.c(x, y, 13, par ? 'fo' : c.sobra > 0 ? 'fF' : 'fA') + K.t(x, y + 4, par ? 'H₂O' : c.sobra > 0 ? 'H⁺' : 'OH⁻', `s${par ? '' : ' tc'}`);
    }
    return h + K.t(170, 22, c.sobra > 0 ? `sobran ${c.sobra} H⁺: ácida` : c.sobra < 0 ? `sobran ${-c.sobra} OH⁻: básica` : 'no sobra nada: neutra', '');
  },
  lee: (v, c) => `$${v.ac}\\ \\text{H}^+ + ${v.ba}\\ \\text{OH}^- \\to ${c.agua}\\ \\text{H}_2\\text{O}$`,
  dice: (v, c) => (c.sobra > 0 ? 'Cada gota de base apaga una de ácido. Todavía sobra ácido.' : c.sobra < 0 ? 'Te pasaste: ya no queda ácido y sobra base.' : 'Tantas de base como de ácido: todo se volvió agua (y sal).'),
};

// Cuadro de Punnett de un gen con dominancia completa. a, b: 0 = AA, 1 = Aa, 2 = aa.
const SIM_GEN = ['AA', 'Aa', 'aa'];
SIM.modelos.punnett = {
  alto: 170, v: { a: 1, b: 1 },
  mandos: { a: { min: 0, max: 2, paso: 1, et: 'Progenitor 1', rot: v => SIM_GEN[v.a] }, b: { min: 0, max: 2, paso: 1, et: 'Progenitor 2', rot: v => SIM_GEN[v.b] } },
  calc(v) {
    const hijos = [...SIM_GEN[v.a]].flatMap(x => [...SIM_GEN[v.b]].map(y => (x <= y ? x + y : y + x)));
    return { hijos, dom: hijos.filter(g => g.includes('A')).length };
  },
  dib(v, K, c) {
    const x0 = 96, y0 = 46, w = 62, hh = 52, A = [...SIM_GEN[v.a]], B = [...SIM_GEN[v.b]];
    let h = K.t(x0 - 46, y0 + hh + 5, 'P1', 's tm') + K.t(x0 + w, 14, 'P2', 's tm');
    B.forEach((g, j) => { h += K.t(x0 + (j + 0.5) * w, y0 - 10, g, 'b'); });
    A.forEach((g, i) => { h += K.t(x0 - 16, y0 + (i + 0.5) * hh + 6, g, 'b'); });
    c.hijos.forEach((g, k) => { const i = Math.floor(k / 2), j = k % 2; h += K.r(x0 + j * w + 2, y0 + i * hh + 2, w - 4, hh - 4, g.includes('A') ? 'fa' : 'ff', 8) + K.t(x0 + (j + 0.5) * w, y0 + (i + 0.5) * hh + 6, g, 'b'); });
    return h + VV.num(284, 76, `${c.dom} de 4`) + K.t(284, 94, 'dominante', 's tm') + VV.num(284, 132, `${4 - c.dom} de 4`, '', 'tf') + K.t(284, 150, 'recesivo', 's tm');
  },
  lee: (v, c) => `$\\text{${SIM_GEN[v.a]}} \\times \\text{${SIM_GEN[v.b]}}$ · dominante $\\tfrac{${c.dom}}{4}$ · recesivo $\\tfrac{${4 - c.dom}}{4}$`,
  dice: (v, c) => (c.dom === 4 ? 'Todos reciben al menos una A: todos muestran el rasgo dominante.' : c.dom === 0 ? 'Nadie tiene una A que dar: todos muestran el rasgo recesivo.'
    : `De cada 4 hijos se esperan ${c.dom} con el rasgo dominante y ${4 - c.dom} con el recesivo.`),
};

// Pirámide de energía: a cada nivel le llega la décima parte del anterior.
const SIM_NIVEL = ['Productores', 'Herbívoros', 'Carnívoros', 'Supercarnívoros'];
SIM.modelos.piramide = {
  alto: 170, v: { E: 10000, n: 1 },
  mandos: { E: { min: 1000, max: 10000, paso: 1000, et: 'Energía que captan los productores (kJ)', rot: v => `${v.E / 1000}k` }, n: { min: 1, max: 4, paso: 1, et: 'Nivel que miras' } },
  calc: v => ({ niv: [0, 1, 2, 3].map(k => v.E / 10 ** k), llega: v.E / 10 ** (v.n - 1) }),
  dib(v, K, c) {
    const cx = 216, an = [220, 164, 108, 62];
    let h = '';
    c.niv.forEach((e, k) => {
      const y = 132 - k * 40, w = an[k];
      h += K.r(cx - w / 2, y, w, 34, k === v.n - 1 ? 'fa' : 'fc', 7) + K.t(cx, y + 22, `${simMil(e)} kJ`, k === v.n - 1 ? '' : 's') + K.t(cx - w / 2 - 6, y + 22, SIM_NIVEL[k], `s${k === v.n - 1 ? '' : ' tm'}`, 'end');
      if (k) h += K.t(cx + w / 2 + 8, y + 22, '÷ 10', 's tf', 'start');
    });
    return h;
  },
  lee: (v, c) => (v.n === 1 ? `$${simMil(v.E).replace(/ /g, '\\,')}\\ \\text{kJ}$` : `$${simMil(v.E).replace(/ /g, '\\,')}${' \\div 10'.repeat(v.n - 1)} = ${simMil(c.llega).replace(/ /g, '\\,')}\\ \\text{kJ}$`),
  dice: (v, c) => (v.n === 1 ? 'Los productores captan la energía del sol. Sube de nivel y mira cuánta llega.' : `Al nivel ${v.n} llegan ${simMil(c.llega)} kJ: en cada paso solo pasa el 10 %; el resto sale como calor o no se come.`),
};

// Gas en un cilindro con pistón: P = (T / 300) · (8 / V) atm. A 300 K y 4 L, 2 atm.
SIM.modelos.gas = {
  alto: 150, v: { V: 4, T: 300 },
  mandos: { V: { min: 1, max: 8, paso: 1, et: 'Volumen (L)' }, T: { min: 150, max: 600, paso: 150, et: 'Temperatura (K)' } },
  calc: v => ({ P: v.T / 300 * 8 / v.V }),
  dib(v, K, c) {
    const x0 = 24, w = v.V * 27, cal = v.T >= 450;
    let h = K.r(x0, 36, 232, 84, 'fc', 4) + K.r(x0, 36, w, 84, cal ? 'ff' : 'fa', 4);
    h += VV.particulas(x0 + 4, 40, w - 8, 76, 10, { r: 3.5, t: K.n(1.5 * Math.sqrt(300 / v.T)), a: 14, tono: cal ? 'fF' : 'fA' });
    h += K.r(x0 + w, 34, 10, 88, 'fz', 3) + K.l(x0 + w + 10, 78, 262, 78, 'gr') + K.t(x0 + 4, 140, `${v.V} L · ${v.T} K`, 's tm', 'start');
    return h + K.t(302, 60, 'presión', 's tm') + VV.num(302, 90, simV(c.P)) + K.t(302, 108, 'atm', 's tm');
  },
  lee: (v, c) => `$P \\cdot V = ${simX(c.P)} \\cdot ${v.V} = ${simX(c.P * v.V)}$`,
  dice: v => `A ${v.T} K, presión por volumen da ${simV(v.T / 300 * 8)} atm·L. Menos espacio, más choques.`,
};

// Dos empujes sobre un bloque: la fuerza neta entre la masa da la aceleración.
SIM.modelos.fuerzas = {
  alto: 150, v: { F1: 6, F2: 2, m: 2 },
  mandos: { F1: { min: 0, max: 10, paso: 1, et: 'Empuje a la derecha (N)' }, F2: { min: 0, max: 10, paso: 1, et: 'Empuje a la izquierda (N)' }, m: { min: 1, max: 5, paso: 1, et: 'Masa del bloque (kg)' } },
  calc: v => ({ neta: v.F1 - v.F2, a: (v.F1 - v.F2) / v.m }),
  dib(v, K, c) {
    const w = 36 + v.m * 8, y = 104;
    let h = VV.suelo(y) + VV.bloque(170, y, w, 40, `${v.m} kg`);
    if (v.F1) h += VV.flecha(170 + w / 2 + 2, y - 20, 170 + w / 2 + 2 + v.F1 * 9.5, y - 20, 'la') + K.t(170 + w / 2 + 6 + v.F1 * 4.7, y - 28, `${v.F1} N`, 's ta');
    if (v.F2) h += VV.flecha(170 - w / 2 - 2, y - 20, 170 - w / 2 - 2 - v.F2 * 9.5, y - 20, 'lf') + K.t(170 - w / 2 - 6 - v.F2 * 4.7, y - 28, `${v.F2} N`, 's tf');
    h += c.neta ? VV.flecha(170, 126, 170 + c.neta * 9.5, 126, 'lg') + K.t(170 + c.neta * 4.7, 144, `neta: ${Math.abs(c.neta)} N`, 's tg') : K.t(170, 140, 'fuerza neta: 0 N', 's tg');
    return h + K.t(170, 26, `aceleración: ${simV(c.a)} m/s²`, '');
  },
  lee: (v, c) => `$a = \\dfrac{F_{\\text{neta}}}{m} = \\dfrac{${v.F1} - ${v.F2}}{${v.m}} = ${simX(c.a)}\\ \\text{m/s}^2$`,
  dice: (v, c) => (c.neta === 0 ? 'Los empujes se anulan: el bloque no cambia su movimiento.' : `Gana el empuje a la ${c.neta > 0 ? 'derecha' : 'izquierda'}: el bloque acelera hacia allá.`),
};

// Un carro de 2 kg baja sin roce desde 10 m (g = 10): la potencial se vuelve cinética y la suma no cambia.
SIM.modelos.energia = {
  alto: 170, v: { h: 10 },
  mandos: { h: { min: 0, max: 10, paso: 0.5, et: 'Altura del carro (m)' } },
  calc: v => ({ Ep: 20 * v.h, Ec: 200 - 20 * v.h, vel: Math.sqrt(20 * (10 - v.h)) }),
  dib(v, K, c) {
    const Y = h => 150 - h * 11.5, X = h => 26 + Math.acos(xpClamp(2 * h / 10 - 1, -1, 1)) / Math.PI * 150;
    const pts = []; for (let h = 10; h >= -0.001; h -= 0.25) pts.push([X(h), Y(h)]);
    let h = K.pl([[14, Y(10)], ...pts, [196, Y(0)]], 'gr') + K.l(X(v.h), Y(v.h), X(v.h), 150, 'lm d') + K.l(14, 152, 196, 152, 'lm');
    h += VV.bola(X(v.h), Y(v.h) - 10, 9, 'fA') + K.t(Math.min(170, X(v.h) + 16), Math.max(16, Y(v.h) - 16), `${simV(v.h)} m`, 's', 'start');
    h += VV.barra(214, 44, 112, 12, c.Ep / 200, 'fG', 'Potencial', `${simV(c.Ep)} J`) + VV.barra(214, 92, 112, 12, c.Ec / 200, 'fA', 'Cinética', `${simV(c.Ec)} J`);
    return h + K.t(214, 132, 'Total: 200 J', 's tm', 'start') + K.t(214, 152, `Rapidez: ${Math.round(c.vel * 10) / 10} m/s`, 's', 'start');
  },
  lee: (v, c) => `$E_p + E_c = ${simX(c.Ep)} + ${simX(c.Ec)} = 200\\ \\text{J}$`,
  dice: v => (v.h === 10 ? 'Arriba y quieto: toda la energía es potencial.' : v.h === 0 ? 'Abajo: toda se volvió cinética. Va a su máxima rapidez.' : 'Lo que pierde de potencial lo gana de cinética: la suma no cambia.'),
};

// Hielo a −40 °C en la estufa: sube, se queda en 0 mientras se derrite, sube y se queda en 100 mientras hierve.
SIM.modelos.calienta = {
  alto: 170, v: { t: 0 },
  mandos: { t: { min: 0, max: 12, paso: 1, et: 'Minutos en la estufa' } },
  calc(v) {
    const t = v.t, T = t <= 1 ? -40 + 40 * t : t <= 5 ? 0 : t <= 9 ? (t - 5) * 25 : 100;   // el hielo se calienta más rápido que el agua
    return { T, plano: (t > 1 && t < 5) || t > 9, estado: t <= 1 ? 'sólido' : t < 5 ? 'se derrite' : t <= 9 ? 'líquido' : 'hierve',
      sueltas: xpClamp(Math.round((t - 1) * 9 / 4), 0, 9), gas: xpClamp(Math.round((t - 9) * 3), 0, 9) };
  },
  dib(v, K, c) {
    const T = t => SIM.modelos.calienta.calc({ t }).T, px = t => 160 + t * 13.5, py = g => 136 - (g + 20) * 0.78;
    let h = K.pl([[18, 46], [18, 150], [112, 150], [112, 46]]);
    for (let i = 0; i < 9 - c.sueltas; i++) h += K.c(42 + (i % 3) * 23, 136 - Math.floor(i / 3) * 23, 9, 'fa');
    if (c.sueltas - c.gas > 0) h += VV.particulas(22, 96, 86, 50, c.sueltas - c.gas, { r: 8, a: 7, t: 2.2, tono: 'fa', semilla: 3 });
    if (c.gas) h += VV.particulas(22, 50, 86, 50, c.gas, { r: 6, a: 16, t: 0.9, tono: 'ff', semilla: 7 });
    h += K.t(65, 30, `${simV(c.T)} °C`, 'b') + K.t(65, 166, c.estado, 's tm');
    h += K.l(160, 152, 326, 152, 'lm') + K.l(160, 152, 160, 30, 'lm') + K.l(160, py(0), 322, py(0), 'ls') + K.l(160, py(100), 322, py(100), 'ls');
    h += K.t(154, py(0) + 4, '0', 's tm', 'end') + K.t(154, py(100) + 4, '100', 's tm', 'end') + K.t(326, 168, 'minutos', 's tm', 'end') + K.t(164, 24, '°C', 's tm', 'start');
    const todo = [], hecho = [];
    for (let t = 0; t <= 12; t++) { todo.push([px(t), py(T(t))]); if (t <= v.t) hecho.push([px(t), py(T(t))]); }
    return h + K.pl(todo, 'lm d') + (hecho.length > 1 ? VV.curva(hecho) : '') + VV.punto(px(v.t), py(c.T), c.plano ? 'fG' : 'fA');
  },
  lee: (v, c) => `$${simX(c.T)}\\ ^{\\circ}\\text{C}$ · ${c.estado}`,
  dice: (v, c) => (c.plano ? 'Tramo plano: el calor sigue entrando, pero se gasta en soltar las partículas.' : v.t === 5 ? 'Ya todo es líquido: desde aquí la temperatura vuelve a subir.'
    : v.t === 9 ? 'Llegó a 100 °C: empieza a hervir.' : 'La temperatura sube: las partículas se agitan cada vez más.'),
};

// Mercado de un producto: se piden 12 − p (+ 2 por cada punto de ganas) y se ofrecen p (+ 2 por cada punto de cosecha).
SIM.modelos.mercado = {
  alto: 190, v: { p: 9, dem: 0, ofe: 0 },
  mandos: { p: { min: 2, max: 10, paso: 1, et: 'Precio (miles de pesos)' }, dem: { min: -2, max: 2, paso: 1, et: 'Ganas de comprar' }, ofe: { min: -2, max: 2, paso: 1, et: 'Tamaño de la cosecha' } },
  calc(v) {
    const qd = Math.max(0, 12 - v.p + 2 * v.dem), qs = Math.max(0, v.p + 2 * v.ofe);
    return { qd, qs, dif: qs - qd, eq: 6 + v.dem - v.ofe };
  },
  dib(v, K, c) {
    const E = VV.ejes(52, 168, 250, 148, { xmax: 16, ymax: 12, xl: 'cantidad', yl: 'precio' });
    const linea = f => { const l = []; for (let p = 0; p <= 12; p += 0.5) { const q = f(p); if (q >= 0 && q <= 16) l.push([E.px(q), E.py(p)]); } return l; };
    const D = linea(p => 12 - p + 2 * v.dem), O = linea(p => p + 2 * v.ofe), y = E.py(v.p);
    let h = E.h + VV.curva(D, 'lf gr') + VV.curva(O, 'la gr') + K.t(D.at(-1)[0] + 8, D.at(-1)[1] + 4, 'demanda', 's tf', 'start') + K.t(O[0][0] + 10, O[0][1] + (O[0][1] > 160 ? -6 : 4), 'oferta', 's ta', 'start');
    h += K.l(52, y, 302, y, 'lm d') + K.t(46, y + 4, v.p, 's', 'end');
    if (c.dif) h += K.l(E.px(c.qd), y, E.px(c.qs), y, 'lg gr') + K.t(xpClamp((E.px(c.qd) + E.px(c.qs)) / 2, 90, 280), y - 9, c.dif > 0 ? `sobran ${c.dif}` : `faltan ${-c.dif}`, 's tg');
    return h + K.c(E.px(c.qd), y, 5.5, 'fF') + K.c(E.px(c.qs), y, 5.5, 'fA') + (c.dif ? '' : VV.punto(E.px(c.qs), y, 'fG'));
  },
  lee: (v, c) => `Se ofrecen $${c.qs}$ y se piden $${c.qd}$${c.dif ? ` · ${c.dif > 0 ? 'sobran' : 'faltan'} $${Math.abs(c.dif)}$` : ''}`,
  dice: (v, c) => (c.dif > 0 ? 'Sobra producto: para venderlo, los vendedores bajan el precio.' : c.dif < 0 ? 'Falta producto: hay quien paga más, y el precio sube.' : 'Se ofrece justo lo que se pide: este es el precio de equilibrio.'),
};
;
//#archivo js/explora-simula-2.js
// Explora · segunda tanda de modelos del kit SIM (spec 2026-12-01-preicfes-mejoras-aprendizaje). Va después de explora-simula.js.

// Mezclar agua caliente (80 °C) con fría (20 °C): la mezcla queda en el promedio que pesa cada cantidad.
SIM.modelos.mezcla = {
  alto: 160, v: { a: 2, b: 2 },
  mandos: { a: { min: 1, max: 4, paso: 1, et: 'Vasos de agua caliente (80 °C)' }, b: { min: 1, max: 4, paso: 1, et: 'Vasos de agua fría (20 °C)' } },
  calc: v => ({ T: (80 * v.a + 20 * v.b) / (v.a + v.b) }),
  dib(v, K, c) {
    const vaso = (x, n, cls, t) => K.r(x - 26, 132 - n * 22, 52, n * 22, `${cls} sn`, 0) + K.pl([[x - 26, 34], [x - 26, 132], [x + 26, 132], [x + 26, 34]]) + K.t(x, 150, t, 's tm');
    const f = (c.T - 20) / 60;
    let h = vaso(52, v.a, 'ff', '80 °C') + vaso(130, v.b, 'fa', '20 °C') + VV.flecha(166, 90, 206, 90, 'lm');
    h += K.r(222, 132 - (v.a + v.b) * 11, 96, (v.a + v.b) * 11, 'fa sn', 0) + `<rect class="xf ff sn" x="222" y="${K.n(132 - (v.a + v.b) * 11)}" width="96" height="${(v.a + v.b) * 11}" opacity="${K.n(f)}"/>`;
    return h + K.pl([[222, 34], [222, 132], [318, 132], [318, 34]]) + VV.num(270, 28, simV(c.T), '°C') + K.t(270, 150, 'la mezcla', 's tm');
  },
  lee: (v, c) => `$\\dfrac{${v.a} \\cdot 80 + ${v.b} \\cdot 20}{${v.a} + ${v.b}} = ${simX(c.T)}\\ ^{\\circ}\\text{C}$`,
  dice: (v, c) => (v.a === v.b ? 'Cantidades iguales: queda justo en la mitad, 50 °C.' : `Hay más agua ${v.a > v.b ? 'caliente' : 'fría'}: la mezcla queda más cerca de ${v.a > v.b ? 80 : 20} °C.`),
};

// Ósmosis: una célula con 5 de sal por dentro. El agua va hacia donde hay más sal.
SIM.modelos.osmosis = {
  alto: 160, v: { fuera: 1 },
  mandos: { fuera: { min: 0, max: 10, paso: 1, et: 'Sal en el agua de afuera' } },
  calc: v => ({ neto: 5 - v.fuera, r: 34 + (5 - v.fuera) * 3.2 }),
  dib(v, K, c) {
    let h = K.r(20, 14, 200, 136, 'fc', 10) + VV.particulas(26, 20, 188, 124, v.fuera * 2, { r: 2.6, a: 4, t: 3, tono: 'fF', semilla: 5 });
    h += K.c(120, 82, c.r, 'fa') + VV.particulas(120 - c.r * 0.6, 82 - c.r * 0.6, c.r * 1.2, c.r * 1.2, 10, { r: 2.6, a: 3, t: 3, tono: 'fF', semilla: 9 });
    if (c.neto > 0) h += VV.flecha(34, 82, 120 - c.r - 4, 82, 'la') + VV.flecha(206, 82, 120 + c.r + 4, 82, 'la');
    if (c.neto < 0) h += VV.flecha(120 - c.r - 2, 82, 30, 82, 'la') + VV.flecha(120 + c.r + 2, 82, 210, 82, 'la');
    h += K.t(280, 40, 'sal adentro', 's tm') + VV.num(280, 68, '5') + K.t(280, 100, 'sal afuera', 's tm') + VV.num(280, 128, v.fuera, '', 'tf');
    return h;
  },
  lee: (v, c) => (c.neto === 0 ? 'Igual de salado adentro y afuera' : `El agua ${c.neto > 0 ? 'entra' : 'sale'}: hay más sal ${c.neto > 0 ? 'adentro' : 'afuera'}`),
  dice: (v, c) => (c.neto === 0 ? 'Entra tanta agua como sale: la célula conserva su tamaño.' : c.neto > 0 ? 'Afuera hay menos sal: el agua entra y la célula se hincha.' : 'Afuera hay más sal: el agua sale y la célula se arruga.'),
};

// Un rayo de luz llega a una superficie: se refleja con el mismo ángulo y, si abajo hay otro material, se dobla al entrar.
SIM.modelos.rayo = {
  alto: 170, v: { i: 30, n: 1 },
  mandos: { i: { min: 10, max: 80, paso: 10, et: 'Ángulo con que llega (grados)' }, n: { min: 1, max: 2, paso: 0.5, et: 'Cuánto frena la luz el material de abajo' } },
  calc: v => ({ refl: v.i, refr: v.n === 1 ? v.i : Math.round(Math.asin(Math.sin(v.i * Math.PI / 180) / v.n) * 18000 / Math.PI) / 100 }),
  dib(v, K, c) {
    const O = [170, 86], L = 74, g = a => a * Math.PI / 180;
    const P = (a, s) => [O[0] + s * L * Math.sin(g(a)), O[1] - L * Math.cos(g(a))];   // punto arriba, a `a` grados de la normal
    const A = P(v.i, -1), B = P(c.refl, 1), C = [O[0] + L * Math.sin(g(c.refr)), O[1] + L * Math.cos(g(c.refr))];
    let h = K.r(20, 86, 300, 80, v.n > 1 ? 'fa sn' : 'fc sn', 0) + K.l(20, 86, 320, 86) + K.l(170, 8, 170, 164, 'lm d');
    h += VV.flecha(A[0], A[1], O[0], O[1], 'lg') + K.t(A[0] - 6, A[1] + 4, 'llega', 's tm', 'end');
    if (v.n > 1) h += VV.flecha(O[0], O[1], B[0], B[1], 'lg') + K.t(B[0] + 6, B[1] + 4, `rebota a ${simV(c.refl)}°`, 's', 'start');   // sin cambio de material no hay superficie que refleje
    h += VV.flecha(O[0], O[1], C[0], C[1], v.n > 1 ? 'la' : 'lm') + K.t(Math.min(C[0] + 8, 250), Math.min(162, C[1] + 2), `sigue a ${Math.round(c.refr)}°`, 's', 'start');
    return h + K.t(28, 104, v.n > 1 ? (v.n > 1.5 ? 'cristal denso' : 'vidrio') : 'aire', 's tm', 'start') + K.t(28, 78, 'aire', 's tm', 'start') + K.t(164, 162, 'normal', 's tm', 'end');
  },
  lee: (v, c) => (v.n === 1 ? `Llega a $${v.i}^{\\circ}$ y sigue derecho` : '') || `Llega a $${v.i}^{\\circ}$ · rebota a $${v.i}^{\\circ}$ · entra a $${Math.round(c.refr)}^{\\circ}$`,
  dice: v => (v.n === 1 ? 'Abajo también hay aire: no hay superficie que la refleje ni la doble, y la luz sigue derecho.' : 'Al entrar a un material que la frena, la luz se acerca a la normal.'),
};

// Un átomo: los protones dicen qué elemento es; los neutrones, su masa; los electrones, su carga.
const SIM_ELEM = ['', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'];
const SIM_ELEMN = ['', 'hidrógeno', 'helio', 'litio', 'berilio', 'boro', 'carbono', 'nitrógeno', 'oxígeno', 'flúor', 'neón'];
SIM.modelos.atomo = {
  alto: 160, v: { p: 1, n: 0, e: 1 },
  mandos: { p: { min: 1, max: 10, paso: 1, et: 'Protones' }, n: { min: 0, max: 10, paso: 1, et: 'Neutrones' }, e: { min: 0, max: 10, paso: 1, et: 'Electrones' } },
  calc: v => ({ sim: SIM_ELEM[v.p], nombre: SIM_ELEMN[v.p], masa: v.p + v.n, carga: v.p - v.e }),
  dib(v, K, c) {
    const cx = 110, cy = 80, pos = (k, r0) => { const a = k * 2.4, r = r0 * Math.sqrt((k + 0.5) / 20); return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    let h = `<circle class="xl lm d" cx="${cx}" cy="${cy}" r="46"/><circle class="xl lm d" cx="${cx}" cy="${cy}" r="66"/>`;
    for (let k = 0; k < v.p + v.n; k++) { const q = pos(k, 30); h += K.c(q[0], q[1], 5.5, k < v.p ? 'fF' : 'fz'); }
    for (let k = 0; k < v.e; k++) { const dentro = k < 2, m = dentro ? Math.min(2, v.e) : v.e - 2, a = (dentro ? k : k - 2) / m * 2 * Math.PI - 1.2, r = dentro ? 46 : 66; h += K.c(cx + r * Math.cos(a), cy + r * Math.sin(a), 4.5, 'fA'); }
    const carga = c.carga === 0 ? '' : `${Math.abs(c.carga) > 1 ? Math.abs(c.carga) : ''}${c.carga > 0 ? '+' : '−'}`;
    h += VV.num(268, 62, c.sim) + K.t(240, 44, c.masa, 's', 'end') + K.t(296, 44, carga, 's tf', 'start') + K.t(268, 86, c.nombre, 's tm');
    return h + K.t(268, 112, `masa ${c.masa}`, 's') + K.t(268, 132, c.carga === 0 ? 'neutro' : `ion ${carga}`, `s${c.carga ? ' tf' : ''}`);
  },
  lee: (v, c) => `$^{${c.masa}}\\text{${c.sim}}$ · masa $${v.p} + ${v.n} = ${c.masa}$ · carga $${v.p} - ${v.e} = ${c.carga}$`,
  dice: (v, c) => `Con ${v.p} ${v.p === 1 ? 'protón' : 'protones'} es ${c.nombre}. ${c.carga === 0 ? 'Tantos electrones como protones: neutro.' : c.carga > 0 ? 'Le faltan electrones: ion positivo.' : 'Le sobran electrones: ion negativo.'}`,
};

// Diluir: los gramos de soluto no cambian; al agregar agua baja la concentración.
SIM.modelos.diluye = {
  alto: 160, v: { g: 40, V: 2 },
  mandos: { g: { min: 10, max: 60, paso: 10, et: 'Soluto (g)' }, V: { min: 1, max: 6, paso: 1, et: 'Volumen de la disolución (L)' } },
  calc: v => ({ conc: v.g / v.V }),
  dib(v, K, c) {
    const top = 140 - v.V * 17;
    let h = K.r(60, top, 110, v.V * 17, 'fc sn', 0) + `<rect class="xf fA sn" x="60" y="${top}" width="110" height="${v.V * 17}" opacity="${K.n(Math.min(0.9, 0.08 + c.conc / 70))}"/>`;
    h += VV.particulas(64, top + 4, 102, v.V * 17 - 8, v.g / 5, { r: 2.6, a: 5, t: 2.6, tono: 'fk', semilla: 4 }) + K.pl([[60, 30], [60, 140], [170, 140], [170, 30]]);
    for (let k = 1; k <= 6; k++) h += K.l(170, 140 - k * 17, 178, 140 - k * 17, 'lm') + (k % 2 ? '' : K.t(182, 144 - k * 17, `${k} L`, 's tm', 'start'));
    return h + K.t(270, 50, 'concentración', 's tm') + VV.num(270, 82, simV(c.conc)) + K.t(270, 102, 'g por litro', 's tm') + K.t(115, 156, `${v.g} g de soluto`, 's');
  },
  lee: (v, c) => `$C = \\dfrac{\\text{soluto}}{\\text{volumen}} = \\dfrac{${v.g}}{${v.V}} = ${simX(c.conc)}\\ \\text{g/L}$`,
  dice: v => `Los ${v.g} g siguen ahí: con más agua quedan más repartidos, y con menos, más juntos.`,
};

// Inflación: un salario de 10 canastas. Si los precios suben más que el salario, alcanza para menos.
SIM.modelos.precios = {
  alto: 160, v: { s: 0, i: 10 },
  mandos: { s: { min: 0, max: 20, paso: 5, et: 'Cuánto sube el salario (%)' }, i: { min: 0, max: 20, paso: 5, et: 'Cuánto suben los precios (%)' } },
  calc: v => ({ alcanza: Math.round(1000 * (100 + v.s) / (100 + v.i)) / 100 }),
  dib(v, K, c) {
    let h = VV.barra(30, 34, 170, 14, (100 + v.s) / 125, 'fA', 'Salario', `${100 + v.s}`) + VV.barra(30, 78, 170, 14, (100 + v.i) / 125, 'fF', 'Precio de 10 canastas', `${100 + v.i}`);
    for (let k = 0; k < 12; k++) { const lleno = xpClamp(c.alcanza - k, 0, 1), x = 34 + k * 14.5; h += K.r(x, 118, 11, 22, 'fc', 3) + (lleno > 0 ? `<rect class="xf fG sn" x="${x}" y="${K.n(140 - 22 * lleno)}" width="11" height="${K.n(22 * lleno)}" rx="2"/>` : ''); }
    return h + K.t(30, 110, 'Canastas que alcanzas a comprar', 's tm', 'start') + VV.num(272, 82, simV(c.alcanza), '', c.alcanza < 10 ? 'tf' : 'ta') + K.t(272, 102, 'canastas', 's tm') + K.t(272, 124, 'antes: 10', 's tm');
  },
  lee: (v, c) => `$10 \\times \\dfrac{${100 + v.s}}{${100 + v.i}} = ${simX(c.alcanza)}$ canastas`,
  dice: (v, c) => (c.alcanza < 10 ? 'Los precios subieron más que el salario: hay más plata, pero alcanza para menos.' : c.alcanza > 10 ? 'El salario subió más que los precios: alcanza para más.' : 'Subieron igual: alcanza para lo mismo que antes.'),
};

// Interés: 100 mil pesos a una tasa anual. El simple suma lo mismo cada año; el compuesto multiplica.
SIM.modelos.interes = {
  alto: 180, v: { r: 10, t: 0 },
  mandos: { t: { min: 0, max: 10, paso: 1, et: 'Años' }, r: { min: 5, max: 20, paso: 5, et: 'Tasa anual (%)' } },
  calc: v => ({ simple: 100 + v.r * v.t, comp: Math.round(100 * (1 + v.r / 100) ** v.t * 10) / 10 }),
  dib(v, K) {
    const E = VV.ejes(46, 158, 200, 132, { xmax: 10, ymax: 700, xl: 'años' }), f = t => 100 * (1 + v.r / 100) ** t, s = t => 100 + v.r * t;
    const S = [], C = []; for (let t = 0; t <= 10; t++) { S.push([E.px(t), E.py(s(t))]); C.push([E.px(t), E.py(f(t))]); }
    let h = E.h + K.pl(S, 'lm d') + K.pl(C, 'lm d') + VV.curva(S.slice(0, v.t + 1), 'lg gr') + VV.curva(C.slice(0, v.t + 1), 'la gr');
    h += K.c(E.px(v.t), E.py(s(v.t)), 5, 'fG') + K.c(E.px(v.t), E.py(f(v.t)), 5, 'fA') + K.l(46, E.py(200), 246, E.py(200), 'ls') + K.t(40, E.py(200) + 4, '200', 's tm', 'end') + K.t(40, E.py(100) + 4, '100', 's tm', 'end');
    return h + K.t(294, 44, 'compuesto', 's ta') + VV.num(294, 72, simV(Math.round(f(v.t)))) + K.t(294, 108, 'simple', 's tg') + VV.num(294, 136, simV(s(v.t)), '', 'tg');
  },
  lee: (v, c) => `Simple: $100 + ${v.r} \\cdot ${v.t} = ${c.simple}$ · compuesto: $100 \\cdot ${simX(1 + v.r / 100)}^{${v.t}} = ${simX(c.comp)}$`,
  dice: (v, c) => (v.t === 0 ? 'Año cero: los dos empiezan en 100 mil. Avanza los años.' : v.t === 1 ? 'El primer año ganan lo mismo. La diferencia aparece después.' : `El compuesto ya le lleva ${simV(Math.round((c.comp - c.simple) * 10) / 10)} mil al simple: gana interés sobre el interés.`),
};

// Cinco datos en una recta: cuatro quietos (4, 5, 6, 7) y uno que se mueve. La media se deja jalar; la mediana, casi no.
SIM.modelos.media = {
  alto: 150, v: { x: 8 },
  mandos: { x: { min: 0, max: 20, paso: 1, et: 'El quinto dato' } },
  calc(v) { const d = [4, 5, 6, 7, v.x].sort((a, b) => a - b); return { media: (22 + v.x) / 5, mediana: d[2] }; },
  dib(v, K, c) {
    const X = x => 30 + x * 14;
    let h = K.l(30, 100, 310, 100, 'lm');
    for (let x = 0; x <= 20; x += 5) h += K.l(X(x), 96, X(x), 104, 'lm') + K.t(X(x), 120, x, 's tm');
    for (const x of [4, 5, 6, 7]) h += K.c(X(x), 88, 7, 'fz');
    h += K.c(X(v.x), [4, 5, 6, 7].includes(v.x) ? 72 : 88, 7, 'fF');
    h += K.l(X(c.media), 36, X(c.media), 100, 'la') + K.t(xpClamp(X(c.media), 60, 280), 28, `media ${simV(c.media)}`, 's ta');
    return h + K.l(X(c.mediana), 52, X(c.mediana), 100, 'lg d') + K.t(xpClamp(X(c.mediana), 60, 280), 144, `mediana ${c.mediana}`, 's tg');
  },
  lee: (v, c) => `$\\dfrac{4 + 5 + 6 + 7 + ${v.x}}{5} = ${simX(c.media)}$ · el del centro: $${c.mediana}$`,
  dice: (v, c) => (v.x > 9 ? 'Un dato lejano jala la media hacia él; la mediana sigue en el centro del grupo.' : v.x < 3 ? 'Un dato muy bajo también jala la media; la mediana casi no se entera.' : 'Con los datos juntos, la media y la mediana quedan cerca.'),
};
;
//#archivo js/explora-ilustra.js
// Explora · ilustraciones con volumen y movimiento (spec 2026-12-04-ilustraciones-vivas). Va después de explora-simula-2.js.
// Kit `IL`: piezas que devuelven SVG (340 de ancho) en estilo plano con volumen: cada objeto lleva sombra de contacto, tres
// tonos (cara de arriba clara, frente medio, costado oscuro: la luz viene de arriba a la izquierda) y un brillo. Los colores
// los pone css/explora.css por familia (a azul, b cian, c turquesa, d lima, n neutro): aquí no hay ningún color escrito.
//   IL.caja, IL.pelota, IL.rueda, IL.carro, IL.pesa, IL.cuerda, IL.flecha, IL.suelo, IL.sombra, IL.txt, IL.pastilla, IL.iso
//   IL.suave (suavizado exponencial), IL.resorte, IL.bucle (un solo bucle que se detiene solo), IL.particulas, IL.punto
// Paso `vive`: un MUNDO que corre con la física de verdad y se manipula sobre el dibujo (se arrastra la punta de una flecha;
// los parámetros van en deslizadores). Lo que se ve coincide con los números que se muestran.
//   IL.mundos[nombre] = { alto, dura, v, mandos, asas: { k: { en(v, vis) → [x, y], de(x, y, v) → valor } }, calc(v),
//                         ini(v) → estado, paso(estado, v, dt) → ¿sigue?, dib(estado, v, vis, o) → SVG, lee, dice, voz(v) }
//   ilHaz(nombre, texto, { v, mueve, hasta, sol, predice }, idea)     mismas opciones que simHaz
const IL = { mundos: {}, W: 340 };
{
  const n = x => +(+x).toFixed(1);
  const num = (x, d = 1) => String(Math.round(x * 10 ** d) / 10 ** d).replace('-', '−');   // decimales con punto, como en toda la app
  IL.num = num;

  // ------------------------------------------------------------------------------------------------------- piezas
  // Sombra de contacto: se encoge y se aclara cuando el objeto sube `h` px.
  IL.sombra = (x, y, w, h = 0) => `<ellipse class="il-som" cx="${n(x)}" cy="${n(y)}" rx="${n(w / 2 * (1 - Math.min(0.6, h / 120)))}" ry="${n(Math.max(1.5, w / 11) * (1 - Math.min(0.5, h / 140)))}" opacity="${n(0.24 * (1 - Math.min(0.7, h / 100)) * 100) / 100}"/>`;
  // Texto con halo del color del papel: se lee sobre cualquier cosa.
  IL.txt = (x, y, s, cls = '') => `<text class="il-tx${cls ? ` ${cls}` : ''}" x="${n(x)}" y="${n(y)}">${s}</text>`;
  IL.pastilla = (x, y, s, fam = 'n') => { const w = 14 + String(s).length * 7.2; return `<g class="il-pas"><rect class="il-${fam}t" x="${n(x - w / 2)}" y="${n(y - 9)}" width="${n(w)}" height="18" rx="9"/><text class="il-pt" x="${n(x)}" y="${n(y + 4)}">${s}</text></g>`; };
  // Caja con volumen: (cx, base) es el centro de su apoyo. `d` = cuánto se ve la cara de arriba y el costado.
  IL.caja = (cx, base, w, h, fam = 'n', etiqueta = '', d = 8) => {
    const x = cx - w / 2, y = base - h, t = `il-${fam}t`;
    return `<g class="il-obj">${IL.sombra(cx + d / 2, base + 2, w + d + 8)}`
      + `<polygon class="il-${fam}3 ${t}s" points="${n(x + w)},${n(y)} ${n(x + w + d)},${n(y - d)} ${n(x + w + d)},${n(base - d)} ${n(x + w)},${n(base)}"/>`
      + `<polygon class="il-${fam}1 ${t}s" points="${n(x)},${n(y)} ${n(x + d)},${n(y - d)} ${n(x + w + d)},${n(y - d)} ${n(x + w)},${n(y)}"/>`
      + `<rect class="il-${fam}2 ${t}s" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="3"/>`
      + `<path class="il-${fam}3" d="M${n(x + 5)} ${n(base - 5)} L${n(x + w - 5)} ${n(y + 5)} l0 5 L${n(x + 5)} ${n(base)}z" opacity=".45"/>`
      + `<rect class="il-bri" x="${n(x + 4)}" y="${n(y + 3.5)}" width="${n(w - 8)}" height="4" rx="2"/>`
      + (etiqueta ? IL.pastilla(cx, y + h / 2, etiqueta, fam) : '') + '</g>';
  };
  // Pelota a `altura` px del suelo (x, y = centro): la sombra queda en el suelo.
  IL.pelota = (x, y, r, fam = 'b', altura = 0) => `<g class="il-obj">${IL.sombra(x, y + r + altura, r * 2.2, altura)}`
    + `<circle class="il-${fam}2 il-${fam}ts" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`
    + `<path class="il-${fam}3" d="M${n(x + r * 0.71)} ${n(y - r * 0.71)} A${n(r)} ${n(r)} 0 0 1 ${n(x - r * 0.71)} ${n(y + r * 0.71)} A${n(r * 1.35)} ${n(r * 1.35)} 0 0 0 ${n(x + r * 0.71)} ${n(y - r * 0.71)}z" opacity=".7"/>`
    + `<ellipse class="il-bri" cx="${n(x - r * 0.35)}" cy="${n(y - r * 0.42)}" rx="${n(r * 0.3)}" ry="${n(r * 0.2)}" transform="rotate(-35 ${n(x - r * 0.35)} ${n(y - r * 0.42)})"/></g>`;
  // Polea o rueda: los rayos giran con `ang` (radianes). Si la cuerda corre s, ang = s / r.
  IL.rueda = (x, y, r, ang = 0, fam = 'n') => {
    let rayos = '';
    for (let i = 0; i < 4; i++) { const a = ang + i * Math.PI / 4; rayos += `<line class="il-${fam}ts" x1="${n(x - Math.cos(a) * r * 0.78)}" y1="${n(y - Math.sin(a) * r * 0.78)}" x2="${n(x + Math.cos(a) * r * 0.78)}" y2="${n(y + Math.sin(a) * r * 0.78)}"/>`; }
    return `<g class="il-obj"><circle class="il-${fam}3 il-${fam}ts" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/><circle class="il-${fam}1" cx="${n(x)}" cy="${n(y)}" r="${n(r * 0.8)}"/>${rayos}`
      + `<circle class="il-${fam}2 il-${fam}ts" cx="${n(x)}" cy="${n(y)}" r="${n(r * 0.24)}"/><path class="il-bri il-lin" d="M${n(x - r * 0.62)} ${n(y - r * 0.5)} A${n(r * 0.8)} ${n(r * 0.8)} 0 0 1 ${n(x + r * 0.1)} ${n(y - r * 0.79)}"/></g>`;
  };
  // Carrito de laboratorio: plataforma con bisel, ranura, tornillos, dos ganchos y ruedas que giran `ang`. Tapa en base − 28.
  IL.carro = (cx, base, w, ang = 0, fam = 'n') => {
    const R = 9, h = 16, d = 7, x = cx - w / 2, y = base - R - 3 - h, t = `il-${fam}ts`, gy = y + h / 2;
    const gancho = (gx, s) => `<path class="il-gan ${t}" d="M${n(gx)} ${n(gy)} h${n(s * 5)} a3.6 3.6 0 1 ${s > 0 ? 1 : 0} ${n(s * 0.1)} 0.1"/>`;
    return `<g class="il-obj">${IL.sombra(cx + 3, base + 2, w + 22)}${gancho(x, -1)}${gancho(x + w + d * 0.4, 1)}`
      + IL.rueda(x + 16, base - R, R, ang, fam) + IL.rueda(x + w - 16, base - R, R, ang, fam)
      + `<polygon class="il-${fam}3 ${t}" points="${n(x + w)},${n(y)} ${n(x + w + d)},${n(y - d)} ${n(x + w + d)},${n(y + h - d)} ${n(x + w)},${n(y + h)}"/>`
      + `<polygon class="il-${fam}1 ${t}" points="${n(x)},${n(y)} ${n(x + d)},${n(y - d)} ${n(x + w + d)},${n(y - d)} ${n(x + w)},${n(y)}"/>`
      + `<rect class="il-${fam}2 ${t}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${h}" rx="3"/>`
      + `<rect class="il-bri" x="${n(x + 4)}" y="${n(y + 2.4)}" width="${n(w - 8)}" height="2.4" rx="1.2"/>`
      + `<path class="il-ran ${t}" d="M${n(x + 12)} ${n(y + h - 4)} H${n(x + w - 12)}"/>`
      + [[x + 5.5, y + 8.5], [x + w - 5.5, y + 8.5]].map(([a, b]) => `<circle class="il-tor" cx="${n(a)}" cy="${n(b)}" r="1.5"/>`).join('') + '</g>';
  };
  // Pesa de laboratorio (cilindro ranurado) apoyada en `base`.
  IL.pesa = (cx, base, w, h = 7, fam = 'n') => {
    const x = cx - w / 2, y = base - h, t = `il-${fam}ts`;
    return `<g class="il-obj"><path class="il-${fam}2 ${t}" d="M${n(x)} ${n(y)} v${h} a${n(w / 2)} 3 0 0 0 ${n(w)} 0 v${-h}z"/>`
      + `<path class="il-${fam}3" d="M${n(x + w * 0.66)} ${n(y + 1)} v${n(h + 1.3)} a${n(w / 2)} 3 0 0 0 ${n(w * 0.34)} -2.6 v${n(-h + 0.6)}z" opacity=".8"/>`
      + `<rect class="il-bri" x="${n(x + w * 0.14)}" y="${n(y + 2.4)}" width="${n(w * 0.1)}" height="${n(Math.max(0, h - 3.4))}" rx="1"/>`
      + `<ellipse class="il-${fam}1 ${t}" cx="${n(cx)}" cy="${n(y)}" rx="${n(w / 2)}" ry="3"/><path class="il-ran ${t}" d="M${n(cx - 1.6)} ${n(y - 2)} L${n(cx + 4)} ${n(y + 2.7)}"/></g>`;
  };
  // Cuerda de tres capas; el trenzado se desliza `desp` px en el sentido del trazo.
  IL.cuerda = (d, desp = 0, fam = 'n') => `<g class="il-cue"><path class="il-${fam}t il-cu0" d="${d}"/><path class="il-${fam}2 il-cu1" d="${d}"/><path class="il-${fam}1 il-cu2" d="${d}" stroke-dashoffset="${n(-desp)}"/></g>`;
  // Vector: cuerpo con halo debajo, punta triangular y largo proporcional a la magnitud. De cero no se dibuja.
  IL.flecha = (x, y, dx, dy, fam = 'a', etiqueta = '', arriba = true) => {
    const L = Math.hypot(dx, dy);
    if (L < 1) return '';
    const ux = dx / L, uy = dy / L, p = Math.min(11, L * 0.6), bx = x + dx - ux * p, by = y + dy - uy * p, a = 5.5;
    const punta = `${n(x + dx)},${n(y + dy)} ${n(bx - uy * a)},${n(by + ux * a)} ${n(bx + uy * a)},${n(by - ux * a)}`;
    const cuerpo = `M${n(x)} ${n(y)} L${n(bx)} ${n(by)}`;
    return `<g class="il-fle"><path class="il-halo il-h5" d="${cuerpo}"/><polygon class="il-halo il-h3" points="${punta}"/><path class="il-${fam}v" d="${cuerpo}"/><polygon class="il-${fam}p" points="${punta}"/>`
      + (etiqueta ? IL.txt(x + dx / 2 - uy * 0, y + dy / 2 + (arriba ? -9 : 18), etiqueta, `il-${fam}x`) : '') + '</g>';
  };
  // Suelo con regla en metros. `x0` = metro que cae en el borde izquierdo; `ppm` = píxeles por metro (escala fija).
  IL.suelo = (y, x0 = 0, ppm = 10, ancho = IL.W) => {
    let marcas = '', nums = '';
    for (let m = Math.ceil(x0); m <= x0 + ancho / ppm; m++) {
      const x = (m - x0) * ppm, larga = m % 5 === 0;
      marcas += `M${n(x)} ${n(y + 10)} v${larga ? 9 : 5}`;
      if (larga) nums += `<text class="il-rn" x="${n(x)}" y="${n(y + 31)}">${String(m).replace('-', '−')}</text>`;
    }
    return `<g class="il-sue"><rect class="il-n1" x="0" y="${n(y)}" width="${ancho}" height="36"/><rect class="il-riel" x="0" y="${n(y)}" width="${ancho}" height="10"/><rect class="il-bri" x="0" y="${n(y)}" width="${ancho}" height="2.5"/><line class="il-nts" x1="0" y1="${n(y + 10)}" x2="${ancho}" y2="${n(y + 10)}"/><path class="il-reg" d="${marcas}"/>${nums}`
      + `<text class="il-rn il-ru" x="${ancho - 6}" y="${n(y + 31)}">m</text><line class="il-nts" x1="0" y1="${n(y)}" x2="${ancho}" y2="${n(y)}"/></g>`;
  };
  // Isometría: de (x, y, z) al plano. x' = (x − y)·0,866 ; y' = (x + y)·0,5 − z.
  IL.iso = (x, y, z = 0) => [(x - y) * 0.866, (x + y) * 0.5 - z];

  // ---------------------------------------------------------------------------------------------------- movimiento
  // Suavizado exponencial: lo que cambia con un control crece sin saltos.
  IL.suave = (v, objetivo, dt, k = 12) => v + (objetivo - v) * (1 - Math.exp(-dt * k));
  // Resorte amortiguado sobre o = { x, v }.
  IL.resorte = (o, objetivo, dt, k = 70, c = 16) => { o.v += (k * (objetivo - o.x) - c * o.v) * dt; o.x += o.v * dt; return o; };
  // Un solo bucle: `tick(dt)` devuelve si algo sigue moviéndose; cuando no, el bucle se apaga hasta el próximo kick().
  IL.bucle = (tick, raf = typeof requestAnimationFrame === 'function' ? requestAnimationFrame : null) => {
    let activo = false, vivo = true, antes = null;
    const cuadro = t => {
      if (!vivo) return void (activo = false);
      const dt = antes == null ? 1 / 60 : Math.min(0.033, Math.max(0, (t - antes) / 1000));
      antes = t;
      if (tick(dt)) raf(cuadro); else { activo = false; antes = null; }
    };
    return {
      kick() { if (activo || !vivo || !raf) return; activo = true; antes = null; raf(cuadro); },
      para() { vivo = false; },
      activo: () => activo,
    };
  };
  // Partículas con vida y gravedad (polvo, chispas). Con «reducir movimiento» no se sueltan.
  IL.particulas = () => {
    let ps = [];
    return {
      suelta(x, y, cuantas, o = {}) {
        if (typeof xpStill === 'function' && xpStill()) return;
        for (let i = 0; i < cuantas && ps.length < 60; i++) ps.push({ x, y, vx: (o.vx || 0) + (Math.random() - 0.5) * (o.abre || 30), vy: -(o.sube || 26) * Math.random(), r: 1.4 + Math.random() * 2, t: 0, T: 0.35 + Math.random() * 0.4, fam: o.fam || 'n' });
      },
      paso(dt) { for (const p of ps) { p.t += dt; p.vy += 60 * dt; p.x += p.vx * dt; p.y += p.vy * dt; } ps = ps.filter(p => p.t < p.T); return ps.length > 0; },
      dib: () => ps.map(p => `<circle class="il-${p.fam}3" cx="${n(p.x)}" cy="${n(p.y)}" r="${n(p.r * (1 - p.t / p.T * 0.5))}" opacity="${n((1 - p.t / p.T) * 60) / 100}"/>`).join(''),
    };
  };
  // Del dedo a las coordenadas del viewBox (por proporción: no le afecta el zoom de la app en computador).
  IL.punto = (svg, e) => { const r = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal; return { x: (e.clientX - r.left) / r.width * vb.width, y: (e.clientY - r.top) / r.height * vb.height }; };

  // ----------------------------------------------------------------------------------------------------------- mundos
  // Empuje: un carrito de laboratorio con pesas de 1 kg sobre una pista con regla, y dos fuerzas en sus ganchos. a = F neta / m; corre 3 s y deja marcas cada 0,5 s (estroboscopio).
  // La cámara sigue al carrito: lo que corre es la regla de la pista y giran sus ruedas. 12 px = 1 m.
  // El carrito se toma sin masa: toda la masa son sus pesas.
  const F = SIM.modelos.fuerzas, PPM = 12, CX = 170, Y = 172, KF = 10;
  const AN = 86, GY = Y - 20, PH = 10.6, tope = m => Y - 35 - m * PH;   // ancho del carrito, altura de los ganchos y tapa de la última pesa
  const DICE = (v, c) => (c.neta === 0 ? 'Los empujes se anulan: el carrito no cambia su movimiento.' : `Gana el empuje a la ${c.neta > 0 ? 'derecha' : 'izquierda'}: el carrito acelera hacia allá.`);
  IL.mundos.empuje = {
    alto: 236, dura: 3, v: { ...F.v }, mandos: { ...F.mandos, m: { ...F.mandos.m, et: 'Pesas de 1 kg sobre el carrito' } }, calc: F.calc, lee: F.lee, dice: DICE,
    voz: v => `Carrito con ${v.m} kilos: ${v.F1} newtons hacia la derecha y ${v.F2} hacia la izquierda.`,
    asas: {
      F1: { en: (v, vis) => [CX + AN / 2 + 12 + vis.F1 * KF, GY], de: x => (x - CX - AN / 2 - 12) / KF, lado: 1 },
      F2: { en: (v, vis) => [CX - AN / 2 - 9 - vis.F2 * KF, GY], de: x => (CX - AN / 2 - 9 - x) / KF, lado: -1 },
    },
    ini: () => ({ t: 0, x: 0, vel: 0, marcas: [0], prox: 0.5 }),
    paso(e, v, dt) {
      const a = (v.F1 - v.F2) / v.m, T = IL.mundos.empuje.dura;
      dt = Math.min(dt, T - e.t);
      e.x += e.vel * dt + a * dt * dt / 2; e.vel += a * dt; e.t += dt;
      while (e.t >= e.prox - 1e-9 && e.prox <= T + 1e-9) { e.marcas.push(a * e.prox * e.prox / 2); e.prox += 0.5; }   // parte del reposo: la marca va donde estaba en ese instante exacto
      return e.t < T - 1e-9;
    },
    dib(e, v, vis, o = {}) {
      const sx = m => CX + (m - e.x) * PPM, neta = vis.F1 - vis.F2, arriba = tope(vis.m);
      const dentro = x => x > -6 && x < IL.W + 6;
      let s = IL.suelo(Y, e.x - CX / PPM, PPM);
      for (const m of o.fantasma || []) if (dentro(sx(m))) s += `<circle class="il-fan" cx="${n(sx(m))}" cy="${Y + 5}" r="3"/>`;
      for (const m of e.marcas) if (dentro(sx(m))) s += `<circle class="il-mar" cx="${n(sx(m))}" cy="${Y + 5}" r="3.6"/>`;
      s += (o.polvo || '') + IL.carro(CX, Y, AN, e.x * PPM / 9);
      // Cada pesa es 1 kg: la masa se ve. La que está entrando crece desde la tapa de la anterior.
      for (let i = 0; i < Math.ceil(vis.m - 0.02); i++) { const k = Math.min(1, vis.m - i); s += IL.pesa(CX + 3, Y - 31.5 - i * PH, 44 - (i % 2) * 6, 9.6 * k, 'n'); }
      s += IL.pastilla(CX + 3, Y + 46, `${v.m} kg`, 'n');
      s += IL.flecha(CX + AN / 2 + 12, GY, vis.F1 * KF, 0, 'a', vis.F1 > 0.5 ? `${v.F1} N` : '', false);
      s += IL.flecha(CX - AN / 2 - 9, GY, -vis.F2 * KF, 0, 'c', vis.F2 > 0.5 ? `${v.F2} N` : '', false);
      if (Math.abs(neta) > 0.3) s += IL.flecha(CX + 3 - neta * KF / 2, arriba - 14, neta * KF, 0, 'd', `neta ${Math.abs(v.F1 - v.F2)} N`);
      else s += IL.txt(CX + 3, arriba - 10, 'neta 0 N', 'il-dx');
      // Datos en vivo: lo que marca la regla es lo que dicen los números.
      s += `<g class="il-dat">${IL.txt(14, 22, `t = ${num(e.t)} s`, 'il-iz')}${IL.txt(CX, 22, `v = ${num(e.vel)} m/s`)}${IL.txt(IL.W - 14, 22, `x = ${num(e.x)} m`, 'il-de')}</g>`;
      return s;
    },
    // Polvo detrás del carrito mientras se mueve.
    humo(e, v, vis, P) { if (Math.abs(e.vel) > 1 && Math.random() < 0.5) P.suelta(CX - Math.sign(e.vel) * (AN / 2 - 8), Y - 2, 1, { vx: -Math.sign(e.vel) * 40, abre: 18, sube: 22 }); },
  };

  // ------------------------------------------------------------------------------------------------------- el paso
  function ilHaz(nombre, texto, o, idea) {
    const M = IL.mundos[nombre];
    if (!M) throw new Error(`ilHaz: no hay mundo «${nombre}»`);
    const mueve = o.mueve || Object.keys(M.mandos), barras = mueve.filter(k => !(M.asas || {})[k]);
    return { tipo: 'vive', mundo: nombre, texto, idea, alto: M.alto + 50 * barras.length, v: { ...M.v, ...o.v }, mueve, barras,
      lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)), cumple: v => !!o.hasta(M.calc(v), v), sol: o.sol, predice: o.predice || null };
  }
  IL.haz = ilHaz;
  globalThis.ilHaz = ilHaz;

  XP.vive = { ...XP.simula };

  XPD.vive = (stage, p, s, api) => {
    const M = IL.mundos[p.mundo], pre = p.predice, quieto = xpStill();
    const asas = p.mueve.filter(k => M.asas[k]);
    const rango = k => M.mandos[k];
    stage.innerHTML = `${pre ? `<div class="xs-pre"><p>${tex(pre.q)}</p><div class="xs-ops">${pre.ops.map((o, k) => `<button type="button" class="xs-op" data-k="${k}">${tex(o)}</button>`).join('')}</div></div>` : ''}
      <div class="xs-esc il-caja"><svg class="xp-svg il" viewBox="0 0 ${IL.W} ${M.alto}" role="group"><g class="il-esc" aria-hidden="true"></g><g class="il-asas">${asas.map(k => `<g class="il-asa" data-k="${k}" tabindex="0" role="slider" aria-label="${rango(k).et}" aria-valuemin="${rango(k).min}" aria-valuemax="${rango(k).max}"><circle class="il-toque" r="30"/><circle class="il-perno" r="7.5"/><circle class="il-perno2" r="3"/></g>`).join('')}<g class="il-pista" aria-hidden="true"><path d="M-9 0 h18 M-9 0 l5 -4 M-9 0 l5 4 M9 0 l-5 -4 M9 0 l-5 4"/><text y="18">Arrastra</text></g></g></svg>
      <div class="il-mandos">${p.barras.map(k => `<label class="il-mando"><span>${rango(k).et}</span><input type="range" data-k="${k}" min="${rango(k).min}" max="${rango(k).max}" step="${rango(k).paso}"><b></b></label>`).join('')}</div></div>`;
    const box = stage.lastElementChild, svg = box.querySelector('svg'), capa = svg.querySelector('.il-esc'), pista = svg.querySelector('.il-pista');
    let v = { ...s.v }, vis = { ...v }, e = M.ini(v), corre = false, fantasma = null, dedo = null, cual = null, usado = false, corrido = 0;
    const P = IL.particulas();

    function draw() {
      capa.innerHTML = M.dib(e, v, vis, { fantasma, polvo: P.dib() });
      svg.setAttribute('aria-label', `${M.voz(v)} ${M.dice(v, M.calc(v))}`);
      asas.forEach((k, i) => {
        const g = svg.querySelector(`.il-asa[data-k="${k}"]`), [x, y] = M.asas[k].en(v, vis);
        g.setAttribute('transform', `translate(${n(x)} ${n(y)})`); g.setAttribute('aria-valuenow', v[k]); g.setAttribute('aria-valuetext', `${v[k]}: ${rango(k).et}`);
        if (!i) pista.setAttribute('transform', `translate(${n(x)} ${n(y - 34)})`);
      });
      pista.style.display = usado || !asas.length ? 'none' : '';
      for (const inp of box.querySelectorAll('.il-mando input')) { inp.value = v[inp.dataset.k]; inp.nextElementSibling.textContent = v[inp.dataset.k]; }
    }
    const B = IL.bucle(dt => {
      let mueve = false;
      for (const k in v) { vis[k] = IL.suave(vis[k], v[k], dt); if (Math.abs(vis[k] - v[k]) > 0.01) mueve = true; else vis[k] = v[k]; }
      if (corre) { corre = M.paso(e, v, dt); M.humo?.(e, v, vis, P); }
      const polvo = P.paso(dt);
      draw();
      return mueve || corre || polvo;
    });
    // Suelta el mundo desde el principio; la corrida anterior queda como fantasma para comparar.
    function suelta() {
      if (e.marcas.length > 1) fantasma = e.marcas;
      e = M.ini(v);
      if (quieto) { vis = { ...v }; let i = 0; while (M.paso(e, v, 1 / 60) && i++ < 2000); draw(); return; }
      corre = true; B.kick();
    }
    const pon = (k, x, fin) => {
      const r = rango(k), dec = (String(r.paso).split('.')[1] || '').length, val = xpClamp(+(Math.round(x / r.paso) * r.paso).toFixed(dec), r.min, r.max), cambia = val !== v[k];
      if (cambia) { if (e.marcas.length > 1) fantasma = e.marcas; v = { ...v, [k]: val }; corre = false; e = M.ini(v); XS.tick(val); xpTick(); }
      if (cambia || fin) { s = { ...s, v: { ...v } }; api.set(s, !fin); }
      if (fin) suelta(); else if (quieto) { vis = { ...v }; draw(); } else B.kick();
    };
    const pinta = () => {
      if (!pre) return;
      const fin = XP.vive.ok(s, p);
      stage.querySelectorAll('.xs-op').forEach((b, k) => {
        b.classList.toggle('on', s.pred === k); b.disabled = s.pred != null;
        b.classList.toggle('bien', fin && k === pre.bien); b.classList.toggle('mal', fin && s.pred === k && k !== pre.bien);
      });
      box.classList.toggle('xs-espera', s.pred == null); box.inert = s.pred == null;
    };

    svg.onpointerdown = ev => {
      const g = ev.target.closest('.il-asa');
      if (!g || dedo != null) return;
      dedo = ev.pointerId; cual = g.dataset.k; usado = true;
      try { svg.setPointerCapture(dedo); } catch (er) { /* sin captura */ }
      svg.classList.add('drag'); ev.preventDefault();
      // El asa no salta al dedo: se guarda a qué distancia la tomaron.
      const q = IL.punto(svg, ev); corrido = M.asas[cual].de(q.x, q.y, v) - v[cual]; draw();
    };
    svg.onpointermove = ev => { if (ev.pointerId !== dedo) return; const q = IL.punto(svg, ev); pon(cual, M.asas[cual].de(q.x, q.y, v) - corrido, false); };
    svg.onpointerup = svg.onpointercancel = ev => {
      if (ev.pointerId !== dedo) return;
      dedo = null; svg.classList.remove('drag'); pon(cual, v[cual], true); pinta();
    };
    svg.onkeydown = ev => {
      const g = ev.target.closest('.il-asa'), lado = g ? M.asas[g.dataset.k].lado || 1 : 1, d = { ArrowRight: lado, ArrowUp: 1, ArrowLeft: -lado, ArrowDown: -1 }[ev.key];   // la flecha mueve el asa hacia donde apunta
      if (!g || !d) return;
      ev.preventDefault(); ev.stopPropagation(); usado = true;
      const k = g.dataset.k; pon(k, v[k] + d * rango(k).paso, true); pinta();
    };
    box.querySelector('.il-mandos').oninput = ev => { const k = ev.target.dataset.k; if (k) pon(k, +ev.target.value, false); };
    box.querySelector('.il-mandos').onchange = ev => { const k = ev.target.dataset.k; if (k) { pon(k, +ev.target.value, true); pinta(); } };
    stage.onclick = ev => {
      const b = ev.target.closest('.xs-op'); if (!b || s.pred != null) return;
      s = { ...s, pred: +b.dataset.k }; xpTick(); XS.pop(); api.set(s); pinta(); suelta();
    };
    pinta(); draw();
    if (!pre || s.pred != null) suelta();   // de entrada se ve qué pasa con los valores que trae
    return () => { B.para(); svg.onpointerdown = svg.onpointermove = svg.onpointerup = svg.onpointercancel = svg.onkeydown = null; };
  };
}
;
//#archivo js/explora-mapa.js
// Explora · mapa de argumento (spec 2026-12-01-preicfes-mejoras-aprendizaje). Va después de explora-simula.js.
// El texto se lee arriba, oración por oración, y abajo se arma su esqueleto: la tesis, las razones que la sostienen («porque»),
// lo que diría quien no está de acuerdo («aunque») y la respuesta («pero»). Se toca una oración y luego su casilla, o se arrastra.
//   { oraciones: [{ t, rol, nota }] }   rol: 'tesis' | 'razon' | 'objecion' | 'respuesta', o nada si no entra al mapa (el tema,
//   un ejemplo, un adorno): esas llevan `nota`, que dice por qué no sostienen nada. Al llenar el mapa con algo fuera de sitio,
//   esa casilla tiembla, se explica el error y la oración vuelve al texto.
const XP_ROL = { tesis: ['Tesis', 'lo que se quiere que aceptes'], razon: ['Razón', 'porque'], objecion: ['Contraargumento', 'aunque'], respuesta: ['Respuesta', 'pero'] };
const xpMapaNodos = p => Object.keys(XP_ROL).flatMap(r => p.oraciones.filter(o => o.rol === r).map(() => r));

XP.mapa = {
  ini: p => ({ n: xpMapaNodos(p).map(() => -1) }),
  ok(s, p) {
    const N = xpMapaNodos(p);
    return new Set(s.n).size === N.length && N.every((r, i) => s.n[i] >= 0 && p.oraciones[s.n[i]].rol === r);
  },
  sol(p) {
    const usadas = new Set();
    return { n: xpMapaNodos(p).map(r => { const k = p.oraciones.findIndex((o, i) => o.rol === r && !usadas.has(i)); usadas.add(k); return k; }) };
  },
  lee: () => '',
  dice(s, p) {
    const f = s.n.filter(x => x < 0).length;
    if (f === s.n.length) return 'Toca una oración y luego su casilla del mapa, o arrástrala hasta ella.';
    if (f) return f === 1 ? 'Falta una casilla.' : `Faltan ${f} casillas.`;
    return XP.mapa.ok(s, p) ? 'Lee el mapa de arriba abajo: así se sostiene la tesis.' : 'Algo quedó fuera de sitio.';
  },
  // Por qué la oración k no va en una casilla de rol r.
  falla(p, k, r) {
    const o = p.oraciones[k];
    if (o.nota) return o.nota;
    return { tesis: 'Esa es la tesis: lo que el texto quiere que aceptes. Va arriba.', razon: 'Esa responde «¿por qué?»: es una razón que sostiene la tesis.',
      objecion: 'Eso es lo que diría quien no está de acuerdo: un contraargumento.', respuesta: 'Esa contesta al contraargumento: va después del «pero».' }[o.rol]
      || `Esa oración no es ${XP_ROL[r][0].toLowerCase()}: no sostiene nada, solo acompaña.`;
  },
};

XPD.mapa = (stage, p, s, api) => {
  const N = xpMapaNodos(p), esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  let sel = null, malas = [], timer = 0, dedo = null, arrastro = false;
  stage.innerHTML = `<div class="xm"><p class="xm-texto">${p.oraciones.map((o, k) => `<button type="button" class="xm-o" data-o="${k}"><b>${k + 1}</b>${esc(o.t)}</button>`).join(' ')}</p>
    <div class="xm-mapa">${N.map((r, i) => `<div class="xm-rama r-${r}">${r === 'tesis' ? '' : `<i>${XP_ROL[r][1]}</i>`}<button type="button" class="xm-nodo" data-n="${i}"><span class="xm-rol">${XP_ROL[r][0]}</span><span class="xm-en"></span></button></div>`).join('')}</div></div>`;
  const root = stage.firstChild;
  // En el celular el mapa puede quedar más abajo que la pantalla: lo que sigue se trae a la vista.
  const mira = q => root.querySelector(q)?.scrollIntoView?.({ block: 'nearest', behavior: xpStill() ? 'auto' : 'smooth' });
  function pinta() {
    root.querySelectorAll('.xm-o').forEach(b => { const k = +b.dataset.o; b.classList.toggle('usada', s.n.includes(k)); b.classList.toggle('sel', sel === k); b.setAttribute('aria-pressed', sel === k); });
    root.querySelectorAll('.xm-nodo').forEach(b => {
      const i = +b.dataset.n, k = s.n[i];
      b.classList.toggle('llena', k >= 0); b.classList.toggle('mal', malas.includes(i));
      b.lastElementChild.innerHTML = k >= 0 ? `<b>${k + 1}</b>${esc(p.oraciones[k].t)}` : '';
      b.setAttribute('aria-label', `${XP_ROL[N[i]][0]}: ${k >= 0 ? p.oraciones[k].t : 'vacía'}`);
    });
    root.classList.toggle('lleva', sel != null);
  }
  // Lo que quedó fuera de sitio sigue a la vista, con su explicación, hasta el siguiente toque; entonces vuelve al texto.
  const marca = () => { malas = N.map((r, j) => (s.n[j] >= 0 && p.oraciones[s.n[j]].rol === r ? -1 : j)).filter(j => j >= 0); api.nota(XP.mapa.falla(p, s.n[malas[0]], N[malas[0]])); };
  const devuelve = () => { if (!malas.length) return; s = { n: s.n.map((x, j) => (malas.includes(j) ? -1 : x)) }; malas = []; api.nota(''); api.set(s); };
  function pon(k, i) {
    devuelve();
    const n = s.n.map(x => (x === k ? -1 : x));
    if (i >= 0) n[i] = k;
    sel = null; s = { n }; xpTick(); XS.pop(); api.nota(''); api.set(s); pinta();
    if (n.includes(-1)) mira('.xm-o:not(.usada)');
    if (!n.includes(-1) && !XP.mapa.ok(s, p)) {
      XS.nope(); marca(); pinta();
      root.closest('.xp-step')?.querySelector('.xp-nota')?.scrollIntoView?.({ block: 'nearest' });   // la explicación del error, a la vista
    }
  }
  root.onclick = e => {
    if (arrastro) { arrastro = false; return; }
    const o = e.target.closest('.xm-o'), nodo = e.target.closest('.xm-nodo');
    if (o) { const k = +o.dataset.o; if (malas.length) { devuelve(); pinta(); } if (s.n.includes(k)) return pon(k, -1); sel = sel === k ? null : k; XS.tick(2); pinta(); if (sel != null) mira('.xm-nodo:not(.llena)'); return; }
    if (!nodo) return;
    const i = +nodo.dataset.n;
    if (sel != null) pon(sel, i); else if (malas.length) { devuelve(); pinta(); } else if (s.n[i] >= 0) pon(s.n[i], -1);
  };
  // Arrastrar una oración hasta su casilla.
  root.onpointerdown = e => { const b = e.target.closest('.xm-o'); if (!b || dedo || s.n.includes(+b.dataset.o)) return; dedo = { id: e.pointerId, k: +b.dataset.o, b, x: e.clientX, y: e.clientY, g: null }; };
  const mueve = e => {
    if (!dedo || e.pointerId !== dedo.id) return;
    if (!dedo.g) {
      if (Math.hypot(e.clientX - dedo.x, e.clientY - dedo.y) < 8) return;
      dedo.g = document.createElement('div'); dedo.g.className = 'xm-fantasma'; dedo.g.textContent = `${dedo.k + 1} · ${p.oraciones[dedo.k].t}`;
      document.body.appendChild(dedo.g); dedo.b.classList.add('sel');
    }
    e.preventDefault();
    dedo.g.style.left = `${e.clientX / zk()}px`; dedo.g.style.top = `${e.clientY / zk()}px`;   // píxeles de la interfaz (zoom en computador)
    const q = document.elementFromPoint(e.clientX, e.clientY)?.closest('.xm-nodo');
    root.querySelectorAll('.sobre').forEach(x => x !== q && x.classList.remove('sobre'));
    if (q && root.contains(q)) q.classList.add('sobre');
    const st = root.closest('.xp-step'), r = st?.getBoundingClientRect();
    if (r) { if (e.clientY < r.top + 46) st.scrollTop -= 8; else if (e.clientY > r.bottom - 46) st.scrollTop += 8; }
  };
  const deja = e => {
    if (!dedo || e.pointerId !== dedo.id) return;
    const d = dedo; dedo = null;
    root.querySelectorAll('.sobre').forEach(x => x.classList.remove('sobre'));
    if (!d.g) return;
    d.g.remove(); arrastro = true; setTimeout(() => { arrastro = false; }, 60);
    const q = e.type === 'pointercancel' ? null : document.elementFromPoint(e.clientX, e.clientY)?.closest('.xm-nodo');
    if (q && root.contains(q)) pon(d.k, +q.dataset.n); else pinta();
  };
  window.addEventListener('pointermove', mueve, { passive: false }); window.addEventListener('pointerup', deja); window.addEventListener('pointercancel', deja);
  pinta();
  if (!s.n.includes(-1) && !XP.mapa.ok(s, p)) setTimeout(() => { marca(); pinta(); }, 0);   // se volvió a un mapa lleno y equivocado: se explica otra vez
  return () => { clearTimeout(timer); dedo?.g?.remove(); window.removeEventListener('pointermove', mueve); window.removeEventListener('pointerup', deja); window.removeEventListener('pointercancel', deja); };
};
