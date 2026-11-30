# Laboratorio «Doble recta numérica» (octavo) · plan

**Objetivo:** laboratorio de proporción directa, precio por unidad y velocidad en el mundo «Proporciones y Porcentajes» del
Preicfes. Tercero de la tanda 2.

**Spec:** `docs/superpowers/specs/2026-11-30-laboratorios-virtuales-design.md`. Se escribe desde la spec, las lecciones de
proporción y matemática de manual, sin abrir código de PhET.

## Decisiones

- Dos rectas alineadas: arriba la cantidad (kilos u horas) y abajo lo que le corresponde (miles de pesos o kilómetros).
  Abajo solo está escrito el dato que se conoce: lo demás **solo se ve al tocar «Medir»**, que anota. Así hay que prever.
- Los ensayos anteriores quedan como puntos sobre las dos rectas.
- Naranjas: tienda A, 4 kg por 14 mil; tienda B, 5 kg por 16 mil (de 0 a 12 kg). Bus: 120 km en 2.5 horas (de 0 a 6 h,
  de media en media). No repiten ejemplos de las explicaciones (tras la revisión).
- En las misiones de armar el botón dice «Marcar» y el valor se ve al comprobar: si no, bastaba probar posiciones (tras la
  revisión). `LAB.juego` pasa a `celdas` si ya se calificó y admite un mensaje `acierto` propio.
- Las rectas ya son la gráfica (`grafica` devuelve `null`).
- Se abre con el nivel «Tasas: velocidad, precio y moneda».

## Misiones

1. Concluir: tres cantidades, una el doble de otra, en la tienda A. Con el doble de kilos, el total es el doble.
2. Concluir: dos cantidades, cada una medida en las dos tiendas. Cada kilo sale más barato en B (aunque su paquete cueste más).
3. Armar: cuántos kilos de la tienda A se compran con 35 mil (10).
4. Armar: en cuántas horas el bus recorre 168 km (3.5).

## Interfaces

- `DOBLE = { COSAS, valor(t, q), pasos(t), grupo(ensayos, p), justa, cumple, solucion, texto, fallo, columnas, celdas,
  grafica, aparato }`; `LAB.juego('lab-doble', …)`.
- Ensayo `{ t: 'A' | 'B' | 'bus', q }`. `params`: `{ meta: 'doble' | 'tiendas' | 'compra' | 'bus', usa: ['q', 't'], ini,
  frase, ops, va }`; en las de armar, `{ pide }`.

## Tareas

1. Pruebas. Verlas fallar.
2. Modelo, aparato, datos, estilos, guía, `index.html`, `VERSION`, empaquetar, robot.
3. Navegador a 320–375 px y escritorio, dos temas, `?paquetes`, robot.
4. Revisión independiente, correcciones con prueba, subir a `main`.

## Qué revisar con cuidado

- Que la comparación entre tiendas exija la misma cantidad en las dos y más de cero.
- Que antes de medir no se vea ningún valor de abajo que no sea el dato conocido.
- Que los rótulos no se pisen a 320 px (dato conocido, marcador en los extremos y valores grandes).
- Que el marcador se arrastre sin mover la lección.
