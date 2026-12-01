# Laboratorio «Flotar y medir» (décimo) · plan

**Objetivo:** laboratorio de masa, volumen, densidad y flotación en el mundo «Materia y Mezclas» del Preicfes. Abre la tanda 3.

**Spec:** `docs/superpowers/specs/2026-11-30-laboratorios-virtuales-design.md`. Se escribe desde la spec, las lecciones «Estados y
propiedades» y «Masa, volumen y peso» y física de manual, sin abrir código de PhET.

## Decisiones

- Una balanza a la izquierda y una probeta ancha a la derecha. El bloque se arrastra de la balanza a la probeta (o se toca): flota
  con la parte que le toca o se hunde, y el agua sube lo que desaloja (en mL).
- Bloques: madera 0.6, plástico 0.95, nailon 1.1 y aluminio 2.7 g/cm³; de 20, 50 o 100 cm³. Líquidos: aceite 0.9, agua 1 y
  agua con sal 1.2. Con esos valores cada líquido cambia lo que hace algún bloque.
- Se abre con «Estados y propiedades» (donde se enseña densidad); el volumen por agua desplazada viene del mundo anterior.
- La última misión no se resuelve probando: la densidad se marca con un deslizador (de 0.1 a 5, con − y + para afinar) y no
  se confirma hasta comprobar.
- La gráfica solo compara los ensayos que coinciden en lo demás (los de la prueba justa o los del mismo bloque que el último).
  Por material, una raya marca la masa de ese volumen de agua y cada punto lleva su masa escrita (47.5 y 55 g quedan muy
  cerca de la raya).
- Ejemplos distintos de los de las lecciones (allí: hielo, 90 g en 30 cm³ y 120 g en 150 cm³).

## Misiones

1. Concluir: 3 tamaños de un material que flote, en agua. Flota con la misma parte bajo el agua.
2. Concluir: 3 materiales del mismo tamaño en agua, con alguno que flote y alguno que se hunda. Se hunden los que tienen más
   masa que ese volumen de agua.
3. Concluir: un mismo bloque en los 3 líquidos, flotando en alguno y hundido en otro. Flota más fácil en el más denso.
4. Armar: la densidad de una pieza desconocida (175 g; el agua sube de 200 a 270 mL: 2.5 g/cm³).

## Interfaces

- `FLOTA = { MAT, TAM, LIQ, masa(e), flota(e), hundido(e), sube(e), cae, justa, grupo, cumple, solucion, texto, fallo,
  columnas, celdas, grafica, aparato }`; `LAB.juego('lab-flotar', …)`.
- Ensayo `{ m, v, l }` (misiones 1–3) o `{ d }` (misión 4). `params`: `{ meta: 'v' | 'm' | 'l' | 'densidad', usa, ini, frase,
  ops, va, pieza: { masa, vol } }`.

## Tareas

1. Pruebas. Verlas fallar.
2. Modelo, aparato, datos, estilos, guía, `index.html`, `VERSION`, empaquetar, robot.
3. Navegador a 320–375 px y escritorio, dos temas, `?paquetes`, robot.
4. Revisión independiente, correcciones con prueba, subir a `main`.

## Qué revisar con cuidado

- Que ningún cuaderno válido contradiga la conclusión correcta.
- Que arrastrar o desplazar la página no anote ensayos sin querer.
- Que quepa a 320 px (balanza, probeta, cuatro fichas de material y cuaderno).
- Que los valores que se ven (masa, niveles, porcentajes) sean coherentes entre sí.
