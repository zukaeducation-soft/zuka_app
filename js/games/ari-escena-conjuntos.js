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
    manijas: p => [{ k: 'k', min: 0, max: Math.min(p.a, p.b), paso: 1, et: p.dos || 'hacen las dos cosas' }],
    ok: (v, p) => p.a + p.b - v.k + p.n === p.T, sol: p => ({ k: p.a + p.b + p.n - p.T }),
    texto: p => { const k = p.a + p.b + p.n - p.T; return `$${p.a} + ${p.b} - ${k} + ${p.n} = ${p.T}$: ${k} ${p.dos || 'hacen las dos'}`; },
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
