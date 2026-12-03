// Preicfes · Matemáticas · mundo icf-ma-lineal: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const MALIN = (() => {
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');   // espacio que no se parte
  const pesos = x => `$${mil(x)}`;            // en el dibujo
  const plata = x => `${mil(x)} pesos`;        // en las notas (sin $, que en la nota es TeX)

  // Modelo de XG.ensayo · El taxímetro: se arma la tarifa (lo que cobra al subir y lo que cobra por kilómetro) con dos palancas
  // del tablero y se lanza el taxi. En cada recibo el taxímetro marca lo que cobraría esa tarifa. Se logra cuando marca justo lo
  // de los dos recibos: el cobro por kilómetro sale de la diferencia entre recibos, no de probar al azar.
  const T = { x0: 30, u: 27, via: 120, p1: 178, p2: 214, a: 84, w: 150 };
  const kmX = km => T.x0 + km * T.u;
  const rieles = p => ({ b: { y: T.p1, min: p.bmin, max: p.bmax, paso: p.bpaso }, m: { y: T.p2, min: p.mmin, max: p.mmax, paso: p.mpaso } });
  const enRiel = (r, x) => T.a + (x - r.min) / (r.max - r.min) * T.w;
  const deRiel = (r, px) => r.min + (px - T.a) / T.w * (r.max - r.min);
  const cobra = (v, km) => v.b + v.m * km;
  const tarifa = p => { const [[k1, c1], [k2, c2]] = p.recibos, m = (c2 - c1) / (k2 - k1); return { m, b: c1 - m * k1 }; };
  XG.ensayo('taximetro', {
    guia: [['drag', 'Mueve las dos palancas del tablero y toca ▶: el taxi sale y el taxímetro marca cada recibo.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma la tarifa con las dos palancas y lanza el taxi.', alto: () => 244, ms: 2600, vive: true,
    lanza: () => [314, 196],
    ini: p => ({ b: p.bmin, m: p.mmin }),
    asas: p => { const R = rieles(p); return ['b', 'm'].map(k => ({ k, min: R[k].min, max: R[k].max, paso: R[k].paso, teclaH: true, cara: XG.asa.h, en: v => [enRiel(R[k], v[k]), R[k].y], de: x => deRiel(R[k], x) })); },
    logra: (v, p) => p.recibos.every(([km, c]) => cobra(v, km) === c),
    resultado: (v, p) => `Tu tarifa cobró ${p.recibos.map(([km]) => `${plata(cobra(v, km))} a los ${km} km`).join(' y ')}.`,
    sol: p => tarifa(p),
    texto: p => { const t = tarifa(p); return `${plata(t.b)} al subir y ${plata(t.m)} por kilómetro`; },
    aviso: (v, p) => { const [[k1, c1], [k2, c2]] = p.recibos; return `Entre los dos recibos hay ${k2 - k1} km más y ${plata(c2 - c1)} más: eso dice cuánto vale cada kilómetro.`; },
    bien: (v, p) => { const [[k1, c1], [k2, c2]] = p.recibos, t = tarifa(p); return `${plata(c2 - c1)} en ${k2 - k1} km son ${plata(t.m)} por km; al subir: ${mil(c1)} − ${k1} × ${mil(t.m)} = ${plata(t.b)}.`; },
    lee: v => `$\\text{cobro} = ${v.b} + ${v.m}\\,x$`,
    dib(v, K, p, t, mem) {
      const R = rieles(p), km = 10 * t, X = kmX(km), ola = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 3) * 1.2;
      // La calle con sus kilómetros.
      let s = K.r(16, T.via - 14, 306, 28, 'fz', 6) + K.l(22, T.via, 318, T.via, 'lm d');
      for (let k = 0; k <= 10; k++) s += K.l(kmX(k), T.via + 14, kmX(k), T.via + 19, 'lm') + K.t(kmX(k), T.via + 32, k, 's tm');
      s += K.t(4, T.via + 32, 'km', 's tm', 'start');
      // Los recibos: lo que de verdad se pagó (arriba) y, debajo, lo que marcó cada corrida.
      p.recibos.forEach(([k, c]) => {
        const x = kmX(k);
        s += K.l(x, T.via - 14, x, 40, 'lm') + K.r(x - 34, 18, 68, 22, 'fg', 4) + K.t(x, 33, pesos(c), 's tg');
        mem.rastros.forEach((r, j) => { s += K.t(x + 6, 78 + j * 12, pesos(cobra(r.v, k)), 's tm rastro', 'start'); });
        if (t > 0 && km >= k) { const ok = cobra(v, k) === c; s += K.r(x - 34, 44, 68, 20, ok ? 'bien' : 'mal', 4) + K.t(x, 58, pesos(cobra(v, k)), 's'); }
      });
      // El taxi (respira mientras espera) y su taxímetro.
      s += `<g transform="translate(0 ${K.n(ola)})">` + K.r(X - 18, T.via - 11, 36, 14, 'fA', 4) + K.r(X - 10, T.via - 19, 20, 9, 'fA', 3) + '</g>'
        + K.c(X - 10, T.via + 4, 4, 'fk') + K.c(X + 10, T.via + 4, 4, 'fk');
      if (t > 0) s += K.r(X - 32, T.via - 46, 64, 18, 'fc', 4) + K.t(X, T.via - 33, pesos(cobra(v, km)), 's');
      // El tablero: dos palancas con el valor que armó el estudiante (nunca la respuesta).
      ['b', 'm'].forEach(k => {
        const r = R[k];
        s += K.t(14, r.y + 4, k === 'b' ? 'al subir' : 'por km', 's tm', 'start') + K.l(T.a, r.y, T.a + T.w, r.y, 'lm gr');
        for (let q = r.min; q <= r.max + 1e-9; q += r.paso * 2) s += K.l(enRiel(r, q), r.y - 3, enRiel(r, q), r.y + 3, 'lm');
        s += K.t(T.a + T.w + 8, r.y + 4, pesos(v[k]), 's ta', 'start');
      });
      return s;
    },
  });

  return { mil, pesos, plata, cobra };
})();
