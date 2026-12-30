// Juegos del mundo ari-divisibilidad de Aritmética (spec 2026-12-01-aritmetica-mundos): múltiplos y divisores, criterios,
// primos, máximo común divisor y mínimo común múltiplo. Armazones XG.figura, XG.rotula, XG.tiros, XG.marca (figura-kit,
// logica-kit) y XG.cuenta (conteo-escena). Mientras se responde la escena no dice el resultado; al comprobar lo ejecuta.
{
  const R = Math.round, rango = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const gcd = (a, b) => (b ? gcd(b, a % b) : a), mcm = (a, b) => a / gcd(a, b) * b, cifras = n => [...String(n)].reduce((a, c) => a + +c, 0);
  const figura = (n, d) => { XG.figura(n, d); ariGuia(n, 'figura'); };
  const rotula = (n, d) => { XG.rotula(n, d); ariGuia(n, 'rotula'); };
  const tiros = (n, d) => { XG.tiros(n, d); ariGuia(n, 'tiros'); };
  const marca = (n, d) => { XG.marca(n, d); ariGuia(n, 'marca'); };
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  // Tocar tarjetas: va(p, i) dice si la tarjeta i sirve; no(p, i), por qué no.
  const toca = (name, d) => {
    const si = p => rango(d.sitios(p).length, i => i).filter(i => d.va(p, i));
    marca(name, {
      sitios: d.sitios, cara: d.cara, fondo: d.fondo, alto: d.alto, sol: si, nombre: d.nombre, pie: d.pie,
      aviso(on, p) { const i = on.findIndex((x, k) => x && !d.va(p, k)); return i >= 0 ? d.no(p, i) : d.falta(p); },
      bien: p => p.ok, texto: p => si(p).map(i => d.dice(p, i)).join(', '),
    });
  };
  // Tarjetas en una rejilla de `cols` columnas.
  const malla = (n, cols, y0, dy, w, h) => rango(n, i => ({ x: 170 + (i % cols - (cols - 1) / 2) * (w + 8), y: y0 + Math.floor(i / cols) * dy, w, h }));

  // ------------------------------------------------------------------------------------------------ 1 · múltiplos y divisores
  const solRect = p => rango(p.max, i => i + 1).find(c => p.n % c === 0 && c >= p.lo && c <= p.hi);
  figura('dv-rectangulos', {
    ini: () => ({ c: 1 }), manijas: p => [{ k: 'c', min: 1, max: p.max, paso: 1, et: 'baldosas en cada fila' }],
    ok: (v, p) => p.n % v.c === 0 && v.c >= p.lo && v.c <= p.hi, sol: p => ({ c: solRect(p) }),
    texto: p => `filas de ${solRect(p)}: salen ${p.n / solRect(p)} filas`, alto: () => 244, ms: 1700, pie: 'Mueve cuántas van en cada fila.',
    dib(v, K, p, f) {
      const c = R(v.c);
      let h = K.t(170, 18, `${p.n} baldosas · filas de ${c}`, 'b');
      if (!f) {
        const u = Math.min(20, 300 / c);
        h += rango(c, i => K.r(170 - c * u / 2 + i * u + 1, 34, u - 2, 18, 'fa', 3)).join('') + K.t(170, 74, 'las que hay que acomodar', 's tm');
        return h + rango(p.n, i => K.r(45 + (i % 14) * 18, 86 + Math.floor(i / 14) * 16, 13, 11, 'fc', 2)).join('');
      }
      const filas = Math.ceil(p.n / c), u = Math.min(20, 300 / c, 130 / filas), van = Math.ceil(f * p.n), sobra = p.n % c;
      h += rango(van, i => K.r(170 - c * u / 2 + (i % c) * u + 0.5, 32 + Math.floor(i / c) * u + 0.5, u - 1, u - 1, i >= p.n - sobra ? 'ff' : 'fa', 1)).join('');
      return h + (f >= 1 ? K.t(170, 180, sobra ? `sobran ${sobra}` : `${filas} filas completas`, sobra ? 'tf' : 'to') : '');
    },
    aviso: (v, p) => (p.n % v.c ? `Con filas de ${v.c} sobran ${p.n % v.c} baldosas.` : `El ${v.c} reparte exacto, pero la fila debe tener entre ${p.lo} y ${p.hi}.`),
    bien: (v, p) => `${p.n / v.c} filas de ${v.c}: no sobra ninguna.`,
  });

  figura('dv-sobrantes', {
    ini: () => ({ q: 0 }), manijas: p => [{ k: 'q', min: 0, max: p.max, paso: 1, et: `${p.obj} que quitas` }],
    ok: (v, p) => v.q === p.n % p.k, sol: p => ({ q: p.n % p.k }),
    texto: p => `quitar ${p.n % p.k}: quedan ${p.n - p.n % p.k}`, alto: () => 224, ms: 1700, pie: 'Mueve cuántos quitas.',
    dib(v, K, p, f) {
      const q = R(v.q), m = p.n - q;
      let h = K.t(170, 16, `${p.n} ${p.obj} · quitas ${q}`, '');
      if (!f) return h + rango(p.n, i => { const x = 71 + (i % 10) * 22, y = 38 + Math.floor(i / 10) * 22; return K.c(x, y, 8, i >= m ? 'ff' : 'fg') + (i >= m ? K.l(x - 6, y - 6, x + 6, y + 6, 'lf') : ''); }).join('');
      const cajas = Math.floor(m / p.k), sueltos = m % p.k, ven = Math.ceil(f * cajas), por = Math.ceil(p.k / 2);
      h += rango(ven, b => { const x = 14 + (b % 5) * 64, y = 28 + Math.floor(b / 5) * 42; return K.r(x, y, 58, 36, 'fa', 6) + rango(p.k, j => K.c(x + 29 + (j % por - (por - 1) / 2) * 12, y + 11 + Math.floor(j / por) * 14, 4.5, 'fg')).join(''); }).join('');
      if (f >= 1) h += rango(sueltos, j => K.c(30 + j * 18, 40 + Math.ceil(cajas / 5) * 42, 7, 'fF')).join('') + K.t(170, 160, sueltos ? `por fuera quedan ${sueltos}` : `${cajas} cajas completas`, sueltos ? 'tf' : 'to');
      return h;
    },
    aviso: (v, p) => ((p.n - v.q) % p.k ? `Quitando ${v.q}, por fuera de las cajas todavía quedan ${(p.n - v.q) % p.k}.` : 'Así no sobra nada, pero quitaste más de lo necesario.'),
    bien: (v, p) => `Quedan ${p.n - v.q}: caben justo en ${(p.n - v.q) / p.k} cajas.`,
  });

  const PX = i => 24 + i * 41.7;
  rotula('dv-parejas', {
    slots: p => p.metas.map((_, j) => ({ x: R(PX(7 - j)), y: 108, w: 38, h: 40 })), fichas: p => p.fichas, metas: p => p.metas,
    texto: p => p.chicos.map((d, j) => `${d} · ${p.metas[j]}`).join(', '), alto: () => 166, aviso: avisa, bien: p => p.ok,
    fondo: (K, p, f) => K.t(170, 14, `parejas que multiplican ${p.n}`, 's tm') + p.chicos.map((d, j) => {
      const a = PX(j), b = PX(7 - j), alto = (4 - j) * 14;
      return K.pl(rango(17, t => [a + (b - a) * t / 16, 86 - alto * Math.sin(Math.PI * t / 16)]), ['la', 'lg', 'lf', 'lo'][j]) + K.r(a - 19, 88, 38, 40, 'fa', 8) + K.t(a, 114, d, 'b');
    }).join('') + K.f(f, K.t(170, 154, `cada arco une dos que multiplican ${p.n}`, 's to')),
  });

  figura('dv-primer-multiplo', {
    ini: () => ({ s: 1 }), manijas: p => [{ k: 's', min: 1, max: p.max, paso: 1, et: p.salto || 'saltos de la rana' }],   // salto y tope: rótulos opcionales
    ok: (v, p) => v.s === Math.floor(p.muro / p.a) + 1, sol: p => ({ s: Math.floor(p.muro / p.a) + 1 }),
    texto: p => `${Math.floor(p.muro / p.a) + 1} saltos: cae en el ${(Math.floor(p.muro / p.a) + 1) * p.a}`, alto: () => 182, ms: 1700, pie: 'Mueve la cantidad de saltos.',
    dib(v, K, p, f) {
      const X = t => 16 + t * 308 / (p.a * p.max), s = R(v.s), arco = (i, cls) => K.pl(rango(13, t => [X(i * p.a + p.a * t / 12), 100 - 30 * Math.sin(Math.PI * t / 12)]), cls);
      let h = K.t(170, 16, `saltos de ${p.a} · das ${s}`, '') + K.l(10, 100, 330, 100, 'lm') + K.l(X(p.muro), 46, X(p.muro), 108, 'lf gr') + K.t(Math.max(50, Math.min(290, X(p.muro))), 40, `${p.tope || 'muro'} en ${p.muro}`, 's tf') + K.t(X(0), 122, '0', 's tm');
      if (!f) return h + arco(0, 'la d') + K.c(X(0), 100, 7, 'fA');
      const van = f * s;
      h += rango(Math.floor(van + 1e-6), i => arco(i, 'la') + K.c(X((i + 1) * p.a), 100, 3, 'fA') + K.t(X((i + 1) * p.a), 122, (i + 1) * p.a, 's')).join('');
      const t = van - Math.floor(van);
      return h + K.c(X(van * p.a), 100 - 30 * Math.sin(Math.PI * t), 7, f >= 1 ? 'fG' : 'fA');
    },
    aviso: (v, p) => (v.s * p.a <= p.muro ? `Con ${v.s} saltos caes en ${v.s * p.a}: todavía no pasas el ${p.tope || 'muro'}.` : `El ${v.s * p.a} ya pasó el ${p.tope || 'muro'}, pero antes cae en otro que también lo pasa.`),
    bien: (v, p) => `El ${v.s * p.a} es el primer múltiplo de ${p.a} después del ${p.muro}.`,
  });

  const sitiosMult = () => rango(20, i => ({ x: 38 + (i % 5) * 66, y: 24 + Math.floor(i / 5) * 40, w: 58, h: 34 }));
  toca('dv-toca-multiplos', {
    sitios: sitiosMult, cara: (K, p, i) => { const s = sitiosMult()[i]; return K.t(s.x, s.y + 6, p.desde + i, 'b'); }, alto: () => 166,
    va: (p, i) => (p.desde + i) % p.k === 0, dice: (p, i) => p.desde + i, no: (p, i) => `El ${p.desde + i} entre ${p.k} deja ${(p.desde + i) % p.k}: no es múltiplo.`,
    falta: p => `Falta un múltiplo: avanza de ${p.k} en ${p.k} y no te saltes ninguno.`, pie: 'Toca todos los múltiplos.',
  });

  const FY = i => 128 + i * 44;
  rotula('dv-palabras-division', {
    slots: p => p.metas.map((_, i) => ({ x: 170, y: FY(i), w: 100, h: 36 })), fichas: p => p.fichas, metas: p => p.metas,
    texto: p => p.lineas.map((l, i) => `${l[0]} ${p.metas[i]} ${l[1]}`).join('; '), alto: p => FY(p.metas.length - 1) + 24, aviso: avisa, bien: p => p.ok,
    fondo: (K, p, f) => rango(p.a * p.b, i => K.r(170 - p.b * 9 + (i % p.b) * 18 + 1, 8 + Math.floor(i / p.b) * 18 + 1, 16, 16, 'fa', 3)).join('')
      + K.t(170, p.a * 18 + 26, `${p.a} filas de ${p.b} son ${p.a * p.b}`, 's tm') + p.lineas.map((l, i) => K.t(112, FY(i) + 5, l[0], '', 'end') + K.t(228, FY(i) + 5, l[1], '', 'start')).join('')
      + K.f(f, K.r(170 - p.b * 9 - 3, 5, p.b * 18 + 6, p.a * 18 + 6, 'fn', 4)),
  });

  const cumple = ([t, a, b], n) => (t === 'multiplo' ? n % a === 0 : t === 'divide' ? a % n === 0 : n % a === b);
  const dicho = ([t, a, b]) => (t === 'multiplo' ? `es múltiplo de ${a}` : t === 'divide' ? `es divisor de ${a}` : `entre ${a} sobran ${b}`);
  const cuentaDe = ([t, a], n) => (t === 'divide' ? `${a} ÷ ${n} deja ${a % n}` : `${n} ÷ ${a} deja ${n % a}`);
  const secreto = p => rango(p.max - p.min + 1, i => p.min + i).find(n => p.conds.every(c => cumple(c, n)));
  figura('dv-numero-secreto', {
    ini: p => ({ n: p.min }), manijas: p => [{ k: 'n', min: p.min, max: p.max, paso: 1, et: 'número de la caja' }],
    ok: (v, p) => p.conds.every(c => cumple(c, v.n)), sol: p => ({ n: secreto(p) }), texto: p => `el número es ${secreto(p)}`, alto: () => 224, ms: 1200, pie: 'Mueve el número.',
    dib(v, K, p, f) {
      const n = R(v.n);
      return p.conds.map((c, i) => { const y = 8 + i * 32, ok = cumple(c, n); return K.r(14, y, 312, 26, f >= 1 ? (ok ? 'fo' : 'ff') : 'fc', 8) + K.t(24, y + 18, dicho(c), 's', 'start') + K.f(f, K.t(316, y + 18, cuentaDe(c, n), 's', 'end')); }).join('')
        + K.r(130, 108, 80, 44, 'fa', 10) + K.t(170, 140, n, 'B');
    },
    aviso: (v, p) => { const c = p.conds.find(c => !cumple(c, v.n)); return `Con el ${v.n} falla una pista: ${cuentaDe(c, v.n)}.`; },
    bien: v => `El ${v.n} cumple todas las pistas.`,
  });

  const RX = n => 16 + n * 308 / 60;
  tiros('dv-rana-salta', {
    perilla: () => ({ et: 'Número donde cae', min: 0, max: 60, cara: v => v, lee: v => `${v}` }), meta: t => t.r, alto: 150, ms: 1700,
    dib(t, v, K, p, f) {
      let h = K.t(170, 18, `la rana salta de ${t.k} en ${t.k}`, '') + K.l(10, 108, 330, 108, 'lm') + rango(7, i => K.l(RX(i * 10), 104, RX(i * 10), 112, 'lm') + K.t(RX(i * 10), 130, i * 10, 's tm')).join('');
      if (t.muro != null) h += K.l(RX(t.muro), 52, RX(t.muro), 108, 'lf d gr') + K.t(RX(t.muro), 44, `marca ${t.muro}`, 's tf');
      const x = (v || 0) * f;
      for (let a = 0; a < x - 0.01; a += t.k) {
        const fin = Math.min(a + t.k, v), hasta = Math.min(1, (x - a) / (fin - a));
        h += K.pl(rango(9, i => { const u = hasta * i / 8; return [RX(a + (fin - a) * u), 108 - 28 * Math.sin(Math.PI * u)]; }), 'la');
      }
      const base = Math.floor(x / t.k) * t.k, tope = Math.min(base + t.k, v || 0), u = tope > base ? (x - base) / (tope - base) : 0;
      return h + K.c(RX(x), 108 - 28 * Math.sin(Math.PI * Math.min(1, u)), 8, f >= 1 && v != null ? (v === t.r ? 'fo' : 'ff') : 'fA');
    },
    falla: (t, v) => (v % t.k ? `La rana no cae en el ${v}: ${v} entre ${t.k} deja ${v % t.k}.` : `El ${v} sí es un salto de la rana, pero no el que se pide.`),
    cuenta: t => `$${t.c}$`, pie: 'Estira hasta el número y suelta: la rana salta.',
  });

  // ------------------------------------------------------------------------------------------------ 2 · criterios
  rotula('dv-sobras-nueve', {
    slots: () => [{ x: 62, y: 134, w: 56, h: 40 }, { x: 170, y: 134, w: 56, h: 40 }, { x: 278, y: 134, w: 56, h: 40 }, { x: 214, y: 202, w: 64, h: 40 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `sobran ${p.metas.slice(0, 3).join(', ')}; en total ${p.metas[3]}`, alto: () => 228, aviso: avisa, bien: p => p.ok,
    fondo(K, p, f) {
      const [c, d, u] = [...p.n].map(Number);
      let h = K.t(62, 14, `${c} de cien`, 's') + K.t(170, 14, `${d} de diez`, 's') + K.t(278, 14, `${u} sueltas`, 's');
      h += rango(c, i => { const x = 25 + (i % 3) * 26, y = 24 + Math.floor(i / 3) * 26; return K.r(x, y, 22, 22, 'fa', 3) + K.f(f, K.c(x + 17, y + 17, 3.5, 'fF')); }).join('');
      h += rango(d, i => K.r(144, 24 + i * 8, 52, 6, 'fg', 2) + K.f(f, K.c(193, 27 + i * 8, 3, 'fF'))).join('');
      h += rango(u, i => K.c(252 + (i % 4) * 17, 32 + Math.floor(i / 4) * 17, 6, f >= 1 ? 'fF' : 'fc')).join('');
      return h + K.t(170, 172, 'arriba: sobran al hacer grupos de 9', 's tm') + K.t(170, 207, 'en total sobran', '', 'end');
    },
  });

  const num = (p, d) => Number(`${p.a}${d}${p.b}`), digito = p => rango(10, d => d).find(d => num(p, d) % p.por === 0);
  figura('dv-cifra-hueco', {
    ini: () => ({ d: 0 }), manijas: () => [{ k: 'd', min: 0, max: 9, paso: 1, et: 'cifra escondida' }],
    ok: (v, p) => num(p, v.d) % p.por === 0, sol: p => ({ d: digito(p) }), texto: p => `la cifra es ${digito(p)}: ${num(p, digito(p))}`, alto: () => 214, ms: 1500, pie: 'Mueve la cifra.',
    dib(v, K, p, f) {
      const d = R(v.d), s = [...p.a, String(d), ...p.b], hueco = p.a.length, S = cifras(num(p, d));
      let h = s.map((c, i) => { const x = 170 + (i - (s.length - 1) / 2) * 46; return K.r(x - 20, 14, 40, 46, i === hueco ? 'fg' : 'fc', 8) + K.t(x, 47, c, 'B'); }).join('');
      if (!f) return h + K.t(170, 96, `debe ser divisible entre ${p.por}`, 'ta');
      h += K.t(170, 80, `las cifras suman ${S}`, 's') + rango(Math.ceil(f * S), i => { const g = Math.floor(i / p.por), x = 20 + (g % 2) * 156 + (i % p.por) * 16, y = 96 + Math.floor(g / 2) * 18; return K.c(x, y, 6, i >= S - S % p.por ? 'ff' : 'fa'); }).join('');
      return h + (f >= 1 ? K.t(170, 154, S % p.por ? `sobran ${S % p.por}` : `grupos de ${p.por} exactos`, S % p.por ? 's tf' : 's to') : '');
    },
    aviso: (v, p) => `Con ${v.d} las cifras suman ${cifras(num(p, v.d))}: al armar grupos de ${p.por} sobran ${cifras(num(p, v.d)) % p.por}.`,
    bien: (v, p) => `El ${num(p, v.d)} es divisible entre ${p.por}: sus cifras suman ${cifras(num(p, v.d))}.`,
  });

  rotula('dv-parte-cien', {
    slots: p => p.metas.map((_, i) => ({ x: 282, y: 108 + i * 46, w: 60, h: 38 })), fichas: p => p.fichas, metas: p => p.metas,
    texto: p => p.metas.join(', '), alto: () => 224, aviso: avisa, bien: p => p.ok,
    fondo: (K, p, f) => K.t(170, 16, `${p.n} = ${p.c} cientos y ${p.r}`, 'ta') + rango(p.c, i => { const x = 71 + (i % 9) * 22, y = 28 + Math.floor(i / 9) * 22; return K.r(x, y, 18, 18, f >= 1 ? 'fo' : 'fa', 3); }).join('')
      + ['de cada cien, entre 4, sobran', 'lo que falta revisar es', `${p.r} es 4 veces`].map((t, i) => K.t(242, 113 + i * 46, t, 's', 'end')).join(''),
  });

  const SEIS = () => malla(6, 3, 94, 54, 96, 44);
  toca('dv-dos-puertas', {
    sitios: SEIS, cara: (K, p, i) => K.t(SEIS()[i].x, SEIS()[i].y + 6, p.nums[i], 'b'), alto: () => 174,
    fondo: K => K.r(42, 8, 112, 44, 'fa', 10) + K.t(98, 35, 'puerta del 2', 's') + K.r(186, 8, 112, 44, 'fg', 10) + K.t(242, 35, 'puerta del 3', 's') + K.ar(158, 30, 182, 30, 'lm'),
    va: (p, i) => p.nums[i] % 6 === 0, dice: (p, i) => p.nums[i],
    no: (p, i) => (p.nums[i] % 2 ? `El ${p.nums[i]} es impar: no pasa la puerta del 2.` : `Las cifras del ${p.nums[i]} suman ${cifras(p.nums[i])}: no pasa la puerta del 3.`),
    falta: () => 'Falta otro número que pasa por las dos puertas.', pie: 'Toca los que pasan las dos puertas.',
  });

  const paso = p => p.por.reduce(mcm, 1), meta = p => rango(p.max + 1, k => k).find(k => (p.n + k) % paso(p) === 0);
  figura('dv-odometro', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: 'kilómetros que avanzas' }],
    ok: (v, p) => v.k === meta(p), sol: p => ({ k: meta(p) }), texto: p => `avanzar ${meta(p)} km, hasta ${p.n + meta(p)}`, alto: () => 214, ms: 1200, pie: 'Avanza y mira el marcador.',
    dib(v, K, p, f) {
      const k = R(v.k), s = String(p.n + k);
      let h = K.t(170, 18, `desde ${p.n} avanzas ${k}`, 's tm') + [...s].map((c, i) => { const x = 170 + (i - (s.length - 1) / 2) * 44; return K.r(x - 19, 30, 38, 46, 'fc', 6) + K.t(x, 63, c, 'B'); }).join('');
      p.por.forEach((d, i) => { const x = 170 + (i - (p.por.length - 1) / 2) * 130, si = (p.n + k) % d === 0; h += K.c(x, 108, 15, f >= 0.5 ? (si ? 'fo' : 'ff') : 'fc') + K.t(x, 142, `entre ${d}`, 's') + (f >= 1 ? K.t(x, 113, si ? '✓' : '✗', 'b') : ''); });
      return h;
    },
    aviso(v, p) { const m = p.n + v.k, d = p.por.find(d => m % d); return d ? `El ${m} no sirve: entre ${d} sobran ${m % d}.` : `El ${m} sirve, pero antes había otro más cercano.`; },
    bien: (v, p) => `El ${p.n + v.k} es el primero que es divisible entre ${p.por.join(' y entre ')}.`,
  });

  rotula('dv-once-zigzag', {
    slots: () => [0, 1, 2].map(i => ({ x: 270, y: 106 + i * 44, w: 60, h: 38 })), fichas: p => p.fichas, metas: p => p.metas,
    texto: p => `sumas ${p.metas[0]} y ${p.metas[1]}; diferencia ${p.metas[2]}`, alto: () => 218, aviso: avisa, bien: p => p.ok,
    fondo: (K, p, f) => [...p.n].map((c, i) => { const x = 80 + i * 60, l = p.n.length - i; return K.r(x - 22, 8, 44, 46, l % 2 ? 'fg' : 'fa', 8) + K.t(x, 41, c, 'B') + K.t(x, 72, `${l}º`, 's tm'); }).join('')
      + ['amarillas: 1º y 3º suman', 'las otras: 2º y 4º suman', 'la diferencia es'].map((t, i) => K.t(230, 111 + i * 44, t, 's', 'end')).join('')
      + K.f(f, K.r(8, 4, 324, 56, 'fn', 10)),
  });

  tiros('dv-falta-sumar', {
    perilla: () => ({ et: 'Cuánto sumas', min: 0, max: 9, cara: v => v, lee: v => `suma ${v}` }), meta: t => t.r, alto: 154, ms: 1400,
    dib(t, v, K, p, f) {
      const X = i => 26 + i * 32, k = (v || 0) * f, ok = v != null && (t.n + v) % t.d === 0;
      let h = K.r(110, 8, 120, 42, 'fc', 8) + K.t(170, 38, f >= 1 && v != null ? t.n + v : t.n, 'B') + K.t(170, 68, `se busca: divisible entre ${t.d}`, 's ta') + K.l(14, 104, 326, 104, 'lm');
      h += rango(10, i => K.l(X(i), 100, X(i), 108, 'lm') + K.t(X(i), 126, `+${i}`, 's tm')).join('');
      return h + K.c(X(k), 104, 8, f >= 1 && v != null ? (ok ? 'fo' : 'ff') : 'fA') + (f >= 1 && v != null ? K.t(170, 148, ok ? 'división exacta' : `sobran ${(t.n + v) % t.d}`, ok ? 's to' : 's tf') : '');
    },
    falla: (t, v) => ((t.n + v) % t.d ? `Queda ${t.n + v}: entre ${t.d} deja ${(t.n + v) % t.d}.` : 'Así queda exacto, pero se podía sumando menos.'),
    cuenta: t => `$${t.c}$`, pie: 'Estira hasta lo que hay que sumar y suelta.',
  });

  // ------------------------------------------------------------------------------------------------ 3 · primos y factorización
  const cribados = p => rango((p.hasta - p.desde) / 2 + 1, i => p.desde + 2 * i);
  const CR = i => ({ x: 33 + (i % 6) * 55, y: 48 + Math.floor(i / 6) * 46, w: 48, h: 38 });
  toca('dv-criba', {
    sitios: p => cribados(p).map((_, i) => CR(i)), cara: (K, p, i) => K.t(CR(i).x, CR(i).y + 6, cribados(p)[i], 'b'), alto: p => CR(cribados(p).length - 1).y + 24,
    fondo: (K, p) => K.t(170, 18, `sin los pares · turno del ${p.k}`, 's ta'),
    va: (p, i) => cribados(p)[i] % p.k === 0 && cribados(p)[i] !== p.k, dice: (p, i) => cribados(p)[i],
    no: (p, i) => { const n = cribados(p)[i]; return n === p.k ? `El ${n} no se tacha: es el primo que está tachando.` : `El ${n} entre ${p.k} deja ${n % p.k}: el ${p.k} no lo tacha.`; },
    falta: p => `Falta uno: cuenta de ${p.k} en ${p.k} a partir del ${p.k}.`, pie: 'Toca los que se tachan.',
  });

  const ultimoPrimo = p => p.primos.reduce((a, q, i) => (q * q <= p.n ? i : a), 0);
  figura('dv-hasta-raiz', {
    ini: () => ({ i: 0 }), manijas: p => [{ k: 'i', min: 0, max: p.primos.length - 1, paso: 1, et: 'último primo que pruebas', rot: v => String(p.primos[R(v.i)]) }],
    ok: (v, p) => v.i === ultimoPrimo(p), sol: p => ({ i: ultimoPrimo(p) }), texto: p => `basta probar hasta el ${p.primos[ultimoPrimo(p)]}`, alto: () => 226, ms: 1400, pie: 'Mueve hasta dónde pruebas.',
    dib(v, K, p, f) {
      const i = R(v.i), q = p.primos[i], sig = p.primos[i + 1];
      let h = K.t(170, 26, `¿es primo el ${p.n}?`, 'b') + p.primos.map((m, j) => { const x = 170 + (j - (p.primos.length - 1) / 2) * 52; return K.r(x - 22, 44, 44, 36, j <= i ? 'fa' : 'fc', 8) + K.t(x, 68, m, ''); }).join('') + K.t(170, 102, `pruebas ${i + 1} ${i ? 'primos' : 'primo'}`, 's tm');
      return h + K.f(f, K.t(170, 128, `${q} · ${q} = ${q * q}`, q * q <= p.n ? 'to' : 'tf')) + (sig ? K.f(f * 2 - 1, K.t(170, 152, `${sig} · ${sig} = ${sig * sig}`, sig * sig > p.n ? 'tg' : 'tf')) : '');
    },
    aviso(v, p) { const q = p.primos[v.i], s = p.primos[v.i + 1]; return q * q > p.n ? `${q} · ${q} = ${q * q} ya pasa de ${p.n}: no hace falta llegar tan lejos.` : `Después del ${q} sigue el ${s}, y ${s} · ${s} = ${s * s} no pasa de ${p.n}.`; },
    bien: (v, p) => `Basta probar hasta el ${p.primos[v.i]}: con el siguiente ya se pasa de ${p.n}.`,
  });

  const prod = (v, p) => p.primos.reduce((a, q, i) => a * q ** R(v[`x${i}`]), 1);
  const expo = (n, q) => { let k = 0; while (n % q === 0) { n /= q; k++; } return k; };
  const desarma = (n, ps) => ps.flatMap(q => Array(expo(n, q)).fill(q)).join(' · ');
  figura('dv-ladrillos', {
    ini: p => Object.fromEntries(p.primos.map((_, i) => [`x${i}`, 0])), manijas: p => p.primos.map((q, i) => ({ k: `x${i}`, min: 0, max: p.max, paso: 1, et: `ladrillos del ${q}` })),
    ok: (v, p) => prod(v, p) === p.n, sol: p => Object.fromEntries(p.primos.map((q, i) => [`x${i}`, expo(p.n, q)])), texto: p => `${p.n} = ${desarma(p.n, p.primos)}`, alto: () => 272, ms: 1100, pie: 'Pon los ladrillos de cada primo.',
    dib(v, K, p, f) {
      let h = K.t(326, 30, `meta: ${p.n}`, 'ta', 'end');
      p.primos.forEach((q, i) => { const y = 8 + i * 32; h += K.t(34, y + 18, `del ${q}`, 's tm') + rango(R(v[`x${i}`]), j => K.r(60 + j * 38, y, 34, 26, ['fa', 'fg', 'ff'][i % 3], 5) + K.t(77 + j * 38, y + 18, q, '')).join(''); });
      return h + K.f(f, K.t(170, 118, `el producto es ${prod(v, p)}`, prod(v, p) === p.n ? 'to' : 'tf'));
    },
    aviso: (v, p) => `Con esos ladrillos el producto es ${prod(v, p)} y se busca ${p.n}.`,
    bien: (v, p) => `${p.n} = ${desarma(p.n, p.primos)}.`,
  });

  const cuantos = (l, q) => l.filter(x => x === q).length, primosDe = n => { const out = []; for (let d = 2; n > 1; d++) while (n % d === 0) { out.push(d); n /= d; } return out; };
  const total = p => p.bloques.reduce((a, b) => a * b, 1);
  toca('dv-quien-divide', {
    sitios: () => malla(6, 3, 92, 54, 96, 44), cara: (K, p, i) => { const s = malla(6, 3, 92, 54, 96, 44)[i]; return K.t(s.x, s.y + 6, p.nums[i], 'b'); }, alto: () => 172,
    fondo: (K, p) => { const x0 = 192 - p.bloques.length * 22; return K.t(x0 - 10, 37, `${total(p)} =`, 'b', 'end') + p.bloques.map((q, i) => K.r(x0 + i * 44, 12, 38, 36, 'fa', 6) + K.t(x0 + i * 44 + 19, 36, q, 'b')).join(''); },
    va: (p, i) => total(p) % p.nums[i] === 0, dice: (p, i) => p.nums[i],
    no: (p, i) => { const l = primosDe(p.nums[i]), q = l.find(q => cuantos(l, q) > cuantos(p.bloques, q)); return `Para armar el ${p.nums[i]} faltan ladrillos del ${q}.`; },
    falta: () => 'Falta otro número que sí se arma con los ladrillos de arriba.', pie: 'Toca los que dividen al número.',
  });

  rotula('dv-dos-caminos', {
    slots: () => [180, 220, 270, 310].map(x => ({ x, y: 136, w: 36, h: 36 })), fichas: p => p.fichas, metas: p => p.metas,
    texto: p => `126 = ${p.metas.join(' · ')}`, alto: () => 196, aviso: avisa, bien: p => p.ok,
    fondo(K, p, f) {
      const linea = (a, b, c, d) => K.l(a, b, c, d, 'lm'), primo = (x, y, t) => K.c(x, y, 13, 'fa') + K.t(x, y + 5, t, '');
      let h = K.t(74, 22, '126', 'b') + linea(68, 28, 44, 52) + linea(80, 28, 100, 52) + primo(40, 66, 2) + K.t(104, 70, '63', 'b') + linea(98, 76, 80, 98) + linea(110, 76, 128, 98) + primo(76, 112, 7) + K.t(130, 116, '9', 'b') + linea(124, 122, 112, 144) + linea(136, 122, 146, 144) + primo(108, 158, 3) + primo(148, 158, 3);
      h += K.t(245, 22, '126', 'b') + linea(238, 28, 206, 56) + linea(252, 28, 284, 56) + K.t(200, 74, '6', 'b') + K.t(290, 74, '21', 'b');
      h += linea(194, 80, 180, 116) + linea(206, 80, 220, 116) + linea(284, 80, 270, 116) + linea(296, 80, 310, 116);
      return h + K.t(70, 190, 'un camino', 's tm') + K.t(245, 190, 'otro camino', 's tm') + K.f(f, K.r(160, 114, 170, 44, 'fn', 8));
    },
  });

  const cadena = (t, k) => { let n = t.n, i = 0; while (i < k && n % t.p === 0) { n /= t.p; i++; } return { n, i }; };
  tiros('dv-torre-factores', {
    perilla: () => ({ et: 'Veces que está', min: 0, max: 6, cara: v => v, lee: v => `${v} ${v === 1 ? 'vez' : 'veces'}` }), meta: t => t.r, alto: 150, ms: 1600,
    dib(t, v, K, p, f) {
      const k = Math.floor((v || 0) * f + 1e-6), X = i => 24 + i * 48;
      let h = K.t(170, 18, `¿cuántos ${t.p} hay dentro del ${t.n}?`, '') + K.c(X(0), 70, 19, 'fc') + K.t(X(0), 75, t.n, '');
      for (let i = 1; i <= k; i++) {
        const antes = cadena(t, i - 1), ahora = cadena(t, i);
        h += K.l(X(i - 1) + 20, 70, X(i) - 20, 70, 'lm');
        if (ahora.i < i) { h += K.c(X(i), 70, 19, 'ff') + K.t(X(i), 76, '✗', 'b'); break; }
        h += K.c(X(i), 70, 19, 'fa') + K.t(X(i), 75, antes.n / t.p, '') + K.r(X(i) - 17, 98, 34, 26, 'fg', 5) + K.t(X(i), 116, t.p, '');
      }
      if (f >= 1 && v != null) h += K.t(170, 144, v === t.r ? 'ya no queda ninguno por sacar' : v < t.r ? 'todavía queda por sacar' : 'esa división no es exacta', v === t.r ? 's to' : 's tf');
      return h;
    },
    falla: (t, v) => (v < t.r ? `Sacaste ${v}: lo que queda, ${cadena(t, v).n}, todavía se divide entre ${t.p}.` : `Son demasiadas: llega una división entre ${t.p} que no es exacta.`),
    cuenta: t => `$${t.c}$`, pie: 'Estira hasta las veces y suelta: el número se divide.',
  });

  // ------------------------------------------------------------------------------------------------ 4 · máximo común divisor
  const COM = () => malla(8, 4, 100, 50, 72, 40);
  toca('dv-comunes', {
    sitios: COM, cara: (K, p, i) => K.t(COM()[i].x, COM()[i].y + 6, p.nums[i], 'b'), alto: () => 174,
    fondo: (K, p) => { const u = 240 / Math.max(p.a, p.b); return [p.a, p.b].map((n, i) => K.t(60, 24 + i * 30, n, 'b', 'end') + K.r(72, 10 + i * 30, n * u, 18, i ? 'fg' : 'fa', 4)).join(''); },
    va: (p, i) => p.a % p.nums[i] === 0 && p.b % p.nums[i] === 0, dice: (p, i) => p.nums[i],
    no: (p, i) => { const d = p.nums[i], n = p.a % d ? p.a : p.b; return `El ${n} entre ${d} deja ${n % d}: el ${d} no es común.`; },
    falta: () => 'Falta un divisor que sirve para los dos números.', pie: 'Toca los divisores comunes.',
  });

  figura('dv-bolsas', {
    ini: () => ({ n: 1 }), manijas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, et: 'bolsas iguales' }],
    ok: (v, p) => v.n === gcd(p.a, p.b), sol: p => ({ n: gcd(p.a, p.b) }), texto: p => `${gcd(p.a, p.b)} bolsas, con ${p.a / gcd(p.a, p.b)} y ${p.b / gcd(p.a, p.b)}`, alto: () => 232, ms: 1700, pie: 'Mueve cuántas bolsas armas.',
    dib(v, K, p, f) {
      const n = R(v.n);
      if (!f) {
        let y = 16, h = '';
        [[p.a, p.na, 'fa'], [p.b, p.nb, 'fg']].forEach(([m, nom, c]) => { h += K.t(170, y, `${m} ${nom}`, 's') + rango(m, i => K.c(37 + (i % 20) * 14, y + 14 + Math.floor(i / 20) * 14, 5, c)).join(''); y += 20 + Math.ceil(m / 20) * 14 + 14; });
        return h + K.t(170, 164, `repartir en ${n} ${n === 1 ? 'bolsa' : 'bolsas'}`, 'ta');
      }
      const qa = Math.floor(p.a / n), qb = Math.floor(p.b / n), sa = p.a % n, sb = p.b % n;
      let h = rango(Math.ceil(f * n), i => { const x = 16 + (i % 6) * 52, y = 8 + Math.floor(i / 6) * 36; return K.r(x, y, 48, 31, 'fc', 7) + K.t(x + 15, y + 20, qa, 's ta') + K.t(x + 33, y + 20, qb, 's tg'); }).join('');
      if (f >= 1) h += K.t(170, 168, sa || sb ? `sobran ${sa} ${p.na} y ${sb} ${p.nb}` : 'no sobra nada', sa || sb ? 's tf' : 's to');
      return h;
    },
    aviso: (v, p) => (p.a % v.n || p.b % v.n ? `Con ${v.n} bolsas iguales sobran ${p.a % v.n} ${p.na} y ${p.b % v.n} ${p.nb}.` : 'No sobra nada, pero se pueden armar más bolsas.'),
    bien: (v, p) => `${v.n} bolsas, cada una con ${p.a / v.n} ${p.na} y ${p.b / v.n} ${p.nb}.`,
  });

  const grupos = p => [p.izq, p.med, p.der, [p.mcd]], metasV = p => grupos(p).flat();
  const juzgaV = (q, p) => { let i = 0; return grupos(p).flatMap(g => { const queda = [...g]; return g.map(() => { const k = queda.indexOf(q[i++]?.[0]); if (k < 0) return false; queda.splice(k, 1); return true; }); }); };
  const colu = (x, n) => rango(n, j => ({ x, y: 92 + (j - (n - 1) / 2) * 40, w: 36, h: 36 }));
  rotula('dv-venn-primos', {
    slots: p => [...colu(92, p.izq.length), ...colu(170, p.med.length), ...colu(248, p.der.length), { x: 214, y: 202, w: 56, h: 36 }],
    fichas: p => p.fichas, metas: metasV, juzga: juzgaV, texto: p => `en el centro ${p.med.join(' · ')}: el MCD es ${p.mcd}`, alto: () => 226,
    bien: p => `El centro guarda ${p.med.join(' · ')}: multiplicados dan ${p.mcd}.`,
    aviso(q, p) {
      const i = juzgaV(q, p).indexOf(false), a = p.izq.length, b = a + p.med.length, c = b + p.der.length;
      if (i < a) return `A la izquierda van los primos que solo le quedan al ${p.na}.`;
      if (i < b) return 'En el centro van solo los primos que tienen los dos, emparejados.';
      if (i < c) return `A la derecha van los primos que solo le quedan al ${p.nb}.`;
      return 'El MCD se obtiene multiplicando lo que quedó en el centro.';
    },
    fondo: (K, p, f) => K.c(126, 92, 76, 'fa') + K.c(214, 92, 76, 'fg') + K.t(38, 24, p.na, 'b ta') + K.t(302, 24, p.nb, 'b tg') + K.t(176, 207, 'MCD =', 'b', 'end')
      + K.f(f, K.t(38, 168, 'solo uno', 's tm') + K.t(170, 179, 'de los dos', 's to') + K.t(302, 168, 'solo uno', 's tm')),
  });

  // Los cuadrados más grandes posibles, uno tras otro, hasta llenar el rectángulo de A × B.
  const cuadros = (A, B) => { const out = []; let x = 0, y = 0, w = A, h = B, c = 0; while (w > 0 && h > 0) { const s = Math.min(w, h); out.push([x, y, s, c]); if (w >= h) { x += s; w -= s; if (w < s) c++; } else { y += s; h -= s; if (h < s) c++; } } return out; };
  rotula('dv-cuadrados-euclides', {
    slots: p => p.metas.map((_, i) => ({ x: 284, y: 174 + i * 44, w: 56, h: 38 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: () => 286, aviso: avisa, bien: p => p.ok,
    fondo(K, p, f) {
      const u = 280 / p.A, x0 = 36, y0 = 8;
      let h = K.r(x0, y0, p.A * u, p.B * u, 'fc', 0) + K.t(x0 - 8, y0 + p.B * u / 2 + 5, p.B, 's', 'end') + K.t(x0 + p.A * u / 2, y0 + p.B * u + 17, p.A, 's');
      const q = cuadros(p.A, p.B);
      h += q.slice(0, Math.ceil((f || 0) * q.length)).map(([x, y, s, c]) => K.r(x0 + x * u, y0 + y * u, s * u, s * u, ['fa', 'fg', 'ff', 'fo'][c % 4], 0) + K.t(x0 + (x + s / 2) * u, y0 + (y + s / 2) * u + 5, s, 's')).join('');
      return h + [`cuadrados de lado ${p.B} que caben`, 'ancho de la franja que sobra', 'lado del último cuadrado'].map((t, i) => K.t(246, 179 + i * 44, t, 's', 'end')).join('');
    },
  });

  const PAR = () => rango(6, i => ({ x: i % 2 ? 248 : 92, y: 28 + Math.floor(i / 2) * 52, w: 140, h: 42 }));
  toca('dv-primos-entre-si', {
    sitios: PAR, cara: (K, p, i) => K.t(PAR()[i].x, PAR()[i].y + 6, `${p.pares[i][0]} y ${p.pares[i][1]}`, 'b'), alto: () => 158,
    va: (p, i) => gcd(...p.pares[i]) === 1, dice: (p, i) => `${p.pares[i][0]} y ${p.pares[i][1]}`,
    no: (p, i) => { const [a, b] = p.pares[i]; return `El ${a} y el ${b} se pueden dividir los dos entre ${gcd(a, b)}.`; },
    falta: () => 'Falta otra pareja: busca si comparten algún divisor además del 1.', pie: 'Toca las parejas primas entre sí.',
  });

  XG.cuenta('dv-reparte-trozos', 74, (K, p, f) => {
    const u = 270 / Math.max(p.a, p.b);
    return [p.a, p.b].map((n, i) => { const y = 12 + i * 34; return K.t(44, y + 14, n, 's', 'end') + K.r(52, y, n * u, 20, i ? 'fg' : 'fa', 3) + rango(Math.floor((f || 0) * (n / p.s - 1) + 1e-6), j => K.l(52 + (j + 1) * p.s * u, y - 3, 52 + (j + 1) * p.s * u, y + 23, 'gr')).join(''); }).join('');
  });
  ariGuia('dv-reparte-trozos', 'rotula');

  tiros('dv-corta-cinta', {
    perilla: () => ({ et: 'Largo del trozo (cm)', min: 0, max: 20, cara: v => v, lee: v => `${v} cm` }), meta: t => t.r, alto: 154, ms: 1700,
    dib(t, v, K, p, f) {
      const u = 292 / Math.max(t.a, t.b);
      let h = '';
      [t.a, t.b].forEach((n, i) => {
        const y = 30 + i * 54;
        h += K.t(24, y - 8, `cinta de ${n} cm`, 's', 'start') + K.r(24, y, n * u, 24, i ? 'fg' : 'fa', 3);
        if (!v || !f) return;
        const van = Math.floor(f * Math.floor(n / v) + 1e-6);
        h += rango(van, j => K.l(24 + (j + 1) * v * u, y - 3, 24 + (j + 1) * v * u, y + 27, 'gr')).join('');
        if (f >= 1 && n % v) h += K.r(24 + (n - n % v) * u, y, (n % v) * u, 24, 'ff', 2);
      });
      if (f >= 1 && v) h += K.t(170, 144, t.a % v || t.b % v ? `sobran ${t.a % v} y ${t.b % v} cm` : 'no sobra nada', t.a % v || t.b % v ? 's tf' : 's to');
      return h;
    },
    falla: (t, v) => (!v ? 'Cada trozo tiene que medir algo.' : t.a % v || t.b % v ? `Con trozos de ${v} cm sobran ${t.a % v} y ${t.b % v} cm.` : `Con ${v} cm no sobra nada, pero hay un trozo más largo.`),
    cuenta: t => `$${t.c}$`, pie: 'Estira hasta el largo y suelta: las cintas se cortan.',
  });

  // ------------------------------------------------------------------------------------------------ 5 · mínimo común múltiplo
  const OCHO = () => malla(8, 4, 58, 50, 72, 40);
  toca('dv-multiplos-comunes', {
    sitios: OCHO, cara: (K, p, i) => K.t(OCHO()[i].x, OCHO()[i].y + 6, p.nums[i], 'b'), alto: () => 132,
    fondo: (K, p) => K.t(170, 20, `múltiplos de ${p.a} y también de ${p.b}`, 'ta'),
    va: (p, i) => p.nums[i] % p.a === 0 && p.nums[i] % p.b === 0, dice: (p, i) => p.nums[i],
    no: (p, i) => { const n = p.nums[i], d = n % p.a ? p.a : p.b; return `El ${n} entre ${d} deja ${n % d}: no está en las dos listas.`; },
    falta: () => 'Falta otro número que está en las dos listas.', pie: 'Toca los múltiplos comunes.',
  });

  const ruedas = p => { const k = Math.min(60 / Math.max(p.a, p.b), 132 / (p.a + p.b)), r1 = p.a * k, r2 = p.b * k, x1 = 170 - r1 - r2 - 5 + r1; return { r1, r2, x1, x2: x1 + r1 + r2 + 10 }; };
  const vueltas = p => mcm(p.a, p.b) / p.a;
  figura('dv-engranajes', {
    ini: () => ({ n: 1 }), manijas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, et: 'vueltas de la rueda pequeña' }],
    ok: (v, p) => v.n === vueltas(p), sol: p => ({ n: vueltas(p) }), texto: p => `${vueltas(p)} vueltas de la pequeña`, alto: () => 264, ms: 2200, pie: 'Mueve las vueltas. Al comprobar giran.',
    dib(v, K, p, f) {
      const n = R(v.n), { r1, r2, x1, x2 } = ruedas(p), y = 100;
      const rueda = (x, r, dientes, giro, cls) => K.c(x, y, r, cls) + rango(dientes, i => { const g = giro + i * 360 / dientes; return K.l(...K.at(x, y, r, g), ...K.at(x, y, r + 5, g), 'gr'); }).join('') + K.l(x, y, ...K.at(x, y, r - 4, 90 + giro), 'lf gr') + K.c(...K.at(x, y, r - 7, 90 + giro), 5, 'fF') + K.c(x, y, 4, 'fk');
      let h = K.t(170, 16, `vueltas de la pequeña: ${n}`, 's') + K.l(x1, y - r1 - 16, x1, y - r1 - 8, 'lg gr') + K.l(x2, y - r2 - 16, x2, y - r2 - 8, 'lg gr');
      const g = f * n * 360;
      h += rueda(x1, r1, p.a, -g, 'fa') + rueda(x2, r2, p.b, g * p.a / p.b, 'fg') + K.t(x1, 184, `${p.a} dientes`, 's ta') + K.t(x2, 184, `${p.b} dientes`, 's tg');
      if (f >= 1) { const ok = n * p.a % p.b === 0; h += K.t(170, 202, ok ? 'las dos marcas vuelven arriba' : 'la marca grande quedó corrida', ok ? 's to' : 's tf'); }
      return h;
    },
    aviso: (v, p) => (v.n * p.a % p.b ? `Con ${v.n} vueltas pasan ${v.n * p.a} dientes: la grande no completa vueltas enteras.` : 'Las marcas coinciden, pero ya habían coincidido antes.'),
    bien: (v, p) => `Pasan ${v.n * p.a} dientes: ${v.n} vueltas de la pequeña y ${v.n * p.a / p.b} de la grande.`,
  });

  figura('dv-balanza-mcm', {
    ini: p => ({ m: p.paso }), manijas: p => [{ k: 'm', min: p.paso, max: p.max, paso: p.paso, et: 'el MCM' }],
    ok: (v, p) => p.g * v.m === p.a * p.b, sol: p => ({ m: p.a * p.b / p.g }), texto: p => `MCM = ${p.a * p.b / p.g}`, alto: () => 222, ms: 1200, pie: 'Mueve el MCM.',
    dib(v, K, p, f) {
      const m = R(v.m), I = p.a * p.b, D = p.g * m, t = f * Math.max(-1, Math.min(1, (I - D) / I * 2)) * 16, yl = 62 + t, yr = 62 - t;
      const plato = (x, y, s, cls) => K.l(x, y, x, y + 14, 'lm') + K.r(x - 56, y + 14, 112, 38, cls, 8) + K.t(x, y + 39, s, 'b');
      let h = K.t(170, 18, `MCD = ${p.g}`, 'ta') + K.p([[154, 132], [186, 132], [170, 68]], 'fc') + K.l(78, yl, 262, yr, 'la gr') + K.c(170, 62, 5, 'fA') + plato(78, yl, `${p.a} × ${p.b}`, 'fa') + plato(262, yr, `${p.g} × ${m}`, 'fg');
      if (f >= 1) h += K.t(78, 148, I, 'ta') + K.t(262, 148, D, I === D ? 'to' : 'tf');
      return h;
    },
    aviso: (v, p) => `${p.g} × ${v.m} = ${p.g * v.m} y ${p.a} × ${p.b} = ${p.a * p.b}: la balanza no queda pareja.`,
    bien: (v, p) => `Quedan iguales: ${p.a} × ${p.b} = ${p.g} × ${v.m}.`,
  });

  const CAL = d => [50 + ((d - 1) % 6) * 48, 40 + Math.floor((d - 1) / 6) * 34];
  figura('dv-calendario', {
    ini: () => ({ d: 1 }),
    manijas: p => [{ k: 'd', min: 1, max: p.max, paso: 1, en: v => CAL(R(v.d)), rot: v => String(R(v.d)),
      de: (x, y) => { const c = Math.max(0, Math.min(5, R((x - 50) / 48))), f = Math.max(0, Math.min(Math.ceil(p.max / 6) - 1, R((y - 40) / 34))); return Math.min(p.max, f * 6 + c + 1); } }],
    ok: (v, p) => v.d === mcm(p.a, p.b), sol: p => ({ d: mcm(p.a, p.b) }), texto: p => `el día ${mcm(p.a, p.b)}`, alto: () => 234, ms: 1800, pie: 'Arrastra la marca hasta el día.',
    dib(v, K, p, f) {
      const d = R(v.d);
      let h = K.t(170, 16, 'día 0: hoy se hicieron las dos', 's tm');
      h += rango(p.max, i => {
        const k = i + 1, [x, y] = CAL(k), visto = f > 0 && k <= f * p.max, a = k % p.a === 0, b = k % p.b === 0;
        return K.r(x - 21, y - 14, 42, 28, visto && a && b ? 'fo' : 'fc', 6) + K.t(x, y + 5, k, 's') + (visto && a ? K.c(x - 14, y - 7, 4, 'fG') : '') + (visto && b ? K.c(x + 14, y - 7, 4, 'fA') : '');
      }).join('');
      const [x, y] = CAL(d);
      h += K.r(x - 23, y - 16, 46, 32, 'fn', 8);
      return h + K.f(f, K.c(18, 220, 4, 'fG') + K.t(28, 224, p.na, 's tg', 'start') + K.c(182, 220, 4, 'fA') + K.t(192, 224, p.nb, 's ta', 'start'));
    },
    aviso: (v, p) => (v.d % p.a || v.d % p.b ? `El día ${v.d} no coinciden: no toca ${v.d % p.a ? p.na : p.nb}.` : `El día ${v.d} coinciden, pero ya habían coincidido antes.`),
    bien: (v, p) => `El día ${v.d} vuelven a tocar las dos tareas.`,
  });

  const LX = s => 34 + s * 7.2;
  tiros('dv-luces-juntas', {
    perilla: () => ({ et: 'Segundo', min: 0, max: 40, cara: v => v, lee: v => `segundo ${v}` }), meta: t => t.r, alto: 154, ms: 1900,
    dib(t, v, K, p, f) {
      const hasta = (v || 0) * f;
      let h = '';
      [t.a, t.b].forEach((n, i) => {
        const y = 44 + i * 52;
        h += K.t(34, y - 18, `cada ${n} segundos`, 's', 'start') + K.l(LX(0), y, LX(40), y, 'lm') + K.c(LX(0), y, 6, i ? 'fG' : 'fA');
        h += rango(Math.floor(hasta / n + 1e-6), j => K.c(LX((j + 1) * n), y, 6, i ? 'fG' : 'fA')).join('');
      });
      h += rango(5, i => K.t(LX(i * 10), 124, i * 10, 's tm')).join('');
      if (f >= 1 && v) { const si = v % t.a === 0 && v % t.b === 0; h += K.l(LX(v), 34, LX(v), 108, si ? 'lo gr d' : 'lf gr d') + K.t(170, 146, si ? `en el ${v} encienden las dos` : `en el ${v} no encienden las dos`, si ? 's to' : 's tf'); }
      return h;
    },
    falla: (t, v) => (!v ? 'En el segundo 0 salen juntas: busca la próxima vez.' : v % t.a || v % t.b ? `En el segundo ${v} no encienden las dos.` : 'Ahí coinciden, pero ya habían coincidido antes.'),
    cuenta: t => `$${t.c}$`, pie: 'Estira hasta el segundo y suelta: las luces corren.',
  });
}
