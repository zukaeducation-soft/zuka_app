// La célula viva (spec 2026-12-30-celula-viva): una célula que se explica en 3D (`muestra` con escena `celula`) y que el estudiante
// toca, mueve y arma (paso `celula`). Cada escena tiene dos vistas con el mismo estado `v`: 3D (js/explora-celula-3d.js) y 2D (el
// dibujo de aquí). Sin WebGL o con «reducir movimiento» queda la de 2D, que también se toca: la lección se completa igual.
//
//   celMira(texto, { esc, v }, [[frase, cambios de v]…], idea)          explicación que corre sola; se puede girar mientras tanto
//   celHaz(texto, { esc, v, …, sol }, idea)                             práctica: se mueve, se responde y solo «Comprobar» califica
//     misiones: [{ pide, es: 'nuc' | [..], bien, ayuda, no: { mem: '…' } }]   tocar la parte que cumple cada encargo
//     mandos: [{ k, n, min, max, paso, u }]        deslizadores que mueven un valor de la escena
//     arma: true                                   tocar una pieza la pone o la quita (CEL.BANDEJA)
//     falta(v) → frase | ''                        qué le falta a la escena (dice qué revisar, nunca la respuesta)
//     q: { q, ops: [3], bien, no: [por qué no] }   la pregunta que se contesta mirando la escena
//     graf(v) → gráfica de INM.graf                la misma escena en números (2D)
// v: abre (0–1 el corte), forma (0 animal, 1 vegetal), cada parte 0/1 (nuc re gol mit lis rib par vac clo), bac (bacteria),
//    comp (bacteria junto a la célula), agua, luz (0–100), min (reloj del viaje), foco (parte enfocada), l (partes con nombre).
const CEL = (() => {
  const PARTES = {
    mem: ['membrana', 'La membrana decide qué entra y qué sale de la célula.'], cit: ['citoplasma', 'El citoplasma es el gel que llena la célula.'],
    nuc: ['núcleo', 'El núcleo guarda casi todo el ADN.'], re: ['retículo', 'El retículo recibe las proteínas que van a salir de la célula.'],
    gol: ['aparato de Golgi', 'El aparato de Golgi termina y empaca las proteínas.'], mit: ['mitocondria', 'La mitocondria entrega energía útil.'],
    lis: ['lisosoma', 'El lisosoma deshace lo viejo para reciclarlo.'], rib: ['ribosomas', 'Los ribosomas arman las proteínas.'],
    par: ['pared', 'La pared le da firmeza a la célula, por fuera de la membrana.'], vac: ['vacuola', 'La vacuola guarda agua y empuja la pared.'],
    clo: ['cloroplasto', 'El cloroplasto hace azúcar con la luz.'], adn: ['ADN', 'El ADN lleva las instrucciones.'], fla: ['flagelo', 'El flagelo gira y la hace nadar.'],
  };
  const BANDEJA = ['par', 'nuc', 'mit', 'rib', 'clo'];   // las piezas del taller, en el orden en que se ofrecen
  const TODO = { nuc: 1, re: 1, gol: 1, mit: 1, lis: 1, rib: 1 };
  const PLANTA = { ...TODO, lis: 0, forma: 1, par: 1, vac: 1, clo: 1 };

  // --- la membrana de cerca: por dónde va cada molécula, de t = 0 a 1 (x de −4 a 4; y: afuera arriba, adentro abajo) ---
  const PUERTA = 1.35;
  const TRAMO = {
    oxi: [[0, -2.5, 1.9], [0.4, -2.5, 0.8], [0.7, -2.4, -0.8], [1, -2.3, -1.9]],
    glu: [[0, -0.4, 1.9], [0.22, -0.4, 0.95], [0.34, -0.3, 1.45], [0.5, 0.7, 0.98], [0.6, 0.9, 1.5], [0.72, PUERTA, 1.1], [0.88, PUERTA, -1], [1, PUERTA - 0.2, -1.9]],
    pro: [[0, 3.2, 2.05], [0.3, 3.1, 1.3], [0.42, 3, 1.6], [0.6, 2.3, 1.32], [0.72, 2.5, 1.7], [1, 3.2, 2.05]],
  };
  const ruta = (k, t) => { const p = TRAMO[k]; for (let i = 1; i < p.length; i++) if (t <= p[i][0]) { const u = (t - p[i - 1][0]) / (p[i][0] - p[i - 1][0]), s = u * u * (3 - 2 * u); return [p[i - 1][1] + (p[i][1] - p[i - 1][1]) * s, p[i - 1][2] + (p[i][2] - p[i - 1][2]) * s]; } return p.at(-1).slice(1); };

  // --- el viaje de la proteína: qué parte de lo marcado (en %) está en el retículo y en el Golgi en el minuto t; el resto, en
  // gránulos listos para salir. Modelo redondeado con los tiempos del experimento de Jamieson y Palade (1967). ---
  const RET = [[0, 100], [3, 90], [10, 45], [20, 35], [40, 24], [60, 16], [120, 10]], GOL = [[0, 0], [3, 8], [10, 50], [20, 55], [40, 45], [60, 34], [120, 10]];
  const linea = (p, t) => { for (let i = 1; i < p.length; i++) if (t <= p[i][0]) return p[i - 1][1] + (p[i][1] - p[i - 1][1]) * (t - p[i - 1][0]) / (p[i][0] - p[i - 1][0]); return p.at(-1)[1]; };
  const reparto = t => { const r = linea(RET, t), g = linea(GOL, t); return [r, g, 100 - r - g]; };

  // ---------------------------------------------------------------------------------------------------- dibujo en 2D
  const n = x => Math.round(x * 10) / 10, el = (x, y, a, b, cls) => `<ellipse class="xf ${cls}" cx="${n(x)}" cy="${n(y)}" rx="${n(Math.max(0, a))}" ry="${n(Math.max(0, b))}"/>`, via = (d, cls) => `<path class="${cls}" d="${d}"/>`;
  const az = (k, s) => { const x = Math.sin(k * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  const ALTO = 236;
  // [x, y, tamaño] en la célula animal y en la vegetal; la primera copia lleva el nombre.
  const SITIO = {
    re: [[[112, 104, 1], [92, 84, 0.78]]], nuc: [[[112, 104, 1], [92, 84, 0.78]]], vac: [[[205, 118, 1], [206, 122, 1]]],
    gol: [[[222, 88, 1], [148, 56, 0.62]]], mit: [[[214, 156, 1], [266, 182, 0.85]], [[92, 172, 1], [76, 184, 0.8]], [[176, 44, 0.8], [206, 44, 0.75]]],
    lis: [[[152, 184, 1], [152, 184, 1]], [[262, 118, 0.8], [262, 118, 0.8]]], rib: [[[166, 150, 1], [98, 146, 1]], [[62, 134, 0.9], [150, 186, 0.8]], [[226, 48, 0.8], [186, 188, 0.8]]],
    clo: [[[290, 86, 1], [290, 86, 1]], [[288, 138, 1], [288, 138, 1]], [[258, 46, 0.9], [258, 46, 0.9]], [[124, 188, 0.9], [124, 188, 0.9]]],
  };
  const DIB = {
    nuc: K => K.c(0, 0, 32, 'fa cel-lleno') + via('M-18 6 C-14 -16 -4 -16 0 -2 C4 12 12 10 16 -6 M-12 18 C-4 6 6 24 16 12', 'xl lg cel-hilo') + K.c(-4, -14, 6.5, 'fa'),
    re: K => [40, 48, 56].map((r, i) => K.arc(0, 0, r, -58 + i * 7, 52 - i * 7, 'cel-re')).join('') + Array.from({ length: 15 }, (_, i) => { const q = K.at(0, 0, [43.5, 51.5, 59.5][i % 3], -48 + i * 6.6); return K.c(q[0], q[1], 1.9, 'fk'); }).join(''),
    gol: K => [14, 21, 28, 35].map((r, i) => K.arc(-14, 0, r, -62 + i * 5, 62 - i * 5, 'lg cel-gol')).join('') + [[30, -14], [33, 6], [26, 24]].map(q => K.c(q[0], q[1], 3.6, 'fg')).join(''),
    mit: K => el(0, 0, 25, 13.5, 'ff cel-lleno') + K.pl([[-18, 0], [-13, -8], [-8, 8], [-3, -8], [2, 8], [7, -8], [12, 8], [17, -2]], 'lf'),
    lis: K => K.c(0, 0, 11, 'cel-lis') + [[-4, -3], [3, -4], [0, 4], [5, 3]].map(q => K.c(q[0], q[1], 1.7, 'fk')).join('') + `<circle class="cel-tacto" r="24"/>`,
    rib: K => Array.from({ length: 7 }, (_, i) => K.c(-15 + i * 5, 3 * Math.sin(i * 1.3), 2.4, 'fk')).join('') + `<circle class="cel-tacto" r="19"/>`,
    clo: K => el(0, 0, 21, 12.5, 'fo cel-lleno') + [-12, -4, 4, 12].map((x, i) => [-4, 0, 4].map(y => K.l(x - 2.6, y + (i % 2), x + 2.6, y + (i % 2), 'lo')).join('')).join(''),
    vac: () => el(0, 0, 66, 54, 'cel-agua'),
    par: K => K.r(-20, -15, 40, 30, 'fo', 6) + K.r(-14, -9, 28, 18, 'fop', 4),
  };
  const grupo = (k, x, y, s, cuerpo, v, extra = '') => `<g data-parte="${k}" class="cel-p${v.sel === k ? ' sel' : ''}${v.foco === k ? ' foco' : ''}" transform="translate(${n(x)} ${n(y)}) scale(${n(s * 100) / 100})"${extra}>${cuerpo}</g>`;
  const chapa = (K, x, y, t) => { const w = t.length * 7 + 14, X = Math.max(w / 2 + 3, Math.min(337 - w / 2, x)); return `<g class="cel-chapa">${K.r(X - w / 2, y - 10, w, 20, 'cel-chf', 7)}${K.t(X, y + 4.5, t, 's')}</g>`; };
  const borde = (f, m = 0) => {   // del óvalo a la caja: un superelipse
    let d = ''; const e = 2 / (2 + 6 * f), a = 132 + m, b = 96 + m; for (let i = 0; i <= 72; i++) { const t = i / 72 * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t); d += `${i ? 'L' : 'M'}${n(170 + a * Math.sign(c) * Math.abs(c) ** e)} ${n(114 + b * Math.sign(s) * Math.abs(s) ** e)}`; } return d + 'Z';
  };
  function celula(v, K) {
    const f = v.forma || 0, l = new Set(String(v.l || '').split(' ').concat(v.sel || [])), chapas = [], agua = (v.agua ?? 100) / 100, enc = -9 * (1 - agua) * f, tall = !!v.tall, par = v.par || 0;
    const pon = (k, x, y, t = PARTES[k][0]) => { if (l.has(k)) chapas.push([x, y, t]); };
    let h = '';
    if (par > 0.02 && !tall) h += K.f(par, `<g data-parte="par" class="cel-p${v.sel === 'par' ? ' sel' : ''}">${via(borde(f, 9 + 2 * (agua - 0.7) * f), 'xf cel-pared')}</g>`);
    if (tall && par > 0.02) h += K.f(par, via(borde(f, 9), 'xf cel-pared'));
    h += `<g data-parte="mem" class="cel-p${v.sel === 'mem' ? ' sel' : ''}">${via(borde(f, enc), 'xf cel-mem')}</g><g data-parte="cit" class="cel-p${v.sel === 'cit' ? ' sel' : ''}">${via(borde(f, enc - 5), 'xf cel-gel')}</g>`;
    if (v.luz != null && v.luz < 60) h += via(borde(f, enc), 'xf cel-sombra');
    for (const k of ['vac', 're', 'nuc', 'gol', 'mit', 'lis', 'rib', 'clo']) {
      const q = v[k] || 0, pieza = tall && BANDEJA.includes(k);
      if (q < 0.02 && !pieza) continue;
      SITIO[k].forEach(([a, p], i) => {
        let [x, y, s] = a.map((z, j) => z + (p[j] - z) * f), o = q;
        if (pieza && i === 0) { const bx = 34 + BANDEJA.indexOf(k) * 68; x = bx + (x - bx) * q; y = 252 + (y - 252) * q; s = 0.8 + (s - 0.8) * q; o = 1; }
        if (o < 0.02) return;
        const e = s * (k === 'vac' ? 0.55 + 0.45 * agua : 1);
        h += K.f(o, grupo(k, x, y, e, DIB[k](K), v, tall ? ` tabindex="0" role="button" aria-label="${PARTES[k][0]}"` : ''));
        if (i === 0) pon(k, x, k === 'vac' ? y : y + ({ nuc: -43, re: 58, gol: -47, clo: 25 }[k] || (k === 'mit' && f < 0.5 ? 25 : -23)) * (k === 're' || k === 'nuc' ? s : Math.max(0.8, s)), PARTES[k][0]);
        if (i === 0 && tall && q < 0.5) chapas.push([x, BANDEJA.indexOf(k) % 2 ? 303 : 282, PARTES[k][0]]);
        if (k === 'clo' && v.luz > 5) h += K.f(v.luz / 100, K.c(x + 14, y - 19, 3, 'cel-azucar') + K.c(x + 3, y - 24, 2.4, 'cel-azucar'));
        if (k === 'mit' && v.luz != null) h += K.c(x + 12, y - 19, 3, 'fF') + K.c(x + 1, y - 23, 2.2, 'fF');
      });
    }
    if (tall) { const x = 34; if (par < 0.98) h += K.f(1 - par, grupo('par', x, 252, 0.9, DIB.par(K), v, ' tabindex="0" role="button" aria-label="pared"')); else h += grupo('par', 170, 21, 1, `<rect class="cel-tacto" x="-60" y="-14" width="120" height="16"/>`, v, ' tabindex="0" role="button" aria-label="quitar la pared"'); if (par < 0.5) chapas.push([x, 282, 'pared']); }
    pon('mem', 62, 32); pon('par', 286, 14); pon('cit', 236, 196); if (l.has('adn') && v.nuc) chapas.push([112 - 20 * f, 104 - 20 * f, 'ADN']);
    if (v.min != null) {
      const [r, g] = reparto(v.min);
      for (let i = 0; i < 44; i++) {
        const u = (i + 0.5) / 44 * 100, a = az(i, 1), b = az(i, 2); let p;
        if (u < r) p = K.at(112, 104, 40 + 17 * b, -46 + 88 * a); else if (u < r + g) p = K.at(208, 88, 13 + 23 * b, -52 + 104 * a); else p = [278 + 9 * (a - 0.5), 76 + (i % 5) * 17 + 8 * (b - 0.5)];
        h += K.c(p[0], p[1], 2.7, 'fG');
      }
      for (let q = 0; q < 5; q++) h += K.f((100 - r - g) / 40, K.c(278, 76 + q * 17, 8, 'fg'));
      if (100 - r - g > 25) chapas.push([284, 168, 'gránulos']);
    }
    return h + chapas.map(q => chapa(K, ...q)).join('');
  }
  function bacteria(v, K) {
    const l = new Set(String(v.l || '').split(' ').concat(v.sel || [])), G = (k, s) => `<g data-parte="${k}" class="cel-p${v.foco === k ? ' foco' : ''}">${s}</g>`;
    let h = Array.from({ length: 18 }, (_, i) => { const x = 74 + (i % 9) * 18, s = i < 9 ? 1 : -1; return K.l(x, 114 - s * 58, x + 4, 114 - s * 70, 'lo'); }).join('') + G('fla', via('M252 114 q10 -26 20 0 t20 0 t20 0 t18 -4', 'xl la gr'))
      + G('par', K.r(38, 56, 216, 116, 'cel-pared', 58)) + G('mem', K.r(46, 64, 200, 100, 'cel-mem', 50)) + G('cit', K.r(51, 69, 190, 90, 'cel-gel', 45))
      + G('rib', Array.from({ length: 34 }, (_, i) => K.c(68 + 156 * az(i, 1), 84 + 60 * az(i, 2), 2.3, 'fk')).join('')) + G('adn', via('M112 104 C122 74 146 132 158 98 C170 72 196 92 178 112 C164 130 190 142 160 138 C140 134 138 116 124 132 C108 146 100 122 112 104 Z', 'xl lg gr'));
    for (const [k, x, y, t] of [['par', 210, 46, 'pared'], ['mem', 92, 46, 'membrana'], ['adn', 148, 160, 'ADN suelto'], ['rib', 76, 188, 'ribosomas'], ['fla', 292, 78, 'flagelo']]) if (l.has(k)) h += chapa(K, x, y, t);
    return h;
  }
  function membrana(v, K) {
    const X = x => 170 + x * 41, Y = y => 118 - y * 44; let h = K.t(26, 64, 'afuera', 's tm') + K.t(32, 222, 'adentro', 's tm');
    for (let i = 0; i < 24; i++) { const x = 8 + i * 14.1; if (Math.abs(x - X(PUERTA)) < 28) continue; for (const s of [1, -1]) h += K.l(x - 2.4, 118 - s * 19, x - 2.4, 118 - s * 3, 'lg') + K.l(x + 2.4, 118 - s * 19, x + 2.4, 118 - s * 3, 'lg') + K.c(x, 118 - s * 25, 6.4, 'fa cel-lleno'); }
    for (const s of [-1, 1]) h += via(`M${X(PUERTA) + s * 10} 80 q${s * 16} -4 ${s * 16} 12 q-${0} 26 ${s * -3} 26 q${s * 3} 0 ${s * 3} 26 q0 16 ${s * -16} 12 q${s * 3} -38 0 -76 Z`, 'xf cel-puerta');
    h += K.t(X(PUERTA), 186, v.glu > 0.7 ? 'una proteína: la puerta' : 'proteína de la membrana', 's tm');
    const M = { oxi: ['oxígeno', K.c(-7, 0, 8, 'cel-lis') + K.c(7, 0, 8, 'cel-lis'), 24], glu: ['glucosa', K.p([0, 1, 2, 3, 4, 5].map(k => [11 * Math.cos(k * Math.PI / 3), 11 * Math.sin(k * Math.PI / 3)]), 'fg cel-lleno'), 26], pro: ['proteína', via('M-24 2 C-28 -18 -6 -26 4 -20 C20 -26 30 -6 22 6 C24 22 2 24 -6 18 C-18 22 -24 12 -24 2 Z', 'xf fa cel-lleno'), 38] };
    for (const k in M) { const [x0, y] = ruta(k, v[k] || 0), t = Math.min(1, (v[k] || 0) * 2), x = x0 - { pro: 2.25, glu: 0.65 * (1 - t), oxi: 0.55 }[k], q = M[k]; h += `<g data-parte="${k}" class="cel-p" transform="translate(${n(X(x))} ${n(Y(y))})" tabindex="0" role="button" aria-label="Empujar ${q[0]}">${q[1]}<circle class="cel-tacto" r="24"/></g>` + (k === 'pro' ? K.t(X(x), Y(y) + (Y(y) > 40 ? -30 : 40), q[0], 's') : Y(y) > 185 ? K.t(X(x) + 46, Y(y) + 5, q[0], 's') : K.t(X(x), Y(y) + (Y(y) < 118 ? -q[2] + 6 : q[2] + 6), q[0], 's')); }
    return h;
  }
  function dib(v, K, esc) {
    if (esc === 'membrana') return membrana(v, K);
    if (!(v.bac > 0)) return celula(v, K);
    const c = v.comp || 0;
    return K.f(1 - v.bac, celula(v, K)) + (c > 0.02 ? K.f(c, `<g transform="translate(-6 -10) scale(.94)">${celula({ ...v, l: '' }, K)}</g>`) : '')
      + `<g transform="translate(${n(284 * c)} ${n(196 * c)}) scale(${n((1 - 0.89 * c) * 100) / 100})" opacity="${n(v.bac)}">${bacteria({ ...v, l: c > 0.5 ? '' : v.l }, K)}</g>` + (c > 0.6 ? chapa(K, 296, 186, 'bacteria') + chapa(K, 60, 24, 'célula animal') : '');
  }
  const alto = (v, esc) => (v.tall ? 316 : ALTO);

  // ---------------------------------------------------------------------------------------------------- reglas del paso
  // Lo que pasa al tocar una parte (o una molécula): el estado nuevo. Pura.
  function toca(s, p, k) {
    if (p.esc === 'membrana') return { ...s, tocado: true, v: { ...s.v, [k]: 1 }, ult: k };
    if (p.arma) return BANDEJA.includes(k) ? { ...s, tocado: true, v: { ...s.v, [k]: s.v[k] > 0.5 ? 0 : 1 } } : s;
    if (p.misiones && !s.ok) return { ...s, tocado: true, v: { ...s.v, sel: k } };
    return { ...s, v: { ...s.v, sel: k } };
  }
  const elegida = v => (v.sel ? PARTES[v.sel][0] : '');
  // «Comprobar»: { ok } si todo está; si no, qué decir. `avanza`: la misión se cumplió y sigue otra.
  function mira(s, p) {
    if (p.misiones) {
      const M = p.misiones[s.m], k = s.v.sel;
      if (!k) return { dice: 'Toca primero una parte de la célula.' };
      if ([].concat(M.es).includes(k)) return { ok: s.m === p.misiones.length - 1, avanza: true, dice: M.bien };
      return { dice: (M.no && M.no[k]) || `${PARTES[k][1]} ${M.ayuda}` };
    }
    const falta = p.falta ? p.falta(s.v) : '';
    if (falta) return { dice: falta };
    if (p.q && s.pred == null) return { dice: 'La escena ya está. Ahora elige tu respuesta.' };
    if (p.q && s.pred !== p.q.bien) return { dice: p.q.no[s.pred] };
    return { ok: true, dice: '' };
  }
  return { PARTES, BANDEJA, TODO, PLANTA, PUERTA, ruta, reparto, RET, GOL, dib, alto, toca, mira, elegida, vista: null };
})();

const celMira = (texto, en, momentos, idea) => ({ tipo: 'muestra', escena: 'celula', texto, idea, en: { alto: CEL.alto(en.v, en.esc), ...en, dib: (v, K) => CEL.dib(v, K, en.esc) }, momentos: momentos.map(([dice, v = {}, ms]) => ({ dice, v, ...(ms ? { ms } : {}) })) });
const celHaz = (texto, o, idea) => ({ tipo: 'celula', texto, idea, alto: CEL.alto(o.v, o.esc), ...o });

XP.celula = {
  ini: p => ({ v: { ...p.v }, pred: null, m: 0, ok: false, fallos: 0, tocado: false }),
  ok: s => !!s.ok,
  sol: p => ({ v: { ...p.v, ...p.sol }, pred: p.q ? p.q.bien : null, m: 0, ok: true, fallos: 0, tocado: true }),
  lee: (s, p) => (p.lee ? p.lee(s.v) : ''),
  dice: (s, p) => (s.ok && p.misiones ? 'Sigue tocando partes: cada una te dice su oficio.' : p.dice ? p.dice(s.v, s) : ''),
};

XPD.celula = (stage, p, s, api) => {
  const mira = !!p.momentos, con3d = () => typeof TRES !== 'undefined' && typeof INM !== 'undefined' && TRES.puede();
  const quieto = typeof xpStill === 'function' && xpStill();
  if (mira) stage.removeAttribute('inert');   // la célula se gira aunque la explicación corra sola
  let vis = { ...s.v }, meta = { ...s.v }, tres = null, muerto = false, corre = null, vista = con3d() && CEL.vista !== '2d' ? '3d' : '2d';
  const W = 340, H = p.alto || 236, pre = p.q;
  stage.innerHTML = `<div class="cel${mira ? ' cel-mira' : ''}${p.graf || pre ? ' cel-con' : ''}${p.graf ? ' cel-graf' : ''}">
    <div class="cel-ver"><div class="cel-3d" hidden></div><svg class="cel-2d xp-svg xd" viewBox="0 0 ${W} ${H}" role="group" aria-label="Dibujo de la célula" hidden></svg>
      ${p.mini ? '<svg class="cel-mini xp-svg xd" viewBox="0 0 96 96" aria-hidden="true"></svg>' : ''}
      ${con3d() ? '<div class="cel-vista" role="group" aria-label="Cómo ver la escena"><button type="button" data-vista="3d">3D</button><button type="button" data-vista="2d">2D</button></div>' : ''}</div>
    ${mira ? '' : `<div class="cel-lado">
      ${p.misiones ? '<div class="cel-mision" role="status"><span></span><p></p><b></b></div>' : ''}
      ${p.graf ? '<div class="inm"><svg class="inm-graf" viewBox="0 0 340 168" role="img"></svg></div>' : ''}
      ${p.leyenda ? `<p class="cel-leyenda">${p.leyenda.map(([c, t]) => `<i class="${c}"></i>${t}`).join(' ')}</p>` : ''}
      ${(p.mandos || []).map(m => `<label class="cel-mando"><span>${m.n}</span><b></b><input type="range" data-k="${m.k}" min="${m.min}" max="${m.max}" step="${m.paso}" aria-label="${m.n}"></label>`).join('')}
      ${pre ? `<div class="xs-pre"><p>${tex(pre.q)}</p><div class="xs-ops">${pre.ops.map((o, k) => `<button type="button" class="xs-op" data-k="${k}" aria-pressed="false">${tex(o)}</button>`).join('')}</div></div>` : ''}
      <p class="cel-aviso" role="status" hidden></p>
      <div class="cel-pie"><button type="button" class="btn cel-ok" disabled>Comprobar</button><button type="button" class="cel-era" hidden>Ver cómo era</button></div></div>`}</div>`;
  const $c = q => stage.querySelector(q), svg = $c('.cel-2d'), caja = $c('.cel-3d'), aviso = $c('.cel-aviso'), okB = $c('.cel-ok'), era = $c('.cel-era'), num = x => typeof x === 'number';

  // --- las dos vistas ---
  function pinta2() {
    if (vista === '2d') { const h = p.dib ? p.dib(vis, XPK) : CEL.dib(vis, XPK, p.esc), f = document.activeElement?.closest?.('.cel-2d [data-parte]')?.dataset.parte; svg.innerHTML = h; if (p.misiones) teclas2(); if (f) svg.querySelector(`[data-parte="${f}"][tabindex]`)?.focus({ preventScroll: true }); }
    if (p.mini) $c('.cel-mini').innerHTML = p.mini(vis, XPK);
  }
  // Con teclado: la primera copia de cada parte recibe el foco (la membrana y el citoplasma también).
  function teclas2() {
    const ya = new Set();
    svg.querySelectorAll('[data-parte]').forEach(g => { const k = g.dataset.parte; if (ya.has(k)) return; ya.add(k); g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', CEL.PARTES[k][0]); });
  }
  // Lleva la escena a `v`: la de 3D se acerca sola; el dibujo se interpola.
  function lleva(v, ms, done) {
    corre?.(); const a = { ...vis }, b = { ...vis, ...v }; meta = { ...meta, ...v }; tres?.pon(v);
    corre = xpTween(0, 1, ms, t => { vis = { ...b }; if (t < 1) for (const k in b) if (num(b[k]) && num(a[k])) vis[k] = a[k] + (b[k] - a[k]) * t; pinta2(); }, () => { corre = null; done?.(); });
  }
  function ve(cual) {
    vista = cual; svg.toggleAttribute('hidden', cual !== '2d'); caja.hidden = cual !== '3d';
    stage.querySelectorAll('[data-vista]').forEach(b => { const on = b.dataset.vista === cual; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    if (cual === '2d') { tres?.destruye(); tres = null; caja.textContent = ''; return pinta2(); }
    if (typeof THREE === 'undefined') caja.innerHTML = '<p class="mq-carga">Preparando la célula…</p>';
    TRES.listo(9000).then(ok => {
      if (muerto || vista !== '3d' || tres) return;
      if (!ok) return falla3();
      try { caja.textContent = ''; tres = CELULA3(caja, { esc: p.esc, v: { ...vis, ...meta }, toca: mira ? null : toca, titulo: p.titulo }); } catch (e) { console.warn('celula', e); falla3(); }
    });
    pinta2();
  }
  function falla3() { tres?.destruye?.(); tres = null; $c('.cel-vista')?.remove(); ve('2d'); }

  // --- la práctica ---
  function panel() {
    if (mira) return;
    (p.mandos || []).forEach(m => { const i = $c(`[data-k="${m.k}"]`), x = s.v[m.k]; i.value = x; i.style.setProperty('--v', (x - m.min) / (m.max - m.min) * 100 + '%'); i.parentNode.querySelector('b').textContent = m.di ? m.di(x) : `${x}${m.u ? ' ' + m.u : ''}`; });
    if (p.graf) $c('.inm-graf').innerHTML = p.graf(s.v);
    stage.querySelectorAll('.xs-op').forEach((b, k) => { b.classList.toggle('on', s.pred === k); b.setAttribute('aria-pressed', String(s.pred === k)); b.disabled = s.ok; b.classList.toggle('bien', s.ok && k === pre.bien); });
    if (p.misiones) {
      const M = p.misiones[s.m], q = $c('.cel-mision'); q.classList.toggle('hecha', s.ok);
      q.querySelector('span').textContent = s.ok ? 'Misiones cumplidas' : `Misión ${s.m + 1} de ${p.misiones.length}`;
      q.querySelector('p').innerHTML = tex(s.ok ? (s.v.sel ? CEL.PARTES[s.v.sel][1] : 'Toca cualquier parte para recordar su oficio.') : M.pide);
      q.querySelector('b').textContent = s.v.sel ? `Tocaste: ${CEL.elegida(s.v)}` : '';
    }
    okB.disabled = !s.tocado; $c('.cel-pie').hidden = s.ok; $c('.cel').classList.toggle('hecho', s.ok); era.hidden = s.ok || s.fallos < 2;
    if (s.ok && p.mandos) stage.querySelectorAll('.cel-mando input').forEach(i => { i.disabled = false; });
  }
  const di = (t, cls = '') => { aviso.hidden = !t; aviso.className = `cel-aviso ${cls}`; aviso.innerHTML = t ? tex(t) : ''; };
  const guarda = vivo => { api.set(s, vivo); panel(); };
  function toca(k) {
    if (mira) return;
    const antes = s; s = CEL.toca(s, p, k); if (s === antes) return;
    XS.pop(); xpTick(); di('');
    if (p.esc === 'membrana') { if (antes.v[k] >= 1) { vis = { ...vis, [k]: 0 }; tres?.pon({ [k]: 0 }); } lleva(s.v, 2500); } else lleva(s.v, p.arma ? 650 : 120);
    guarda(true);
  }
  function comprueba() {
    const r = CEL.mira(s, p);
    if (r.avanza && !r.ok) { XS.merge(); xpChispas(stage); s = { ...s, m: s.m + 1, tocado: false, fallos: 0, v: { ...s.v, sel: '' } }; lleva(s.v, 120); guarda(true); return di(r.dice, 'bien'); }
    if (r.ok) { s = { ...s, ok: true }; di(r.dice, 'bien'); return guarda(false); }
    XS.nope(); s = { ...s, fallos: s.fallos + 1 }; guarda(true); di(`<b>Todavía no.</b> ${r.dice}`, 'falla');
    aviso.scrollIntoView?.({ block: 'nearest', behavior: quieto ? 'auto' : 'smooth' });
  }
  function resuelve() {
    if (p.misiones) { s = { ...s, v: { ...s.v, sel: [].concat(p.misiones[s.m].es)[0] } }; lleva(s.v, 120); return comprueba(); }
    s = { ...s, v: { ...s.v, ...p.sol }, pred: pre ? pre.bien : null, tocado: true }; lleva(s.v, 900); comprueba();
  }
  stage.onclick = e => {
    const b = e.target.closest('button'), g = e.target.closest('.cel-2d [data-parte]');
    if (b?.dataset.vista) { if (b.dataset.vista !== vista) { CEL.vista = b.dataset.vista; xpTick(); ve(CEL.vista); } return; }
    if (mira) return;
    if (b === okB) return comprueba();
    if (b === era) return resuelve();
    if (b?.classList.contains('xs-op') && !s.ok) { s = { ...s, pred: +b.dataset.k, tocado: true }; xpTick(); XS.pop(); di(''); return guarda(true); }
    if (g) toca(g.dataset.parte);
  };
  svg.onkeydown = e => { const g = e.target.closest('[data-parte]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toca(g.dataset.parte); } };
  stage.oninput = e => {
    const k = e.target.dataset.k; if (!k || e.target.type !== 'range') return;
    s = { ...s, tocado: true, v: { ...s.v, [k]: +e.target.value } }; vis = { ...vis, [k]: s.v[k] }; meta = { ...meta, [k]: s.v[k] }; tres?.pon({ [k]: s.v[k] }); xpTick(); XS.tick((s.v[k] - e.target.min) / (e.target.max - e.target.min) * 18 - 6); di(''); pinta2(); guarda(true);
  };
  ve(vista); panel();
  stage._celula = { get tres() { return tres; }, get s() { return s; }, toca, comprueba, resuelve };   // para el robot

  return Object.assign(() => { muerto = true; corre?.(); tres?.destruye(); tres = null; }, {
    anima(m, done) { XS.pop(); lleva(m.v, m.ms || 1500, done); return () => corre?.(); },
    salta(l) { for (const m of l) vis = { ...vis, ...m.v }; meta = { ...vis }; s = { ...s, v: { ...vis } }; tres?.pon(vis); pinta2(); },
    // En el deslizador de una explicación (`recorre`): la escena en el punto u.
    pon(u) { let v = { ...p.v }; p.momentos.slice(0, Math.max(1, Math.ceil(u))).forEach(m => { v = { ...v, ...m.v }; }); if (vis.foco && !('foco' in v)) v.foco = ''; vis = { ...vis, ...v }; meta = { ...vis }; tres?.pon(vis); pinta2(); },
  });
};
