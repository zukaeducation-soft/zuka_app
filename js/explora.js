// Explora: la explicación interactiva que ocupa el lugar del video (spec 2026-11-23-explora-leccion-interactiva).
// El estudiante construye la idea paso a paso: una frase, una escena que se arrastra y una meta. Al cumplirla se revela
// la idea, que entra al «andamio» (lo que lleva construido). Sin vidas, sin reloj y sin «Comprobar».
//
//   EXPLORA['<id de lección>'] = { caps: ['Capítulo', …], pasos: [{ cap, tipo, texto, idea, …parámetros }] }
//   XP[tipo]  = { ini(p) → estado, ok(estado, p), sol(p) → estado cumplido, lee(estado, p) → renglón en TeX }   (puro)
//   XPD[tipo] = (escena, p, estado, api) → dibuja y escucha el dedo; api.set(estado), api.nota(texto), api.memo
// Va después de ui.js y antes de player.js (makePlayer llama a exploraPlayer).

const EXPLORA = {};
const EXPLORA_VOZ = 'https://zuka-voz-lecciones.b-cdn.net/';   // Bunny Storage (tools/subir-voz.js): <base><lección>/<lista de js/explora-voces.js>
const XP_VOZ_PLAZO = 6000;   // si una frase no empieza a sonar en este tiempo, la explicación sigue con el tiempo de lectura

// De dónde sale la voz de una lección, en orden: lo publicado en Bunny y, si no responde, la copia propia. Sin narración
// publicada no se pide nada. En localhost manda la carpeta local: así se oye lo nuevo antes de subirlo.
function xpVozFuentes(id, host) {
  const f = typeof EXPLORA_VOCES !== 'undefined' && EXPLORA_VOCES[id];
  const propia = ['media/voz/' + id + '/', 'voz.json'];
  const bunny = f ? [[EXPLORA_VOZ + id + '/', f]] : [];
  return /^(localhost|127\.0\.0\.1)$/.test(host) ? [propia, ...bunny] : f ? [...bunny, propia] : [];
}
// Pide algo con un plazo (los navegadores viejos, sin plazo).
const xpPide = (url, ms) => fetch(url, AbortSignal.timeout ? { signal: AbortSignal.timeout(ms) } : {});
const XP = {};

const xpPar = n => (n < 0 ? `(${n})` : `${n}`);            // en TeX: un negativo va entre paréntesis
const xpMenos = n => String(n).replace('-', '−');           // en pantalla: menos tipográfico
const xpSigno = n => (n > 0 ? '+' : '') + xpMenos(n);
// Los sonidos de los ejercicios de una lección con explicación (los juegos los reciben como api.sfx): los mismos de la escena.
const XP_SFX = { tap: () => XS.pop(), ok: () => XS.idea(), bad: () => XS.nope(), win: () => XS.idea() };
const xpPasos = n => `${n} ${n === 1 ? 'paso' : 'pasos'}`;

XP.apuesta = {
  ini: () => ({ pick: null }),
  ok: s => s.pick != null,
  sol: p => ({ pick: p.opciones[0] }),
  lee: () => '',
};

// Ficha en la recta. modo: 'llegar' (a meta), 'espejo' (el reflejo cae en meta), 'distancia' (desde `ancla`),
// 'salto' (sale de `desde`; con `resta` la cuenta es desde − resta) y 'dos' (tocar los lugares a `dist` de `ancla`).
XP.recta = {
  ini: p => (p.modo === 'dos' ? { sel: [] } : { v: p.desde }),
  ok(s, p) {
    if (p.modo === 'dos') return s.sel.length === p.metas.length && p.metas.every(m => s.sel.includes(m));
    return (p.modo === 'espejo' ? -s.v : s.v) === p.meta;
  },
  sol: p => (p.modo === 'dos' ? { sel: [...p.metas] } : { v: p.modo === 'espejo' ? -p.meta : p.meta }),
  lee(s, p) {
    if (p.modo === 'dos') return s.sel.length ? s.sel.map(m => `$|{${m}} - ${xpPar(p.ancla)}| = ${Math.abs(m - p.ancla)}$`).join(' · ') : '';
    if (p.modo === 'espejo') return `$-(${s.v}) = ${-s.v}$`;
    if (p.modo === 'distancia') return `$|{${s.v}} - ${xpPar(p.ancla)}| = ${Math.abs(s.v - p.ancla)}$`;
    if (p.modo === 'salto') {
      if (p.resta != null) return `$${p.desde} - ${xpPar(p.resta)} = ${s.v === p.meta ? s.v : '\\,?'}$`;
      const d = s.v - p.desde;
      return d ? `$${p.desde} + ${xpPar(d)} = ${s.v}$` : `$${p.desde}$`;
    }
    return `$${s.v}$`;
  },
  // La frase con que la escena responde a cada movimiento (todas las `dice` son puras).
  dice(s, p) {
    if (p.modo === 'dos') {
      const m = s.sel.at(-1);
      if (m == null) return `Cuenta ${xpPasos(p.dist)} desde el ${xpMenos(p.ancla)}, hacia un lado.`;
      const d = Math.abs(m - p.ancla);
      if (d !== p.dist) return `El ${xpMenos(m)} está a ${xpPasos(d)} del ${xpMenos(p.ancla)}, no a ${p.dist}.`;
      return `El ${xpMenos(m)} está a ${xpPasos(d)}: sirve.${XP.recta.ok(s, p) ? '' : ' Falta el del otro lado.'}`;
    }
    const v = s.v;
    if (p.modo === 'espejo') {
      return v === 0 ? 'En el 0 la ficha y su reflejo se juntan: el opuesto de 0 es 0.'
        : `Tu ficha está a ${xpPasos(Math.abs(v))} del 0. Su reflejo también, al otro lado.`;
    }
    if (p.modo === 'distancia') {
      const d = Math.abs(v - p.ancla), lo = Math.min(v, p.ancla), hi = Math.max(v, p.ancla);
      if (!d) return 'Sin moverse, la distancia es 0.';
      return `De ${xpMenos(p.ancla)} a ${xpMenos(v)} hay ${xpPasos(d)}.${lo < 0 && hi > 0 ? ` Son ${-lo} hasta el 0 y ${hi} más.` : ''}`;
    }
    if (p.modo === 'salto') {
      const d = v - p.desde, n = p.resta != null ? -p.resta : p.suma;
      if (!d) return 'La ficha aún no se mueve.';
      if (n == null) return `Te moviste ${xpPasos(Math.abs(d))} a la ${d > 0 ? 'derecha' : 'izquierda'}.`;
      if (Math.sign(d) !== Math.sign(n)) {
        return p.resta != null ? `Así estarías sumando ${xpMenos(p.resta)}. Restar va al otro lado.` : `Sumar ${xpMenos(n)} va hacia la ${n > 0 ? 'derecha' : 'izquierda'}.`;
      }
      if (Math.abs(d) < Math.abs(n)) return `Llevas ${Math.abs(d)} de ${xpPasos(Math.abs(n))}.`;
      return Math.abs(d) > Math.abs(n) ? `Te pasaste: eran ${xpPasos(Math.abs(n))}.` : 'Justo ahí.';
    }
    return v === 0 ? 'El 0 no es positivo ni negativo: es la frontera.'
      : `Estás en ${xpMenos(v)}: a la ${v > 0 ? 'derecha del 0, es positivo' : 'izquierda del 0, es negativo'}.`;
  },
};

// Cadena de b saltos iguales de tamaño a que sale del 0; se arrastra la punta. Con b negativo la cadena se voltea.
XP.saltos = {
  ini: p => ({ b: p.desde ?? 1 }),
  ok: (s, p) => p.a * s.b === p.meta,
  sol: p => ({ b: p.meta / p.a }),
  lee: (s, p) => `$${xpPar(p.a)} \\cdot ${xpPar(s.b)} = ${p.a * s.b}$`,
  dice(s, p) {
    const n = Math.abs(s.b), t = `${n} ${n === 1 ? 'salto' : 'saltos'}`;
    if (!s.b) return 'Cero saltos: te quedas en el 0.';
    return s.b > 0 ? `${t} de ${xpMenos(p.a)}: vas por ${xpMenos(p.a * s.b)}.` : `Cruzaste el 0 y la cadena se volteó: ${t} al revés, ${xpMenos(p.a * s.b)}.`;
  },
  // Veces que corresponden a la posición x de la punta, sin salirse de la recta.
  veces(x, p) {
    let b = Math.round(x / p.a);
    while (p.a * b > p.max || p.a * b < p.min) b -= Math.sign(b);
    return b || 0;
  },
};

// Factores que se tocan para cambiarles el signo; hay que usar `menos` signos menos.
XP.signos = {
  ini: p => ({ neg: p.factores.map(() => false) }),
  valor: (s, p) => p.factores.reduce((t, f, i) => t * (s.neg[i] ? -f : f), 1),
  ok: (s, p) => s.neg.filter(Boolean).length === p.menos,
  sol: p => ({ neg: p.factores.map((_, i) => i < p.menos) }),
  lee: (s, p) => `$${p.factores.map((f, i) => `(${s.neg[i] ? -f : f})`).join('')} = ${XP.signos.valor(s, p)}$`,
  dice(s) {
    const n = s.neg.filter(Boolean).length;
    if (!n) return 'Sin signos menos nadie da la vuelta: positivo.';
    return n % 2 ? `${n === 1 ? 'Una vuelta' : `${n} vueltas`}: quedas mirando al lado negativo.` : `${n} vueltas: vuelves a mirar al lado positivo.`;
  },
};

// Predice y mira: se elige qué va a pasar y la escena (`escena`: 'recta' o 'saltos', con parámetros `en`) se anima sola
// de `de` a `a`. No se califica: acertar o no cambia la frase (`porque` explica al que no acertó).
XP.predice = {
  ini: () => ({ pick: null, visto: false }),
  ok: s => s.visto,
  sol: p => ({ pick: p.bien, visto: true }),
  lee: (s, p) => (s.visto ? p.cuenta : ''),
  dice(s, p) {
    if (s.pick == null) return 'Elige, y la escena te muestra qué pasa.';
    if (!s.visto) return 'Mira…';
    return s.pick === p.bien ? 'Lo viste venir.' : p.porque;
  },
};

