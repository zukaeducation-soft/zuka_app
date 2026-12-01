# Laboratorio «Reactivo límite» (duodécimo) · plan

**Objetivo:** laboratorio de la receta en moles, el reactivo límite, lo que sobra y la masa, en el mundo «Reacciones y
Cantidades» del Preicfes.

**Spec:** `docs/superpowers/specs/2026-11-30-laboratorios-virtuales-design.md`. Se escribe desde la spec, la lección
«Estequiometría» y química de manual, sin abrir código de PhET.

## Decisiones

- Un reactor visto de frente y un deslizador por reactivo (desde lo que pide la receta hasta 10 mol, con − y +, para que
  cada ensayo sea una reacción). Cada molécula dibujada vale 1 mol y cada átomo mide siempre lo mismo.
  Un reactivo con coeficiente 2 va de 2 en 2: así la receta se hace siempre veces enteras y sobra a lo sumo uno.
- «Reaccionar» junta las moléculas: arriba quedan los productos y abajo lo que sobra; el ensayo se anota solo.
- Cuatro reacciones que las lecciones no usan: 2 NO + O₂ → 2 NO₂, H₂ + Cl₂ → 2 HCl, CO + 2 H₂ → CH₃OH y
  2 SO₂ + O₂ → 2 SO₃.
- La última misión no se resuelve probando: se preparan los moles, se toca «Marcar» y la reacción se ve al comprobar.
- Se abre con «Estequiometría».

## Misiones

1. Concluir (NO): 3 reacciones; en una sobra NO y en otra sobra O₂ habiendo puesto menos O₂ que NO. Limita el que alcanza
   para menos veces la receta.
2. Concluir (HCl): sin cambiar el H₂, 3 cantidades de Cl₂ en las que sobre Cl₂. El producto no cambia: solo sobra más.
   Con gráfica de producto contra Cl₂.
3. Concluir (metanol): 3 reacciones, alguna con sobrante. La masa de después, contando lo que sobra, es la de antes.
4. Armar (SO₃): 480 g de SO₃ y que sobren 2 mol de O₂ (6 mol de SO₂ y 5 de O₂).

## Interfaces

- `REACTOR = { RX, MAX, reacciona(e), masa(e), grupo, justa, cumple, solucion, texto, fallo, columnas, celdas, grafica,
  aparato }`; `LAB.juego('lab-reactivo', …)`.
- `RX[r] = { A, B, P }`, cada uno `{ f: fórmula, n: coeficiente, M: g/mol, at: átomos dibujados }`.
- Ensayo `{ r, a, b }` (misiones 1–3) o `{ a, b }` (misión 4). `reacciona` → `{ veces, p, sa, sb }`; `masa` →
  `{ antes, producto, sobra }`.
- `params`: `{ meta: 'limite' | 'exceso' | 'masa' | 'armar', ini: { r, a, b }, frase, ops, va }` y en 'armar'
  `{ gramos, sobra }`.

## Tareas

1. `tests/lab-reactivo.test.js`. Verlas fallar.
2. `js/games/lab-reactivo.js`, datos en `preicfes-labs.js`, estilos, guía, `index.html`, `VERSION`, empaquetar, robot.
3. Navegador a 300–375 px y escritorio, dos temas, `?paquetes`, robot.
4. Revisión independiente, correcciones con prueba, subir a `main`.

## Qué revisar con cuidado

- Que ningún cuaderno válido contradiga la conclusión correcta (cantidades en cero incluidas).
- Que lo dibujado (moléculas, textos, masas) coincida con las cuentas y se conserven los átomos.
- Que arrastrar o desplazar la página no anote ensayos sin querer.
- Que quepa a 300 px (reactor con 20 moléculas, dos deslizadores y cuaderno).
- Que la misión 4 tenga una sola respuesta y no se resuelva probando.
