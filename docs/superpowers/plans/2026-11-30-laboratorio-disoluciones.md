# Laboratorio de disoluciones (segundo) · plan

**Objetivo:** laboratorio de concentración y saturación en el mundo «Gases y Disoluciones» del Preicfes.

**Spec:** `docs/superpowers/specs/2026-11-30-laboratorios-virtuales-design.md` (tanda 1: «Concentración y saturación»). Sigue al plan
`2026-11-30-laboratorio-pendulo.md`. Se escribe desde la spec, las lecciones de Zuka y química de manual, sin abrir código de PhET.

## Decisiones

- Con dos laboratorios, lo común sale al kit: `LAB.juego` (estado, calificación, cuaderno, gráfica, conclusión y corrección) y
  `LAB.asas` (arrastre, teclado y desplazamiento). Cada laboratorio aporta su modelo y su aparato.
- Solubilidades iguales a las que ya enseña el curso (g en 100 g de agua, a 20, 40 y 60 °C): sal 36, 36.5 y 37; nitrato de potasio
  32, 64 y 110. Sin ruido de medida: son valores de tabla.
- Cada echada es un vaso nuevo. El soluto de cada misión es fijo (no hay selector).

## Misiones

1. Armar: la misma concentración de «15 g de sal en 100 g de agua», en 200 g de agua.
2. Concluir (sal): qué pasa con lo disuelto al echar más cuando ya hay fondo. Tres cantidades, al menos dos con fondo.
3. Concluir (nitrato): cuánto cabe al calentar. Las tres temperaturas, todas con fondo.
4. Armar: disolver del todo 90 g de nitrato a 40 °C con la menor cantidad de agua.

## Interfaces

- `LAB.juego(nombre, d)` con `d = { justa(ensayos, p), cumple(e, p), solucion(p), texto(p), columnas(p), celdas(ensayos, i, p),
  grafica(ensayos, p) → { xs, ymax, et, banda, puntos }, injusta(p), bien(p), fallo(ensayos, p), aparato(el, { p, ui, anota, nota })
  → { pon(ensayos, i), limpia(), cierra() } }`. Misión de armar = sin `p.ops`.
- `LAB.asas(svg, ui, ancho, alto, asas)`; `LAB.justa(ensayos, meta, vars, cumple(valores, posiciones))`.
- `DISOL = { SOL, MASAS, AGUAS, TEMPS, disuelto, fondo, porcentaje, cae, justa, cumple, solucion, texto, fallo }`.
- El aparato devuelve `{ pon(ensayos, i), limpia(), cierra() }`. La concentración se escribe como porcentaje en masa, igual que
  la lección (tras la revisión).

## Tareas

1. Pruebas del laboratorio nuevo y ajuste de la del péndulo (ya hay dos mundos con laboratorio). Verlas fallar.
2. Kit común y péndulo sobre él: sus pruebas siguen pasando.
3. Modelo, aparato y datos del laboratorio nuevo; estilos, guía, `index.html`, `VERSION`, empaquetar.
4. Navegador a 320–375 px y escritorio, dos temas, `?paquetes`, robot.
5. Revisión independiente, correcciones con prueba, subir a `main`.

## Qué revisar con cuidado

- Que la refactorización no cambie el péndulo (gestos, teclado, corrección).
- Que arrastrar el agua o los gramos no eche el soluto sin querer.
- Que una conclusión no pase con ensayos sin fondo (no muestran el tope).
- Que el cuaderno quepa a 320 px con cinco columnas.