// Explicación: la escena (`escena` con parámetros `en`) muestra la idea sola, por momentos { dice, de, a, cuenta };
// corre sola, sin toques: el estudiante solo mira y lee (interviene después, en la práctica y en el problema).
// Se cumple al terminar el último momento.
XP.muestra = {
  // Tiempo de lectura tras la animación de un momento: 0.8 s más 0.215 s por palabra.
  pausa: m => 800 + 215 * m.dice.split(/\s+/).length,
  ini: () => ({ n: 0, fin: false }),
  ok: (s, p) => s.fin && s.n >= p.momentos.length,
  sol: p => ({ n: p.momentos.length, fin: true }),
  lee: (s, p) => p.momentos[Math.max(0, s.n - 1)].cuenta || '',
  dice: (s, p) => p.momentos[Math.max(0, s.n - 1)].dice,
};

// Jerarquía: la expresión son fichas (números y operadores separados por espacios) y se toca la operación que sigue.
const XP_CAPA = { paren: 'Antes va lo que está dentro del paréntesis.', pot: 'Antes va la potencia.',
  mul: 'Antes van × y ÷, de izquierda a derecha.', sum: 'Sumas y restas van de izquierda a derecha.' };
XP.capas = {
  ini: p => ({ toks: p.expr.split(' ').map(t => (/^-?\d+$/.test(t) ? +t : t)), fallos: 0 }),
  ok: s => s.toks.length === 1,
  // Índice del operador que toca: dentro del paréntesis más interno, ^ primero, luego × ÷, luego + −.
  sigue(toks) {
    const hi = toks.indexOf(')'), lo = hi < 0 ? -1 : toks.lastIndexOf('(', hi);
    const a = lo + 1, b = hi < 0 ? toks.length : hi;
    for (const ops of ['^', '*/', '+-']) {
      for (let i = a; i < b; i++) if (typeof toks[i] === 'string' && ops.includes(toks[i])) return i;
    }
    return -1;
  },
  capa(toks, i) { return toks.includes(')') ? 'paren' : toks[i] === '^' ? 'pot' : '*/'.includes(toks[i]) ? 'mul' : 'sum'; },
  aplica(s, i) {
    const t = [...s.toks], a = t[i - 1], b = t[i + 1];
    const r = { '+': a + b, '-': a - b, '*': a * b, '/': a / b, '^': a ** b }[t[i]];
    t.splice(i - 1, 3, r);
    if (t[i - 2] === '(' && t[i] === ')') t.splice(i - 2, 3, r);   // un paréntesis con un solo número ya no hace falta
    return { toks: t, fallos: s.fallos };
  },
  toca(s, i) {
    const n = XP.capas.sigue(s.toks);
    return i === n ? XP.capas.aplica(s, i) : { ...s, fallos: s.fallos + 1, fallo: XP.capas.capa(s.toks, n) };
  },
  sol(p) { let s = XP.capas.ini(p); while (!XP.capas.ok(s)) s = XP.capas.aplica(s, XP.capas.sigue(s.toks)); return s; },
  lee: () => '',
  // Con «Comprobar» (p.revisa) se elige la operación que sigue, `sel`, y aquí se mira: la que toca se hace; la otra dice por qué no.
  comprueba(s) {
    const n = XP.capas.sigue(s.toks);
    if (s.sel == null) return { nota: 'Toca primero la operación que harías ahora.', gratis: true };
    return s.sel === n ? { s: XP.capas.aplica(s, n), bien: 'Esa era la que seguía. ¿Cuál va ahora?' } : { nota: XP_CAPA[XP.capas.capa(s.toks, n)] };
  },
  dice(s) {
    const n = s.toks.filter(t => typeof t === 'string' && '+-*/^'.includes(t)).length;
    return n ? `${n === 1 ? 'Queda una operación' : `Quedan ${n} operaciones`}.` : 'Quedó un solo número: ese es el resultado.';
  },
};

// Fichas a casillas: cada fila { tex, r } recibe la ficha r.
XP.casillas = {
  ini: p => ({ puesto: p.filas.map(() => null) }),
  ok: (s, p) => p.filas.every((f, i) => s.puesto[i] === f.r),
  sol: p => ({ puesto: p.filas.map(f => f.r) }),
  lee: () => '',
};

XP.cierre = { ini: () => ({}), ok: () => true, sol: () => ({}), lee: () => '' };

// Conjunto: fichas (`items`, pueden repetirse) que se arrastran dentro o fuera de una membrana llamada `nombre`. Fichas con
// la misma etiqueta son el mismo elemento: si ya hay una adentro, la otra se funde con ella. Se cumple cuando adentro
// están exactamente los elementos de `meta`. Con `cardinal`, el renglón muestra también n(·).
const xpEl = x => (/^[A-Za-z0-9]$/.test(x) ? x : `\\text{${x}}`);
XP.conjunto = {
  ini: () => ({ en: [], ult: null }),
  elems: (s, p) => [...new Set(s.en.map(k => p.items[k]))],
  ok(s, p) { const c = XP.conjunto.elems(s, p); return c.length === p.meta.length && p.meta.every(x => c.includes(x)); },
  sol: p => ({ en: p.items.map((x, k) => (p.meta.includes(x) ? k : -1)).filter(k => k >= 0), ult: null }),
  lee(s, p) {
    const c = XP.conjunto.elems(s, p);
    return `$${p.nombre} = \\{${c.length ? c.map(xpEl).join(', ') : '\\,'}\\}$` + (p.cardinal ? ` $\\quad n(${p.nombre}) = ${c.length}$` : '');
  },
  dice(s, p) {
    const u = s.ult, N = p.nombre;
    if (!u) return 'Arrastra adentro lo que cumple la regla. Toca un elemento para sacarlo.';
    if (u.que === 'dup') return `${u.lab} ya estaba adentro: en un conjunto nada se repite.`;
    if (u.que === 'out') return `${u.lab} salió del conjunto: ahora ${u.lab} ∉ ${N}.`;
    if (p.revisa) return `Ahora ${u.lab} ∈ ${N}. ¿Cumple la regla?`;
    return p.meta.includes(u.lab) ? `${u.lab} cumple la regla: ${u.lab} ∈ ${N}.` : `${u.lab} no cumple la regla: no va en ${N}.`;
  },
};

// Lo que se dice al tocar «Comprobar» y no estar bien (pasos con `revisa`, Aritmética; spec 2026-12-30-aritmetica-mover-y-comprobar):
// primero la escena (p.ayuda) y, si ya está, la respuesta elegida (p.no[k]). Nunca trae la respuesta.
function xpFalla(s, p) {
  const ayuda = p.ayuda || p.pista || 'Mira otra vez lo que pide el enunciado y compáralo con la escena.';
  if (p.tipo === 'simula') {
    if (!p.cumple(s.v)) return ayuda;
    if (s.pred == null) return 'La escena ya está. Ahora elige tu respuesta.';
    return p.no?.[s.pred] || ayuda;
  }
  if (p.tipo === 'conjunto') {
    const de = XP.conjunto.elems(s, p), sobra = de.find(x => !p.meta.includes(x));
    return `${sobra != null ? `${sobra} no cumple la regla.` : de.length ? 'Lo que pusiste cumple la regla, pero falta alguien.' : 'El conjunto está vacío.'} ${ayuda}`;
  }
  if (p.tipo === 'casillas' && s.puesto.includes(null)) return `Quedan casillas vacías. ${ayuda}`;
  return ayuda;
}

// ------------------------------------------------------------------------------------------------------------------
// Dibujo. Nada de lo que sigue corre al cargar el archivo (las pruebas lo cargan sin navegador).

const xpStill = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const xpTick = () => { try { if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(6); } catch (e) { /* sin vibración */ } };

