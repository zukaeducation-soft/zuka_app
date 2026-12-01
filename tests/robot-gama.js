// Robot de la identidad (spec 2026-12-01-identidad-zuka): lista los colores vivos que se ven en pantalla y no son de la gama
// de Zuka (de la lima al azul) ni un estado (rojo de error, ámbar de aviso y racha). En la página: eval del archivo y
// `__gama.mira()` revisa lo que hay en pantalla; `await __gama.run()` recorre las vistas principales en los dos temas.
(() => {
  const rgb = s => { const k = s.match(/color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)(?: \/ ([\d.]+))?\)/); if (k) return [k[1] * 255, k[2] * 255, k[3] * 255, k[4] === undefined ? 1 : +k[4]];
    const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[\s,/]+/).map(Number); return [p[0], p[1], p[2], p[3] ?? 1]; };
  const hsl = ([r, g, b]) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, l = (mx + mn) / 2; if (!d) return [0, 0, l];
    const h = (mx === r ? ((g - b) / d) % 6 : mx === g ? 2 + (b - r) / d : 4 + (r - g) / d) * 60; return [(h + 360) % 360, d / (1 - Math.abs(2 * l - 1)), l]; };
  // De la gama: tono entre 80° (lima) y 232° (azul). Estados: rojo o rosa de error (330°–15°) y ámbar o naranja (15°–55°).
  const clase = c => { const [h, s, l] = hsl(c); if (s < 0.28 || l < 0.08 || l > 0.95) return 'neutro'; if (h >= 80 && h <= 232) return 'gama'; if (h >= 330 || h < 15) return 'rojo'; if (h < 55) return 'ambar'; return 'fuera'; };
  const nombre = el => el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.') : (el.className?.baseVal ? '.' + el.className.baseVal.split(/\s+/)[0] : ''));
  function mira(raiz = document.querySelector('#app') || document.body, { estados = false } = {}) {
    const out = {};
    for (const el of raiz.querySelectorAll('*')) {
      if (el.closest('.m-hello, .mascot, canvas, .katex, #landing, #boot, .xlab')) continue;
      const r = el.getBoundingClientRect(); if (!r.width || !r.height || r.top > innerHeight * 5) continue;
      const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none') continue;
      const vistos = [];
      for (const [prop, v] of [['fondo', cs.backgroundColor], ['letra', el.childElementCount === 0 && el.textContent.trim() ? cs.color : ''], ['borde', parseFloat(cs.borderTopWidth) ? cs.borderTopColor : ''],
        ['relleno', el instanceof SVGElement ? cs.fill : ''], ['trazo', el instanceof SVGElement ? cs.stroke : '']]) {
        const c = v && rgb(v); if (!c || c[3] < 0.35) continue;
        const k = clase(c); if (k === 'fuera' || (estados && (k === 'rojo' || k === 'ambar'))) vistos.push(`${prop} ${k} rgb(${c.slice(0, 3).map(Math.round).join(',')})`);
      }
      for (const m of (cs.backgroundImage.match(/rgba?\([^)]+\)|color\(srgb [^)]+\)/g) || [])) { const c = rgb(m); if (c && c[3] >= 0.35 && clase(c) === 'fuera') vistos.push(`degradado fuera rgb(${c.slice(0, 3).map(Math.round).join(',')})`); }
      for (const v of vistos) { const k = `${nombre(el)} · ${v}`; out[k] = (out[k] || 0) + 1; }
    }
    return Object.entries(out).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${n}× ${k}`);
  }
  const espera = ms => new Promise(r => setTimeout(r, ms));
  async function run(curso = 'algebra', opts) {
    const out = {}, tema0 = document.documentElement.dataset.theme;
    const vistas = [['inicio', () => go('home')], ['mis cursos', () => go('cursos')], ['curso', () => openCourse(curso)], ['mundo', () => document.querySelector('.wnode, .comp-mundo')?.click()],
      ['gimnasio', () => go('gym')], ['tutorías', () => go('tutorias')], ['tienda', () => go('tienda')], ['perfil', () => go('profile')]];
    for (const tema of ['light', 'dark']) {
      document.documentElement.dataset.theme = tema;
      for (const [nom, abre] of vistas) { try { abre(); } catch (e) { out[`${tema} · ${nom}`] = ['no abre: ' + e.message]; continue; } await espera(700); const mal = mira(undefined, opts); if (mal.length) out[`${tema} · ${nom}`] = mal; }
    }
    document.documentElement.dataset.theme = tema0; go('home');
    return out;
  }
  window.__gama = { run, mira, clase };
})();
