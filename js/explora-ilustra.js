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
