// Kit de los laboratorios virtuales (spec 2026-11-30-laboratorios-virtuales-design): el error de medida, la regla de la
// prueba justa, el cuaderno de ensayos y su gráfica. Todo es puro (texto y números). Va después de explora-kit.js.
const LAB = (() => {
  // Error de medida de ±0.01, fijo para cada `clave`: repetir da lecturas un poco distintas y la calificación no cambia.
  function ruido(clave) {
    let h = 2166136261;
    for (const c of String(clave)) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
    return [-0.01, 0, 0.01][(h >>> 8) % 3];
  }

  // Prueba justa: entre los ensayos hay tres o más con todo igual menos `meta`, con tres valores distintos de `meta` que
  // además cumplan `cumple(valores)`. Devuelve sus posiciones, o null.
  function justa(ensayos, meta, vars, cumple = () => true) {
    const grupos = new Map();
    ensayos.forEach((e, i) => {
      const k = vars.filter(v => v !== meta).map(v => e[v]).join('|');
      if (!grupos.has(k)) grupos.set(k, new Map());
      grupos.get(k).set(e[meta], i);   // de un valor repetido queda el último ensayo
    });
    for (const g of grupos.values()) if (g.size >= 3 && cumple([...g.keys()])) return [...g.values()].sort((a, b) => a - b);
    return null;
  }

  // cols: [[clave, título]]; filas: [{ celdas: [texto], cls }].
  function cuadernoHTML(cols, filas) {
    if (!filas.length) return '<p class="lab-vacio">Aún no hay ensayos. Cada vez que sueltes, se anota una fila.</p>';
    return `<table class="lab-tabla"><thead><tr><th scope="col">#</th>${cols.map(c => `<th scope="col">${c[1]}</th>`).join('')}</tr></thead><tbody>${filas.map((f, i) =>
      `<tr class="${f.cls || ''}"><th scope="row">${i + 1}</th>${f.celdas.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }

  // Un punto por ensayo. { xs: [[valor, rótulo]], ymax, puntos: [{ x, y, cls }], et (eje vertical), banda: [lo, hi] }.
  function graficaSVG({ xs, ymax, puntos, et, banda }) {
    const W = 340, H = 148, X0 = 44, X1 = 312, Y0 = 118, Y1 = 22, vals = xs.map(x => x[0]), lo = Math.min(...vals), hi = Math.max(...vals);
    const n = v => Math.round(v * 10) / 10, X = v => n(X0 + (v - lo) / (hi - lo || 1) * (X1 - X0)), Y = v => n(Y0 - v / ymax * (Y0 - Y1));
    let h = banda ? `<rect class="lab-banda" x="${X0 - 8}" y="${Y(banda[1])}" width="${X1 - X0 + 16}" height="${n(Y(banda[0]) - Y(banda[1]))}"/>` : '';
    const paso = ymax > 4 ? 2 : 1;
    for (let v = 0; v <= ymax; v += paso) h += `<line class="lab-reja" x1="${X0 - 8}" y1="${Y(v)}" x2="${X1 + 8}" y2="${Y(v)}"/><text class="lab-lb" x="${X0 - 18}" y="${n(Y(v) + 4)}">${v}</text>`;
    for (const [v, t] of xs) h += `<text class="lab-lb" x="${X(v)}" y="${Y0 + 20}">${t}</text>`;
    for (const p of puntos) h += `<circle class="lab-punto ${p.cls || ''}" cx="${X(p.x)}" cy="${Y(Math.min(p.y, ymax))}" r="5"/>`;
    return `<svg class="lab-graf" viewBox="0 0 ${W} ${H}" role="img" aria-label="Gráfica de ${et} con ${puntos.length} ensayos"><text class="lab-et" x="6" y="12">${et}</text>${h}</svg>`;
  }

  return { ruido, justa, cuadernoHTML, graficaSVG };
})();