// Sonidos de la explicación: todos sintetizados (sin archivos) y suaves; se apagan con el sonido de la app (S.sfx).
const XS = (() => {
  let ac = null, bus = null, last = 0, lastPop = 0, lenta = false;
  const cache = new Map();
  const on = () => typeof S === 'undefined' || S.sfx !== false;
  const ctx = () => {
    if (!on() || typeof window === 'undefined') return null;
    try {
      ac ||= new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state !== 'running') { ac.resume?.().catch?.(() => {}); if (ac.state !== 'running') return null; }
      if (!bus) { bus = ac.createGain(); bus.gain.value = 0.7; bus.connect(ac.destination); }
      return ac;
    } catch (e) { return null; }
  };
  // Nota con ataque corto, caída suave y, si se pide, un deslizamiento de tono (to).
  const tone = (f, d, { type = 'sine', t0 = 0, g = 0.05, to = 0 } = {}) => {
    const a = ctx(); if (!a) return;
    const o = a.createOscillator(), v = a.createGain(), st = a.currentTime + t0;
    o.type = type; o.frequency.setValueAtTime(f, st);
    if (to) o.frequency.exponentialRampToValueAtTime(to, st + d);
    v.gain.setValueAtTime(0.0001, st); v.gain.exponentialRampToValueAtTime(g, st + 0.012);
    v.gain.exponentialRampToValueAtTime(0.0001, st + d);
    o.connect(v).connect(bus); o.start(st); o.stop(st + d + 0.02);
  };
  // Soplo de aire filtrado: el paso de una pantalla a otra.
  const soplo = (d, f0, f1, g = 0.035) => {
    const a = ctx(); if (!a) return;
    const n = Math.floor(a.sampleRate * d), buf = a.createBuffer(1, n, a.sampleRate), ch = buf.getChannelData(0);
    for (let k = 0; k < n; k++) ch[k] = Math.random() * 2 - 1;
    const src = a.createBufferSource(), bp = a.createBiquadFilter(), v = a.createGain(), st = a.currentTime;
    src.buffer = buf; bp.type = 'bandpass'; bp.Q.value = 1.2;
    bp.frequency.setValueAtTime(f0, st); bp.frequency.exponentialRampToValueAtTime(f1, st + d);
    v.gain.setValueAtTime(0.0001, st); v.gain.exponentialRampToValueAtTime(g, st + d * 0.35); v.gain.exponentialRampToValueAtTime(0.0001, st + d);
    src.connect(bp).connect(v).connect(bus); src.start(st);
  };
  return {
    // Cada marca de la recta que se cruza: más aguda a la derecha, más grave a la izquierda.
    tick(v) { const t = Date.now(); if (t - last < 38) return; last = t; tone(620 * 2 ** (v / 30), 0.045, { type: 'triangle', g: 0.03 }); },
    hop(k) { tone(500 + 45 * k, 0.11, { type: 'triangle', g: 0.035, to: 760 + 45 * k }); },
    flip() { tone(300, 0.14, { type: 'square', g: 0.018, to: 150 }); tone(560, 0.18, { t0: 0.07, g: 0.04, to: 880 }); },
    merge() { tone(392, 0.09, { g: 0.04 }); tone(523, 0.1, { t0: 0.05, g: 0.04 }); tone(784, 0.18, { t0: 0.1, g: 0.035 }); },
    pop() { const t = Date.now(); if (t - lastPop < 45) return; lastPop = t; tone(660, 0.07, { type: 'triangle', g: 0.04, to: 990 }); },
    nope() { tone(220, 0.16, { type: 'triangle', g: 0.04, to: 165 }); },
    page() { tone(523, 0.12, { g: 0.025 }); tone(784, 0.16, { t0: 0.06, g: 0.02 }); },
    whoosh(dir = 1) { soplo(0.32, dir > 0 ? 500 : 1800, dir > 0 ? 1800 : 500); },
    idea() { [523, 659, 784, 1046].forEach((f, k) => tone(f, 0.32, { t0: k * 0.07, g: 0.04 })); },
    // Voz: baja y decodifica (una vez) el audio de una frase. Devuelve una promesa del búfer o null si no hay audio.
    carga(url) {
      const a = ctx(); if (!a) return null;
      if (!cache.has(url)) cache.set(url, xpPide(url, 20000).then(r => (r.ok ? r.arrayBuffer() : Promise.reject(r.status))).then(b => a.decodeAudioData(b)).catch(() => { cache.delete(url); return null; }));
      return cache.get(url);
    },
    // Dice una frase (la promesa de su audio) y llama a fin(true) al terminar, o a fin(false) si no se pudo o no empezó a tiempo. Devuelve cómo callarla, o null sin audio.
    voz(p, fin) {
      if (!p) return null;
      let parar = false, src = null;
      // Con mala red no se espera lo mismo en cada frase: tras un fallo el plazo se acorta hasta que una vuelva a sonar.
      let plazo = setTimeout(() => { parar = true; lenta = true; fin(false); }, lenta ? 1500 : XP_VOZ_PLAZO);
      p.then(buf => {
        if (parar) return;
        clearTimeout(plazo);
        if (!buf || !ac || ac.state !== 'running') return fin(false);
        src = ac.createBufferSource(); src.buffer = buf;
        const g = ac.createGain(); g.gain.value = 1.35;
        src.connect(g).connect(bus);
        lenta = false;
        src.onended = () => { if (!parar) { parar = true; clearTimeout(plazo); fin(true); } };
        src.start();
        if (typeof usoVivo === 'function') usoVivo(buf.duration);   // oír la explicación cuenta como estudio
        // Si el sistema detiene el sonido (una llamada), la explicación no se queda esperando el final.
        plazo = setTimeout(() => { if (parar) return; parar = true; try { src.stop(); } catch (e) { /* ya paró */ } fin(false); }, buf.duration * 1000 + 2500);
      });
      return () => { parar = true; clearTimeout(plazo); try { src?.stop(); } catch (e) { /* ya paró */ } };
    },
  };
})();

// Texto que entra palabra a palabra (las fórmulas $…$ y las **negritas** entran enteras).
function xpPalabras(txt, paso = 45) {
  const s = String(txt), w = [];
  for (const m of s.matchAll(/[^\s$*]*\$[^$]+\$[^\s$]*|[^\s$*]*\*\*[^*]+\*\*[^\s*$]*|\S+/g)) {   // «130 %», «3 500» y lo que lleve espacio duro no se parten
    if (w.length && (s[m.index - 1] === '\u00a0' || (/\d$/.test(w[w.length - 1]) && /^(%|\d{3}(?!\d))/.test(m[0])))) w[w.length - 1] += '\u00a0' + m[0]; else w.push(m[0]);
  }
  let n = 0;   // las negritas se numeran 0, 1, 2… (k1, k2): con paleta de lección cada una lleva su tinta (css/explora.css .lx)
  return w.map((t, k) => `<span class="xp-w${t.includes('**') && n++ % 3 ? ` k${(n - 1) % 3}` : ''}" style="--w:${k}; --dw:${paso}ms">${tex(t)}</span>`).join(' ');
}

// Resorte: lleva un valor de `from` a `to` llamando a `on` en cada cuadro. Devuelve cómo detenerlo.
function xpSpring(from, to, on) {
  if (xpStill() || from === to) { on(to); return () => {}; }
  let x = from, v = 0, last = performance.now(), id = 0;
  const f = t => {
    const dt = Math.min(0.032, (t - last) / 1000); last = t;
    v += (-260 * (x - to) - 22 * v) * dt; x += v * dt;
    if (Math.abs(x - to) < 0.004 && Math.abs(v) < 0.04) return on(to);
    on(x); id = requestAnimationFrame(f);
  };
  id = requestAnimationFrame(f);
  return () => cancelAnimationFrame(id);
}

// Recorrido con tiempo fijo y arranque y frenada suaves (para lo que la escena muestra sola).
function xpTween(from, to, ms, on, done) {
  if (xpStill()) { on(to); done(); return () => {}; }
  let t0 = 0, id = requestAnimationFrame(function f(t) {
    t0 ||= t;
    const k = Math.min(1, (t - t0) / ms), e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
    on(from + (to - from) * e);
    if (k < 1) id = requestAnimationFrame(f); else done();
  });
  return () => cancelAnimationFrame(id);
}

