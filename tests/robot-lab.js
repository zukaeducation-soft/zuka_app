// Robot de los laboratorios virtuales. En la página (servidor local):
//   eval(await (await fetch('/tests/robot-lab.js')).text());
//   await __lab.corre('pendulo')                     → las cuatro misiones bien resueltas ('disolucion' para el otro)
//   await __lab.corre('disolucion', { mal: true })   → con ensayos que no sirven
// Maneja el aparato con el teclado (lo mismo que hace el dedo) y devuelve lo que dijo la app en cada misión.
window.__lab = (() => {
  const espera = ms => new Promise(r => setTimeout(r, ms));
  const $ = s => document.querySelector(s);
  const tecla = (el, key) => el.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
  // Lleva un deslizador (regla, nivel, termómetro) hasta `v` con las flechas.
  const lleva = (sel, v, mas, menos) => {
    const el = $(sel);
    for (let i = 0; el && i < 40 && +el.getAttribute('aria-valuenow') !== v; i++) tecla(el, +el.getAttribute('aria-valuenow') < v ? mas : menos);
  };
  const LABS = {
    pendulo: {
      mundo: 'icf-cn-indaga', modelo: () => PENDULO,
      async ensayo(e) {
        lleva('.lab-tope', e.L, 'ArrowDown', 'ArrowUp');
        tecla($(`.lab-pesa[data-m="${e.m}"]`), 'Enter');
        $(`.lab-lugares [data-g="${e.g}"]`)?.click();
        tecla($('.lab-bola'), 'Enter');   // suelta
        tecla($('.lab-bola'), 'Enter');   // anota ya
        await espera(30);
      },
      flojos: p => (p.meta === 'reloj' ? [{ ...p.ini, L: 0.3 }] : PENDULO.solucion(p).ensayos.map((e, i) => ({ ...e, L: [0.4, 0.8, 1.6][i], m: [50, 100, 200][i] }))),
    },
    disolucion: {
      mundo: 'icf-cn-gases', modelo: () => DISOL,
      async ensayo(e) {
        lleva('.lab-gramos.lab-asa', e.m, 'ArrowUp', 'ArrowDown');
        lleva('.lab-nivel.lab-asa', e.w, 'ArrowUp', 'ArrowDown');
        lleva('.lab-termo.lab-asa', e.T, 'ArrowUp', 'ArrowDown');
        tecla($('.lab-monton'), 'Enter');   // echa
        tecla($('.lab-monton'), 'Enter');   // anota ya
        await espera(30);
      },
      flojos: p => [10, 20, 30].map(m => ({ ...p.ini, m })),
    },
  };
  async function mision(nombre, p, mal) {
    const L = LABS[nombre], ensayos = mal ? L.flojos(p) : L.modelo().solucion(p).ensayos;
    for (const e of ensayos) await L.ensayo(e);
    if (p.ops) $(`.lab-opciones [data-i="${mal ? (p.va + 1) % p.ops.length : p.va}"]`).click();
    await espera(80);
    const listo = !$('.lesson-foot .btn').disabled;
    $('.lesson-foot .btn').click();
    await espera(3600);
    return { meta: p.meta, listo, fb: $('.feedback h4')?.textContent, sol: $('.fb-sol')?.textContent || null,
      nota: $('.xg .xp-nota').textContent, filas: [...document.querySelectorAll('.lab-tabla tbody tr')].map(r => r.innerText.replace(/\s+/g, ' ') + (r.classList.contains('on') ? ' *' : '')) };
  }
  const abre = nombre => {
    const c = courseById('preicfes'), l = c.units.find(u => u.world === LABS[nombre].mundo).labs[0];
    lessonClose?.('learn');
    S.unlockAll = true;
    startLesson(c, l);
    return l;
  };
  async function corre(nombre = 'pendulo', { mal = false, hasta = 4 } = {}) {
    const l = abre(nombre), dicho = [];
    for (let i = 0; i < hasta; i++) {
      await espera(600);
      dicho.push(await mision(nombre, l.ex[i].params, mal));
      if (i < hasta - 1) { $('.feedback .btn').click(); await espera(100); }
    }
    return dicho;
  }
  return { corre, abre, mision, ensayo: (nombre, e) => LABS[nombre].ensayo(e) };
})();
