# Laboratorio del pistón de gas (tercero) · plan

**Objetivo:** laboratorio de las leyes de los gases en el mundo «Gases y Disoluciones» del Preicfes, antes del de disoluciones
(va con la primera lección del mundo).

**Spec:** `docs/superpowers/specs/2026-11-30-laboratorios-virtuales-design.md` (tanda 1: «Pistón de gas»). Sigue a los planes
`2026-11-30-laboratorio-pendulo.md` y `…-disoluciones.md`. Se escribe desde la spec, la lección de Zuka y física de manual, sin
abrir código de PhET.

## Decisiones

- Gas ideal con números redondos: presión (atm) = partículas × kelvin ÷ (500 × litros), a dos decimales. Sin ruido de medida.
- Volumen 2 a 8 L de uno en uno; temperatura 200 a 600 K de 50 en 50; 10, 20 o 30 partículas.
- La presión **no** se lee en vivo: cada medida es un ensayo (se toca «Medir»), como soltar el péndulo o echar el soluto.
  Se mide al soltar un toque quieto (desplazar la página no mide) y el ensayo se anota de una vez (tras la revisión).
- Las partículas se mueven más rápido al calentar (solo para verlo; con «reducir movimiento» quedan quietas).
- La temperatura se muestra en kelvin y, al lado, en grados Celsius, como en la lección.

## Misiones

1. Concluir (Boyle): tres volúmenes, uno el doble de otro, cambiando solo el émbolo.
2. Concluir (Gay-Lussac): tres temperaturas, una el doble de otra en kelvin, cambiando solo el termómetro.
3. Concluir (partículas): las tres cantidades, cambiando solo eso.
4. Armar (Charles): de 4 L, 300 K y 3 atm, calentar a 450 K y dejar el émbolo donde vuelva a marcar 3 atm (6 L).

## Interfaces

- `PISTON = { VOL, TEMPS, PART, presion(e), grupo(ensayos, p), justa, cumple(e, p), solucion(p), texto(p), fallo(ensayos, p),
  columnas(p), celdas(ensayos, i, p), grafica(ensayos, p), rebote(a), avance(dt, T, largo), angulo(P), aparato }`;
  `LAB.juego('lab-piston', …)`.
- Ensayo `{ V, n, T }`. `params`: `{ meta: 'V' | 'T' | 'n' | 'charles', usa, ini, frase, ops, va }`; en `'charles'`, `{ T }`.
- Un mundo puede tener varios laboratorios: las pruebas y el robot buscan el suyo por `id`.

## Tareas

1. Pruebas del laboratorio nuevo; la de disoluciones busca su laboratorio por `id`. Verlas fallar.
2. Modelo, aparato, datos, estilos, guía, `index.html`, `VERSION`, empaquetar.
3. Navegador a 320–375 px y escritorio, dos temas, `?paquetes`, robot (los tres laboratorios).
4. Revisión independiente, correcciones con prueba, subir a `main`.

## Qué revisar con cuidado

- Que arrastrar el émbolo hasta arriba o abajo no mida sin querer ni mueva la lección.
- Que el émbolo no tape el volumen ni el manómetro a 320 px.
- Que una conclusión no pase sin el par «el doble».
- Que la animación se detenga al salir de la lección.
- Que dos tarjetas de laboratorio en un mundo se abran cada una por su lado.
