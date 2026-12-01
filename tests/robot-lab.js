// Robot de los laboratorios virtuales. En la página (servidor local):
//   eval(await (await fetch('/tests/robot-lab.js')).text());
//   await __lab.corre('pendulo')                     → las cuatro misiones bien resueltas (o 'disolucion', 'piston', 'empuje', 'circuito', 'recta', 'planes', 'doble', 'muestras', 'flotar', 'rampa', 'reactivo')
//   await __lab.corre('disolucion', { mal: true })   → con ensayos que no sirven
// Maneja el aparato con el teclado (lo mismo que hace el dedo) y devuelve lo que dijo la app en cada misión.
window.__lab = (() => {
  const espera = ms => new Promise(r => setTimeout(r, ms));
  const $ = s => document.querySelector(s);
  const tecla = (el, key) => el.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
  // Lleva un deslizador (regla, nivel, termómetro, flecha) hasta `v` con las flechas.
  const lleva = (sel, v, mas, menos) => {
    const el = $(sel);
    for (let i = 0; el && i < 40 && +el.getAttribute('aria-valuenow') !== v; i++) tecla(el, +el.getAttribute('aria-valuenow') < v ? mas : menos);
  };
  // Un segundo Enter «anota ya», solo si el primero no anotó solo (con «reducir movimiento» anota de una vez).
  const anotaYa = sel => {
    const filas = () => document.querySelectorAll('.lab-tabla tbody tr').length, antes = filas();
    tecla($(sel), 'Enter');
    if (filas() === antes) tecla($(sel), 'Enter');
  };
  // Mete el bloque en la probeta; un segundo Enter lo hace llegar ya, si iba cayendo.
  const metes = () => {
    tecla($('.lab-bloque'), 'Enter');
    if ($('.lab-bloque').getAttribute('data-dentro') !== '1') tecla($('.lab-bloque'), 'Enter');
  };
  const LABS = {
    reactivo: {
      mundo: 'icf-cn-reacciones', modelo: () => REACTOR,
      async ensayo(e) {
        if ($('.lab-medir').getAttribute('data-fase') === 'despues') tecla($('.lab-medir'), 'Enter');   // vuelve a los reactivos
        lleva('.lab-n-a', e.a, 'ArrowRight', 'ArrowLeft');
        lleva('.lab-n-b', e.b, 'ArrowRight', 'ArrowLeft');
        anotaYa('.lab-medir');   // reacciona (o marca) y anota
        await espera(30);
      },
      flojos: p => (p.meta === 'armar' ? [{ a: 6, b: 3 }] : [{ a: 2, b: 2 }, { a: 4, b: 4 }, { a: 6, b: 6 }]),
    },
    rampa: {
      mundo: 'icf-cn-energia', modelo: () => RAMPA,
      async ensayo(e) {
        const carro = () => $('.lab-carro'), medir = () => tecla($('.lab-medir'), 'Enter');
        $(`.lab-cargas [data-m="${e.m}"]`)?.click();
        $(`.lab-tramos [data-r="${e.r}"]`)?.click();
        if (carro().getAttribute('data-fase') === 'llego') medir();   // vuelve a la salida
        lleva('.lab-carro', e.h, 'ArrowUp', 'ArrowDown');
        anotaYa('.lab-medir');   // suelta (o marca) y anota
        await espera(30);
      },
      flojos: p => (p.meta === 'altura' ? [{ h: 1.4 }] : (p.alturas ? [0.2, 0.45, 1.25] : [1, 1.4, 2.2]).map(h => ({ ...p.ini, h }))),
    },
    flotar: {
      mundo: 'icf-cn-materia', modelo: () => FLOTA,
      async ensayo(e) {
        if (e.d != null) {   // la pieza: se mira en la probeta y se marca la densidad
          if ($('.lab-bloque').getAttribute('data-dentro') !== '1') metes();
          lleva('.lab-dens', e.d, 'ArrowRight', 'ArrowLeft');
          tecla($('.lab-medir'), 'Enter');
        } else {
          $(`.lab-mat [data-m="${e.m}"]`)?.click();
          $(`.lab-tam [data-v="${e.v}"]`)?.click();
          $(`.lab-liq [data-l="${e.l}"]`)?.click();
          if ($('.lab-bloque').getAttribute('data-dentro') === '1') tecla($('.lab-bloque'), 'Enter');   // vuelve a la balanza
          metes();
        }
        await espera(30);
      },
      flojos: p => (p.meta === 'densidad' ? [{ d: 1.5 }] : [{ m: 'madera', v: 20, l: 'agua' }, { m: 'madera', v: 50, l: 'agua' }, { m: 'aluminio', v: 50, l: 'agua' }]),
    },
    muestras: {
      mundo: 'icf-ma-datos', modelo: () => ENCUESTA,
      async ensayo(e) {
        $(`.lab-donde [data-m="${e.m}"]`)?.click();
        $(`.lab-cuantos [data-n="${e.n}"]`)?.click();
        tecla($('.lab-medir'), 'Enter');   // encuesta y anota
        await espera(30);
      },
      flojos: () => [{ m: 'todos', n: 10 }, { m: 'canchas', n: 25 }, { m: 'club', n: 50 }],
    },
    doble: {
      mundo: 'icf-ma-proporcion', modelo: () => DOBLE,
      async ensayo(e) {
        $(`.lab-tiendas [data-t="${e.t}"]`)?.click();
        // El marcador puede ir de media en media: se lleva con Inicio y las flechas.
        const asa = $('.lab-dq');
        tecla(asa, 'Home');
        for (let i = 0; i < 40 && +asa.getAttribute('aria-valuenow') < e.q; i++) tecla(asa, 'ArrowRight');
        tecla($('.lab-medir'), 'Enter');   // mide y anota
        await espera(30);
      },
      flojos: p => [1, 3, 5].map(q => ({ ...p.ini, q })),
    },
    planes: {
      mundo: 'icf-ma-lineal', modelo: () => TARIFAS,
      async ensayo(e) {
        for (const l of ['a', 'b']) if (e[l]) {
          lleva(`.lab-pf-${l}.lab-asa`, e[l][0], 'ArrowUp', 'ArrowDown');
          lleva(`.lab-pt-${l}.lab-asa`, e[l][1], 'ArrowUp', 'ArrowDown');
        }
        lleva('.lab-x-k.lab-asa', e.x, 'ArrowRight', 'ArrowLeft');
        tecla($('.lab-medir'), 'Enter');   // cotiza y anota
        await espera(30);
      },
      flojos: p => (p.meta === 'cruce' ? [1, 2, 3].map(x => ({ ...p.ini, x })) : [[0, 1], [4, 2], [8, 3]].map(v => ({ ...p.ini, [p.meta === 'armar' ? 'b' : 'a']: v }))),
    },
    recta: {
      mundo: 'icf-ma-datos', modelo: () => RECTA,   // (promedio, mediana y moda)
      async ensayo(e) {
        e.d.forEach((v, i) => lleva(`.lab-d-${i}`, v, 'ArrowRight', 'ArrowLeft'));
        tecla($('.lab-medir'), 'Enter');   // mide y anota
        await espera(30);
      },
      flojos: () => [{ d: [1, 2, 3, 4, 5] }, { d: [2, 2, 3, 4, 6] }, { d: [3, 2, 3, 4, 7] }],
    },
    circuito: {
      mundo: 'icf-cn-electrico', modelo: () => CIRCUITO,
      async ensayo(e) {
        $(`.lab-pila [data-v="${e.V}"]`)?.click();
        for (const i of [0, 1, 2]) {
          const sw = $(`.lab-sw-${i}`);
          if (sw.getAttribute('aria-checked') !== String(e.on[i])) tecla(sw, 'Enter');
          for (const j of [0, 1, 2]) {
            const c = $(`.lab-c-${i}-${j}`);
            if (+c.getAttribute('data-b') !== e.s[i][j]) tecla(c, 'Enter');
          }
        }
        tecla($('.lab-medir'), 'Enter');   // mide y anota
        await espera(30);
      },
      flojos: p => [CIRCUITO.arma(p.ini.V, [1]), CIRCUITO.arma(p.ini.V, [2]), CIRCUITO.arma(p.ini.V, [1, 1])],
    },
    empuje: {
      mundo: 'icf-cn-movimiento', modelo: () => EMPUJE,
      async ensayo(e) {
        $(`.lab-fichas-m [data-m="${e.m}"]`)?.click();
        $(`.lab-fichas-s [data-s="${e.s}"]`)?.click();
        lleva('.lab-empuje.lab-asa', e.F, 'ArrowUp', 'ArrowDown');
        tecla($('.lab-empujar'), 'Enter');   // empuja y anota
        await espera(30);
      },
      flojos: p => [10, 20, 30].map(F => ({ ...p.ini, F })),
    },
    piston: {
      mundo: 'icf-cn-gases', modelo: () => PISTON,
      async ensayo(e) {
        lleva('.lab-embolo.lab-asa', e.V, 'ArrowUp', 'ArrowDown');
        lleva('.lab-termo.lab-asa', e.T, 'ArrowUp', 'ArrowDown');
        $(`.lab-cantidad [data-n="${e.n}"]`)?.click();
        tecla($('.lab-medir'), 'Enter');   // mide y anota
        await espera(30);
      },
      flojos: p => [4, 5, 7].map(V => ({ ...p.ini, V })),
    },
    pendulo: {
      mundo: 'icf-cn-indaga', modelo: () => PENDULO,
      async ensayo(e) {
        lleva('.lab-tope', e.L, 'ArrowDown', 'ArrowUp');
        tecla($(`.lab-pesa[data-m="${e.m}"]`), 'Enter');
        $(`.lab-lugares [data-g="${e.g}"]`)?.click();
        anotaYa('.lab-bola');   // suelta y anota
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
        anotaYa('.lab-monton');   // echa y anota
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
    const c = courseById('preicfes'), l = c.units.find(u => u.world === LABS[nombre].mundo).labs.find(x => x.id === `icf-lab-${nombre}`);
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
