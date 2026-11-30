# Laboratorio «Rectas y planes» (séptimo) · plan

**Objetivo:** laboratorio de funciones lineales (cargo fijo, valor por unidad y cruce de dos planes) en el mundo «Funciones
Lineales» del Preicfes. Segundo de la tanda 2.

**Spec:** `docs/superpowers/specs/2026-11-30-laboratorios-virtuales-design.md`. Se escribe desde la spec, las lecciones de
funciones lineales y matemática de manual, sin abrir código de PhET.

## Decisiones

- Alquiler de bicicletas: cada plan es un cargo fijo (0 a 24 miles, de 4 en 4) más un valor por hora (0 a 4 miles). Plano de
  0 a 10 horas y 0 a 70 miles.
- La recta se arma arrastrando dos puntos: el del comienzo (cargo fijo) y el de la hora 5 (valor por hora). Las horas se
  escogen arrastrando un marcador bajo la gráfica. «Cotizar» marca los costos y anota.
- Las cotizaciones anteriores quedan como rectas punteadas: así se compara si la recta sube o se inclina.
- El plano ya es la gráfica: el cuaderno no dibuja otra (`grafica` devuelve `null`).
- Se abre con el nivel «Comparar planes».

## Misiones

1. Concluir: tres cargos fijos, mismo valor por hora y mismas horas. La recta sube sin cambiar su inclinación.
2. Concluir: tres valores por hora, mismo cargo fijo y mismas horas (más de cero). Se inclina más y sale del mismo punto.
3. Concluir: A (24 + 1/h) contra B (12 + 3/h): cotizar antes del cruce (6 h), en él y después. B conviene solo antes.
   (Los primeros planes repetían el ejemplo de la explicación; cambiados tras la revisión.)
4. Armar: A es 20 + 1/h; un B con menos cargo fijo que cueste lo mismo con 8 horas (12 + 2/h o 4 + 3/h).

## Interfaces

- `TARIFAS = { FIJOS, TASAS, HORAS, costo(l, x), cruce(a, b), grupo(ensayos, p), justa, cumple, solucion, texto, fallo,
  columnas, celdas, grafica, aparato }`; `LAB.juego('lab-planes', …)`.
- Ensayo `{ a: [fijo, porHora], b: [fijo, porHora] | null, x }`. `params`: `{ meta: 'fijo' | 'tasa' | 'cruce' | 'armar',
  usa: ['a' | 'b' | 'x'], ini, frase, ops, va }`; en `'armar'`, `{ x: 8 }`.
- `LAB.juego` admite `grafica` que devuelve `null`.

## Tareas

1. Pruebas. Verlas fallar.
2. Modelo, aparato, datos, estilos, guía, `index.html`, `VERSION`, empaquetar, robot.
3. Navegador a 320–375 px y escritorio, dos temas, `?paquetes`, robot.
4. Revisión independiente, correcciones con prueba, subir a `main`.

## Qué revisar con cuidado

- Que las dos conclusiones sobre la recta no pasen sin cambiar una sola cosa.
- Que en el cruce se exija cotizar a los dos lados y encima.
- Que los puntos de arrastre no se confundan entre sí ni con el marcador de horas.
- Que los rótulos de costo no se salgan ni se pisen a 320 px.
