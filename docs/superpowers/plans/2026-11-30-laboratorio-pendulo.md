# Laboratorio del péndulo (piloto) · plan

**Objetivo:** primer laboratorio virtual propio, en el mundo «Indagación Científica» del Preicfes: el estudiante ensaya, anota en un
cuaderno y concluye de qué depende el período.

**Spec:** `docs/superpowers/specs/2026-11-30-laboratorios-virtuales-design.md` (secciones 7 y 8). Aprobado el piloto el 2026-11-30.
**Regla de autoría:** se escribe desde la spec y ciencia pública, sin abrir código de PhET.

## Decisiones que ajustan la spec

- Las lecciones tienen fijos sus siete ejercicios (formato único): el laboratorio **no** es un ejercicio de la lección. Es una tarjeta
  «Laboratorio» al final del camino de su mundo y se abre con `startLesson` como una lección solo de ejercicios (`lab: true`).
- Candado: el del primer nivel de su mundo (`llave`). No se añade ninguna fila a la base de datos.
- `lab-motor.js` y `lab-kit.js` de la spec quedan en un solo `lab-kit.js`; los estilos, al final de `css/explora.css`.
- La fila de la gráfica se dibuja sola (no se arrastra) y la forma de la relación se responde completando una frase.
- El modo libre queda para después del piloto.

## Piezas e interfaces

- `js/games/lab-kit.js` → `LAB = { ruido(clave), justa(ensayos, meta, vars, cumple), cuadernoHTML(cols, filas), graficaSVG(o) }`.
- `js/games/lab-pendulo.js` → `PENDULO = { G, LARGOS, MASAS, periodo(L, g), mide(ensayos, i), justa(ensayos, meta) }` y
  `GAMES['lab-pendulo']` (con `XG.juego`). Estado: `{ ensayos: [{ L, m, g }], concluye: índice | null }`.
- `js/courses/preicfes-labs.js` → `PI_LABS` (cuatro misiones: masa, largo, lugar, reloj); `preicfes.js` lo cuelga en `unit.labs`.
- `js/app.js`: tarjeta `data-lab` en `renderWorld`; `startLesson` usa `l.llave || l.id`. `js/content.js`: `buildQueue` sin video para `lab`.
- Física: T = 2π√(L/g) · (1 + θ²/16 + 11θ⁴/3072) con θ = 15°; g = 9.8, 3.7, 1.6; medida con ruido fijo de ±0.01 s.

## Tareas

1. Pruebas (`tests/lab-pendulo.test.js`): física, medida, prueba justa, misiones, integración. Verlas fallar.
2. Modelo y reglas hasta que pasen las de lógica.
3. Escena, cuaderno, gráfica y conclusión.
4. Datos del curso, tarjeta del mundo, guía, `index.html`, `VERSION`, `node tools/empaquetar.js`, `node --test tests/`.
5. Navegador a 340–375 px y escritorio, dos temas, con arrastres reales.
6. Revisión independiente, correcciones con prueba, subir a `main`.

## Qué revisar con cuidado

- Pasar con ensayos que cambian dos cosas a la vez (no debe pasar).
- Arrastrar para soltar y cambiar el largo sin querer (rompe la prueba justa).
- Cambiar un control mientras el péndulo se mueve, o salir a mitad del vaivén.
- El cuaderno largo en 300 px y el botón «Comprobar» siempre alcanzable.
- Terminar el laboratorio sin lección ni mundo asociado (pantalla final).
