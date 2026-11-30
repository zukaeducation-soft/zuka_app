// Preicfes · Matemáticas · mundo base «Operar sin Miedo» (spec 2026-11-30-preicfes-ma-base): tres juegos dibujados sobre XG.figura.
// Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo que eligió el estudiante.
//   termometro-cambio  params { desde, cambios: [±n…], min, max }            v { t }  temperatura final
//   corre-coma         params { n: '0.36', por: 100 | 10 | 0.1 | 0.01 … }     v { k }  lugares que se corre el punto (+ derecha)
//   maquina-formula    params { a, b, meta, min, max, et }                  v { x }  lo que entra a «× a, luego + b»
(() => {
  const M = n => String(n).replace('-', '−');                         // menos tipográfico en el dibujo
  const S = n => (n < 0 ? `− ${-n}` : `+ ${n}`);                      // cambio con su signo, para los textos
  const ST = n => (n < 0 ? `- ${-n}` : `+ ${n}`);                     // lo mismo en TeX
  const fin = p => p.cambios.reduce((a, c) => a + c, p.desde);

  // ---------------------------------------------------------------------------------------------- termómetro
  const X = (t, p) => 34 + (t - p.min) / (p.max - p.min) * 272;
  XG.figura('termometro-cambio', {
    ini: p => ({ t: p.desde }),
    manijas: p => [{ k: 't', min: p.min, max: p.max, paso: 1, et: 'temperatura al final (°C)' }],
    ok: (v, p) => v.t === fin(p), sol: p => ({ t: fin(p) }),
    texto: p => `$${p.desde} ${p.cambios.map(ST).join(' ')} = ${fin(p)}$ °C`,
    alto: () => 236,
    pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const y = 132, paso = p.max - p.min > 16 ? 5 : 2;
      let h = p.cambios.map((c, i) => K.r(24 + i * 104, 10, 96, 28, 'fc', 8) + K.t(72 + i * 104, 29, `${i ? 'luego ' : ''}${c < 0 ? 'baja' : 'sube'} ${Math.abs(c)} °C`, `s ${c < 0 ? 'tg' : 'ta'}`)).join('');
      // tubo con el cero marcado: a la izquierda, bajo cero
      h += K.r(30, y - 9, 280, 18, 'fc', 9) + K.r(30, y - 9, Math.max(0, X(Math.min(0, p.max), p) - 30), 18, 'fg sn', 9);
      h += K.r(33, y - 5, Math.max(0, X(v.t, p) - 33), 10, v.t < 0 ? 'fG' : 'fA', 5);
      for (let t = Math.ceil(p.min / paso) * paso; t <= p.max; t += paso) h += K.l(X(t, p), y + 11, X(t, p), y + 17, t ? 'lm' : 'la gr') + K.t(X(t, p), y + 31, M(t), `s ${t ? 'tm' : 'ta'}`);
      // el punto de partida
      h += K.l(X(p.desde, p), y - 30, X(p.desde, p), y - 11, 'la d') + K.t(X(p.desde, p), y - 36, `antes ${M(p.desde)}`, 's ta');
      if (f > 0) {   // los cambios recorren el termómetro, uno tras otro
        let a = p.desde;
        p.cambios.forEach((c, i) => {
          const k = Math.max(0, Math.min(1, f * p.cambios.length - i)), b = a + c * k, yy = y - 54 - i * 14;
          if (k > 0) h += K.l(X(a, p), yy, X(b, p), yy, `${c < 0 ? 'lg' : 'la'} gr`) + K.c(X(b, p), yy, 3.5, c < 0 ? 'fG' : 'fA');
          a += c;
        });
        if (f >= 1) h += K.l(X(fin(p), p), y - 80, X(fin(p), p), y + 11, `${v.t === fin(p) ? 'lo' : 'lg'} d`);
      }
      return h;
    },
    lee: (v, p) => `$\\text{de } ${p.desde} \\text{ a } ${v.t}\\text{: cambió } ${v.t - p.desde > 0 ? '+' : ''}${v.t - p.desde}$`,
    aviso: (v, p) => (v.t > fin(p) ? 'Quedó más caliente de la cuenta. Recorre los cambios uno por uno desde el principio.' : 'Quedó más frío de la cuenta. Recorre los cambios uno por uno desde el principio.'),
    bien: (v, p) => `Desde ${M(p.desde)} °C ${p.cambios.map(c => (c < 0 ? `baja ${-c}` : `sube ${c}`)).join(' y luego ')}: termina en ${M(fin(p))} °C.`,
  });

  // ---------------------------------------------------------------------------------------------- correr el punto
  const lugares = por => Math.round(Math.log10(por));
  function corre(n, k) {
    const [e, d = ''] = String(n).split('.'), dig = e + d;
    let pos = e.length + k, s;
    if (pos <= 0) s = `0.${'0'.repeat(-pos)}${dig}`;
    else if (pos >= dig.length) s = dig + '0'.repeat(pos - dig.length);
    else s = `${dig.slice(0, pos)}.${dig.slice(pos)}`;
    if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
    s = s.replace(/^0+(?=\d)/, '');
    return s;
  }
  XG.figura('corre-coma', {
    ini: () => ({ k: 0 }),
    manijas: () => [{ k: 'k', min: -3, max: 3, paso: 1, et: '← corre el punto →' }],
    ok: (v, p) => v.k === lugares(p.por), sol: p => ({ k: lugares(p.por) }),
    texto: p => `$${p.n} \\times ${p.por} = ${corre(p.n, lugares(p.por))}$`,
    alto: () => 214,
    pie: 'Mueve la perilla: a la derecha el punto corre a la derecha.',
    dib(v, K, p, f) {
      // Siete casillas a cada lado del punto de antes: las cifras se quedan quietas y el punto se mueve.
      const [e, d = ''] = String(p.n).split('.'), W = 26, x0 = 170, y = 96;
      const cx = i => x0 + (i - 0.5) * W;   // i = 1 la primera cifra después del punto de antes
      let h = K.t(170, 28, `${p.n} × ${p.por}`, 'b');
      // Casilla i: i ≤ 0 la parte entera (0 es la última cifra), i ≥ 1 los decimales. El punto queda entre las casillas k y k + 1.
      // Los ceros que hay que agregar salen en gris: a la derecha si el punto pasa los decimales, a la izquierda si pasa la parte entera.
      for (let i = -4; i <= 5; i++) {
        const c = i <= 0 ? e[e.length - 1 + i] : d[i - 1], tiene = c != null;
        const cero = !tiene && ((i > d.length && i <= v.k) || (i <= -e.length && i >= v.k));
        h += K.r(cx(i) - 11, y - 18, 22, 30, tiene ? 'fa' : 'fc d', 5);
        if (tiene) h += K.t(cx(i), y + 4, c, 'b');
        else if (cero) h += K.t(cx(i), y + 4, '0', 'b tm');
      }
      const px = x0 + v.k * W;   // el punto, entre casillas
      h += K.c(px, y + 10, 4.6, 'fA');
      if (f > 0) {   // el punto salta de casilla en casilla hasta donde quedó
        const n = Math.abs(v.k), k = Math.min(n, f * n), dir = Math.sign(v.k);
        for (let j = 0; j < Math.floor(k); j++) { const a = x0 + dir * j * W, b = a + dir * W; h += `<path class="xl la" d="M${K.n(a)} ${y + 20} Q ${K.n((a + b) / 2)} ${y + 40} ${K.n(b)} ${y + 20}"/>`; }
        h += K.c(x0, y + 10, 3, 'fM');
        if (f >= 1) h += K.t(170, 154, `= ${corre(p.n, v.k)}`, `b ${v.k === lugares(p.por) ? 'to' : 'tg'}`);
      }
      return h;
    },
    lee: v => (v.k ? `$\\text{el punto corre } ${Math.abs(v.k)} \\text{ ${Math.abs(v.k) === 1 ? 'lugar' : 'lugares'} a la ${v.k > 0 ? 'derecha' : 'izquierda'}}$` : ''),
    aviso: (v, p) => (Math.sign(v.k) !== Math.sign(lugares(p.por))
      ? (p.por > 1 ? 'Multiplicar por más de 1 agranda: el punto va a la derecha.' : 'Multiplicar por menos de 1 achica: el punto va a la izquierda.')
      : `Cuenta los ceros de ${p.por}: dicen cuántos lugares corre el punto.`),
    bien: (v, p) => `${p.n} × ${p.por} = ${corre(p.n, lugares(p.por))}: el punto corre ${Math.abs(lugares(p.por))} ${Math.abs(lugares(p.por)) === 1 ? 'lugar' : 'lugares'}.`,
  });

  // ---------------------------------------------------------------------------------------------- máquina de dos pasos
  const sale = (x, p) => p.a * x + p.b;
  XG.figura('maquina-formula', {
    ini: p => ({ x: p.min }),
    manijas: p => [{ k: 'x', min: p.min, max: p.max, paso: 1, et: p.et || 'lo que entra' }],
    ok: (v, p) => sale(v.x, p) === p.meta, sol: p => ({ x: (p.meta - p.b) / p.a }),
    texto: p => `$${p.a} \\cdot ${(p.meta - p.b) / p.a} ${ST(p.b)} = ${p.meta}$, así que entra $${(p.meta - p.b) / p.a}$`,
    alto: () => 196,
    pie: 'Elige lo que entra y comprueba: la máquina lo procesa.',
    dib(v, K, p, f) {
      const y = 70, m = p.a * v.x, s = sale(v.x, p);
      let h = K.c(36, y, 22, 'fc') + K.t(36, y + 6, M(v.x), 'b ta');
      h += K.l(58, y, 90, y, 'lm') + K.r(90, y - 24, 70, 48, 'fa', 10) + K.t(125, y + 7, `× ${p.a}`, 'b');
      h += K.l(160, y, 192, y, 'lm') + K.r(192, y - 24, 70, 48, 'fg', 10) + K.t(227, y + 7, `${p.b < 0 ? '−' : '+'} ${Math.abs(p.b)}`, 'b');
      h += K.l(262, y, 284, y, 'lm') + K.c(306, y, 22, 'fc');
      h += K.t(306, y + 44, `debe salir ${M(p.meta)}`, 's tm');
      if (f > 0) {
        const k1 = Math.min(1, f * 2), k2 = Math.max(0, f * 2 - 1);
        h += K.c(58 + 32 * k1, y - 34, 4, 'fA') + K.t(176, y - 34, k1 >= 1 ? M(m) : '', 's ta');
        if (k2 > 0) h += K.c(262 + 22 * k2, y - 34, 4, 'fG');
        if (f >= 1) h += K.t(306, y + 6, M(s), `b ${s === p.meta ? 'to' : 'tg'}`);
      } else h += K.t(306, y + 6, '?', 'b tm');
      return h;
    },
    lee: v => `$\\text{entra } ${v.x}$`,
    aviso: (v, p) => (sale(v.x, p) > p.meta ? `Con ${M(v.x)} sale ${M(sale(v.x, p))}: se pasa. Deshaz los pasos al revés: primero quita el ${p.b}.` : `Con ${M(v.x)} sale ${M(sale(v.x, p))}: no alcanza. Deshaz los pasos al revés: primero quita el ${p.b}.`),
    bien: (v, p) => `${M(p.meta)} ${p.b < 0 ? '+' : '−'} ${Math.abs(p.b)} = ${M(p.meta - p.b)} y ${M(p.meta - p.b)} ÷ ${p.a} = ${M((p.meta - p.b) / p.a)}: al revés, en orden inverso.`,
  });
})();