// Destello al ganar una idea: chispas que salen del centro de la escena.
function xpChispas(stage) {
  if (xpStill()) return;
  const r = stage.getBoundingClientRect(), host = stage.closest('.explora');
  if (!host) return;
  const h = host.getBoundingClientRect();
  for (let k = 0; k < 10; k++) {
    const d = document.createElement('i'), ang = (k / 10) * 2 * Math.PI + 0.3, far = 46 + 26 * (k % 3);
    d.className = 'xp-chispa';
    d.style.left = (r.left - h.left + r.width / 2) / zk() + 'px'; d.style.top = (r.top - h.top + r.height / 2) / zk() + 'px';
    host.appendChild(d);
    d.animate([{ transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
      { transform: `translate(calc(-50% + ${Math.cos(ang) * far}px), calc(-50% + ${Math.sin(ang) * far}px)) scale(.2)`, opacity: 0 }],
    { duration: 620, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = () => d.remove();
  }
}

const XP_W = 340, XP_H = 156, XP_PAD = 24, XP_Y = 108;
function xpAxis(stage, p, cada = 1) {
  const n = p.max - p.min, X = v => XP_PAD + (v - p.min) / n * (XP_W - 2 * XP_PAD);
  let h = `<line class="xp-ax" x1="8" y1="${XP_Y}" x2="${XP_W - 8}" y2="${XP_Y}"/>`;
  for (let v = p.min; v <= p.max; v++) {
    const big = v % cada === 0;
    h += `<line class="xp-tk${v === 0 ? ' z' : ''}" x1="${X(v)}" y1="${XP_Y - (big ? 6 : 3)}" x2="${X(v)}" y2="${XP_Y + (big ? 6 : 3)}"/>`;
    if (big) h += `<text class="xp-lb${v === 0 ? ' z' : ''}" x="${X(v)}" y="${XP_Y + 24}">${xpMenos(v)}</text>`;
  }
  stage.innerHTML = `<svg class="xp-svg" viewBox="0 0 ${XP_W} ${XP_H}" role="img"><g class="xp-over"></g>${h}<g class="xp-dyn"></g></svg>`;
  const svg = stage.firstChild;
  // Posición del dedo en unidades de la recta.
  const at = e => { const r = svg.getBoundingClientRect(); return p.min + ((e.clientX - r.left) * XP_W / r.width - XP_PAD) / (XP_W - 2 * XP_PAD) * n; };
  return { svg, dyn: svg.querySelector('.xp-dyn'), over: svg.querySelector('.xp-over'), X, at };
}
const xpArc = (x1, x2, h, cls) => `<path class="${cls}" d="M${x1} ${XP_Y} Q${(x1 + x2) / 2} ${XP_Y - h * 2} ${x2} ${XP_Y}"/>`;
const xpClamp = (x, a, b) => Math.max(a, Math.min(b, x));

const XPD = {};
const XP_MEM = {};   // por lección: { memo, estados, hechos, i } (ver exploraPlayer)

XPD.recta = (stage, p, s, api) => {
  const { svg, dyn, over, X, at } = xpAxis(stage, p);
  let c = s.v ?? 0, touched = false, stop = null, lastV = Math.round(c), adorno = '';
  // Adornos de un momento de explicación: zona ('pos', 'neg', 'ambas') y marcas (números con aro que late).
  const adornar = (m = {}) => {
    const key = JSON.stringify([m.zona, m.marcas]); if (key === adorno) return; adorno = key;
    let h = '';
    const tramo = (a, b, cls, label, lx) => `<path class="xp-zone ${cls}" pathLength="1" d="M${X(a)} ${XP_Y} H${X(b)}"/>`
      + `<text class="xp-zlab ${cls}" x="${lx}" y="${XP_Y - 62}">${label}</text>`;
    if (m.zona === 'pos' || m.zona === 'ambas') h += tramo(0, p.max, 'pos', 'positivos', (X(0) + X(p.max)) / 2);
    if (m.zona === 'neg' || m.zona === 'ambas') h += tramo(0, p.min, 'neg', 'negativos', (X(0) + X(p.min)) / 2);
    for (const v of m.marcas || []) h += `<circle class="xp-mark" cx="${X(v)}" cy="${XP_Y}" r="17"/>`;
    over.innerHTML = h;
  };
  const tok = (x, t, cls = '') => `<g class="xp-tok ${cls}"><circle cx="${x}" cy="${XP_Y}" r="15"/><text x="${x}" y="${XP_Y + 5}">${xpMenos(t)}</text></g>`;
  function draw() {
    const v = Math.round(c), x = X(c);
    if (v !== lastV) { lastV = v; XS.tick(v); }
    let h = '';
    if (p.modo === 'dos') {
      h += `<circle class="xp-anc" cx="${X(p.ancla)}" cy="${XP_Y}" r="6"/>`;
      for (const m of s.sel) {
        h += xpArc(X(p.ancla), X(m), 17, `xp-arc${Math.abs(m - p.ancla) === p.dist ? ' good' : ''}`)
          + `<text class="xp-tag" x="${(X(p.ancla) + X(m)) / 2}" y="${XP_Y - 42}">${Math.abs(m - p.ancla)}</text>`
          + `<circle class="xp-ring${Math.abs(m - p.ancla) === p.dist ? ' good' : ''}" cx="${X(m)}" cy="${XP_Y}" r="11"/>`;
      }
      dyn.innerHTML = h; return;
    }
    // Estela: de dónde salió la ficha hasta donde va (en el espejo, desde el 0 hacia los dos lados).
    if (p.modo === 'llegar' && Math.abs(c - p.desde) > 0.05) h += `<line class="xp-trail" x1="${X(p.desde)}" y1="${XP_Y}" x2="${x}" y2="${XP_Y}"/>`;
    if (p.modo === 'espejo' && Math.abs(c) > 0.05) h += `<line class="xp-trail" x1="${X(0)}" y1="${XP_Y}" x2="${x}" y2="${XP_Y}"/><line class="xp-trail ghost" x1="${X(0)}" y1="${XP_Y}" x2="${X(-c)}" y2="${XP_Y}"/>`;
    if (p.modo === 'espejo') {
      h += `<line class="xp-mir" x1="${X(0)}" y1="${XP_Y - 70}" x2="${X(0)}" y2="${XP_Y + 10}"/>`
        + `<line class="xp-link" x1="${x}" y1="${XP_Y}" x2="${X(-c)}" y2="${XP_Y}"/>` + tok(X(-c), -v, 'ghost');
    }
    if (p.modo === 'distancia') {
      h += `<circle class="xp-anc" cx="${X(p.ancla)}" cy="${XP_Y}" r="6"/>` + xpArc(X(p.ancla), x, 20, 'xp-arc');
      const a = Math.min(p.ancla, v), b = Math.max(p.ancla, v);
      for (let k = a + 1; k <= b; k++) h += `<circle class="xp-step-dot" cx="${X(k - 0.5)}" cy="${XP_Y - 12}" r="2.4"/>`;
      if (v !== p.ancla) h += `<text class="xp-tag" x="${(X(p.ancla) + x) / 2}" y="${XP_Y - 48}">${Math.abs(v - p.ancla)} ${Math.abs(v - p.ancla) === 1 ? 'paso' : 'pasos'}</text>`;
    }
    if (p.modo === 'salto') {
      const x0 = X(p.desde), y = XP_Y - 40, d = v - p.desde, dir = Math.sign(c - p.desde);
      h += `<circle class="xp-anc hollow" cx="${x0}" cy="${XP_Y}" r="7"/>`;
      if (Math.abs(c - p.desde) > 0.15) {
        h += `<line class="xp-arrow" x1="${x0}" y1="${y}" x2="${x - dir * 7}" y2="${y}"/>`
          + `<path class="xp-head" d="M${x} ${y} l${-dir * 10} -6 v12 z"/>`
          + `<text class="xp-tag" x="${(x0 + x) / 2}" y="${y - 11}">${xpSigno(d)}</text>`;
      }
    }
    if (!touched) h += `<circle class="xp-halo" cx="${x}" cy="${XP_Y}" r="15"/>`;
    // El número bajo la ficha se agranda, como una lupa.
    h += `<rect class="xp-lb-bg" x="${X(v) - 11}" y="${XP_Y + 12}" width="22" height="18" rx="6"/><text class="xp-lb-on" x="${X(v)}" y="${XP_Y + 26}">${xpMenos(v)}</text>`;
    dyn.innerHTML = h + tok(x, v);
  }
  if (p.modo === 'dos') {
    svg.onpointerdown = e => {
      const m = xpClamp(Math.round(at(e)), p.min, p.max);
      if (m === p.ancla) return;
      s = { sel: s.sel.includes(m) ? s.sel.filter(k => k !== m) : [...s.sel, m].slice(-p.metas.length) };
      xpTick(); api.set(s); draw();
    };
  } else {
    const move = e => {
      c = xpClamp(at(e), p.min, p.max);
      if (Math.round(c) !== s.v) { s = { v: Math.round(c) }; xpTick(); api.set(s, true); }
      draw();
    };
    svg.onpointerdown = e => { touched = true; stop?.(); svg.setPointerCapture(e.pointerId); svg.classList.add('drag'); move(e); svg.onpointermove = move; };
    svg.onpointerup = svg.onpointercancel = () => {
      svg.onpointermove = null; svg.classList.remove('drag');
      api.set(s);   // la meta cuenta donde se suelta la ficha, no por donde pasa
      stop = xpSpring(c, s.v, x => { c = x; draw(); });
    };
  }
  draw();
  // mover(x): lleva la ficha sin dedo (la usa «predice y mira»).
  return Object.assign(() => stop?.(), { mover(x, m) { touched = true; c = x; s = { v: Math.round(x) }; if (m) adornar(m); draw(); } });
};

XPD.saltos =(stage, p, s, api) => {
  const { svg, dyn, X, at } = xpAxis(stage, p, Math.abs(p.a));
  let c = p.a * s.b, touched = false, stop = null, lastB = s.b, signo = Math.sign(s.b);
  function draw() {
    const b = s.b, n = Math.abs(b), paso = p.a * Math.sign(b), x = X(c);
    if (b !== lastB) { if (b && signo && Math.sign(b) !== signo) XS.flip(); else XS.hop(n); if (b) signo = Math.sign(b); lastB = b; }
    let h = `<circle class="xp-goal" cx="${X(p.meta)}" cy="${XP_Y}" r="15"/>`;
    for (let k = 0; k < n; k++) h += xpArc(X(paso * k), X(paso * (k + 1)), 13, `xp-hop${b < 0 ? ' flip' : ''}`)
      + `<circle class="xp-land${b < 0 ? ' flip' : ''}" cx="${X(paso * (k + 1))}" cy="${XP_Y}" r="3.2"/>`;
    h += `<text class="xp-tag" x="${xpClamp(x, 70, XP_W - 70)}" y="${XP_Y - 44}">${xpMenos(b)} ${n === 1 ? 'vez' : 'veces'}${b < 0 ? ' · se voltea' : ''}</text>`;
    if (!touched) h += `<circle class="xp-halo" cx="${x}" cy="${XP_Y}" r="13"/>`;
    dyn.innerHTML = h + `<g class="xp-tok${b < 0 ? ' flip' : ''}"><circle cx="${x}" cy="${XP_Y}" r="13"/></g>`;
  }
  const move = e => {
    c = xpClamp(at(e), p.min, p.max);
    const b = XP.saltos.veces(c, p);
    if (b !== s.b) { s = { b }; xpTick(); api.set(s, true); }
    draw();
  };
  svg.onpointerdown = e => { touched = true; stop?.(); svg.setPointerCapture(e.pointerId); svg.classList.add('drag'); move(e); svg.onpointermove = move; };
  svg.onpointerup = svg.onpointercancel = () => {
    svg.onpointermove = null; svg.classList.remove('drag');
    api.set(s);
    stop = xpSpring(c, p.a * s.b, x => { c = x; draw(); });
  };
  draw();
  return Object.assign(() => stop?.(), { mover(x) { touched = true; c = x; s = { b: XP.saltos.veces(x, p) }; draw(); } });
};

// Predice y mira: la escena de adentro no se toca; al elegir, se anima sola de p.de a p.a.
XPD.predice = (stage, p, s, api) => {
  stage.innerHTML = `<div class="xp-watch"></div><div class="xp-tray">${p.opciones.map((o, k) => `<button type="button" class="xp-chip" data-k="${k}">${o}</button>`).join('')}</div>`;
  const box = stage.firstChild, chips = [...stage.querySelectorAll('.xp-chip')];
  const escena = XPD[p.escena](box, p.en, XP[p.escena].ini(p.en), { set() {}, nota() {}, memo: {} });
  let stop = null;
  if (!s.visto) s = XP.predice.ini();   // si se salió a media animación, se vuelve a elegir
  const marca =() => chips.forEach((c, k) => { c.disabled = s.pick != null; c.classList.toggle('on', s.pick === k); });
  escena.mover(s.visto ? p.a : p.de); marca();
  stage.onclick = e => {
    const chip = e.target.closest('.xp-chip'); if (!chip || s.pick != null) return;
    s = { pick: +chip.dataset.k, visto: false }; xpTick(); api.set(s, true); marca();
    stop = xpTween(p.de, p.a, 1500, x => escena.mover(x), () => { s = { ...s, visto: true }; api.set(s); });
  };
  return () => { stop?.(); escena(); };
};

// Explicación por momentos: arranca sola y pasa sola de un momento al siguiente, dejando tiempo para leer.
// La escena no se toca; al final queda «Ver otra vez».
XPD.muestra = (stage, p, s, api) => {
  // Con `recorre` (Aritmética) los puntos son un deslizador: se arrastra para adelantar, devolver o detener la animación.
  stage.innerHTML = `<div class="xp-watch" inert></div>${p.recorre
    ? `<input type="range" class="xp-reco" min="0" max="${p.momentos.length}" step="0.01" value="0" style="--n:${p.momentos.length}" aria-label="Recorre la animación">`
    : `<div class="xp-dots" aria-hidden="true">${p.momentos.map(() => '<i></i>').join('')}</div>`}
    <button type="button" class="xp-sigue" hidden></button>`;
  const box = stage.firstChild, btn = stage.lastElementChild, reco = stage.querySelector('.xp-reco'), total = p.momentos.length, mudo = { set() {}, nota() {}, memo: {} };
  const dots = [...stage.querySelectorAll('.xp-dots i')];
  const puntos = n => dots.forEach((d, k) => { d.className = k < n - 1 ? 'done' : k === n - 1 ? 'now' : ''; });
  let escena = null, stop = null, busy = false, timer = 0, stopR = null, turno = 0;   // turno: lo que quedaba de una animación detenida ya no cuenta
  const lleva = u => { if (reco) { reco.value = u; reco.style.setProperty('--u', u / total); reco.setAttribute('aria-valuetext', `Momento ${Math.max(1, Math.ceil(u - 0.001))} de ${total}`); } };
  const en = { ...p.en, momentos: p.momentos };
  const monta = () => { escena?.(); escena = XPD[p.escena](box, en, XP[p.escena].ini(en), mudo); };
  const espera = t => { btn.textContent = t; btn.hidden = false; };
  function play(n) {
    const m = p.momentos[n], mio = ++turno;
    busy = true; btn.hidden = true;
    stopR?.(); if (reco) stopR = xpTween(+reco.value, n + 1, m.ms || 1200, lleva, () => {});
    s = { n: n + 1, fin: false }; api.set(s, true); puntos(n + 1);
    if (n) XS.page();
    // El momento sigue cuando terminan la animación y la frase. Con voz, la frase es la voz (y un respiro corto);
    // sin voz, el tiempo de lectura de siempre.
    let anim = false, oido = false;
    const sigue = () => {
      if (!anim || !oido || mio !== turno) return;
      timer = setTimeout(() => {
        if (n + 1 < total) return play(n + 1);
        busy = false; s = { n: total, fin: true }; api.set(s); puntos(total + 1); espera('Ver otra vez');
      }, habla ? 450 : XP.muestra.pausa(m));
    };
    let habla = api.decir(m.dice, ok => { if (ok === false) habla = null; oido = true; sigue(); });
    if (!habla) oido = true;
    const done = () => { anim = true; sigue(); };
    if (escena.anima) stop = escena.anima(m, done);
    else if (m.a == null || m.a === m.de) { escena.mover(m.a ?? m.de, m); done(); }
    else { escena.mover(m.de, m); stop = xpTween(m.de, m.a, m.ms || 1500, x => escena.mover(x, m), done); }
  }
  btn.onclick = () => {
    if (busy) return; xpTick();
    if (reco && +reco.value < total - 0.02) return play(Math.floor(+reco.value));
    monta(); lleva(0); play(0);
  };
  monta();
  if (reco) reco.oninput = () => {
    turno++; clearTimeout(timer); stop?.(); stopR?.(); busy = false; api.calla();
    const u = +reco.value, fin = u >= total - 0.02;
    lleva(u); escena.pon(u); xpTick();
    s = { n: Math.max(1, Math.ceil(u - 0.001)), fin: s.fin || fin, u };
    api.set(s, true); if (fin) api.set({ n: total, fin: true });
    espera(fin ? 'Ver otra vez' : 'Continuar');
  };
  // Con el teclado se avanza medio momento por toque.
  if (reco) reco.onkeydown = e => {
    const d = { ArrowRight: 0.5, ArrowUp: 0.5, ArrowLeft: -0.5, ArrowDown: -0.5 }[e.key]; if (!d) return;
    e.preventDefault(); reco.value = +reco.value + d; reco.oninput();
  };
  if (s.fin) {   // ya vista: queda en su último cuadro y se puede repetir
    const u = p.momentos[total - 1];
    if (!escena.anima) escena.mover(u.a ?? u.de, u); else escena.salta?.(p.momentos);
    puntos(total + 1); lleva(total); espera('Ver otra vez');
  } else if (reco && s.u) {   // se dejó a mitad: sigue donde iba
    turno++; lleva(s.u); escena.pon(s.u); espera('Continuar');
  } else if (!api.decir(p.texto, () => { if (!turno) timer = setTimeout(() => play(0), 250); })) timer = setTimeout(() => play(0), 500);
  return () => { turno++; clearTimeout(timer); stop?.(); stopR?.(); escena(); };
};

XPD.signos =(stage, p, s, api) => {
  stage.innerHTML = `<div class="xp-fact">${p.factores.map((f, i) => `<button type="button" class="xp-f" data-i="${i}"><span></span></button>`).join('<i>·</i>')}</div>
    <div class="xp-coin"><b></b><small></small></div>`;
  const coin = stage.querySelector('.xp-coin');
  function draw(flip) {
    stage.querySelectorAll('.xp-f').forEach((b, i) => {
      b.classList.toggle('neg', s.neg[i]); b.firstChild.textContent = xpMenos(s.neg[i] ? -p.factores[i] : p.factores[i]);
      if (flip === i && !xpStill()) b.animate([{ transform: 'rotateY(90deg)' }, { transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
    });
    const n = s.neg.filter(Boolean).length, v = XP.signos.valor(s, p);
    if (flip != null) XS.flip();
    coin.classList.toggle('neg', v < 0);
    coin.querySelector('b').textContent = xpSigno(v);
    coin.querySelector('small').textContent = `${n} ${n === 1 ? 'signo menos' : 'signos menos'} · ${n % 2 ? 'impar' : 'par'}`;
    if (flip != null && !xpStill()) coin.animate([{ transform: 'rotateX(90deg) scale(.9)' }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }
  stage.onclick = e => {
    const b = e.target.closest('.xp-f'); if (!b) return;
    const i = +b.dataset.i;
    s = { neg: s.neg.map((x, k) => (k === i ? !x : x)) };
    xpTick(); api.set(s); draw(i);
  };
  draw();
  // anima(m): en una explicación, voltea el signo del factor m.i (o solo espera si el momento no voltea nada).
  return Object.assign(() => {}, { anima(m, done) {
    if (m.i != null) { s = { neg: s.neg.map((x, k) => (k === m.i ? !x : x)) }; draw(m.i); }
    const t = setTimeout(done, 1100);
    return () => clearTimeout(t);
  } });
};

XPD.capas = (stage, p, s, api) => {
  const OP = { '+': '+', '-': '−', '*': '×', '/': '÷' };
  function draw(nuevo) {
    const t = s.toks, h = [];
    for (let i = 0; i < t.length; i++) {
      if (typeof t[i] === 'number') {
        const par = t[i] < 0 && (i > 0 || t[i + 1] === '^');
        h.push(`<span class="xp-n${i === nuevo ? ' new' : ''}">${par ? '(' : ''}${xpMenos(t[i])}${par ? ')' : ''}</span>`);
      } else if (t[i] === '^') {   // el exponente va pegado a su base: no se separan al partir el renglón
        h.push(`<span class="xp-grp">${h.pop()}<button type="button" class="xp-op pow${s.sel === i ? ' now' : ''}" data-i="${i}"${p.revisa ? ` aria-label="Elevar a la ${t[i + 1]}" aria-pressed="${s.sel === i}"` : ''}>${t[i + 1]}</button></span>`); i++;
      } else if (t[i] === '(' || t[i] === ')') h.push(`<span class="xp-par">${t[i]}</span>`);
      else h.push(`<button type="button" class="xp-op${s.sel === i ? ' now' : ''}" data-i="${i}"${p.revisa ? ` aria-pressed="${s.sel === i}"` : ''}>${OP[t[i]]}</button>`);
    }
    stage.innerHTML = `<div class="xp-expr${XP.capas.ok(s) ? ' done' : ''}">${h.join('')}</div>`;
  }
  stage.onclick = e => {
    const b = e.target.closest('.xp-op'); if (!b || XP.capas.ok(s)) return;
    if (p.revisa) { s = { ...s, sel: +b.dataset.i }; xpTick(); XS.pop(); api.set(s); draw(); return stage.querySelector('.xp-op.now')?.focus({ preventScroll: true }); }
    const i = +b.dataset.i, r = XP.capas.toca(s, i);
    if (r.fallo) {
      s = { toks: r.toks, fallos: r.fallos }; api.nota(XP_CAPA[r.fallo]); XS.nope();
      if (!xpStill()) b.animate([{ transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], { duration: 240 });
      return;
    }
    // La ficha nueva queda donde estaba el primer número de la operación (uno antes si se quitó un paréntesis).
    const nuevo = r.toks.length === s.toks.length - 4 ? i - 2 : i - 1;
    s = r; xpTick(); XS.merge(); api.nota(''); api.set(s); draw(nuevo);
  };
  draw();
  // anima(): en una explicación, señala la operación que sigue y la funde sola.
  return Object.assign(() => {}, { pon(ns) { const de = s.toks.length - ns.toks.length === 4 ? s.sel - 2 : s.sel - 1; s = ns; XS.merge(); draw(de); }, anima(m, done) {
    const i = XP.capas.sigue(s.toks);
    let t2 = 0;
    stage.querySelector(`.xp-op[data-i="${i}"]`)?.classList.add('now'); XS.pop();
    const t1 = setTimeout(() => {
      const r = XP.capas.aplica(s, i), nuevo = r.toks.length === s.toks.length - 4 ? i - 2 : i - 1;
      s = r; draw(nuevo); XS.merge(); t2 = setTimeout(done, 700);
    }, 1000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  } });
};

XPD.casillas = (stage, p, s, api) => {
  let malas = [], timer = 0;
  function draw() {
    const usadas = s.puesto.filter(x => x != null);
    stage.innerHTML = `<div class="xp-rows">${p.filas.map((f, i) => `<div class="xp-row"><span class="xp-q">${tex(f.tex)} =</span>
      <button type="button" class="xp-slot${s.puesto[i] != null ? ' full' : ''}${malas.includes(i) ? ' bad' : ''}" data-slot="${i}">${s.puesto[i] ?? ''}</button></div>`).join('')}</div>
      <div class="xp-tray">${p.fichas.map(f => `<button type="button" class="xp-chip" data-f="${f}"${usadas.includes(f) ? ' disabled' : ''}>${f}</button>`).join('')}</div>`;
  }
  stage.onclick = e => {
    const chip = e.target.closest('.xp-chip'), slot = e.target.closest('.xp-slot');
    if (malas.length) return;
    if (chip) { const i = s.puesto.indexOf(null); if (i < 0) return; s = { puesto: s.puesto.map((x, k) => (k === i ? chip.dataset.f : x)) }; }
    else if (slot && s.puesto[+slot.dataset.slot] != null) s = { puesto: s.puesto.map((x, k) => (k === +slot.dataset.slot ? null : x)) };
    else return;
    xpTick(); XS.pop(); api.nota(''); api.set(s);
    if (!p.revisa && !s.puesto.includes(null) && !XP.casillas.ok(s, p)) {
      XS.nope(); api.nota(p.pista || 'Casi. Mira otra vez las que tiemblan.');
      saca();
    }
    draw();
  };
  // Las que no son tiemblan y vuelven a la bandeja.
  function saca() {
    malas = p.filas.map((f, i) => (s.puesto[i] === f.r || s.puesto[i] == null ? -1 : i)).filter(i => i >= 0);
    clearTimeout(timer); if (!malas.length) return;
    timer = setTimeout(() => { s = { puesto: s.puesto.map((x, k) => (malas.includes(k) ? null : x)) }; malas = []; api.set(s); draw(); }, 900);
  }
  draw();
  return Object.assign(() => clearTimeout(timer), { falla() { saca(); draw(); }, ocupada: () => !!malas.length });
};

XPD.conjunto = (stage, p, s, api) => {
  stage.innerHTML = `<div class="xc"><div class="xc-mem"><i class="xc-name">${esc(p.nombre)}</i></div>${p.items.map((x, k) =>
    `<button type="button" class="xc-chip" data-k="${k}">${esc(x)}</button>`).join('')}</div>`;
  const box = stage.firstChild, mem = box.firstChild, chips = [...box.querySelectorAll('.xc-chip')];
  const dentro = k => s.en.includes(k);
  const primero = lab => s.en.find(k => p.items[k] === lab);   // la ficha que representa a ese elemento
  let orden = s.en.filter(k => primero(p.items[k]) === k);       // orden de los elementos adentro (la mezcla lo cambia)
  let marcado = -1, arr = null, anchoYa = 0;
  const filas = (ks, w, ancho) => {
    const out = [[]]; let x = 0;
    for (const k of ks) { if (x + w[k] > ancho && out.at(-1).length) { out.push([]); x = 0; } out.at(-1).push(k); x += w[k] + 8; }
    return out;
  };
  function layout() {
    const W = box.clientWidth || 300, w = chips.map(c => c.offsetWidth || 40);
    const mw = W * 0.94, mx = (W - mw) / 2, my = 2, pos = {};
    const fi = filas(orden, w, mw * 0.68), mh = Math.max(132, fi.length * 40 + 60);
    mem.style.cssText = `left:${mx}px;top:${my}px;width:${mw}px;height:${mh}px`;
    fi.forEach((f, r) => {
      let x = (W - f.reduce((a, k) => a + w[k] + 8, -8)) / 2;
      const y = my + mh / 2 - (fi.length * 40 - 6) / 2 + r * 40;
      for (const k of f) { pos[k] = [x, y]; x += w[k] + 8; }
    });
    for (const k of s.en) if (!pos[k]) pos[k] = [...(pos[primero(p.items[k])] || [W / 2, my + mh / 2])];   // fundidas
    const ft = filas(p.items.map((_, k) => k).filter(k => !dentro(k)), w, W - 12);
    ft.forEach((f, r) => {
      let x = (W - f.reduce((a, k) => a + w[k] + 8, -8)) / 2;
      for (const k of f) { pos[k] = [x, my + mh + 16 + r * 44]; x += w[k] + 8; }
    });
    box.style.height = `${my + mh + 16 + Math.max(1, ft.filter(f => f.length).length) * 44}px`;
    chips.forEach((c, k) => {
      const fund = dentro(k) && primero(p.items[k]) !== k;
      c.classList.toggle('in', dentro(k) && !fund);
      c.classList.toggle('gone', fund);
      c.classList.toggle('bad', !!p.meta && !p.revisa && dentro(k) && !fund && !p.meta.includes(p.items[k]));
      c.classList.toggle('mark', k === marcado);
      c.setAttribute('aria-pressed', String(dentro(k)));
      if (arr?.el !== c) c.style.transform = `translate(${pos[k][0]}px, ${pos[k][1]}px)${fund ? ' scale(.4)' : ''}`;
    });
  }
  function poner(k, quieto) {
    if (dentro(k)) return;
    const dup = primero(p.items[k]) != null;
    s = { en: [...s.en, k], ult: { lab: p.items[k], que: dup ? 'dup' : 'in' } };
    if (!dup) orden.push(k);
    if (!quieto) dup ? XS.merge() : p.meta && !p.revisa && !p.meta.includes(p.items[k]) ? XS.nope() : XS.pop();
  }
  function sacar(k, quieto) {
    if (!dentro(k)) return;
    const lab = p.items[k], quita = primero(lab) === k ? s.en.filter(j => p.items[j] === lab) : [k];   // salen también sus copias
    s = { en: s.en.filter(j => !quita.includes(j)), ult: { lab, que: 'out' } };
    orden = orden.filter(j => !quita.includes(j));
    if (!quieto) XS.tick(-12);
  }
  box.onclick = e => {
    const c = e.target.closest('.xc-chip');
    if (!c || e.detail !== 0 || c.classList.contains('gone')) return;
    const k = +c.dataset.k; if (dentro(k)) sacar(k); else poner(k);
    xpTick(); api.set(s); layout();
  };
  box.onpointerdown = e => {
    if (arr) return;   // un segundo dedo no roba la ficha que ya se arrastra
    const c = e.target.closest('.xc-chip'); if (!c || c.classList.contains('gone')) return;
    e.preventDefault();
    const m = /translate\(([-\d.]+)px, ([-\d.]+)px\)/.exec(c.style.transform) || [0, 0, 0];
    arr = { el: c, k: +c.dataset.k, x0: e.clientX, y0: e.clientY, bx: +m[1], by: +m[2], mov: false };
    try { c.setPointerCapture(e.pointerId); } catch (er) { /* sin captura */ }
    c.classList.add('drag');
  };
  box.onpointermove = e => {
    if (!arr) return;
    const dx = (e.clientX - arr.x0) / zk(), dy = (e.clientY - arr.y0) / zk();
    if (Math.hypot(dx, dy) > 6) arr.mov = true;
    if (arr.mov) arr.el.style.transform = `translate(${arr.bx + dx}px, ${arr.by + dy}px) scale(1.08)`;
  };
  box.onpointercancel = () => { if (!arr) return; arr.el.classList.remove('drag'); arr = null; layout(); };
  box.onpointerup = () => {
    if (!arr) return;
    const { el, k, mov } = arr; arr = null; el.classList.remove('drag');
    if (!mov) { if (dentro(k)) sacar(k); else poner(k); }   // un toque también sirve
    else {
      const mr = mem.getBoundingClientRect(), cr = el.getBoundingClientRect();
      const ex = ((cr.left + cr.right) / 2 - mr.left - mr.width / 2) / (mr.width / 2);
      const ey = ((cr.top + cr.bottom) / 2 - mr.top - mr.height / 2) / (mr.height / 2);
      if (ex * ex + ey * ey <= 1) poner(k); else sacar(k);
    }
    xpTick(); api.set(s); layout();
  };
  // Un momento de explicación: meter (pon), sacar (saca), reordenar (mezcla) y señalar (marca), uno tras otro.
  const pasos = (m, quieto) => [
    ...(m.pon || []).map(lab => () => { const k = p.items.findIndex((x, j) => x === lab && !dentro(j)); if (k >= 0) poner(k, quieto); }),
    ...(m.saca || []).map(lab => () => { const k = primero(lab); if (k != null) sacar(k, quieto); }),
    ...(m.mezcla ? [() => { orden.sort((a, b) => p.items[a].localeCompare(p.items[b])); if (!quieto) XS.flip(); }] : []),
    ...(m.marca != null ? [() => { marcado = primero(m.marca) ?? p.items.indexOf(m.marca); if (!quieto) XS.pop(); }] : []),
  ];
  const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(() => { if (box.clientWidth !== anchoYa) { anchoYa = box.clientWidth; layout(); } }) : null;
  ro?.observe(box);
  box.classList.add('quieto'); layout();
  requestAnimationFrame(() => requestAnimationFrame(() => box.classList.remove('quieto')));
  document.fonts?.ready?.then(() => { if (box.isConnected) layout(); });
  return Object.assign(() => ro?.disconnect(), {
    anima(m, done) {
      marcado = -1; layout();
      const ps = pasos(m);
      let i = 0, t = 0;
      const sig = () => { if (i < ps.length) { ps[i++](); layout(); t = setTimeout(sig, 430); } else t = setTimeout(done, 450); };
      sig();
      return () => clearTimeout(t);
    },
    // Explicación ya vista: queda en su último cuadro, sin animar.
    salta(ms) { box.classList.add('quieto'); for (const m of ms) pasos(m, true).forEach(f => f()); marcado = -1; layout(); void box.offsetWidth; requestAnimationFrame(() => requestAnimationFrame(() => box.classList.remove('quieto'))); },
  });
};

XPD.apuesta = (stage, p, s, api) => {
  function draw() {
    stage.innerHTML = `<div class="xp-tray big">${p.opciones.map(o => `<button type="button" class="xp-chip${s.pick === o ? ' on' : ''}" data-f="${o}">${o}</button>`).join('')}</div>`;
  }
  stage.onclick = e => {
    const chip = e.target.closest('.xp-chip'); if (!chip) return;
    s = { pick: chip.dataset.f }; api.memo[p.clave] = s.pick; xpTick(); api.set(s); draw();
  };
  draw();
};

XPD.cierre = (stage, p, s, api) => {
  const pick = api.memo[p.clave], bien = pick === p.real;
  stage.innerHTML = `${pick == null ? '' : `<div class="xp-bet ${bien ? 'ok' : 'off'}"><span>Apostaste <b>${esc(pick)}</b></span><span>Era <b>${esc(p.real)}</b></span>
      <small>${bien ? 'Tu intuición ya iba bien. Ahora sabes por qué.' : 'Ahora lo puedes medir, y no hace falta apostar.'}</small></div>`}
    <ol class="xp-built">${api.ideas().map((t, i) => `<li style="--i:${i}">${tex(t)}</li>`).join('')}</ol>`;
};

// ------------------------------------------------------------------------------------------------------------------
// La explicación como «reproductor»: mismo contrato que los videos (play, destroy, opts.onEnd). Devuelve null si la
// lección no tiene explicación (o se pide otra parte, o es el feed de Clips): makePlayer sigue con el video.

// Ruta intercalada (spec 2026-12-01-lecciones-detalladas): en el Preicfes y el Preuniversitario no se ve la explicación entera y
// después los ejercicios. Se corta por capítulos y entre uno y otro van los ejercicios que practican esa idea.
const XP_RUTA = /^(pu|icf|ari)-/;
const XP_ZONA = new Set(['completa-solucion', 'caza-error', 'opcion-examen']);   // la zona de examen cierra la lección
// Los ejercicios que se hacen al terminar cada capítulo (un arreglo por capítulo). Con `def.practica` ({ título: [juego…] })
// manda la lección; sin ella, se reparten en orden entre los capítulos de ideas y la zona de examen queda al final.
function xpReparte(def, ex) {
  const ult = def.caps.length - 1, porCap = def.caps.map(() => []);
  if (def.practica) {
    const queda = [...ex];
    def.caps.forEach((t, k) => (def.practica[t] || []).forEach(g => { const i = queda.findIndex(e => e.game === g); if (i >= 0) porCap[k].push(...queda.splice(i, 1)); }));
    porCap[ult].push(...queda);
    return porCap;
  }
  const zona = ex.filter(e => XP_ZONA.has(e.game)), juegos = ex.filter(e => !XP_ZONA.has(e.game));
  let ideas = def.caps.map((_, k) => k).filter(k => k < ult && !/^(Desde cero|Así lo pregunta)/.test(def.caps[k]));
  if (!ideas.length) ideas = [Math.max(0, ult - 1)];
  const fin = zona.length ? zona : juegos.length > ideas.length ? juegos.splice(-1) : [];
  const m = ideas.length, base = Math.floor(juegos.length / m), mas = juegos.length % m;
  let i = 0;
  ideas.forEach((k, j) => { porCap[k] = juegos.slice(i, i += base + (j >= m - mas ? 1 : 0)); });   // lo que sobra, en las últimas
  porCap[ult].push(...fin);
  return porCap;
}
// La lección como se recorre: los ejercicios en el orden de la ruta, la explicación partida (def.cortes) y cada parte
// siguiente metida en la cola (`more`, content.js). Las demás lecciones salen igual.
function xpRuta(l) {
  if (typeof xpMaquetas === 'function') xpMaquetas(l.id);   // las escenas en 3D del mundo, como pasos (js/explora-maqueta.js)
  const def = EXPLORA[l.id];
  if (!def || l.lab || !(XP_RUTA.test(l.id) || def.practica) || !l.ex?.length) return l;   // con `practica` también (Aritmética rehecha, ids alg-)
  const ex = [], cortes = [], more = [];
  xpReparte(def, l.ex).forEach((lista, k) => {
    ex.push(...lista);
    if (lista.length && k < def.caps.length - 1) { cortes.push(k + 1); more.push({ after: ex.length, xp: cortes.length, scenes: [] }); }
  });
  def.cortes = cortes;
  if (more.length && more.at(-1).after === ex.length) more.at(-1).fin = true;   // tras la última parte no queda nada por practicar
  return { ...l, ex, clip: { ...l.clip, xp: 0 }, more };
}
// Parte t de una explicación cortada: los pasos [desde, hasta]. Sin cortes o sin parte, la explicación entera.
function xpTramo(def, t) {
  const n = def.pasos.length, c = def.cortes;
  if (t == null || !c) return [0, n - 1];
  const bordes = [0, ...c, def.caps.length], primero = cap => def.pasos.findIndex(p => p.cap >= cap);
  const a = primero(bordes[t]), b = t + 1 < bordes.length - 1 ? primero(bordes[t + 1]) - 1 : n - 1;
  return [a, b];
}

// La etiqueta de un paso que usa otra lección: «Lo viste en «…»».
function xpLazoDe(id) {
  const l = (typeof COURSES === 'undefined' ? [] : COURSES).flatMap(c => c.units.flatMap(u => u.lessons)).find(q => q.id === id);
  return l ? `Lo viste en «${l.title.split(':')[0]}»` : 'Lo que ya sabes';
}

function exploraPlayer(host, lesson, course, opts) {
  const def = EXPLORA[lesson.id];
  const tramo = (opts.clip || lesson.clip).xp;
  if (!def || opts.feed || (opts.clip && opts.clip !== lesson.clip && tramo == null)) return null;
  const [lo, hi] = xpTramo(def, tramo);
  // Lo construido se recuerda mientras la app esté abierta: al volver a la explicación desde un ejercicio (repaso)
  // se retoma donde iba, con «A practicar» a la mano, y no hay que rehacer los pasos.
  const mem = XP_MEM[lesson.id] ||= { memo: {}, estados: [], hechos: [], i: 0 };
  // Voz: si la lección tiene sus audios (js/explora-voces.js), cada frase se dice; si no, todo sigue igual que sin voz.
  let vozBase = '';
  let voces = null, callar = null, pendiente = null, muerto = false, copia = null;
  const fuentes = xpVozFuentes(lesson.id, location.hostname);
  const lista = fuentes.reduce((antes, [base, f]) => antes.then(j => j
    || xpPide(base + f, 5000).then(r => (r.ok ? r.json() : null)).then(x => { if (x) vozBase = base; return x; }).catch(() => null)), Promise.resolve(null)).then(j => {
    voces = j;
    if (j) host.querySelector('.xp-ia')?.removeAttribute('hidden');   // OpenAI pide avisar que la voz es generada con IA
    if (j && !muerto) Object.keys(j).slice(0, 8).forEach(t => XS.carga(vozBase + j[t].f));   // las primeras frases, listas de una vez
  }).catch(() => {});
  // El audio de una frase; si su fuente falla, se busca la misma frase (por su texto) en la copia propia.
  const audio = txt => XS.carga(vozBase + voces[txt].f)?.then(b => {
    const otra = b ? null : fuentes.find(x => x[0] !== vozBase);
    if (!otra) return b;
    copia ||= xpPide(otra[0] + otra[1], 5000).then(r => (r.ok ? r.json() : null)).catch(() => null);
    return copia.then(j => (j?.[txt] ? XS.carga(otra[0] + j[txt].f) : null));
  });
  const silencio = () => { callar?.(); callar = pendiente = null; };
  const decir = (txt, fin) => {
    silencio();
    const v = voces?.[txt];
    if (!v || (typeof S !== 'undefined' && S.sfx === false)) return false;
    pendiente = fin;
    callar = XS.voz(audio(txt), ok => { pendiente = null; fin(ok); });
    return !!callar;
  };
  const { memo, estados, hechos } = mem;
  let i = mem.i >= lo && mem.i <= hi ? mem.i : lo, clean = null;   // cada tramo retoma dentro de lo suyo
  const lesEl = host.closest('.lesson');
  lesEl?.classList.add('has-explora');
  // Las teclas de la lección (Enter, flechas) saltarían la explicación: aquí no pasan de este punto.
  const keys = e => {
    if (!['Enter', ' ', 'ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(e.key)) return;
    e.stopPropagation();   // la lección no avanza con estas teclas
    if (!e.target.closest?.('.xp-stage')) return;   // pero la escena sí las recibe: lo enfocado o la figura que lo contiene
    let q = e.target;
    while (q && !q.onkeydown && !q.classList?.contains('xp-stage')) q = q.parentNode;
    q?.onkeydown?.(e);
  };
  document.addEventListener('keydown', keys, true);
  const suelta = () => { document.removeEventListener('keydown', keys, true); libro.remove(); lesEl?.classList.remove('has-explora'); };

  host.innerHTML = `<div class="explora">
    <div class="xp-step"><div class="xp-dice"><p class="xp-meta"><span class="xp-cap"></span><span class="xp-ia" hidden title="La narración de esta lección se generó con inteligencia artificial">Voz con IA</span></p><p class="xp-text"></p></div>
      <div class="xp-lienzo"><div class="xp-stage"></div><div class="xp-read"></div><p class="xp-nota" role="status"></p>
        <div class="xp-idea" aria-live="polite"><span>Idea</span><p></p><button type="button" class="xp-ver" hidden>Ver cómo era</button></div></div></div>
    <footer class="xp-foot"><button type="button" class="xp-back" aria-label="Paso anterior"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button><button type="button" class="btn xp-next" disabled>Seguir</button></footer>
    <div class="xp-sheet" hidden role="dialog" aria-modal="true" aria-label="Capítulos e ideas"><div class="xp-sheet-in"><h4>Capítulos</h4><ol class="xr-caps"></ol><h4>Lo que llevas construido</h4><ol class="xp-hechas"></ol><button type="button" class="btn ghost xp-sheet-x">Volver</button></div></div>
  </div>`;
  // El botón de los capítulos y las ideas va en la cabecera de la lección (js/leccion.js), junto al sonido.
  const libro = document.createElement('button');
  libro.type = 'button'; libro.className = 'icon-btn xp-ideas'; libro.setAttribute('aria-label', 'Capítulos e ideas');
  libro.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18h16M6 13h12M8 8h8"/></svg><b>0</b>';
  (lesEl?.querySelector('.lt-der') || host.querySelector('.xp-meta')).prepend(libro);
  const $x = q => host.querySelector(q);
  const root = $x(".explora"), step = $x('.xp-step'), stage = $x('.xp-stage'), read = $x('.xp-read'), nota = $x('.xp-nota');
  const rotulo = $x('.xp-idea > span'), frase = $x('.xp-idea > p'), ver = $x('.xp-ver');
  let comprueba = null, tocado = false, ganado = 0;   // pasos con `revisa`: se mueve, se responde y solo «Comprobar» califica
  const idea = $x('.xp-idea'), next = $x('.xp-next'), back = $x('.xp-back'), sheet = $x('.xp-sheet');
  // La lección pasa de video a ejercicios deslizando: aquí el dedo es para la escena, así que el gesto no sale.
  root.addEventListener('touchstart', e => e.stopPropagation(), { passive: true });
  if (typeof ATM !== 'undefined') ATM.pon($x('.xp-lienzo'), lesson.id);   // el motivo del mundo, en el lienzo, detrás de la escena (js/explora-atmosfera.js)

  // El andamio: si la lección tiene explicaciones (`muestra`), guarda sus ideas (los conceptos); si no, las de cada paso.
  const conMuestra = def.pasos.some(p => p.tipo === 'muestra');
  const ideas = () => def.pasos.filter((p, k) => hechos[k] && !p.relato && (conMuestra ? p.tipo === 'muestra' : p.tipo !== 'apuesta' && p.tipo !== 'cierre')).map(p => p.idea);
  function chrome() {
    const p = def.pasos[i];
    $x('.xp-cap').textContent = def.caps[p.cap];
    const nIdeas = ideas().length;
    libro.lastChild.textContent = nIdeas; libro.setAttribute('aria-label', `Capítulos e ideas: llevas ${nIdeas}`);
    back.disabled = i === lo;
    const pide = p.revisa && !hechos[i];
    next.disabled = pide ? !tocado : !hechos[i];
    next.textContent = pide ? 'Comprobar' : i !== hi ? 'Seguir' : opts.clip?.fin ? 'Terminar' : 'A practicar';
    idea.classList.toggle('show', !!hechos[i] || idea.classList.contains('falla'));
    if (typeof exploraEscena === 'function') exploraEscena(root);   // en computador la escena llena el lienzo (js/escritorio.js)
    opts.onPaso?.();   // la lección pinta el avance
  }
  // El recuadro de abajo: la idea del paso o, tras un fallo, qué revisar.
  function dice(t, falla) {
    rotulo.textContent = falla ? 'Todavía no' : 'Idea'; frase.innerHTML = tex(t);
    idea.classList.toggle('falla', !!falla); idea.classList.remove('gana'); ver.hidden = !(falla > 1);
  }
  function cumple(first) {
    hechos[i] = true;
    dice(def.pasos[i].idea);
    if (first) {
      XS.idea();
      xpChispas(stage);
      idea.classList.remove('gana'); void idea.offsetWidth; idea.classList.add('gana');
      if (!xpStill()) libro.animate([{ transform: 'scale(1.25)' }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' });
    }
    chrome();
  }
  function show(dir = 1) {
    clean?.(); clean = null; silencio();
    mem.i = i;
    if (typeof ATM !== 'undefined') ATM.mueve($x('.xp-lienzo'), i);
    const k = i, p = def.pasos[i], t = XP[p.tipo];   // k: este paso; una escena vieja no escribe en el paso que se ve ahora
    let s = estados[i] ?? t.ini(p);
    $x('.xp-text').innerHTML = (def.molde && p.conecta ? `<span class="xp-lazo">${xpLazoDe(p.conecta)}</span>` : '') + xpPalabras(p.texto, 22);
    $x('.xp-text').classList.toggle('largo', String(p.texto).length > 110);
    XS.whoosh(dir);
    dice(p.idea); tocado = !!estados[i];
    nota.textContent = '';
    stage.onclick = null; stage.className = `xp-stage t-${p.tipo}`;
    // Renglón de la cuenta y frase con que la escena responde (un aviso de error la tapa hasta el siguiente movimiento).
    // Lo que cambia entra suave: la cuenta se funde y la frase nueva entra palabra a palabra (si no cambió, no se toca).
    let ya = { lee: null, dice: null };
    const leer = () => {
      const l = t.lee(s, p), d = t.dice?.(s, p) || '';
      if (l !== ya.lee) { ya.lee = l; read.innerHTML = tex(l); if (p.tipo === 'muestra') { read.classList.remove('swap'); void read.offsetWidth; read.classList.add('swap'); } }
      if (d !== ya.dice || nota.classList.contains('aviso')) {
        ya.dice = d; nota.classList.remove('aviso');
        nota.innerHTML = p.tipo === 'muestra' ? xpPalabras(d) : tex(d);
      }
    };
    const api = {
      memo, ideas,
      calla: () => { if (k === i) silencio(); },
      decir: (txt, fin) => (k === i ? decir(txt, ok => { if (k === i) fin(ok); }) : false),
      nota: m => { if (k !== i) return; if (!m) return leer(); nota.classList.add('aviso'); nota.textContent = m; },
      // vivo: el dedo sigue arrastrando; se actualiza el renglón pero la meta se mira al soltar.
      set(ns, vivo) { if (k !== i) return; if (p.revisa && !hechos[k] && ns.pred !== s.pred) { dice(p.idea); idea.classList.remove('show'); } s = estados[k] = ns; leer(); if (p.revisa && !hechos[k] && !tocado) { tocado = true; next.disabled = false; } if (!p.revisa && !vivo && !hechos[k] && t.ok(s, p)) cumple(true); },
    };
    const monta = () => { clean = XPD[p.tipo](stage, p, s, api) || null; };
    monta();
    let fallos = 0;
    const gana = first => { ganado = Date.now(); s = estados[k] = { ...s, fin: true }; clean?.fin?.(s); leer(); cumple(first); idea.scrollIntoView?.({ block: 'nearest', behavior: xpStill() ? 'auto' : 'smooth' }); };
    comprueba = () => {
      if (clean?.ocupada?.()) return;   // las que no eran todavía están volviendo a la bandeja
      if (t.comprueba) {   // por pasos (el orden de las operaciones): lo que está bien se hace y se sigue
        const r = t.comprueba(s, p);
        if (r.s) { s = estados[k] = r.s; clean.pon(s); leer(); if (t.ok(s, p)) return gana(true); fallos = 0; dice(p.idea); chrome(); nota.textContent = r.bien; ya.dice = null; return; }
        XS.nope(); dice(r.nota, r.gratis ? Math.max(1, fallos) : ++fallos); return chrome();
      }
      if (t.ok(s, p)) return gana(true);
      XS.nope(); dice(xpFalla(s, p), ++fallos); clean?.falla?.(s); chrome();
      idea.scrollIntoView?.({ block: 'nearest', behavior: xpStill() ? 'auto' : 'smooth' });
    };
    ver.onclick = () => { clean?.(); s = t.sol(p); monta(); gana(false); next.focus({ preventScroll: true }); };
    if (p.tipo !== 'muestra') decir(p.texto, () => {});   // en la práctica se dice el enunciado; la explicación dice lo suyo
    // La frase siguiente, lista antes de llegar.
    if (voces) for (const q of [def.pasos[i + 1]].filter(Boolean)) [q.texto, ...(q.momentos || []).map(m => m.dice)].forEach(x => voces[x] && XS.carga(vozBase + voces[x].f));
    leer();
    if (p.tipo === 'cierre') hechos[i] = true;
    chrome();
    if (!xpStill()) step.animate([{ opacity: 0, transform: `translateX(${dir * 28}px)` }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' });
    step.scrollTop = 0;
  }
  next.onclick = e => { if (e.detail > 1 && Date.now() - ganado < 500) return;   // el segundo toque de un doble toque no se salta el porqué
    if (def.pasos[i].revisa && !hechos[i]) return comprueba?.(); if (i === hi) return opts.onEnd?.(); i++; show(1); };
  back.onclick = () => { if (i > lo) { i--; show(-1); } };
  libro.onclick = () => {
    const l = ideas(), caps = exploraCapitulos(def.caps, def.pasos, hechos, [lo, hi]), cap = def.pasos[i].cap;
    // Capítulos: se puede volver a uno ya visto de esta parte.
    sheet.querySelector('.xr-caps').innerHTML = caps.map((c, k) => `<li class="${k === cap ? 'now' : ''}${c.hecho >= 1 ? ' done' : ''}"><button type="button" data-ir="${c.ir ?? ''}"${c.ir == null || k === cap ? ' disabled' : ''}${k === cap ? ' aria-current="step"' : ''}>
      <i>${c.hecho >= 1 ? ICON.check : k + 1}</i><span>${esc(c.t)}</span></button></li>`).join('');
    sheet.querySelector('.xp-hechas').innerHTML = l.length ? l.map(t => `<li>${tex(t)}</li>`).join('') : '<li class="none">Aún nada: cada paso que resuelvas deja aquí su idea.</li>';
    sheet.hidden = false; sheet.querySelector('.xp-sheet-x').focus({ preventScroll: true });
  };
  const cierraHoja = () => { sheet.hidden = true; libro.focus({ preventScroll: true }); };
  sheet.onclick = e => {
    const b = e.target.closest('button[data-ir]');
    if (b && b.dataset.ir !== '') { const k = +b.dataset.ir, d = k > i ? 1 : -1; cierraHoja(); if (k !== i) { i = k; show(d); } }
    else if (e.target === sheet || e.target.closest('.xp-sheet-x')) cierraHoja();
  };
  sheet.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); cierraHoja(); } });

  return {
    // Se empieza cuando llega la lista de voces (o a los 0.8 s, sin voz): así el primer enunciado también se dice.
    play() { let ya = false; const va = () => { if (!ya && !muerto) { ya = true; show(1); } }; lista.then(va); setTimeout(va, 800); },
    // Al callar a mitad de frase se sigue con el tiempo de lectura (el botón vive en la cabecera de la lección).
    sonido(on) { if (!on) { const f = pendiente; silencio(); f?.(false); } },
    destroy() { muerto = true; clean?.(); clean = null; silencio(); suelta(); host.innerHTML = ''; },
  };
}
