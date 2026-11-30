// Robot del laboratorio del péndulo. En la página (servidor local):
//   eval(await (await fetch('/tests/robot-lab.js')).text());  await __lab.corre()          → las cuatro misiones bien resueltas
//   await __lab.corre({ mal: true })                                                       → con ensayos que no son justos
// Maneja el aparato con el teclado (lo mismo que hace el dedo) y devuelve lo que dijo la app en cada misión.
window.__lab = (() => {
  const espera = ms => new Promise(r => setTimeout(r, ms));
  const $ = s => document.querySelector(s);
  const tecla = (el, key) => el.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
  async function ensayo(e) {
    const marca = $('.lab-tope');
    for (let i = 0; i < 40 && +marca.getAttribute('aria-valuenow') !== e.L; i++) tecla(marca, +marca.getAttribute('aria-valuenow') < e.L ? 'ArrowDown' : 'ArrowUp');
    tecla($(`.lab-pesa[data-m="${e.m}"]`), 'Enter');
    $(`.lab-lugares [data-g="${e.g}"]`)?.click();
    tecla($('.lab-bola'), 'Enter');   // suelta
    tecla($('.lab-bola'), 'Enter');   // anota ya
    await espera(30);
  }
  async function mision(p, mal) {
    const s = PENDULO.solucion(p);
    const ensayos = !mal ? s.ensayos : p.meta === 'reloj' ? [{ ...p.ini, L: 0.3 }] : s.ensayos.map((e, i) => ({ ...e, L: [0.4, 0.8, 1.6][i], m: [50, 100, 200][i] }));
    for (const e of ensayos) await ensayo(e);
    if (p.meta !== 'reloj') $(`.lab-opciones [data-i="${mal ? (p.va + 1) % p.ops.length : p.va}"]`).click();
    await espera(80);
    const listo = !$('.lesson-foot .btn').disabled;
    $('.lesson-foot .btn').click();
    await espera(3600);
    return { meta: p.meta, listo, fb: $('.feedback h4')?.textContent, sol: $('.fb-sol')?.textContent || null,
      nota: $('.xg .xp-nota').textContent, filas: [...document.querySelectorAll('.lab-tabla tbody tr')].map(r => r.innerText.replace(/\s+/g, ' ') + (r.classList.contains('on') ? ' *' : '')) };
  }
  async function corre({ mal = false, hasta = 4 } = {}) {
    const c = courseById('preicfes'), l = c.units.find(u => u.world === 'icf-cn-indaga').labs[0];
    lessonClose?.('learn');
    S.unlockAll = true;
    startLesson(c, l);
    const dicho = [];
    for (let i = 0; i < hasta; i++) {
      await espera(500);
      dicho.push(await mision(l.ex[i].params, mal));
      if (i < hasta - 1) { $('.feedback .btn').click(); await espera(100); }
    }
    return dicho;
  }
  return { corre, ensayo, mision };
})();
