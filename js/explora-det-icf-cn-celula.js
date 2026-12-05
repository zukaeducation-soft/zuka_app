// Lecciones muy detalladas del mundo «icf-cn-celula» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Célula y Organismos», para quien no sabe nada de biología. Va ANTES de «Dentro de la Célula»: aquí no se dan
// por sabidos los organelos. Cada palabra se explica antes de usarse, los ejercicios van entre un concepto y otro
// (`practica`) y en cada lección varios «Tu turno» se responden moviendo la escena (modelos SIM propios, abajo).
// Ejemplos propios, distintos de los de los ejercicios. Código genético real (tabla estándar de 64 codones).
{
  const X = XLAB, { el, via } = OGX, n = OGX.n;
  const tope = x => Math.max(0, Math.min(1, x));
  const fila = (...et) => et.map((e, i) => ({ x: Math.round(340 * (i + 0.5) / et.length), y: 46, w: Math.min(150, Math.floor(340 / et.length) - 6), et: e }));
  // Valor de una lista en un punto intermedio (los dibujos se animan pasando por valores con decimales).
  const li = (a, x) => { const i = Math.max(0, Math.min(a.length - 1, Math.floor(x))), j = Math.min(a.length - 1, i + 1); return a[i] + (a[j] - a[i]) * tope(x - i); };

  // ------------------------------------------------------------------------------------- piezas realistas (sobre XLAB)
  const G = k => `url(#xlb-${k})`, borde = (c = 'ink', w = 1.2) => `style="stroke:var(--${c});stroke-width:${w}"`;
  // Bacteria: pared, membrana, ADN suelto y flagelo.
  const bact = (x, y, s = 1) => `<path d="M${n(x + 30 * s)} ${n(y)} q${n(8 * s)} ${n(-14 * s)} ${n(16 * s)} ${n(-3 * s)} t${n(14 * s)} ${n(2 * s)}" fill="none" ${borde('mute', 1.6)}/>` +
    `<rect x="${n(x - 34 * s)}" y="${n(y - 17 * s)}" width="${n(68 * s)}" height="${n(34 * s)}" rx="${n(17 * s)}" fill="${G('l-aceite')}" ${borde('gold', n(3.2 * s))}/>` +
    `<rect x="${n(x - 29 * s)}" y="${n(y - 12 * s)}" width="${n(58 * s)}" height="${n(24 * s)}" rx="${n(12 * s)}" fill="none" ${borde('ink', 1)}/>` +
    `<path d="M${n(x - 14 * s)} ${n(y - 2 * s)} c${n(6 * s)} ${n(-10 * s)} ${n(16 * s)} ${n(8 * s)} ${n(22 * s)} ${n(-2 * s)} c${n(4 * s)} ${n(-8 * s)} ${n(-10 * s)} ${n(-6 * s)} ${n(-8 * s)} ${n(4 * s)} c${n(2 * s)} ${n(10 * s)} ${n(-18 * s)} ${n(8 * s)} ${n(-14 * s)} ${n(-2 * s)}Z" fill="none" ${borde('fire', 1.6)}/>`;
  const mini = (x, y, r) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(r)}" ry="${n(r * 0.85)}" fill="${G('celula')}" ${borde('fire', 0.9)}/><circle cx="${n(x + r * 0.15)}" cy="${n(y)}" r="${n(r * 0.32)}" fill="${G('nucleo')}"/>`;
  const miniV = (x, y, r) => `<rect x="${n(x - r)}" y="${n(y - r * 0.8)}" width="${n(2 * r)}" height="${n(1.6 * r)}" rx="3" fill="${G('cel-v')}" ${borde('ok', 1.6)}/><circle cx="${n(x + r * 0.4)}" cy="${n(y + r * 0.2)}" r="${n(r * 0.25)}" fill="${G('nucleo')}"/>`;
  const globo = (x, y, r = 16) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${G('l-rojo')}" ${borde('fire', 1)}/><ellipse class="xf fk" cx="${n(x)}" cy="${n(y)}" rx="${n(r * 0.45)}" ry="${n(r * 0.4)}" opacity=".16"/>`;
  const hoz = (x, y, r = 16) => `<path d="M${n(x - r)} ${n(y - r * 0.6)} Q${n(x)} ${n(y + r * 0.2)} ${n(x + r)} ${n(y - r * 0.6)} Q${n(x + r * 0.1)} ${n(y + r * 1.1)} ${n(x - r)} ${n(y - r * 0.6)}Z" fill="${G('l-rojo')}" ${borde('fire', 1)}/>`;
  // Lo que se ve por el microscopio: un círculo con la muestra adentro y las líneas del aumento.
  const ocular = (cx, cy, r, dentro) => `<circle class="xf fk" cx="${cx}" cy="${cy}" r="${r + 3}" opacity=".25"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${G('papel')}" ${borde('ink', 3)}/>${dentro}`;
  const aumento = (x, y1, y2) => `<path d="M${x - 8} ${y1} L${x - 22} ${y2} M${x + 8} ${y1} L${x + 22} ${y2}" fill="none" style="stroke:var(--mute);stroke-width:1;stroke-dasharray:3 4"/>`;
  // Flecha con la tinta del tema (se ve en claro y en oscuro).
  const flecha = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), q = d => `${n(x2 - 8 * Math.cos(a + d))} ${n(y2 - 8 * Math.sin(a + d))}`; return `<path d="M${x1} ${y1} L${x2} ${y2} M${q(0.45)} L${x2} ${y2} L${q(-0.45)}" fill="none" stroke-linecap="round" ${borde('ink', 1.8)}/>`; };
  const guia = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" fill="none" ${borde('mute', 1)}/>`;

  // Todo lo vivo está hecho de células: una persona, una mata y una bacteria (k cuántos se ven).
  const vivos = v => {
    const k = v.k || 0; let s = '';
    if (k >= 1) s += X.persona(60, 166, 0.8);
    if (k >= 2) s += aumento(60, 110, 92) + ocular(60, 60, 32, [[-14, -10], [10, -12], [-2, 9], [17, 10], [-18, 12]].map(([a, b]) => mini(60 + a, 60 + b, 9.5)).join('')) + X.rot(60, 186, 'billones');
    if (k >= 3) s += X.planta(170, 166, 22, 1, { hojas: 4 }) + aumento(170, 104, 92) + ocular(170, 60, 32, [[-17, -12], [3, -12], [-17, 6], [3, 6]].map(([a, b]) => miniV(170 + a + 7, 60 + b + 3, 9)).join('')) + X.rot(170, 186, 'millones');
    if (k >= 4) s += X.gota(282, 150, 11) + aumento(282, 136, 92) + ocular(282, 60, 32, bact(272, 62, 0.55)) + X.rot(282, 186, 'una sola');
    if (v.t) s += X.rot(170, 13, v.t, 'oscuro');
    return X.foto(s, 200, 'lab');
  };
  // Bacteria, célula animal y célula vegetal lado a lado.
  const tres = v => {
    const k = v.k || 0; let s = '';
    if (k >= 1) s += bact(52, 96, 1) + X.rot(60, 150, 'bacteria');
    if (v.a) s += X.rot(60, 52, 'ADN suelto');
    if (k >= 2) s += X.celula(172, 96, 40, 'animal') + X.rot(172, 150, 'animal');
    if (v.b) s += X.rot(172, 44, 'núcleo') + guia(174, 50, 174, 88);
    if (k >= 3) s += X.celula(286, 96, 36, 'vegetal') + X.rot(286, 150, 'vegetal');
    if (v.c) s += X.rot(286, 52, 'núcleo y pared');
    if (v.e) s += X.rot(60, 20, 'procariota', 'oscuro') + X.rot(229, 20, 'eucariotas', 'oscuro');
    if (v.m) s += X.rot(170, 186, 'las tres: membrana, citoplasma y ADN');
    return X.foto(s, 200, 'lab');
  };
  // Agua de la llave, agua destilada y una gota de sangre vista al microscopio.
  const sales = (x, y, k) => Array.from({ length: k }, (_, i) => `<circle class="xf fk" cx="${n(x - 18 + (i * 13) % 36)}" cy="${n(y - 12 - (i * 17) % 34)}" r="1.8" opacity=".6"/>`).join('');
  const sangre = v => {
    const k = v.k || 0; let s = '';
    if (k >= 1) s += X.vaso(50, 166, 58, 68, 0.7, 'agua') + sales(50, 166, 9) + X.rot(50, 186, 'de la llave') + X.rot(50, 84, 'agua + sales');
    if (k >= 2) s += X.vaso(150, 166, 58, 68, 0.7, 'agua') + X.rot(150, 186, 'destilada') + X.rot(150, 84, v.a ? 'nada disuelto' : 'solo agua');
    if (k >= 3) s += X.gota(262, 150, 11, 'rojo') + aumento(262, 136, 106) + ocular(262, 70, 36, [[-16, -12], [12, -16], [-2, 6], [20, 10], [-20, 14]].map(([a, b]) => globo(262 + a, 70 + b, 10)).join('')) + X.rot(262, 186, 'glóbulos rojos');
    if (k >= 4) s += X.rot(262, 16, 'sin núcleo ni pared', 'oscuro');
    if (v.q) s += flecha(184, 124, 220, 96);
    return X.foto(s, 200, 'lab');
  };
  // El cuerpo con un órgano de cada sistema (k cuántos se ven).
  const ORG = [['respiratorio · pulmones', [141, 88]], ['circulatorio · corazón', [120, 98]], ['digestivo · estómago', [134, 126]], ['excretor · riñones', [152, 130]], ['endocrino · páncreas', [116, 141]]];
  const cuerpo = v => {
    const k = v.k || 0;
    let s = `<circle cx="110" cy="30" r="15" fill="${G('piel')}"/><path d="M96 46 H124 Q160 50 160 78 V196 H60 V78 Q60 50 96 46Z" fill="${G('piel')}"/>`;
    if (k >= 1) s += guia(110, 48, 110, 74) + `<ellipse cx="92" cy="92" rx="13" ry="22" fill="${G('celula')}" ${borde('fire', 1)}/><ellipse cx="128" cy="92" rx="13" ry="22" fill="${G('celula')}" ${borde('fire', 1)}/>`;
    if (k >= 2) s += `<path d="M112 112 C96 100 100 86 112 94 C124 86 128 100 112 112Z" fill="${G('l-rojo')}" ${borde('fire', 1)}/>`;
    if (k >= 3) s += `<ellipse cx="120" cy="128" rx="15" ry="9" transform="rotate(-20 120 128)" fill="${G('l-aceite')}" ${borde('gold', 1)}/><path d="M84 154 h52 a6 6 0 0 1 0 12 h-52 a6 6 0 0 0 0 12 h52" fill="none" ${borde('gold', 5)}/>`;
    if (k >= 4) s += `<ellipse cx="78" cy="130" rx="6" ry="10" fill="${G('l-cafe')}"/><ellipse cx="150" cy="130" rx="6" ry="10" fill="${G('l-cafe')}"/>`;
    if (k >= 5) s += `<ellipse cx="104" cy="141" rx="13" ry="4.5" fill="${G('seca')}" ${borde('ink', 0.8)}/>`;
    ORG.slice(0, k).forEach(([t, [x, y]], i) => { s += guia(x, y, 250 - (t.length * 6.4 + 14) / 2, 48 + i * 30) + X.rot(250, 50 + i * 30, t); });
    if (v.t) s += X.rot(250, 20, v.t, 'oscuro');
    return X.foto(s, 200, 'papel');
  };
  // Del gen al glóbulo: arriba la hemoglobina normal, abajo la de la anemia falciforme.
  const falci = v => {
    const k = v.k || 0, fl = (x1, x2, y) => flecha(x1, y, x2, y);
    let s = X.rot(50, 24, 'ADN') + X.rot(132, 24, 'ARN') + X.rot(214, 24, 'aminoácido') + X.rot(296, 24, 'glóbulo');
    if (k >= 1) s += X.rot(170, 48, 'hemoglobina normal', 'oscuro') + X.rot(50, 78, 'CTC');
    if (k >= 2) s += fl(74, 108, 76) + X.rot(132, 78, 'GAG') + fl(156, 174, 76) + X.rot(214, 78, 'glutámico') + fl(254, 274, 76) + globo(296, 76, 16);
    if (k >= 3) s += X.rot(170, 114, 'una T cambiada por una A', 'oscuro') + X.rot(50, 146, 'CAC');
    if (k >= 4) s += fl(74, 108, 144) + X.rot(132, 146, 'GUG') + fl(156, 174, 144) + X.rot(214, 146, 'valina');
    if (k >= 5) s += fl(254, 274, 144) + hoz(296, 142, 17);
    if (k >= 6) s += X.rot(170, 186, 'los glóbulos en hoz se atascan');
    return X.foto(s, 200, 'papel');
  };

  // ---------------------------------------------------------------------------------------- dibujos planos (clases)
  // La membrana de canto: dos capas de grasa y una puerta. o, w, i, g: cuánto ha bajado cada partícula.
  const membrana = (v, K) => {
    const baja = (x, f, pieza) => pieza(x, 50 + 104 * tope(f || 0));
    let h = '';
    for (let x = 26; x <= 316; x += 14) { if (x > 208 && x < 250) continue; h += K.l(x, 92, x, 99, 'lm') + K.l(x, 103, x, 110, 'lm') + K.c(x, 88, 5, 'fg') + K.c(x, 114, 5, 'fg'); }
    h += K.r(213, 80, 12, 42, 'fv', 5) + K.r(237, 80, 12, 42, 'fv', 5);
    h += K.t(22, 70, 'afuera', 's tm', 'start') + K.t(22, 140, 'adentro', 's tm', 'start');
    h += K.t(90, 24, 'oxígeno', 's') + K.t(159, 24, 'agua', 's') + K.t(231, 24, 'sodio', 's') + K.t(296, 24, 'grande', 's');
    h += baja(90, v.o, (x, y) => K.c(x - 4, y, 4.5, 'fA') + K.c(x + 4, y, 4.5, 'fA')) + baja(159, v.w, (x, y) => K.c(x, y, 5.5, 'fa')) + baja(231, v.i, (x, y) => K.c(x, y, 5.5, 'fF') + K.t(x, y + 4, '+', 's tc'));
    h += K.c(296, 46 + 20 * tope(v.g || 0), 13, 'fz');
    return h + (v.t ? K.t(170, 190, v.t, 's ta') : '');
  };
  // Barras de antes y después y la cuenta del cambio en porcentaje, paso a paso.
  const cambio = (a, b, u, verbo, fin) => (v, K) => {
    const m = Math.max(a, b), H = x => 96 * x / m, d = Math.abs(b - a), p = Math.round(d / a * 100);
    let h = K.l(24, 150, 176, 150, 'lm');
    h += K.f(v.k, K.r(40, 150 - H(a), 52, H(a), 'fa', 6) + K.t(66, 142 - H(a), `${a} ${u}`, 's') + K.t(66, 168, 'antes', 's tm'));
    h += K.f((v.k || 0) - 1, K.r(108, 150 - H(b), 52, H(b), b > a ? 'fg' : 'ff', 6) + K.t(134, 142 - H(b), `${b} ${u}`, 's') + K.t(134, 168, 'después', 's tm'));
    h += K.f(v.a, K.l(40, 150 - H(a), 160, 150 - H(a), 'lm d') + K.t(256, 40, `${verbo} ${d} ${u}`, ''));
    h += K.f(v.b, K.t(256, 64, `se compara con ${a}`, 's tm')) + K.f(v.c, VV.num(256, 112, `${p} %`));
    return h + K.f(v.d, VV.chip(256, 152, fin, 'fo'));
  };
  // El mismo cambio para responder: p es el porcentaje que propone el estudiante y el dibujo dice cuánto es.
  const pct = (a, b, u, verbo) => (v, K) => K.r(30, 26, 120, 44, 'fa', 10) + K.t(90, 44, 'antes', 's tm') + K.t(90, 62, `${a} ${u}`, '') + K.ar(156, 48, 184, 48, 'lm') +
    K.r(190, 26, 120, 44, b > a ? 'fg' : 'ff', 10) + K.t(250, 44, 'después', 's tm') + K.t(250, 62, `${b} ${u}`, '') +
    K.t(170, 100, `${verbo} el ${v.p} %`, 'b tg') + K.t(170, 124, `${v.p} % de ${a} ${u} son ${simV(v.p * a / 100)} ${u}`, 's tm');
  // Errores comunes como situación: a la izquierda lo que se cree y a la derecha lo que pasa. k: cuál; a, b: qué lado se ve.
  const creePasa = esc => (v, K) => {
    const [tit, izq, ti, der, td] = esc[Math.max(0, Math.min(esc.length - 1, Math.round(v.k || 1) - 1))];
    return K.t(50, 22, 'se cree', 's tf') + K.t(292, 22, 'lo que pasa', 's to') + VV.chip(170, 18, tit) + K.l(170, 44, 170, 162, 'ls') +
      K.f(v.a, izq(K) + K.t(88, 182, ti, 's')) + K.f(v.b, der(K) + K.t(252, 182, td, 's'));
  };
  const puntos = (K, l, cls = 'fk', r = 2.6) => l.map(([x, y]) => K.c(x, y, r, cls)).join('');

  // ================================================================================================ modelos SIM propios
  // Difusión: 16 partículas a un lado de una membrana que las deja pasar. La diferencia se reduce a la mitad cada minuto.
  const DIF = [16, 12, 10, 9, 8, 8];
  SIM.modelos['celula-difusion'] = {
    alto: 160, v: { t: 0 },
    mandos: { t: { min: 0, max: 5, paso: 1, et: 'Minutos que pasan' } },
    calc(v) { const izq = Math.round(li(DIF, v.t)); return { izq, der: 16 - izq }; },
    dib(v, K, c) {
      let h = K.r(20, 24, 300, 106, 'fc', 10) + K.l(170, 24, 170, 130, 'lm d') + K.t(170, 15, 'membrana', 's tm');
      h += VV.particulas(26, 30, 138, 94, c.izq, { r: 4, a: 10, t: 2.4, tono: 'fF', semilla: 2 }) + VV.particulas(176, 30, 138, 94, c.der, { r: 4, a: 10, t: 2.4, tono: 'fF', semilla: 6 });
      if (c.izq > c.der) h += VV.flecha(146, 77, 194, 77, 'la gr');
      return h + K.t(95, 150, `${c.izq} partículas`, 's') + K.t(245, 150, `${c.der} partículas`, 's');
    },
    lee: (v, c) => `Izquierda $${c.izq}$ · derecha $${c.der}$`,
    dice: (v, c) => (c.der === 0 ? 'Todas están a un lado: allá hay mucha concentración. Deja pasar el tiempo.' : c.izq > c.der ? 'Pasan más hacia el lado donde hay menos. Nadie las empuja ni se gasta energía.'
      : 'Quedaron iguales: siguen cruzando, pero tantas van como vuelven.'),
  };

  // Transporte activo: sin energía el potasio queda repartido igual; cada punto de energía mete 2 más a la célula.
  SIM.modelos['celula-bomba'] = {
    alto: 160, v: { e: 0 },
    mandos: { e: { min: 0, max: 4, paso: 1, et: 'Energía que gasta la bomba' } },
    calc(v) { const e = Math.round(v.e); return { e, fuera: 10 - 2 * e, dentro: 10 + 2 * e }; },
    dib(v, K, c) {
      let h = K.r(20, 24, 300, 106, 'fc', 10) + K.r(170, 24, 150, 106, 'fa', 10) + K.t(95, 15, 'afuera', 's tm') + K.t(245, 15, 'dentro de la célula', 's tm');
      h += VV.particulas(26, 30, 126, 94, c.fuera, { r: 4, a: 8, t: 2.6, tono: 'fG', semilla: 3 }) + VV.particulas(190, 30, 124, 94, c.dentro, { r: 4, a: 8, t: 2.6, tono: 'fG', semilla: 8 });
      h += `<g class="${c.e ? 'xv-gira' : ''}">${K.c(170, 77, 15, 'fg') + K.l(170, 65, 170, 89, 'gr') + K.l(158, 77, 182, 77, 'gr')}</g>`;
      if (c.e) h += VV.flecha(140, 48, 200, 48, 'lg gr', { fluye: true });
      return h + K.t(95, 150, `${c.fuera} de potasio`, 's') + K.t(245, 150, `${c.dentro} de potasio`, 's');
    },
    lee: (v, c) => `Afuera $${c.fuera}$ · adentro $${c.dentro}$`,
    dice: (v, c) => (c.e ? 'La bomba gasta energía y mete potasio hacia donde ya hay más: transporte activo.' : 'Bomba apagada: la difusión deja igual de potasio a los dos lados.'),
  };

  // El termostato del cuerpo: el ambiente lo saca de 37 °C y la respuesta lo devuelve si va en contra.
  const AMB = ['helado', 'frío', 'templado', 'calor', 'mucho calor'], RESP = ['suda mucho', 'suda', 'sin respuesta', 'tirita', 'tirita mucho'];
  SIM.modelos['celula-calor'] = {
    alto: 170, v: { amb: 0, resp: 0 },
    mandos: { amb: { min: -2, max: 2, paso: 1, et: 'Ambiente: −2 helado · 2 mucho calor' }, resp: { min: -2, max: 2, paso: 1, et: 'Respuesta: −2 sudar mucho · 2 tiritar mucho' } },
    calc: v => ({ T: Math.round((37 + 0.5 * (v.amb + v.resp)) * 10) / 10 }),
    dib(v, K, c) {
      const Xt = t => 60 + (xpClamp(t, 35, 39) - 35) * 55, a = xpClamp(Math.round(v.amb), -2, 2) + 2, r = xpClamp(Math.round(v.resp), -2, 2) + 2, tono = c.T > 37.2 ? 'ff' : c.T < 36.8 ? 'fa' : 'fo';
      let cu = K.c(60, 50, 16, tono) + `<path class="xf ${tono}" d="M32 104 C32 62 88 62 88 104 Z"/>`;
      if (r > 2) cu = `<g class="xv-vibra">${cu}</g>`;
      if (r < 2) cu += puntos(K, [[36, 44], [84, 40], [92, 62]].slice(0, r === 0 ? 3 : 2), 'fA', 3.5);
      let h = cu + K.t(170, 14, 'ambiente', 's tm') + VV.chip(170, 34, AMB[a], a > 2 ? 'ff' : a < 2 ? 'fa' : 'fc') + K.t(170, 68, 'respuesta', 's tm') + VV.chip(170, 88, RESP[r], r === 2 ? 'fc' : 'fg');
      h += VV.num(280, 70, simV(c.T), '°C', c.T === 37 ? 'to' : 'tf') + K.r(Xt(36.5), 124, Xt(37.5) - Xt(36.5), 12, 'fo', 6) + K.l(60, 130, 280, 130, 'lm');
      for (let t = 35; t <= 39; t++) h += K.l(Xt(t), 126, Xt(t), 134, 'lm') + K.t(Xt(t), 154, t, 's tm');
      return h + VV.punto(Xt(c.T), 130, c.T === 37 ? 'fG' : 'fF');
    },
    lee: (v, c) => `Temperatura del cuerpo: $${simX(c.T)}\\ ^{\\circ}\\text{C}$`,
    dice: (v, c) => (c.T > 37 ? 'Está por encima de 37 °C: hace falta una respuesta que enfríe.' : c.T < 37 ? 'Está por debajo de 37 °C: hace falta una respuesta que caliente.'
      : v.amb === 0 ? 'Ambiente templado y sin respuesta: el cuerpo está en su meta, 37 °C.' : 'La respuesta va en contra del cambio y lo anula: el cuerpo vuelve a 37 °C.'),
  };

  // Glucosa después de comer: sube y, con insulina, vuelve a 90 mg/dL; sin insulina se queda alta. En ayuno la sostiene el glucagón.
  const GL_CON = [0, 1, 0.4, 0.1, 0], GL_SIN = [0, 1, 0.9, 0.85, 0.8], GL_AYU = [90, 85, 80, 86, 90], GL_GLU = [0.1, 0.5, 1, 0.6, 0.2];
  SIM.modelos['celula-glucosa'] = {
    alto: 180, v: { c: 2, h: 0, p: 1 },
    mandos: { h: { min: 0, max: 4, paso: 1, et: 'Horas después de comer' }, c: { min: 0, max: 3, paso: 1, et: 'Porciones de arroz que comió' }, p: { min: 0, max: 1, paso: 1, et: 'Insulina del páncreas: 0 no produce · 1 sí' } },
    calc(v) {
      const Gl = h => Math.round(v.c < 0.5 ? li(GL_AYU, h) : 90 + 30 * v.c * li(v.p > 0.5 ? GL_CON : GL_SIN, h)), g = Gl(v.h);
      return { G: g, curva: [0, 1, 2, 3, 4].map(Gl), ins: v.p > 0.5 ? Math.max(0.05, tope((g - 90) / 90)) : 0, glu: v.c < 0.5 ? li(GL_GLU, v.h) : 0.05 };
    },
    dib(v, K, c) {
      const E = VV.ejes(44, 136, 140, 104, { xmax: 4, ymin: 50, ymax: 200, xp: 1, yp: 50, xl: 'horas', yl: 'glucosa (mg/dL)' });
      const pts = c.curva.map((g, h) => [E.px(h), E.py(g)]), alta = c.G > 96, baja = c.G < 87;
      let h = E.h + K.l(44, E.py(90), 184, E.py(90), 'lo d') + K.pl(pts, 'lm d') + VV.curva(pts.slice(0, Math.round(v.h) + 1)) + VV.punto(E.px(v.h), E.py(c.G), alta ? 'fF' : baja ? 'fA' : 'fG');
      h += VV.num(268, 44, c.G, 'mg/dL', alta ? 'tf' : 'to') + VV.barra(214, 82, 112, 11, c.ins, 'fA', 'insulina', c.ins > 0.3 ? 'alta' : 'baja') + VV.barra(214, 122, 112, 11, c.glu, 'fG', 'glucagón', c.glu > 0.3 ? 'alto' : 'bajo');
      return h + VV.chip(270, 158, alta ? 'glucosa alta' : baja ? 'un poco baja' : 'en su valor', alta ? 'ff' : baja ? 'fa' : 'fo');
    },
    lee: (v, c) => `Glucosa: $${c.G}$ mg/dL`,
    dice(v, c) {
      if (v.h === 0) return 'Antes de comer está en su valor, 90. Avanza las horas y mira qué pasa.';
      if (v.c === 0) return v.h <= 2 ? 'Sin comer baja un poco: el páncreas suelta glucagón.' : 'El glucagón hizo que el hígado soltara glucosa guardada: vuelve a su valor.';
      if (v.p === 0) return v.h === 1 ? 'Subió después de comer, pero no hay insulina que avise a las células.' : 'Sin insulina las células casi no la toman: la glucosa sigue alta.';
      return v.h === 1 ? 'Acaba de comer: la glucosa sube y el páncreas suelta insulina.' : c.G > 91 ? 'Con la insulina las células toman glucosa: ya va bajando.' : 'Volvió a su valor y la insulina bajó: el aviso se apaga solo.';
    },
  };

  // El dióxido de carbono que producen las células sale por los pulmones: cada 12 respiraciones por minuto sacan 1 porción.
  SIM.modelos['celula-co2'] = {
    alto: 170, v: { es: 1, r: 12 },
    mandos: { r: { min: 12, max: 48, paso: 12, et: 'Respiraciones por minuto' }, es: { min: 1, max: 4, paso: 1, et: 'Esfuerzo: 1 reposo · 2 caminar · 3 trotar · 4 correr' } },
    calc(v) { const prod = xpClamp(Math.round(v.es), 1, 4), sale = xpClamp(Math.round(v.r / 12), 1, 4); return { prod, sale, neto: prod - sale }; },
    dib(v, K, c) {
      let h = K.c(56, 66, 30, 'fv') + K.t(56, 70, 'células', 's') + K.r(92, 54, 124, 24, 'ff', 12) + K.t(154, 96, 'sangre', 's tf');
      h += VV.particulas(98, 58, 112, 16, c.prod * 3, { r: 3, a: 5, t: 2.6 - c.prod * 0.4, tono: 'fk', semilla: 4 }) + VV.flecha(220, 66, 230, 66, 'lf');
      h += el(250, 70, 17, 28, 'fa') + el(288, 70, 17, 28, 'fa') + K.l(269, 28, 269, 50, 'gr') + K.pl([[258, 56], [269, 50], [280, 56]], 'gr');
      h += VV.flecha(269, 26, 269, 8, 'lf gr', { fluye: true }) + K.t(300, 20, 'CO₂', 's tf') + K.t(56, 116, `producen ${c.prod}`, 's') + K.t(269, 116, `pulmones: sacan ${c.sale}`, 's');
      return h + VV.barra(50, 148, 240, 11, tope(0.5 + c.neto * 0.16), c.neto > 0 ? 'fF' : c.neto < 0 ? 'fA' : 'fG', 'CO₂ en la sangre', c.neto > 0 ? 'se acumula' : c.neto < 0 ? 'baja de más' : 'en su valor');
    },
    lee: (v, c) => `CO₂ por minuto: producen $${c.prod}$ · salen $${c.sale}$`,
    dice: (v, c) => (c.neto > 0 ? 'Sale menos CO₂ del que producen las células: se acumula en la sangre.' : c.neto < 0 ? 'Sale más CO₂ del que se produce: respira más rápido de lo que hace falta.'
      : 'Sale tanto CO₂ como producen las células: la sangre queda en su valor.'),
  };

  // El código genético estándar: primera, segunda y tercera base en el orden U, C, A, G.
  const B4 = 'UCAG', TABLA = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
  const AA = { F: ['fen', 'fenilalanina'], L: ['leu', 'leucina'], S: ['ser', 'serina'], Y: ['tir', 'tirosina'], '*': ['pare', 'señal de pare'], C: ['cis', 'cisteína'], W: ['trp', 'triptófano'],
    P: ['pro', 'prolina'], H: ['his', 'histidina'], Q: ['gln', 'glutamina'], R: ['arg', 'arginina'], I: ['ile', 'isoleucina'], M: ['met', 'metionina'], T: ['tre', 'treonina'], N: ['asn', 'asparagina'],
    K: ['lis', 'lisina'], V: ['val', 'valina'], A: ['ala', 'alanina'], D: ['asp', 'ácido aspártico'], E: ['glu', 'ácido glutámico'], G: ['gli', 'glicina'] };
  const amino = cod => TABLA[B4.indexOf(cod[0]) * 16 + B4.indexOf(cod[1]) * 4 + B4.indexOf(cod[2])];
  const PAR_ARN = { A: 'U', T: 'A', C: 'G', G: 'C' }, PAR_ADN = { A: 'T', T: 'A', C: 'G', G: 'C' };
  const MOLDES = ['', 'GAT', 'CAG', 'ACC', 'CTA', 'CAC', 'TTC'];
  const letra = (v, k) => (v.adn > 0.5 ? 'TCAG' : B4)[xpClamp(Math.round(v[k]), 0, 3)];
  // Tres letras que se arman con los mandos. Con molde (d > 0): la pareja de un trío de ADN, en ADN (adn = 1) o en ARN.
  // Sin molde: un codón libre de ARN y el aminoácido que indica.
  SIM.modelos['celula-gen'] = {
    alto: 170, v: { adn: 0, d: 3, r1: 2, r2: 2, r3: 2 },
    mandos: { r1: { min: 0, max: 3, paso: 1, et: 'Primera letra', rot: v => letra(v, 'r1') }, r2: { min: 0, max: 3, paso: 1, et: 'Segunda letra', rot: v => letra(v, 'r2') }, r3: { min: 0, max: 3, paso: 1, et: 'Tercera letra', rot: v => letra(v, 'r3') } },
    calc(v) {
      const cod = ['r1', 'r2', 'r3'].map(k => letra(v, k)).join(''), adn = v.adn > 0.5, molde = MOLDES[xpClamp(Math.round(v.d), 0, MOLDES.length - 1)], par = adn ? PAR_ADN : PAR_ARN;
      const ok = [...molde].map((b, i) => par[b] === cod[i]), bien = ok.filter(Boolean).length;
      return { cod, adn, molde, ok, bien, listo: !molde || bien === 3, aa: adn ? '' : amino(cod) };
    },
    dib(v, K, c) {
      const Xc = i => 46 + i * 56, y2 = c.molde ? 94 : 52;
      let h = '';
      if (c.molde) h += K.t(24, 46, 'ADN', 's ta') + [...c.molde].map((b, i) => K.r(Xc(i), 22, 44, 36, 'fa', 8) + K.t(Xc(i) + 22, 47, b, 'b') + K.l(Xc(i) + 22, 62, Xc(i) + 22, 90, c.ok[i] ? 'lo gr' : 'lm d')).join('');
      h += K.t(24, y2 + 24, c.adn ? 'ADN' : 'ARN', 's tg') + [...c.cod].map((b, i) => K.r(Xc(i), y2, 44, 36, c.molde && c.ok[i] ? 'fo' : 'fg', 8) + K.t(Xc(i) + 22, y2 + 25, b, 'b')).join('');
      h += K.t(124, 156, c.molde ? (c.adn ? 'A con T · G con C' : 'A→U · T→A · C→G · G→C') : 'un codón: tres letras de ARN', 's tm');
      if (!c.adn && c.listo) h += VV.flecha(206, y2 + 18, 240, 66, 'lm') + K.c(272, 62, 26, c.aa === '*' ? 'ff' : 'fv') + K.t(272, 67, AA[c.aa][0], '') + K.t(272, 110, AA[c.aa][1], 's');
      else h += K.t(272, 70, `${c.bien} de 3`, 'b') + K.t(272, 92, c.adn ? 'parejas armadas' : 'letras bien copiadas', 's tm');
      return h;
    },
    lee: (v, c) => (c.molde ? `$\\text{${c.molde}} \\to \\text{${c.cod}}$` : `$\\text{${c.cod}}$`) + (!c.adn && c.listo ? ` · ${AA[c.aa][1]}` : ''),
    dice: (v, c) => (c.molde && !c.listo ? `Van ${c.bien} de 3. Frente a cada base va su pareja${c.adn ? '' : '; en el ARN no hay T'}.` : c.adn ? 'Las tres parejas encajan: A con T y G con C.'
      : c.aa === '*' ? `${c.cod} es una señal de pare: ahí termina la proteína.` : `${c.molde ? 'Copia completa: ' : ''}${c.cod} indica ${AA[c.aa][1]}.`),
  };

  // Un mensaje de cuatro codones (AUG GAG CCU AAG) y una letra de más para llenar al quitar. Se cambia una letra (A↔U, G↔C)
  // o se quita, y se vuelve a leer de tres en tres con el código real.
  const SEQ = 'AUGGAGCCUAAGU', CAMBIO = { A: 'U', U: 'A', G: 'C', C: 'G' };
  const leeMarco = (pos, quita) => {
    let s = SEQ;
    if (pos >= 1) s = quita ? s.slice(0, pos - 1) + s.slice(pos) : s.slice(0, pos - 1) + CAMBIO[s[pos - 1]] + s.slice(pos);
    return [0, 1, 2, 3].map(k => s.slice(3 * k, 3 * k + 3));
  };
  SIM.modelos['celula-marco'] = {
    alto: 166, v: { pos: 0, tipo: 0 },
    mandos: { pos: { min: 0, max: 12, paso: 1, et: 'Letra que se toca (0: ninguna)' }, tipo: { min: 0, max: 1, paso: 1, et: 'Qué se le hace: 0 cambiarla · 1 quitarla' } },
    calc(v) {
      const pos = xpClamp(Math.round(v.pos), 0, 12), quita = v.tipo > 0.5, cods = leeMarco(pos, quita), aas = cods.map(amino), antes = leeMarco(0, false).map(amino), corte = aas.indexOf('*');
      const dif = aas.map((a, i) => a !== antes[i]);
      return { pos, quita, cods, aas, dif, n: dif.filter(Boolean).length, corte };
    },
    dib(v, K, c) {
      const Xl = i => 16 + i * 24 + Math.floor(i / 3) * 10;
      let h = K.t(16, 15, 'mensaje original', 's tm', 'start') + [...SEQ.slice(0, 12)].map((b, i) => (i === c.pos - 1 ? K.r(Xl(i) + 2, 21, 18, 20, 'ff', 5) : '') + K.t(Xl(i) + 11, 36, b, i === c.pos - 1 ? '' : 'tm')).join('');
      h += K.t(16, 60, c.pos ? (c.quita ? `sin la letra ${c.pos}, se lee así` : `con la letra ${c.pos} cambiada`) : 'así se lee, de tres en tres', 's tm', 'start');
      h += c.cods.map((cod, k) => [...cod].map((b, j) => K.r(Xl(3 * k + j), 66, 22, 26, c.dif[k] ? 'ff' : 'fc', 6) + K.t(Xl(3 * k + j) + 11, 85, b, 'b')).join('') +
        K.l(Xl(3 * k), 98, Xl(3 * k) + 70, 98, c.dif[k] ? 'lf gr' : 'lm') + K.c(Xl(3 * k) + 35, 122, 17, c.dif[k] ? 'ff' : 'fa') + K.t(Xl(3 * k) + 35, 126, AA[c.aas[k]][0], 's')).join('');
      return h + K.t(170, 158, `cambian ${c.n} de 4 aminoácidos`, 's ta');
    },
    lee: (v, c) => (c.pos ? `Cambian $${c.n}$ de $4$ aminoácidos` : 'Mensaje sin tocar'),
    dice: (v, c) => (!c.pos ? 'Elige una letra del mensaje y mira qué pasa con los aminoácidos.' : c.quita ? `Sin esa letra la lectura se corre desde ahí: ${c.n === 1 ? 'cambia 1 aminoácido' : `cambian ${c.n} aminoácidos`}.`
      : c.corte >= 0 ? 'Apareció una señal de pare: la proteína queda más corta.' : c.n === 0 ? 'El codón nuevo indica el mismo aminoácido: la proteína no cambia.' : 'Cambió un solo aminoácido; los demás codones siguen iguales.'),
  };

  // Las simulaciones que añade este archivo son práctica añadida: se cuentan donde las cuenta xpSuma (XP_SUMA, js/explora-simula.js).
  const IDS = ['icf-cn-celula-1', 'icf-cn-celula-2', 'icf-cn-celula-3'], simulas = id => EXPLORA[id].pasos.filter(p => p.tipo === 'simula').length;
  const ANTES = IDS.map(simulas);

  // =========================================================================================== 1 · célula y transporte
  const errores1 = creePasa([
    ['berenjena con sal', K => K.c(88, 104, 40, 'ff') + puntos(K, [[80, 96], [98, 110], [84, 118], [100, 92]]) + K.ar(26, 104, 46, 104, 'lf') + K.ar(150, 104, 130, 104, 'lf'), 'la sal entra y la infla',
      K => K.c(252, 104, 26, 'fo') + puntos(K, [[246, 100], [258, 110]]) + puntos(K, [[204, 76], [300, 82], [210, 134], [296, 130], [224, 150]]) + K.ar(224, 104, 198, 104, 'la') + K.ar(280, 104, 306, 104, 'la'), 'sale agua: se ablanda'],
    ['igual concentración', K => K.c(88, 104, 32, 'ff') + puntos(K, [[80, 98], [96, 110]]) + puntos(K, [[30, 80], [146, 128]]), 'el agua se queda quieta',
      K => K.c(252, 104, 32, 'fo') + puntos(K, [[244, 98], [260, 110]]) + puntos(K, [[194, 80], [310, 128]]) + K.ar(194, 96, 218, 96, 'la') + K.ar(218, 112, 194, 112, 'la') + K.ar(310, 96, 286, 96, 'la') + K.ar(286, 112, 310, 112, 'la'), 'entra tanta como sale'],
    ['el gasto', K => K.c(88, 104, 32, 'ff') + K.pl([[84, 86], [94, 100], [82, 104], [92, 122]], 'lg gr') + K.ar(26, 104, 52, 104, 'lf') + K.ar(150, 104, 124, 104, 'lf'), 'gasta energía para chuparla',
      K => K.c(252, 104, 32, 'fo') + puntos(K, [[244, 98], [260, 110], [250, 116]]) + K.ar(194, 104, 218, 104, 'la') + K.ar(310, 104, 286, 104, 'la'), 'el agua pasa sin gasto'],
  ]);

  xpDetalla('icf-cn-celula-1', {
    antes: [
      ['Desde cero: todo lo vivo está hecho de células',
        xpMira('dibujo', 'Mira de cerca cualquier ser vivo y siempre encuentras lo mismo: está hecho de **células**.', { dib: vivos, v: { k: 0, t: '' }, alto: 200 }, [
          ['Empecemos contigo: tu piel, tus músculos y tus huesos están vivos.', { k: 1 }],
          ['Con un microscopio, que agranda cientos de veces, la piel se ve hecha de bolsitas: son células.', { k: 2 }],
          ['Una mata también: cada hoja está armada con millones de células.', { k: 3 }],
          ['En una gota de agua de charco hay bacterias: seres vivos de una sola célula.', { k: 4 }],
          ['Una piedra o el agua misma no tienen células: no están vivas.', { t: 'sin células no hay vida' }],
          ['Por eso se dice que la célula es la unidad de la vida.', { t: 'célula: unidad de la vida' }],
        ], 'Todo ser vivo está hecho de células: de una sola o de muchísimas.'),
        xpHaz('fichas', 'Lleva cada cosa a su casilla, según cuántas células tiene.', { slots: fila('una sola célula', 'muchas células', 'ninguna'), fichas: ['bacteria', 'helecho', 'piedra', 'nube'], meta: ['bacteria', 'helecho', 'piedra'], alto: 96, pista: 'Pregunta primero si está viva y luego si se ve a simple vista.' }, 'La bacteria es una sola célula, el helecho tiene muchísimas y la piedra, ninguna.')],
    ],
    luego: {
      'Desde cero: qué es una célula': [
        ['Tres clases de célula',
          xpMira('dibujo', 'No todas las células son iguales. Hay **tres modelos** que debes reconocer con solo mirarlos.', { dib: tres, v: { k: 0, a: 0, b: 0, c: 0, e: 0, m: 0 }, alto: 200 }, [
            ['La más sencilla es la bacteria: una cápsula diminuta con una pared por fuera.', { k: 1 }],
            ['Sus instrucciones, el ADN, flotan sueltas: no tiene núcleo. Por eso se llama procariota.', { a: 1 }],
            ['La célula animal es mucho más grande y guarda su ADN en una bolsa: el núcleo.', { k: 2, b: 1 }],
            ['La célula vegetal también tiene núcleo, y además una pared firme por fuera.', { k: 3, c: 1 }],
            ['Las que tienen núcleo, como las de animales, plantas y hongos, se llaman eucariotas.', { e: 1 }],
            ['Las tres comparten lo básico: membrana, un relleno llamado citoplasma y ADN.', { m: 1 }],
          ], 'Procariota: sin núcleo (bacterias). Eucariota: con núcleo (animales, plantas y hongos).'),
          xpHaz('hoja', 'Pon al margen a qué célula corresponde cada descripción.', { modo: 'margen', rotulos: ['célula vegetal', 'bacteria', 'célula animal'], meta: [1, 2, 0], paras: [['ADN suelto, sin núcleo'], ['Con núcleo y sin pared'], ['Con núcleo y con pared']], pista: 'Mira dos cosas en cada una: si tiene núcleo y si tiene pared.' }, 'Sin núcleo: bacteria. Con núcleo: animal si no hay pared, vegetal si la hay.')],
        ['La membrana: una capa con puertas',
          xpMira('dibujo', 'Toda célula está envuelta por la **membrana**: una capa finísima y aceitosa que separa el adentro del afuera.', { dib: membrana, v: { o: 0, w: 0, i: 0, g: 0, t: '' }, alto: 200 }, [
            ['Así se vería de canto. Es tan delgada que diez mil apiladas igualan el grosor de un papel.', { t: 'la membrana, vista de canto' }],
            ['Está hecha de dos capas de grasa: por eso no cualquier cosa la atraviesa.', { t: 'dos capas de grasa' }],
            ['Moléculas muy pequeñas, como el oxígeno, se cuelan solas entre la grasa.', { o: 1, t: 'el oxígeno pasa solo' }],
            ['El agua también cruza, sobre todo por unos poros diminutos.', { w: 1, t: 'el agua cruza' }],
            ['Lo que tiene carga eléctrica, como el sodio de la sal, solo pasa por puertas especiales.', { i: 1, t: 'el sodio usa una puerta' }],
            ['Y lo muy grande no pasa. Por eso se dice que la membrana es selectiva: escoge.', { g: 1, t: 'selectiva: escoge qué pasa' }],
          ], 'La membrana es selectiva: lo pequeño cruza solo, lo cargado usa puertas y lo grande no pasa.'),
          xpHaz('hoja', 'Pon al margen qué le pasa a cada cosa cuando llega a la membrana.', { modo: 'margen', rotulos: ['no pasa', 'cruza sola', 'usa una puerta'], meta: [1, 2, 0], paras: [['Una molécula de oxígeno'], ['Sodio de la sal, que tiene carga'], ['Un grano entero de almidón']], pista: 'Fíjate en el tamaño de cada una y en si tiene carga.' }, 'El oxígeno cruza solo, el sodio necesita una puerta y lo muy grande no pasa.')],
      ],
      'Desde cero: qué es estar concentrado': [
        ['Difusión: de donde hay más a donde hay menos',
          simMira('celula-difusion', 'Antes de hablar del agua, una idea más general: las partículas se **riegan solas** de donde hay muchas a donde hay pocas.', { t: 0 }, [
            ['Las partículas de un perfume, de la tinta o de un gas nunca están quietas.', {}],
            ['Al comienzo todas están a la izquierda: allá la concentración es alta.', {}],
            ['Al moverse al azar, pasan más hacia el lado vacío que de regreso.', { t: 1 }],
            ['Nadie las empuja y la célula no gasta nada: eso es la difusión.', { t: 2 }],
            ['Cada vez la diferencia es menor y el paso se hace más lento.', { t: 3 }],
            ['Cuando los dos lados quedan iguales hay equilibrio, aunque sigan moviéndose.', { t: 4 }],
          ], 'Difusión: paso espontáneo de más concentrado a menos concentrado, sin gastar energía.'),
          simHaz('celula-difusion', 'Cae una gota de tinta a un lado. Avanza el **tiempo** hasta que los dos lados queden iguales.',
            { v: { t: 0 }, hasta: c => c.izq === c.der, sol: { t: 4 },
              predice: { q: 'Cuando los dos lados queden iguales, las partículas…', ops: ['se quedan quietas', 'siguen cruzando por igual', 'se devuelven todas'], bien: 1,
                porque: 'Nunca dejan de moverse; solo que ya cruzan tantas hacia un lado como hacia el otro.' } },
            'En el equilibrio no hay paso neto: cruzan tantas partículas de ida como de vuelta.')],
      ],
      'El agua busca lo salado': [
        ['Agua destilada y glóbulo rojo',
          xpMira('dibujo', 'Dos nombres que salen mucho en las preguntas de ósmosis: **agua destilada** y **glóbulo rojo**.', { dib: sangre, v: { k: 0, a: 0, q: 0 }, alto: 200 }, [
            ['El agua de la llave trae sales disueltas, aunque no se vean.', { k: 1 }],
            ['El agua destilada se obtiene hirviendo agua y enfriando su vapor: queda agua sola.', { k: 2 }],
            ['Sin nada disuelto, es el líquido menos concentrado que existe.', { a: 1 }],
            ['En una gota de sangre hay millones de glóbulos rojos: células en forma de disco.', { k: 3 }],
            ['Su trabajo es llevar oxígeno. No tienen núcleo ni pared: solo su membrana.', { k: 4 }],
            ['Por dentro llevan sales. Piensa qué pasará si quedan rodeados de agua destilada.', { q: 1 }],
          ], 'Agua destilada: agua sin nada disuelto. Glóbulo rojo: célula de la sangre, sin pared.'),
          simHaz('osmosis', 'Esta célula es un glóbulo rojo con 5 de sal adentro. Baja la **sal de afuera** hasta **0**: agua destilada.',
            { v: { fuera: 5 }, hasta: (c, v) => v.fuera === 0, sol: { fuera: 0 },
              predice: { q: 'En agua destilada, sin nada disuelto, el glóbulo rojo…', ops: ['se arruga', 'se hincha', 'queda igual'], bien: 1,
                porque: 'Adentro hay más sal que afuera: el agua entra y el glóbulo se hincha.' } },
            'En agua destilada hay más soluto dentro de la célula: el agua entra y la hincha.')],
      ],
      'A favor o en contra': [
        ['Transporte pasivo y activo: la bomba',
          simMira('celula-bomba', 'Ponle nombre a lo que viste: sin gasto es **transporte pasivo**; con gasto de energía, **transporte activo**.', { e: 0 }, [
            ['Difusión y ósmosis son transporte pasivo: van de más a menos y no cuestan.', {}],
            ['Sin gastar energía, el potasio queda repartido igual adentro y afuera.', {}],
            ['Pero la célula necesita mucho potasio adentro. Enciende una bomba de su membrana.', { e: 1 }],
            ['La bomba lo mete a la fuerza, hacia donde ya hay más: transporte activo.', { e: 2 }],
            ['Entre más diferencia quiere mantener, más energía tiene que gastar.', { e: 4 }],
            ['Si se queda sin energía, la bomba para y la difusión vuelve a igualar todo.', { e: 0 }],
          ], 'Pasivo: de más a menos, sin gasto. Activo: de menos a más, con una bomba que gasta energía.'),
          simHaz('celula-bomba', 'Esta célula necesita **16** de potasio adentro. Sube la **energía** de la bomba hasta lograrlo.',
            { v: { e: 0 }, hasta: c => c.dentro === 16, sol: { e: 3 },
              predice: { q: 'Para pasar potasio del lado con menos al lado con más, la célula…', ops: ['no gasta nada', 'gasta energía', 'espera a que pase solo'], bien: 1,
                porque: 'Ir de menos a más es ir cuesta arriba: solo ocurre si una bomba gasta energía.' } },
            'Acumular una sustancia donde ya hay más exige transporte activo, que gasta energía.')],
      ],
      'Más difícil: el agua no se detiene': [
        ['Paso a paso: cuánto cambió la masa',
          xpMira('dibujo', 'En los experimentos de ósmosis se **pesa** antes y después. El cambio se dice en **porcentaje** de la masa inicial.', { dib: cambio(20, 23, 'g', 'ganó', 'ganó: entró agua'), v: { k: 0, a: 0, b: 0, c: 0, d: 0 }, alto: 180 }, [
            ['Una rodaja de pepino pesa 20 gramos antes de entrar al vaso.', { k: 1 }],
            ['Después de media hora en agua destilada pesa 23 gramos.', { k: 2 }],
            ['Primero la resta: ganó 3 gramos.', { a: 1 }, '$23 - 20 = 3$'],
            ['Luego se compara con lo que pesaba al comienzo: 3 de 20.', { b: 1 }],
            ['Se divide y se pasa a porcentaje: 0.15 es el 15 %.', { c: 1 }, '$3 \\div 20 = 0.15$'],
            ['Ganó masa, así que entró agua. Si hubiera perdido, habría salido.', { d: 1 }],
          ], 'Cambio en porcentaje: lo que ganó o perdió, dividido entre la masa inicial.'),
          xpHaz('dibujo', 'Un cubo de yuca pasa de **50 g** a **44 g** en agua salada. Pon el **porcentaje** de masa que perdió.', { dib: pct(50, 44, 'g', 'perdió'), v: { p: 0 }, metas: { p: 12 }, alto: 200,
            manijas: [{ k: 'p', min: 0, max: 30, paso: 2, et: 'porcentaje que perdió (%)' }], pista: 'Resta primero y compara lo que perdió con la masa del comienzo.' }, '$6 \\div 50 = 0.12$: perdió el 12 %, así que salió agua de sus células.')],
        ['Errores comunes: lo que se cree y lo que pasa',
          xpMira('dibujo', 'Tres ideas equivocadas muy comunes sobre la ósmosis, **dibujadas**: lo que se cree y lo que de verdad pasa.', { dib: errores1, v: { k: 1, a: 0, b: 0 }, alto: 196 }, [
            ['Berenjena con sal. Se cree que la sal entra a las células y las infla.', { a: 1 }],
            ['Lo que pasa: la sal casi no cruza. Sale agua y la tajada se ablanda.', { b: 1 }],
            ['Igual concentración a los dos lados. Se cree que el agua se queda quieta.', { k: 2, a: 1, b: 0 }],
            ['Lo que pasa: sigue cruzando, pero entra tanta como sale.', { b: 1 }],
            ['Se cree que la célula gasta energía para chupar el agua.', { k: 3, a: 1, b: 0 }],
            ['Lo que pasa: la ósmosis es pasiva. Solo ir de menos a más gasta energía.', { b: 1 }],
          ], 'La sal casi no cruza, el agua nunca se detiene y la ósmosis no gasta energía.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 3], paras: [['En agua muy salada la célula pierde agua'], ['La sal entra rápido y hincha la célula'], ['Con igual concentración el agua deja de cruzar'], ['La ósmosis ocurre sin gasto de energía']], pista: 'Revisa qué cruza la membrana, si alguna vez se detiene y si cuesta energía.' }, 'En agua salada la célula pierde agua, y la ósmosis no gasta energía.')],
      ],
    },
    practica: {
      'La membrana: una capa con puertas': ['celula-membrana-puertas'],
      'Difusión: de donde hay más a donde hay menos': ['celula-difusion-camaras'],
      'El agua busca lo salado': ['celula-tubo-osmosis'],
      'Agua destilada y glóbulo rojo': ['celula-suero-globulo'],
      'Transporte pasivo y activo: la bomba': ['celula-bomba-yodo'],
      'Paso a paso: cuánto cambió la masa': ['completa-solucion'],
      'Errores comunes: lo que se cree y lo que pasa': ['caza-error'],
    },
  });

  // ========================================================================================== 2 · sistemas y homeostasis
  // De la arepa a la célula: el almidón se corta en glucosas, que viajan por la sangre.
  const glucosa = (v, K) => {
    let h = K.f(v.a, K.r(20, 24, 70, 34, 'fg', 12) + K.t(55, 46, 'arepa', 's'));
    h += K.f(v.b, K.l(130, 41, 194, 41, 'gr') + [0, 1, 2, 3, 4].map(i => K.c(130 + i * 16, 41, 7, 'fg')).join('') + K.t(162, 72, 'almidón: cadena', 's tm'));
    h += K.f(v.c, [0, 1, 2, 3, 4].map(i => K.c(246 + (i % 3) * 22, 30 + Math.floor(i / 3) * 20, 7, 'fG')).join('') + K.t(268, 76, 'glucosas sueltas', 's tm'));
    h += K.r(20, 104, 300, 36, 'ff', 18) + K.t(30, 96, 'sangre', 's tf', 'start') + K.f(v.d, VV.particulas(30, 108, 280, 28, 9, { r: 4.5, tono: 'fG', a: 8, t: 2.2, semilla: 5 }));
    h += K.f(v.e, VV.num(150, 172, '90', 'mg/dL') + K.t(150, 192, 'valor normal en ayunas', 's tm'));
    h += K.f(v.f, K.ar(262, 142, 280, 158, 'lg gr') + K.c(292, 178, 22, 'fa') + K.t(292, 182, 'célula', 's'));
    return h + (v.t ? K.t(170, 210, v.t, 's ta') : '');
  };
  // Un termostato: nevera (c = 0) o cuerpo (c = 1). T: temperatura; on: 1 enfría, −1 calienta, 0 nada.
  const termo = (v, K) => {
    const cu = v.c > 0.5, lo = cu ? 35 : 0, hi = cu ? 39 : 8, meta = cu ? 37 : 4, T = Math.round(v.T * 10) / 10, on = Math.round(v.on || 0);
    const Y = t => 170 - (xpClamp(t, lo, hi) - lo) / (hi - lo) * 130;
    let h = '';
    if (cu) {
      const tono = T > meta + 0.2 ? 'ff' : T < meta - 0.2 ? 'fa' : 'fo';
      let c = K.c(80, 66, 20, tono) + `<path class="xf ${tono}" d="M40 166 C40 100 120 100 120 166 Z"/>`;
      if (on < 0) c = `<g class="xv-vibra">${c}</g>`;
      if (on > 0) c += puntos(K, [[52, 56], [108, 52], [112, 78]], 'fA', 4);
      h += c + K.t(80, 190, 'tu cuerpo', 's tm');
    } else {
      h += K.r(34, 26, 92, 148, 'fc', 10) + K.l(34, 80, 126, 80, 'lm') + K.l(114, 42, 114, 66, 'gr') + K.l(114, 94, 114, 130, 'gr') +
        `<g class="${on > 0 ? 'xv-gira' : ''}">${K.c(70, 150, 12, on > 0 ? 'fg' : 'fc') + K.l(70, 140, 70, 160, 'lm') + K.l(60, 150, 80, 150, 'lm')}</g>` + K.t(80, 190, 'nevera', 's tm');
    }
    h += K.l(220, 40, 220, 170, 'lm') + K.l(214, 40, 226, 40, 'lm') + K.l(214, 170, 226, 170, 'lm') + K.t(232, 44, `${hi} °C`, 's tm', 'start') + K.t(232, 174, `${lo} °C`, 's tm', 'start');
    h += K.l(206, Y(meta), 234, Y(meta), 'lo gr') + K.t(242, Y(meta) + 4, `meta: ${meta} °C`, 's to', 'start') + VV.punto(220, Y(T), T > meta + 0.2 ? 'fF' : T < meta - 0.2 ? 'fA' : 'fG') + K.t(204, Y(T) + 4, `${simV(T)} °C`, 's', 'end');
    return h + VV.chip(236, 200, cu ? (on > 0 ? 'suda: se enfría' : on < 0 ? 'tirita: se calienta' : 'en calma') : on > 0 ? 'motor encendido' : 'motor apagado', on ? 'fg' : 'fc');
  };
  // Una glándula suelta su hormona a la sangre; solo responde la célula que tiene el receptor.
  const hormona = (v, K) => {
    const tri = (x, y, cls = 'fG') => K.p([[x - 6, y + 5], [x + 6, y + 5], [x, y - 6]], cls);
    let h = K.c(50, 70, 26, 'fg') + K.f(v.g, K.t(50, 30, 'glándula', 's tg')) + K.r(16, 124, 308, 30, 'ff', 15) + K.t(30, 172, 'sangre', 's tf', 'start');
    h += K.c(180, 66, 24, 'fa') + K.t(180, 62, 'célula', 's') + tri(180, 84, 'fc') + K.c(280, 66, 24, 'fa') + K.t(280, 70, 'célula', 's');
    h += K.f(v.s, K.ar(56, 98, 62, 120, 'lg gr') + [0, 1, 2, 3].map(i => tri(64 + i * 14 + 190 * tope(v.h || 0) * (0.55 + i * 0.15), 139)).join(''));
    h += K.f(v.r, tri(180, 84) + K.ar(180, 122, 180, 96, 'lg') + VV.chip(180, 22, 'responde', 'fo')) + K.f(v.e, VV.chip(280, 22, 'no se entera'));
    return h + (v.t ? K.t(170, 196, v.t, 's ta') : '');
  };
  const errores2 = creePasa([
    ['homeostasis', K => K.l(30, 150, 146, 150, 'lm') + K.pl([[30, 110], [146, 110]], 'lf gr'), 'nada cambia nunca',
      K => K.l(194, 150, 310, 150, 'lm') + K.l(194, 120, 310, 120, 'lm d') + K.pl([[194, 120], [220, 78], [248, 100], [276, 116], [310, 120]], 'lo gr'), 'cambia y vuelve a su meta'],
    ['la insulina', K => VV.chip(88, 70, 'insulina', 'fa') + K.ar(88, 142, 88, 96, 'lf gr') + K.t(124, 124, 'glucosa', 's tf'), 'sube el azúcar',
      K => VV.chip(252, 70, 'insulina', 'fa') + K.ar(252, 96, 252, 142, 'lo gr') + K.t(288, 124, 'glucosa', 's to'), 'baja el azúcar'],
    ['el CO₂ que botas', K => el(72, 104, 16, 26, 'ff') + el(104, 104, 16, 26, 'ff') + K.ar(40, 62, 62, 80, 'lf') + K.ar(114, 80, 136, 62, 'lf'), 'es aire que no se usó',
      K => K.c(208, 108, 18, 'fv') + K.ar(230, 108, 258, 108, 'lo gr') + el(278, 104, 14, 24, 'fo') + el(304, 104, 14, 24, 'fo') + K.ar(291, 76, 291, 54, 'lo'), 'lo fabrican tus células'],
  ]);

  xpDetalla('icf-cn-celula-2', {
    luego: {
      'Desde cero: de la célula al cuerpo': [
        ['Cinco sistemas y sus órganos',
          xpMira('dibujo', 'Un **sistema** es un equipo de órganos con una tarea común. Conoce los cinco que más se preguntan.', { dib: cuerpo, v: { k: 0, t: '' }, alto: 200 }, [
            ['Respiratorio: los pulmones meten oxígeno del aire y sacan dióxido de carbono.', { k: 1 }],
            ['Circulatorio: el corazón bombea la sangre, que reparte todo por el cuerpo.', { k: 2 }],
            ['Digestivo: boca, estómago e intestinos rompen la comida en moléculas pequeñas.', { k: 3 }],
            ['Excretor: los riñones filtran la sangre y sacan los desechos en la orina.', { k: 4 }],
            ['Endocrino: órganos como el páncreas mandan mensajes químicos por la sangre.', { k: 5 }],
            ['Ninguno puede solo: cada uno depende de lo que hacen los demás.', { t: 'cinco equipos, un cuerpo' }],
          ], 'Respirar, repartir, digerir, filtrar y avisar: cada sistema es un equipo de órganos.'),
          xpHaz('fichas', 'Lleva cada órgano a su sistema.', { slots: fila('digestivo', 'excretor', 'respiratorio'), fichas: ['intestino', 'riñón', 'pulmón', 'corazón'], meta: ['intestino', 'riñón', 'pulmón'], alto: 96, pista: 'Piensa qué hace cada órgano: romper comida, filtrar la sangre o tomar aire.' }, 'El intestino digiere, el riñón filtra y el pulmón toma aire.')],
        ['La glucosa: el azúcar de la sangre',
          xpMira('dibujo', 'El combustible de tus células es un azúcar pequeño: la **glucosa**. Viaja disuelta en la sangre.', { dib: glucosa, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0, t: '' }, alto: 218 }, [
            ['Una arepa, el arroz o el pan tienen almidón: cadenas largas de glucosa.', { a: 1, b: 1 }],
            ['El sistema digestivo corta esas cadenas hasta dejar las glucosas sueltas.', { c: 1 }],
            ['Las glucosas pasan del intestino a la sangre, que las reparte.', { d: 1 }],
            ['Se mide en miligramos por decilitro de sangre: cerca de 90 cuando llevas horas sin comer.', { e: 1 }],
            ['Cada célula la toma de la sangre y saca de ella su energía.', { f: 1 }],
            ['Con muy poca, el cerebro falla; con demasiada, se dañan vasos y nervios.', { t: 'ni muy poca ni demasiada' }],
          ], 'Glucosa: azúcar que la sangre reparte como combustible. En ayunas, cerca de 90 mg/dL.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas sobre la glucosa.', { modo: 'toca', meta: [0, 2], paras: [['Sale del almidón cuando se digiere'], ['Es un mensaje químico del páncreas'], ['Viaja por la sangre hasta las células'], ['Solo sirve para dar sabor dulce']], pista: 'Recuerda de dónde viene y quién la reparte por el cuerpo.' }, 'Viene de digerir el almidón y la sangre la lleva a las células.')],
      ],
      'Volver al equilibrio': [
        ['El termostato: corregir lo que se desvía',
          xpMira('dibujo', 'El cuerpo regula como un **termostato**: mide, compara con una meta y responde **en contra** del cambio.', { dib: termo, v: { c: 0, T: 4, on: 0 }, alto: 218 }, [
            ['Una nevera tiene una meta: 4 grados. Un sensor mide la temperatura todo el tiempo.', {}],
            ['Abres la puerta y entra calor: la temperatura sube por encima de la meta.', { T: 7 }],
            ['El termostato lo nota y enciende el motor, que enfría: responde en contra.', { on: 1 }],
            ['Al volver a 4 grados, el motor se apaga solo. Eso es retroalimentación negativa.', { T: 4, on: 0 }],
            ['Tu cuerpo hace igual con su meta de 37 grados: si sube, sudas y te enfrías.', { c: 1, T: 38, on: 1 }],
            ['Y si baja, tiritas: los músculos tiemblan y producen calor hasta volver.', { T: 36, on: -1 }],
          ], 'Retroalimentación negativa: la respuesta va en contra del cambio y se apaga al volver a la meta.'),
          simHaz('celula-calor', 'Hace mucho calor y el cuerpo subió a 38 °C. Elige la **respuesta** que lo devuelve a 37 °C.',
            { v: { amb: 2, resp: 0 }, mueve: ['resp'], hasta: c => c.T === 37, sol: { resp: -2 },
              predice: { q: 'Hace mucho calor y el cuerpo sube a 38 °C. Para volver a 37 °C debe…', ops: ['tiritar', 'sudar', 'no hacer nada'], bien: 1,
                porque: 'Sudar enfría: la respuesta va en contra del cambio y lo corrige.' } },
            'La respuesta que corrige siempre se opone al cambio: con calor, sudar; con frío, tiritar.')],
      ],
      'El cuerpo se avisa': [
        ['Hormonas: mensajes que viajan por la sangre',
          xpMira('dibujo', 'El aviso puede viajar por un nervio o por la sangre. Los mensajes químicos de la sangre se llaman **hormonas**.', { dib: hormona, v: { g: 0, s: 0, h: 0, r: 0, e: 0, t: '' }, alto: 204 }, [
            ['Una glándula es un órgano que fabrica una sustancia y la suelta.', { g: 1 }],
            ['Las glándulas endocrinas sueltan sus hormonas directo a la sangre.', { s: 1 }],
            ['La sangre las lleva a todo el cuerpo, como un cartero que pasa por todos los barrios.', { h: 1 }],
            ['Pero solo responden las células que tienen el receptor: la cerradura de esa llave.', { r: 1 }],
            ['Las demás la dejan pasar de largo, como una carta que no es para ellas.', { e: 1 }],
            ['Todas esas glándulas forman el sistema endocrino: páncreas, tiroides y otras.', { t: 'sistema endocrino' }],
          ], 'Hormona: mensaje químico que una glándula suelta a la sangre; responde la célula con receptor.'),
          xpHaz('fichas', 'Arma el recorrido de una hormona: quién la fabrica, por dónde viaja y qué necesita la célula que responde.', { slots: fila('la fabrica', 'viaja por', 'la recibe'), fichas: ['glándula', 'sangre', 'receptor', 'nervio', 'músculo'], meta: ['glándula', 'sangre', 'receptor'], alto: 96, pista: 'Empieza por el órgano que la suelta y termina en la cerradura.' }, 'La fabrica una glándula, viaja por la sangre y la recibe un receptor.')],
        ['Insulina: la llave de la glucosa',
          simMira('celula-glucosa', 'Ahora el caso que más se pregunta: cómo el **páncreas** usa una hormona, la **insulina**, para regular la glucosa.', { c: 2, h: 0, p: 1 }, [
            ['En ayunas la glucosa está en su valor, cerca de 90, y casi no hay insulina.', {}],
            ['Comes. Una hora después la glucosa subió: el páncreas lo detecta y suelta insulina.', { h: 1 }],
            ['La insulina es la llave que deja entrar la glucosa a las células: empieza a bajar.', { h: 2 }],
            ['Al acercarse a 90, el páncreas suelta menos insulina: el aviso se apaga solo.', { h: 4 }],
            ['Si pasas muchas horas sin comer, baja un poco y actúa otra hormona: el glucagón.', { c: 0, h: 2 }],
            ['El glucagón hace que el hígado suelte glucosa guardada, y vuelve a su valor.', { h: 4 }],
          ], 'Sube la glucosa: insulina y las células la toman. Baja: glucagón y el hígado la suelta.'),
          simHaz('celula-glucosa', 'Comió dos porciones de arroz. Avanza las **horas** hasta que la glucosa vuelva a **90**.',
            { v: { c: 2, h: 0, p: 1 }, mueve: ['h'], hasta: (c, v) => v.h > 0 && c.G === 90, sol: { h: 4 },
              predice: { q: 'Después de comer la glucosa sube. Cuatro horas después…', ops: ['sigue igual de alta', 'vuelve cerca de 90', 'baja hasta cero'], bien: 1,
                porque: 'La insulina hace que las células la tomen hasta que vuelve a su valor.' } },
            'Con insulina, la glucosa sube al comer y en pocas horas vuelve a su valor.'),
          simHaz('celula-glucosa', 'Otra persona comió lo mismo, pero su páncreas falla. Pon la **insulina** en 0 y mira su glucosa a las 4 horas.',
            { v: { c: 2, h: 4, p: 1 }, mueve: ['p'], hasta: (c, v) => v.p === 0, sol: { p: 0 },
              predice: { q: 'Sin insulina, cuatro horas después de comer la glucosa…', ops: ['vuelve a 90 igual', 'sigue alta', 'baja más rápido'], bien: 1,
                porque: 'Sin la llave, las células casi no toman glucosa y se queda en la sangre.' } },
            'Sin insulina la glucosa se queda en la sangre: es lo que ocurre en la diabetes.')],
      ],
      'Nadie trabaja solo': [
        ['El dióxido de carbono: un desecho que se exhala',
          simMira('celula-co2', 'Cuando una célula saca energía de la glucosa con oxígeno, le queda un desecho: el **dióxido de carbono**, CO₂.', { es: 1, r: 12 }, [
            ['En reposo tus células producen poco CO₂, y con respirar tranquilo sale todo.', {}],
            ['El CO₂ sale de cada célula a la sangre, viaja a los pulmones y lo botas al exhalar.', {}],
            ['Empiezas a trotar: los músculos gastan más glucosa y producen más CO₂.', { es: 3 }],
            ['Si respiraras igual de lento, el CO₂ se acumularía en la sangre.', {}],
            ['El cuerpo lo detecta y acelera la respiración hasta sacar tanto como produce.', { r: 36 }],
            ['De paso entra más oxígeno, y el corazón late más rápido para repartirlo.', {}],
          ], 'El CO₂ es un desecho de las células: va por la sangre a los pulmones y sale al exhalar.'),
          simHaz('celula-co2', 'Sube una loma corriendo: sus células producen **4 porciones** de CO₂ por minuto. Ajusta las **respiraciones** para sacarlas.',
            { v: { es: 4, r: 12 }, mueve: ['r'], hasta: c => c.neto === 0, sol: { r: 48 },
              predice: { q: 'Al hacer ejercicio las células producen más CO₂. La respiración debe…', ops: ['hacerse más lenta', 'seguir igual', 'hacerse más rápida'], bien: 2,
                porque: 'Más respiraciones por minuto sacan más CO₂ y de paso traen más oxígeno.' } },
            'A más esfuerzo, más CO₂ producen las células y más rápido hay que respirar para sacarlo.')],
      ],
      'Más difícil: el riñón y el agua': [
        ['Paso a paso: en qué porcentaje subió',
          xpMira('dibujo', 'Muchas preguntas piden decir un cambio en **porcentaje**. Siempre se compara con el valor **de antes**.', { dib: cambio(80, 100, 'latidos', 'subió', 'se divide entre 80'), v: { k: 0, a: 0, b: 0, c: 0, d: 0 }, alto: 180 }, [
            ['En reposo, el corazón de Lina late 80 veces por minuto.', { k: 1 }],
            ['Después de subir unas escaleras late 100 veces por minuto.', { k: 2 }],
            ['Primero la resta: subió 20 latidos.', { a: 1 }, '$100 - 80 = 20$'],
            ['Se compara con el valor de antes, que es 80, no con el de después.', { b: 1 }],
            ['Veinte de ochenta es la cuarta parte: subió el 25 %.', { c: 1 }, '$20 \\div 80 = 0.25$'],
            ['Si dividieras entre 100 te daría 20 %: ese es el error más común.', { d: 1 }],
          ], 'Porcentaje de cambio: lo que cambió, dividido entre el valor de antes.'),
          xpHaz('dibujo', 'La glucosa de Raúl pasó de **80** a **104** mg/dL después de un jugo. Pon en qué **porcentaje** subió.', { dib: pct(80, 104, 'mg/dL', 'subió'), v: { p: 0 }, metas: { p: 30 }, alto: 200,
            manijas: [{ k: 'p', min: 0, max: 60, paso: 5, et: 'porcentaje que subió (%)' }], pista: 'Halla cuánto subió y busca qué parte es eso del valor de antes.' }, '$24 \\div 80 = 0.3$: subió el 30 %.')],
        ['Errores comunes: lo que se cree y lo que pasa',
          xpMira('dibujo', 'Tres confusiones sobre el equilibrio del cuerpo, **dibujadas**: lo que se cree y lo que de verdad pasa.', { dib: errores2, v: { k: 1, a: 0, b: 0 }, alto: 196 }, [
            ['Se cree que homeostasis es que nada cambie nunca dentro del cuerpo.', { a: 1 }],
            ['Lo que pasa: los valores suben y bajan, pero el cuerpo los devuelve a su meta.', { b: 1 }],
            ['Se cree que la insulina sube el azúcar, porque se oye junto a la diabetes.', { k: 2, a: 1, b: 0 }],
            ['Lo que pasa: la insulina la baja, porque hace que las células la tomen.', { b: 1 }],
            ['Se cree que el CO₂ que botas es parte del aire que entró y no se usó.', { k: 3, a: 1, b: 0 }],
            ['Lo que pasa: lo fabrican tus células al sacar energía, y la sangre lo trae.', { b: 1 }],
          ], 'Homeostasis es volver a la meta; la insulina baja la glucosa; el CO₂ lo producen las células.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['La insulina hace que las células tomen glucosa'], ['Homeostasis quiere decir que nada cambia'], ['El CO₂ que exhalas lo produjeron tus células'], ['Las hormonas viajan por los nervios']], pista: 'Revisa qué hace la insulina, de dónde sale el CO₂ y por dónde viaja una hormona.' }, 'La insulina mete glucosa a las células y el CO₂ lo fabrican ellas.')],
      ],
    },
    practica: {
      'Insulina: la llave de la glucosa': ['celula-insulina-dosis'],
      'Nadie trabaja solo': ['celula-falla-organo'],
      'El dióxido de carbono: un desecho que se exhala': ['celula-pulmon-ritmo'],
      'Más difícil: el riñón y el agua': ['celula-rinon-balance'],
      'Paso a paso: en qué porcentaje subió': ['celula-curva-desayuno', 'completa-solucion'],
      'Errores comunes: lo que se cree y lo que pasa': ['caza-error'],
    },
  });

  // ============================================================================================ 3 · del ADN a la proteína
  // Una proteína: n aminoácidos en cadena que se pliega (p de 0 a 1); j: trabajos que se nombran; x: uno cambiado.
  const PL = [[150, 104], [172, 94], [194, 104], [200, 126], [186, 144], [162, 146], [144, 130], [168, 120]], PT = ['fa', 'fg', 'ff', 'fo', 'fv', 'fa', 'fg', 'ff'];
  const proteina = (v, K) => {
    const p = tope(v.p || 0), P = i => [K.lerp(44 + i * 36, PL[i][0], p), K.lerp(70, PL[i][1], p)], k = Math.round(v.n || 0);
    let h = '';
    for (let i = 0; i < k - 1; i++) h += K.l(...P(i), ...P(i + 1), 'gr');
    for (let i = 0; i < k; i++) h += K.c(...P(i), 11, PT[i]);
    h += K.f(v.q, K.t(170, 24, 'hay 20 clases de aminoácidos', 's ta')) + K.f(v.x, `<circle class="xl lf gr" cx="${K.n(P(2)[0])}" cy="${K.n(P(2)[1])}" r="16"/>`);
    return h + K.f(v.j, VV.chip(80, 180, 'pelo: queratina', 'fg')) + K.f((v.j || 0) - 1, VV.chip(252, 180, 'sangre: hemoglobina', 'ff') + VV.chip(170, 210, 'digestión: enzimas', 'fo'));
  };
  // Los tres personajes de la fábrica de proteínas.
  const fabrica = (v, K) => {
    let h = K.f(v.k, K.c(52, 76, 40, 'fv') + via('M34 68 q8 -14 16 0 t16 0', 'xl lf') + via('M34 86 q8 -14 16 0 t16 0', 'xl lf') + K.t(52, 134, 'núcleo: ADN', 's'));
    h += K.f(v.m, K.r(104, 112, 216, 16, 'fg', 8) + K.ar(84, 98, 104, 112, 'lg') + K.t(270, 148, 'ARN mensajero', 's tg'));
    h += K.f(v.r, el(178, 124, 44, 20, 'fa') + K.r(134, 112, 88, 16, 'fg', 0) + K.t(178, 168, 'ribosoma', 's ta'));
    h += K.f(v.t, K.p([[170, 108], [186, 108], [182, 84], [174, 84]], 'fo') + K.c(178, 72, 10, 'ff') + K.t(196, 76, 'aminoácido', 's', 'start') + K.t(196, 98, 'ARN de transferencia', 's to', 'start'));
    h += K.f(v.c, K.l(118, 60, 168, 68, 'gr') + [0, 1, 2].map(i => K.c(118 + i * 20, 60 + i * 2, 9, ['fa', 'fg', 'fv'][i])).join('') + K.t(138, 40, 'proteína que crece', 's'));
    return h + K.f(v.f, K.t(170, 192, 'copia · piezas · máquina', 's ta'));
  };
  const cuadritos = (K, x0, n3, cls) => Array.from({ length: 15 }, (_, i) => K.r(x0 + i * 8.6 + (n3 ? Math.floor(i / 3) * 5 : 0), 100, 7, 12, cls, 2)).join('');
  const errores3 = creePasa([
    ['el ADN', K => K.c(58, 108, 30, 'fv') + K.ar(90, 108, 136, 108, 'lf gr') + VV.chip(118, 76, 'ADN', 'ff'), 'el ADN sale a fabricar',
      K => K.c(216, 108, 30, 'fv') + K.t(216, 112, 'ADN', 's') + K.ar(248, 108, 300, 108, 'lo gr') + VV.chip(282, 76, 'ARN', 'fo'), 'sale una copia en ARN'],
    ['una mutación', K => [56, 88, 120].map(x => K.c(x, 104, 13, 'ff') + K.l(x - 6, 98, x + 6, 110, 'lf') + K.l(x + 6, 98, x - 6, 110, 'lf')).join(''), 'siempre daña la proteína',
      K => K.t(216, 80, 'GGU', '') + K.t(290, 80, 'GGA', '') + K.c(216, 112, 16, 'fo') + K.t(216, 116, 'gli', 's') + K.c(290, 112, 16, 'fo') + K.t(290, 116, 'gli', 's') + K.t(253, 116, '=', 'b'), 'a veces no cambia nada'],
    ['quince letras', K => cuadritos(K, 22, false, 'ff') + K.t(88, 140, '15', 'b tf'), '15 letras: 15 aminoácidos',
      K => cuadritos(K, 180, true, 'fo') + K.t(252, 140, '5 codones', 's to'), 'de a tres: 5 aminoácidos'],
  ]);

  xpDetalla('icf-cn-celula-3', {
    antes: [
      ['Desde cero: proteínas, las que hacen el trabajo',
        xpMira('dibujo', 'Antes del ADN, conoce lo que el ADN manda fabricar: las **proteínas**. Casi todo lo que hace una célula lo hacen ellas.', { dib: proteina, v: { n: 3, p: 0, q: 0, j: 0, x: 0 }, alto: 228 }, [
          ['Una proteína es una cadena de piezas pequeñas llamadas aminoácidos.', { n: 8 }],
          ['Hay veinte clases de aminoácidos, como veinte letras para escribir palabras.', { q: 1 }],
          ['El orden de la cadena hace que se doble de una forma precisa.', { p: 1 }],
          ['Y la forma decide el trabajo: la queratina arma tu pelo y tus uñas.', { j: 1 }],
          ['La hemoglobina lleva oxígeno en la sangre; las enzimas digieren tu comida.', { j: 2 }],
          ['Si cambia un solo aminoácido, la forma puede cambiar y el trabajo fallar.', { x: 1 }],
        ], 'Proteína: cadena de aminoácidos. El orden da la forma y la forma, el trabajo.'),
        xpHaz('fichas', 'El orden de los aminoácidos decide una cosa, y esa cosa decide otra. Pon cada una.', { slots: fila('el orden da la', 'y ella decide el'), fichas: ['forma', 'trabajo', 'color', 'tamaño'], meta: ['forma', 'trabajo'], alto: 96, pista: 'Piensa en una llave: primero importa cómo quedó hecha y después qué abre.' }, 'El orden da la forma, y la forma decide el trabajo de la proteína.')],
    ],
    luego: {
      'Desde cero: un recetario en cada célula': [
        ['Las cuatro bases y sus parejas',
          simMira('celula-gen', 'Las cuatro letras del ADN son sustancias llamadas **bases**. Cada base encaja con una sola pareja.', { adn: 1, d: 1, r1: 3, r2: 3, r3: 3 }, [
            ['Las bases son adenina, timina, guanina y citosina: A, T, G y C.', {}],
            ['Son los peldaños de la escalera: cada peldaño es una pareja de bases.', {}],
            ['La G solo encaja con la C. Frente a la G de arriba va una C.', { r1: 1 }],
            ['La A solo encaja con la T. Frente a la A va una T.', { r2: 0 }],
            ['Y frente a la T va una A: la pareja funciona en los dos sentidos.', { r3: 2 }],
            ['Por eso, si conoces una tira del ADN, puedes escribir la otra sin verla.', {}],
          ], 'A con T y G con C: conociendo una tira del ADN se deduce la otra.'),
          simHaz('celula-gen', 'Una tira del ADN dice **C A G**. Arma con los tres mandos la tira que le hace **pareja**.',
            { v: { adn: 1, d: 2, r1: 0, r2: 1, r3: 0 }, hasta: c => c.bien === 3, sol: { r1: 3, r2: 0, r3: 1 } },
            'Frente a C va G, frente a A va T y frente a G va C: la pareja de CAG es GTC.')],
      ],
      'Copiar la receta': [
        ['Paso a paso: transcribir letra por letra',
          simMira('celula-gen', '**Transcribir** es copiar un tramo de ADN en ARN, base por base. Hazlo siempre en el mismo orden.', { adn: 0, d: 3, r1: 2, r2: 2, r3: 2 }, [
            ['El ARN se parece al ADN, pero es una sola tira y mucho más corta.', {}],
            ['En vez de la base T usa otra llamada uracilo, que se escribe U.', {}],
            ['Primera base del ADN: A. En el ARN, la pareja de la A es U.', { r1: 0 }],
            ['Segunda: C. Su pareja es G, igual que en el ADN.', { r2: 3 }],
            ['Tercera: C otra vez, así que va otra G. El ARN queda UGG.', { r3: 3 }],
            ['Ese trío ya se puede leer: UGG indica un aminoácido llamado triptófano.', {}],
          ], 'Transcribir: A da U, T da A, C da G y G da C, una base a la vez y sin dejar ninguna T.'),
          simHaz('celula-gen', 'El ADN dice **C T A**. Arma su **ARN mensajero** con los tres mandos.',
            { v: { adn: 0, d: 4, r1: 0, r2: 0, r3: 1 }, hasta: c => c.bien === 3, sol: { r1: 3, r2: 2, r3: 0 } },
            'C da G, T da A y A da U: el ARN es GAU, que indica ácido aspártico.')],
      ],
      'Leer de tres en tres': [
        ['El código genético: de codón a aminoácido',
          simMira('celula-gen', 'Cada trío de letras del ARN es un **codón**. El **código genético** dice qué aminoácido indica cada codón.', { adn: 0, d: 0, r1: 2, r2: 2, r3: 2 }, [
            ['Con cuatro letras tomadas de a tres se arman 64 codones distintos.', {}],
            ['El codón AAA indica lisina. Casi todos los seres vivos usan este mismo código.', {}],
            ['Si cambias la primera letra por G, queda GAA: indica ácido glutámico.', { r1: 3 }],
            ['Cambia ahora la última por G: GAG indica el mismo aminoácido.', { r3: 3 }],
            ['Hay 64 codones y solo 20 aminoácidos: varios codones indican lo mismo.', {}],
            ['Tres codones no indican ninguno: son la señal de pare, como UAA.', { r1: 0, r2: 2, r3: 2 }],
          ], 'Codón: tres letras de ARN. El código genético asigna a cada codón un aminoácido o un pare.'),
          simHaz('celula-gen', 'El codón **G A G** indica ácido glutámico. Cambia **una sola letra** para que indique **valina**.',
            { v: { adn: 0, d: 0, r1: 3, r2: 2, r3: 3 }, mueve: ['r2'], hasta: c => c.aa === 'V', sol: { r2: 0 } },
            'GUG indica valina: cambiar una sola letra del codón cambió el aminoácido.'),
          simHaz('celula-gen', 'El codón **G G U** indica glicina. Cambia su **tercera letra** por una **A** y mira el aminoácido.',
            { v: { adn: 0, d: 0, r1: 3, r2: 3, r3: 0 }, mueve: ['r3'], hasta: (c, v) => v.r3 === 2, sol: { r3: 2 },
              predice: { q: 'Si la tercera letra de GGU cambia a A, el aminoácido…', ops: ['cambia siempre', 'puede seguir siendo el mismo', 'desaparece'], bien: 1,
                porque: 'Varios codones indican el mismo aminoácido: GGU y GGA son los dos glicina.' } },
            'GGU y GGA indican glicina: hay cambios de una letra que no alteran la proteína.')],
      ],
      'Cuando cambia una letra': [
        ['Cambiar una letra o correr la lectura',
          simMira('celula-marco', 'Una **mutación** es un cambio en las letras de un gen. No es lo mismo **cambiar** una letra que **quitarla**.', { pos: 0, tipo: 0 }, [
            ['Este mensaje tiene cuatro codones y da cuatro aminoácidos.', {}],
            ['Cambiar la letra 9 no altera nada: el codón nuevo indica el mismo aminoácido.', { pos: 9 }],
            ['Cambiar la letra 5 sí: sale un aminoácido distinto, pero solo uno.', { pos: 5 }],
            ['Cambiar la letra 10 crea una señal de pare: la proteína queda cortada.', { pos: 10 }],
            ['Ahora se quita la letra 4. Todo lo que sigue se corre un puesto.', { pos: 4, tipo: 1 }],
            ['Los tríos quedan armados distinto: cambian todos los aminoácidos desde ahí.', {}],
          ], 'Cambiar una letra afecta un codón; quitar o agregar una corre la lectura de todos los que siguen.'),
          simHaz('celula-marco', 'La letra **4** está elegida. Pasa de cambiarla a **quitarla** y cuenta cuántos aminoácidos cambian.',
            { v: { pos: 4, tipo: 0 }, mueve: ['tipo'], hasta: (c, v) => v.tipo === 1, sol: { tipo: 1 },
              predice: { q: 'Cambiar la letra 4 daña un aminoácido. Quitarla dañará…', ops: ['también uno solo', 'ninguno', 'todos los que siguen'], bien: 2,
                porque: 'Al faltar una letra, todos los tríos siguientes quedan armados con otras letras.' } },
            'Quitar una letra corre el marco de lectura: cambian los aminoácidos desde ese punto.')],
        ['Un caso real: la anemia falciforme',
          xpMira('dibujo', 'Una enfermedad causada por **una sola letra**: la anemia falciforme. Mira toda la cadena, del gen al glóbulo.', { dib: falci, v: { k: 0 }, alto: 200 }, [
            ['La hemoglobina es la proteína que lleva el oxígeno dentro del glóbulo rojo.', { k: 1 }],
            ['En su gen, un trío del ADN dice CTC: se copia GAG e indica ácido glutámico.', { k: 2 }],
            ['En algunas personas ese trío dice CAC: una T quedó cambiada por una A.', { k: 3 }],
            ['Ahora se copia GUG, que indica valina: un solo aminoácido distinto.', { k: 4 }],
            ['Con valina, la hemoglobina se pega en fibras y el glóbulo toma forma de hoz.', { k: 5 }],
            ['Esos glóbulos se rompen fácil y se atascan en vasos finos: llega menos oxígeno.', { k: 6 }],
          ], 'Anemia falciforme: una letra del ADN cambia un aminoácido de la hemoglobina y deforma el glóbulo.'),
          simHaz('celula-gen', 'Otra variante real cambia ese mismo trío a **T T C**. Arma su **ARN** y mira qué aminoácido pone.',
            { v: { adn: 0, d: 6, r1: 0, r2: 0, r3: 1 }, hasta: c => c.bien === 3, sol: { r1: 2, r2: 2, r3: 3 } },
            'TTC se copia AAG, que indica lisina en vez de ácido glutámico: otra hemoglobina distinta.')],
      ],
      'Más difícil: el mismo libro, otras recetas': [
        ['Errores comunes: lo que se cree y lo que pasa',
          xpMira('dibujo', 'Tres confusiones sobre el ADN y las proteínas, **dibujadas**: lo que se cree y lo que de verdad pasa.', { dib: errores3, v: { k: 1, a: 0, b: 0 }, alto: 196 }, [
            ['Se cree que el ADN sale del núcleo y va hasta el ribosoma.', { a: 1 }],
            ['Lo que pasa: el ADN se queda. Lo que viaja es su copia, el ARN mensajero.', { b: 1 }],
            ['Se cree que cualquier mutación daña la proteína.', { k: 2, a: 1, b: 0 }],
            ['Lo que pasa: si el codón nuevo indica el mismo aminoácido, nada cambia.', { b: 1 }],
            ['Se cree que quince letras de ARN dan quince aminoácidos.', { k: 3, a: 1, b: 0 }],
            ['Lo que pasa: se leen de tres en tres. Quince letras son cinco codones.', { b: 1 }, '$15 \\div 3 = 5$'],
          ], 'El ADN no sale del núcleo, no toda mutación daña y los aminoácidos se cuentan por codones.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['El ARN mensajero lleva la letra U'], ['El ADN viaja hasta el ribosoma'], ['Un ARN de 21 letras indica 7 aminoácidos'], ['Toda mutación cambia la proteína']], pista: 'Revisa qué sale del núcleo, qué letras usa el ARN y cómo se cuentan los aminoácidos.' }, 'El ARN usa U, y 21 letras son 7 codones: 7 aminoácidos.')],
      ],
    },
    previo: {
      'Leer de tres en tres': [
        ['Quién es quién: mensajero, ribosoma y transferencia',
          xpMira('dibujo', 'Para fabricar la proteína trabajan **tres personajes**. Conócelos antes de ver cómo leen.', { dib: fabrica, v: { k: 0, m: 0, r: 0, t: 0, c: 0, f: 0 }, alto: 204 }, [
            ['El ADN se queda en el núcleo: es el recetario original y no sale.', { k: 1 }],
            ['El ARN mensajero es la copia de una receta, y sí sale hacia el citoplasma.', { m: 1 }],
            ['El ribosoma es una máquina diminuta que se monta sobre el mensajero y lo lee.', { r: 1 }],
            ['Cada ARN de transferencia trae un aminoácido y reconoce tres letras del mensaje.', { t: 1 }],
            ['El ribosoma va uniendo los aminoácidos que llegan: así crece la proteína.', { c: 1 }],
            ['El mensajero lleva la receta, el de transferencia trae las piezas y el ribosoma las une.', { f: 1 }],
          ], 'ARN mensajero: la copia. ARN de transferencia: trae aminoácidos. Ribosoma: lee y une.'),
          xpHaz('hoja', 'Pon al margen quién hace cada tarea.', { modo: 'margen', rotulos: ['ribosoma', 'ARN de transferencia', 'ARN mensajero'], meta: [2, 0, 1], paras: [['Lleva la copia de la receta fuera del núcleo'], ['Lee el mensaje y une los aminoácidos'], ['Trae cada aminoácido hasta la máquina']], pista: 'Uno es la copia, otro es la máquina y otro es el que trae las piezas.' }, 'El mensajero lleva la copia, el ribosoma lee y une, y el de transferencia trae aminoácidos.')],
      ],
    },
    practica: {
      'Las cuatro bases y sus parejas': ['celula-hebra-pareja'],
      'Paso a paso: transcribir letra por letra': ['celula-transcribe-arn'],
      'El código genético: de codón a aminoácido': ['celula-ribosoma-pare'],
      'Cuando cambia una letra': ['celula-mutacion-silenciosa'],
      'Cambiar una letra o correr la lectura': ['celula-corre-marco'],
      'Más difícil: el mismo libro, otras recetas': ['completa-solucion'],
      'Errores comunes: lo que se cree y lo que pasa': ['caza-error'],
    },
  });

  IDS.forEach((id, i) => { const k = simulas(id) - ANTES[i]; if (k) XP_SUMA[id] = (XP_SUMA[id] || 0) + k; });
}
