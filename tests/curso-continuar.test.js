// «Sigue aprendiendo» solo dentro de cada curso, y la misma letra en Inicio, Mis cursos, Tutorías y Perfil (2026-11-19).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { ROOT } = require('./load');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const app = read('js/app.js'), ini = read('js/inicio.js'), css = read('css/styles.css');
const fn = (src, name) => { const a = src.indexOf(`function ${name}(`); return src.slice(a, a + src.slice(a).search(/\r?\n\}\r?\n/)); };

test('la tarjeta va en la portada del curso, en la de sus componentes y en un componente, y abre la lección', () => {
  assert.match(fn(app, 'renderLearn'), /\$\{cur \? continueCardHTML\(c, cur\) : /);
  const comp = fn(app, 'renderComponents');
  assert.match(comp, /cur = currentLesson\(c\)/);
  assert.match(comp, /continueCardHTML\(c, cur, 'componente'\)/);
  assert.match(comp, /\[data-continue\][^\n]*startLesson\(c, cur\)/);
  const card = fn(ini, 'continueCardHTML');
  assert.match(card, /Sigue aprendiendo/);
  assert.match(card, /data-continue/);
  // Desde el 2026-12-01 el Inicio también la lleva («Continúa aprendiendo», referencia del usuario; tests/marca-ui.test.js).
  assert.doesNotMatch(fn(ini, 'renderMyCourses'), /continue/);
});

test('Tutorías y Perfil comparten márgenes con Inicio y Mis cursos (su letra, en tests/etapa-4.test.js)', () => {
  assert.match(css, /\.tutorias, \.profile \{ padding: 10px 16px 56px; gap: 18px; \}/);
  assert.match(css, /\.home, \.mycourses \{ padding: 10px 16px 56px; display: grid; gap: 18px; \}/);
});
