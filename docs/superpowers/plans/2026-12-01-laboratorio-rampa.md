# Laboratorio «Rampa de energía» (undécimo) · plan

**Objetivo:** laboratorio de energía potencial, cinética y calor en el mundo «Energía y Calor» del Preicfes.

**Spec:** `docs/superpowers/specs/2026-11-30-laboratorios-virtuales-design.md`. Se escribe desde la spec, la lección «Energía
mecánica» y física de manual, sin abrir código de PhET.

## Decisiones

- Una pista en U: bajada, un tramo plano que puede tener roce y una subida igual. El carrito se arrastra para escoger la
  altura de salida (con − y + para afinar) y rueda al tocarlo o al tocar «Soltar»; arrastrarlo no anota nada.
- Tres barras en julios (potencial, cinética y calor) que cambian mientras rueda; su suma no cambia.
- Cargas de 20, 40 o 60 kg; alturas de 0.2 a 4 m de 0.2 en 0.2 (la misión 2 usa 0.2, 0.45, 0.8, 1.25, 1.8, 2.45 y 3.2 m,
  que dan de 2 a 8 m/s sin redondeo; su solución no repite los 80 cm de la lección); g = 10 (como en la lección). El tramo: sin roce, poco o
  mucho, que se llevan en calor lo de 0, 0.4 o 1 m de altura (no depende de la masa). Si la salida no supera eso, el
  carrito se queda en el tramo.
- Un solo cruce: se anota al llegar a lo más alto del otro lado.
- La última misión no se resuelve probando: las barras quedan en «?», se marca la altura y la bajada se ve al comprobar.
- Se abre con «Energía mecánica».

## Misiones

1. Concluir: 3 cargas, misma altura, sin roce. Llega igual de rápido y con más energía.
2. Concluir: 3 alturas con la misma carga, dos de ellas una 4 veces la otra. La rapidez se multiplica por 2.
3. Concluir: los 3 tramos desde la misma altura. La suma de las tres energías no cambia.
4. Armar: altura de salida para que el carrito de 20 kg suba hasta 1.4 m si el tramo gasta 200 J (2.4 m).

## Interfaces

- `RAMPA = { ROCE, MASAS, HMIN, HMAX, PASO, rapidez, sube, llega, energia, calor, estado(e, k), grupo, justa, cumple,
  solucion, texto, fallo, columnas, celdas, grafica, aparato }`; `LAB.juego('lab-rampa', …)`.
- Ensayo `{ h, m, r }` (misiones 1–3) o `{ h }` (misión 4). `params`: `{ meta: 'm' | 'h' | 'r' | 'altura', usa, ini, frase,
  ops, va }` y en 'altura' `{ bandera }`.
- `estado(e, k)`, k de 0 a 1: `{ lado: 'baja' | 'medio' | 'sube', alto, tramo, P, C, Q }`, con `P + C + Q` constante.

## Tareas

1. `tests/lab-rampa.test.js`. Verlas fallar.
2. `js/games/lab-rampa.js`, datos en `preicfes-labs.js`, estilos, guía, `index.html`, `VERSION`, empaquetar, robot.
3. Navegador a 320–375 px y escritorio, dos temas, `?paquetes`, robot.
4. Revisión independiente, correcciones con prueba, subir a `main`.

## Qué revisar con cuidado

- Que ningún cuaderno válido contradiga la conclusión correcta (redondeos incluidos).
- Que las barras sumen siempre lo mismo y que lo dibujado coincida con los números.
- Que arrastrar o desplazar la página no anote ensayos sin querer.
- Que quepa a 320 px (pista, barras, botones, fichas y cuaderno).
- Que la misión 4 no se pueda resolver probando antes de comprobar.
