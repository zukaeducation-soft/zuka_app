// Arma el viaje (spec 2026-11-24-ejercicios-explora): con dos cartas de sumar o restar se va de `desde` a `meta`. La ficha no
// se mueve hasta comprobar. params = { min, max, desde, meta, cartas: [{ t: '- (-8)', d: 8 }] }   state = { en: [carta | null, …] }
XG.juego('arma-viaje', {
  ensaya: true,
  errores: [
    // Una carta se leyó al revés: cambiándola por su contraria el viaje sí llega.
    { si: (s, p) => { const en = s.en.filter(i => i != null); if (en.length < 2) return false; const t = p.desde + en.reduce((a, i) => a + p.cartas[i].d, 0); return t !== p.meta && en.some(i => t - 2 * p.cartas[i].d === p.meta); },
      dice: 'Una de tus cartas camina al revés de lo que crees. Restar un negativo avanza hacia la derecha; sumar un negativo retrocede.',
      ej(p) { const g = GAMES['arma-viaje'].solve(p).en; for (const k of [0, 1]) { const j = p.cartas.findIndex((c, i) => !g.includes(i) && c.d === -p.cartas[g[k]].d); if (j >= 0) return { en: g.map((x, i) => (i === k ? j : x)) }; } return { en: [g[0], p.cartas.findIndex((c, i) => !g.includes(i))] }; } },
    { si: () => true,
      dice: (s, p) => { const t = s.en.filter(i => i != null).reduce((a, i) => a + p.cartas[i].d, 0), f = p.meta - p.desde; return `De ${XG.menos(p.desde)} a ${XG.menos(p.meta)} hay ${Math.abs(f)} pasos hacia la ${f > 0 ? 'derecha' : 'izquierda'}; tus dos cartas juntas mueven ${Math.abs(t)} hacia la ${t >= 0 ? 'derecha' : 'izquierda'}.`; } },
  ],
  ini: () => ({ en: [null, null] }),
  listo: s => s.en.every(i => i != null),
  ok: (s, p) => s.en.every(i => i != null) && s.en[0] !== s.en[1] && p.desde + s.en.reduce((t, i) => t + p.cartas[i].d, 0) === p.meta,
  sol(p) {
    for (let i = 0; i < p.cartas.length; i++) for (let j = i + 1; j < p.cartas.length; j++) if (p.desde + p.cartas[i].d + p.cartas[j].d === p.meta) return { en: [i, j] };
    return null;
  },
  texto(p) { const [i, j] = this.solve(p).en; return `$${p.desde} ${p.cartas[i].t} ${p.cartas[j].t} = ${p.meta}$`; },
  monta(stage, p, ui) {
    stage.innerHTML = '<div class="xg-lona"></div><div class="xg-frase"></div><div class="xp-tray" data-drop data-tray></div>';
    const [lona, frase, tray] = stage.children;
    const R = XG.recta(lona, { min: p.min, max: p.max, alto: 142, y: 98 });
    const meta = `<circle class="xp-goal" cx="${R.X(p.meta)}" cy="${R.y}" r="18"/>`;
    R.bajo.innerHTML = meta; R.din.innerHTML = XG.ficha(R.X(p.desde), R.y, p.desde);
    const carta = i => `$${p.cartas[i].t}$`;
    function draw() {
      frase.innerHTML = `<b>${XG.menos(p.desde)}</b>` + ui.s.en.map((i, k) => `<button type="button" class="xp-slot${i != null ? ' full' : ''}" data-drop data-k="${k}" aria-label="casilla ${k + 1}">${i != null ? tex(carta(i)) : ''}</button>`).join('') + `<span>=</span><b class="xg-meta">${XG.menos(p.meta)}</b>`;
      tray.innerHTML = p.cartas.map((_, i) => (ui.s.en.includes(i) ? '' : `<button type="button" class="xp-chip" data-i="${i}">${tex(carta(i))}</button>`)).join('');
    }
    const pon = (i, k) => { const en = ui.s.en.map(x => (x === i ? null : x)); if (k != null) en[k] = i; ui.set({ en }); XS.pop(); xpTick(); draw(); stage.querySelector(k != null ? `[data-k="${k}"]` : `[data-i="${i}"]`)?.focus({ preventScroll: true }); };
    XG.arrastra(ui, stage, '.xp-chip, .xp-slot.full', {
      onDrop(el, over) {
        const i = el.dataset.i != null ? +el.dataset.i : ui.s.en[+el.dataset.k];
        pon(i, over.dataset.k != null ? +over.dataset.k : null);
      },
      onTap(el) {
        if (el.dataset.k != null) return pon(ui.s.en[+el.dataset.k], null);
        const k = ui.s.en.indexOf(null);
        if (k >= 0) pon(+el.dataset.i, k);
      },
    });
    draw(); ui.nota('Elige dos cartas. La ficha caminará cuando compruebes.');
    return (ok, prueba) => {
      const corre = (en, despues) => {
        let t = `${p.desde}`;
        ui.lee(`$${t}$`);
        XG.camina(ui, R, p.desde, en.map(i => p.cartas[i]), { cada: (k, x) => { t += ` ${p.cartas[en[k - 1]].t}`; ui.lee(`$${t} = ${x}$`); }, fin: despues });
      };
      frase.hidden = tray.hidden = true;
      ui.nota('');
      corre(ui.s.en, (x, fuera) => {
        if (ok) return ui.nota('Llegó justo al aro.');
        if (prueba) return ui.nota(fuera ? 'Con esas cartas se sale de la recta.' : `Con esas cartas llega a ${XG.menos(x)}.`);
        ui.nota(fuera ? 'Con esas cartas se sale de la recta. Mira las que sí sirven.' : `Con esas cartas llega a ${XG.menos(x)}. Mira las que sí sirven.`);
        ui.espera(1500, () => corre(GAMES['arma-viaje'].solve(p).en, () => XS.merge()));
      });
    };
  },
});
