// Ejercicios con el mismo lenguaje que la explicación (spec 2026-11-23-explora-leccion-interactiva, sección «Ejercicios»):
// en una lección con explicación Explora, los juegos que vienen después usan el fondo, las superficies, la tinta, los
// sonidos y la tipografía de la explicación. Las demás lecciones no cambian.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const css = read('css/styles.css'), xcss = read('css/explora.css');
const kit = loadScripts(['js/games/kit.js']);
const T = get(kit, 'EXPLORA_TOKENS'), P = get(kit, 'PALETTE');
const setCourse = (id, o) => get(kit, 'setGameCourse')(id, o), setTheme = t => get(kit, 'setGameTheme')(t);

const lum = hex => {
  const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
};
const contraste = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

test('los colores de los juegos en una lección Explora son los del lienzo (css/leccion.css) y los de la interfaz', () => {
  const fs = require('fs'), path = require('path'), lee = f => fs.readFileSync(path.join(require('./load').ROOT, f), 'utf8');
  const marca = lee('css/marca-ui.css'), lienzo = lee('css/leccion.css');
  for (const [tema, sel] of [['dark', ':root {'], ['light', ':root[data-theme="light"] {']]) {
    const bloque = src => src.slice(src.indexOf(sel), src.indexOf('}', src.indexOf(sel))), v = (src, k) => new RegExp(`--${k}: (#[0-9a-fA-F]{6})`).exec(bloque(src))?.[1];
    assert.equal(T[tema].bg.toLowerCase(), v(lienzo, 'lz'), `bg en ${tema}`);
    assert.equal(T[tema].card.toLowerCase(), v(lienzo, 'lz2'), `card en ${tema}`);
    for (const k of ['line', 'ink', 'mute', 'ok', 'bad']) {
      const m = v(marca, k) || v(css, k);
      assert.ok(m, `--${k} en ${tema}`);
      assert.equal(T[tema][k].toLowerCase(), m.toLowerCase(), `${k} en ${tema}`);
    }
  }
});

test('con explicación, el juego toma esos colores y conserva el acento del curso; sin ella, no cambia nada', () => {
  setTheme('dark');
  setCourse('trig');
  const bgCurso = P.bg, brand = P.brand;
  setCourse('trig', { explora: true });
  assert.equal(P.bg, T.dark.bg);
  assert.equal(P.card, T.dark.card);
  assert.equal(P.brand, brand, 'el acento sigue siendo el del curso');
  setCourse('trig');
  assert.equal(P.bg, bgCurso, 'otra lección del mismo curso vuelve a su paleta');
  setTheme('light'); setCourse('algebra', { explora: true });
  assert.equal(P.bg, T.light.bg);
  setTheme('dark'); setCourse(null);
});

test('se lee bien: tinta, tinta tenue y acento contra el fondo en los dos temas', () => {
  for (const tema of ['dark', 'light']) {
    setTheme(tema);
    for (const curso of ['preuda', 'algebra', 'trig']) {
      setCourse(curso, { explora: true });
      assert.ok(contraste(P.ink, P.bg) >= 7, `${curso} ${tema}: tinta`);
      assert.ok(contraste(P.mute, P.bg) >= 4.5, `${curso} ${tema}: tinta tenue`);
      assert.ok(contraste(P.brand, P.bg) >= 3, `${curso} ${tema}: acento ${P.brand}`);
    }
  }
  setTheme('dark'); setCourse(null);
});

test('la lección marca sus ejercicios, usa los sonidos de la explicación y escribe el enunciado palabra a palabra', () => {
  const app = read('js/app.js');
  assert.match(app, /setGameCourse\(c\.id, \{ explora: conExplora \}\)/);
  assert.match(app, /xp-lesson/);
  assert.match(app, /xpPalabras\(ex\.q/);
  assert.match(app, /conExplora \? XS\.idea\(\) : Sfx\.ok\(\)/);
  assert.match(read('js/exercises.js'), /closest\('\.xp-lesson'\) \? XP_SFX : Sfx/);
  const xp = read('js/explora.js');
  assert.match(xp, /const XP_SFX = \{ tap: .*ok: .*bad: .*win: /);
  assert.match(read('js/games/kit.js'), /gameExplora && typeof XS !== 'undefined'/, 'tocar el juego suena como tocar la escena');
});

test('revisión: un toque suena una vez, solo dentro del juego, y las fórmulas pegadas a un signo no se parten', () => {
  const xp = read('js/explora.js'), k = read('js/games/kit.js');
  assert.match(xp, /if \(t - lastPop < 45\) return/);
  const rama = k.slice(k.indexOf('if (r === false && p.mouseX >= 0'), k.indexOf('ripples.push(rp)'));
  assert.match(rama, /XS\.pop\(\)/, 'el sonido va dentro de la condición del lienzo');
  const ctx = loadScripts(['js/explora.js']); ctx.tex = s => s;
  const piezas = t => [...get(ctx, 'xpPalabras')(t).matchAll(/<span class="xp-w"[^>]*>(.*?)<\/span>/g)].map(m => m[1]);
  for (const t of ['Si ($x = 1$), entonces ¿$a + b$?', '«$-(-6) = 6$» y (**dos palabras**) al final.', 'Mide $\\tfrac{\\pi}{2}$: un cuarto.']) {
    for (const p of piezas(t)) {
      assert.equal((p.match(/\$/g) || []).length % 2, 0, `fórmula partida en «${p}»`);
      assert.equal((p.match(/\*\*/g) || []).length % 2, 0, `negrita partida en «${p}»`);
    }
  }
  assert.deepEqual(piezas('Si ($x = 1$), ya'), ['Si', '($x = 1$),', 'ya']);
});

test('el ejercicio y la explicación comparten el lienzo, sin colores fijos fuera de los tokens y sin movimiento si se pide', () => {
  const lec = require('fs').readFileSync(require('path').join(require('./load').ROOT, 'css/leccion.css'), 'utf8');
  assert.match(lec, /\.lesson \.ex-area, \.xp-lienzo, \.lesson \.lec-play \{\s*--bg: var\(--lz\); --card: var\(--lz2\)/);
  for (const sel of ['.ex-q', '.hint-text', '.feedback', '.lec-segs']) assert.ok(lec.includes(sel), sel);
  const fijos = [...new Set(lec.replace(/:root[^{]*\{[^}]*\}/g, '').match(/#[0-9a-fA-F]{3,6}\b/g) || [])].filter(c => !['#082344', '#fff', '#ffffff'].includes(c.toLowerCase()));
  assert.equal(fijos.join(), '', 'todo sale de las variables del tema (la tinta sobre un relleno es #082344 o blanco)');
  assert.match(lec, /prefers-reduced-motion/);
});
