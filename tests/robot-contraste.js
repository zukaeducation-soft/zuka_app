// Robot de contraste de la interfaz (reglas de la skill ui-ux-pro-max: texto 4.5 : 1, texto grande 3 : 1, en los dos temas).
// En la página: eval del archivo y `await __contraste.run()` recorre Inicio, Mis cursos, un curso, un mundo, Tutorías, Tienda
// y Perfil en claro y oscuro y devuelve los textos visibles que no llegan. `__contraste.mira()` revisa solo lo que hay en pantalla.
(() => {
  const rgb = s => { const k = s.match(/color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)(?: \/ ([\d.]+))?\)/); if (k) return { r: k[1] * 255, g: k[2] * 255, b: k[3] * 255, a: k[4] === undefined ? 1 : +k[4] };
    const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[\s,/]+/).map(Number); return { r: p[0], g: p[1], b: p[2], a: p[3] ?? 1 }; };
  const lum = ({ r, g, b }) => { const c = [r, g, b].map(v => v / 255).map(x => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const sobre = (f, b) => ({ r: f.r * f.a + b.r * (1 - f.a), g: f.g * f.a + b.g * (1 - f.a), b: f.b * f.a + b.b * (1 - f.a), a: 1 });
  // Fondos posibles detrás de un texto: se apilan los fondos de los ancestros hasta uno opaco. Si uno es un degradado opaco,
  // devuelve cada color del degradado (el texto debe leerse sobre todos); sobre una foto no se mide.
  function fondos(el) {
    const capas = [];
    for (let e = el; e; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (/url\(/.test(cs.backgroundImage)) return null;
      if (/gradient/.test(cs.backgroundImage)) {
        const cols = (cs.backgroundImage.match(/rgba?\([^)]+\)|color\(srgb [^)]+\)/g) || []).map(rgb).filter(c => c && c.a === 1);
        if (cols.length >= 2) return cols.map(c => capas.reduceRight((bb, k) => sobre(k, bb), c));
      }
      const c = rgb(cs.backgroundColor);
      if (c && c.a > 0) { capas.push(c); if (c.a === 1) break; }
    }
    let b = rgb(getComputedStyle(document.documentElement).backgroundColor) || { r: 255, g: 255, b: 255, a: 1 };
    for (const c of capas.reverse()) b = sobre(c, b);
    return [b];
  }
  function mira(raiz = document.body) {
    const mal = [], vistos = new Set();
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      const t = n.nodeValue.trim(), el = n.parentElement;
      if (!t || !el || vistos.has(el) || el.closest('svg, canvas, .katex, [aria-hidden="true"], .hm-sr, #landing, #boot, .node-n')) continue;
      vistos.add(el);
      const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
      if (!r.width || !r.height || cs.visibility === 'hidden' || +cs.opacity < 0.5 || r.bottom < 0 || r.top > innerHeight * 4) continue;
      if (el.closest(':disabled, [aria-disabled="true"]')) continue;
      const f = rgb(cs.color), bs = fondos(el);
      if (!f || !bs) continue;
      const k = Math.min(...bs.map(b => { const c = sobre(f, b), [x, y] = [lum(c), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); }));
      const px = parseFloat(cs.fontSize), grande = px >= 24 || (px >= 18.66 && +cs.fontWeight >= 700), min = grande || t === '★' ? 3 : 4.5;   // una estrella es un dibujo, no texto
      if (k < min) mal.push({ k: +k.toFixed(2), min, px, t: t.slice(0, 28), el: el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).join('.') : ''), color: cs.color });
    }
    return mal;
  }
  const espera = ms => new Promise(r => setTimeout(r, ms));
  async function run(curso = 'preuda') {
    const out = {}, tema0 = document.documentElement.dataset.theme;
    const quieto = document.head.appendChild(Object.assign(document.createElement('style'), { textContent: '*, *::before, *::after { transition: none !important; animation: none !important; }' }));
    const vistas = [['inicio', () => go('home')], ['mis cursos', () => go('cursos')], ['curso', () => openCourse(curso)], ['mundo', () => document.querySelector('.wnode, .comp-mundo')?.click()],
      ['practicar', () => go('practicar')], ['gimnasio', () => go('gym')], ['tutorías', () => go('tutorias')], ['tienda', () => go('tienda')], ['perfil', () => go('profile')]];
    for (const tema of ['light', 'dark']) {
      document.documentElement.dataset.theme = tema;
      for (const [nom, abre] of vistas) {
        try { abre(); } catch (e) { out[`${tema} · ${nom}`] = 'no abre: ' + e.message; continue; }
        await espera(700);
        const mal = mira(document.querySelector('#app'));
        if (mal.length) out[`${tema} · ${nom}`] = mal;
      }
    }
    quieto.remove(); document.documentElement.dataset.theme = tema0; go('home');
    return out;
  }
  window.__contraste = { run, mira };
})();
