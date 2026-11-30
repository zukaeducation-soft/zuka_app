# Laboratorio «Recta de datos» (sexto, primero de Matemáticas) · plan

**Objetivo:** laboratorio de media, mediana y moda en el mundo «Datos y Gráficas» del Preicfes. Abre la tanda 2 de la spec.

**Spec:** `docs/superpowers/specs/2026-11-30-laboratorios-virtuales-design.md`. Se escribe desde la spec, la lección
«Promedio, mediana y moda» y matemática de manual, sin abrir código de PhET.

## Decisiones

- En pantalla se llama **promedio** (la palabra de la lección), con «la media» dicho una vez. El laboratorio se abre con el
  nivel «Promedio, mediana y moda» (`tras`), y lo mismo el de disoluciones y el de empujar con sus lecciones (tras la revisión).
- Cinco datos enteros de 0 a 12 sobre una recta; los repetidos se apilan. Cada dato se arrastra (o se mueve con las flechas).
- Como en los otros laboratorios, la media, la mediana y la moda **solo se ven al tocar «Medir»**, que anota el ensayo: así hay
  que prever antes de mirar. La media se dibuja como un apoyo bajo la recta, la mediana como una línea y la moda rodeando su pila.
- La gráfica muestra dos series: media (puntos llenos) y mediana (huecos). `LAB.juego` deja que un punto diga su `serie` y de
  qué ensayo es (`i`).

## Misiones

1. Concluir: mover solo el dato mayor a tres sitios. Sube la media; la mediana no cambia.
2. Concluir: mover un solo dato a tres sitios, dos de ellos a 5 unidades. La media sube 1.
3. Armar: media 6 y mediana 4 (por ejemplo 2, 3, 4, 9, 12).
4. Armar: media 6, mediana 5 y una sola moda, 3 (por ejemplo 3, 3, 5, 8, 11).

## Interfaces

- `RECTA = { N, TOPE, media(d), mediana(d), modas(d), punto(d, i), grupo(ensayos, p), justa, cumple, solucion, texto,
  fallo, columnas, celdas, grafica, aparato }`; `LAB.juego('lab-recta', …)`.
- Ensayo `{ d: [5 enteros] }`. `params`: `{ meta: 'extremo' | 'uno' | 'media' | 'moda', usa, ini: { d }, frase, ops, va }`;
  en las de armar, `{ pide: { media, mediana, moda? } }`.

## Tareas

1. Pruebas. Verlas fallar.
2. Modelo, aparato, datos, estilos, guía, `index.html`, `VERSION`, empaquetar, robot.
3. Navegador a 320–375 px y escritorio, dos temas, `?paquetes`, robot.
4. Revisión independiente, correcciones con prueba, subir a `main`.

## Qué revisar con cuidado

- Que la prueba justa acepte cualquier dato movido (los puntos son intercambiables) y rechace ensayos donde cambian dos.
- Que con varias modas o ninguna se diga así.
- Que arrastrar un dato apilado mueva el que está bajo el dedo, y que desplazar la página no mueva datos.
- Que los rótulos no se salgan a 320 px con datos en los extremos.
