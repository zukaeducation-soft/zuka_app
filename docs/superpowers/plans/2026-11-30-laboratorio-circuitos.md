# Laboratorio «Circuitos por casillas» (quinto) · plan

**Objetivo:** laboratorio de serie, paralelo y ley de Ohm en el mundo «Electricidad y Magnetismo» del Preicfes. Cierra la
tanda 1 de la spec.

**Spec:** `docs/superpowers/specs/2026-11-30-laboratorios-virtuales-design.md`. Sigue a los planes de los otros cuatro
laboratorios. Se escribe desde la spec, la lección «Circuitos» y física de manual, sin abrir código de PhET.

## Decisiones

- Tablero fijo: una pila, tres ramas en paralelo, cada una con su interruptor y tres casillas en serie. Una casilla vacía es
  cable. Se arrastran bombillos a las casillas (o se toca la casilla); uno puesto se quita tocándolo o devolviéndolo a la
  bandeja, y soltarlo en otro sitio lo deja donde estaba (tras la revisión).
- Bombillos iguales de 4 Ω y pilas de 6, 12 y 24 V: toda corriente sale con dos decimales como mucho.
- Una rama cerrada sin bombillos es un cortocircuito: salta la protección, todo se apaga y la medida lo dice.
- El brillo de los bombillos cambia en vivo; los amperios solo se leen al tocar «Medir», que anota el ensayo.

## Misiones

1. Concluir (serie): misma pila, 1, 2 y 3 bombillos en una sola rama. La corriente disminuye.
2. Concluir (paralelo): misma pila, 1, 2 y 3 ramas de un bombillo. La corriente aumenta.
3. Concluir (voltaje): el mismo circuito con las tres pilas. Al doble de voltaje, el doble de corriente.
4. Armar: pila de 12 V y exactamente 3 bombillos conectados que den 4.5 A (una rama de 1 y otra de 2).

## Interfaces

- `CIRCUITO = { R, PILAS, arma(V, ramas), cuenta(e), corto(e), bombillos(e), corriente(e), describe(e), brillo(e, i),
  casilla(i, j), grupo(ensayos, p), justa, cumple(e, p), solucion(p), texto(p), fallo(ensayos, p), columnas(p),
  celdas(ensayos, i, p), grafica(ensayos, p), aparato }`; `LAB.juego('lab-circuito', …)`.
- Ensayo `{ V, on: [b, b, b], s: [[0|1 ×3] ×3] }`. `params`: `{ meta: 'serie' | 'par' | 'V' | 'armar', usa, ini, frase,
  ops, va }`; en `'armar'`, `{ n, I }`.
- `LAB.graficaSVG` no dibuja los puntos sin valor (`y: null`, un cortocircuito).

## Tareas

1. Pruebas. Verlas fallar.
2. Modelo, aparato, datos, estilos, guía, `index.html`, `VERSION`, empaquetar, robot.
3. Navegador a 320–375 px y escritorio, dos temas, `?paquetes`, robot.
4. Revisión independiente, correcciones con prueba, subir a `main`.

## Qué revisar con cuidado

- Que una rama abierta con bombillos no cuente y una cerrada sin bombillos sea corto.
- Que ninguna conclusión pase con ensayos de circuitos mezclados.
- Que desplazar la página sobre el tablero no cambie el circuito, y que arrastrar un bombillo no mueva la lección.
- Que el tablero quepa a 320 px y las casillas se puedan tocar.
