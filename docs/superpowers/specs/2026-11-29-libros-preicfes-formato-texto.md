# Libros del Preicfes en formato «libro de texto» (muestras, 2026-11-29)

## Pedido

El usuario pasó como referencia un libro universitario clásico (Zill, *Ecuaciones diferenciales*, 7.ª ed.) y pidió que los cinco
libros del Preicfes sigan esa estructura para **profundizar** lo que explica la app y ser su complemento: diseño, tipografía,
explicación de conceptos, ejemplos, ejercicios y gráficas de nivel profesional; portadas con el logo nuevo y los colores
institucionales. Primero **muestras** para aprobar. Aclaró: usar varios colores, **no el fucsia del curso** (en la app solo
distingue cursos).

## Estructura tomada del libro de referencia

- **Apertura de capítulo**: franja con el número en un cuadro de color y el título en mayúsculas finas; línea vertical; lista de
  secciones y «Repaso del capítulo»; una figura; texto de entrada que dice qué se va a aprender y por qué.
- **Sección**: franja con su número (1.2) y título; caja de entrada con línea vertical: **Repaso de material** (lo que hay que
  saber antes, con su sección) e **Introducción** (una situación y la pregunta que responde la sección).
- **Títulos en línea** en azul (UNA DEFINICIÓN, LA MEDIANA…) que dividen el texto sin cortarlo.
- **Definiciones y propiedades** numeradas por sección (Definición 1.2.1, Propiedad 1.2.1) en caja azul con fondo hielo.
- **Ejemplos** numerados con título, barra azul y «SOLUCIÓN» en coral; terminan con un cuadrito.
- **Notas con flecha** sobre o bajo una fórmula (`\anota`, `\anotab`).
- **Figuras al margen** numeradas (Figura 1.2.1) con pie corto; figuras grandes en el texto con `\figura`.
- **Comentarios** (verde) al final de la teoría; **procedimientos** (ámbar).
- **Ejercicios 1.2**: dos columnas, numeración corrida, agrupados por instrucción («En los problemas 1 a 6…»), luego
  «Problemas de aplicación», «Así lo pregunta el examen» (A–D) y «Para pensar»; respuestas de los impares al final.

Propio de Zuka: nota al margen **«En la app»** (qué lección la acompaña) y caja **«Así lo pregunta el examen»** con el porqué de
cada opción (las trampas). Los ejemplos del libro no repiten los de la explicación de la app.

## Diseño

- Página A4; columna de margen a la izquierda de 40 mm para figuras y notas (como el libro de referencia).
- Letra: **XCharter** (texto y matemática, `newtxmath`) y **Fira Sans** (títulos y rótulos). Se compila con pdflatex.
- Colores (`zuka-texto.sty`): azul noche `#060D1A` (tinta y títulos), azul `#0B5ED7` (temas, definiciones, ejemplos), hielo
  `#6FD3FF` (fondos, número de capítulo), coral `#E5484D` (estructura y «Solución»), verde `#12A594` (comentarios), ámbar
  `#E8890C` (procedimientos), violeta `#6E56CF` (cuarta serie en gráficas).
- **Portadas** (`zuka-portadas.tex`), **claras** (pedido del 2026-11-29, segunda ronda) con los **colores institucionales** del tema
  claro: azul `#0045FA`, cian `#0270D0`, turquesa `#00AE8D`, menta `#12C650`, lima `#5EE004` y tinta `#002454`, y el **logo
  nuevo en degradado** (`zuka-logo-color.tex`: `\zukamarkc`, `\zukaverc`, `\zukahorc`; vectorial, con los contornos de
  `zuka-logo.tex` y el degradado de `brand/logo-*.svg`). Dos conceptos: **A «Luz»** (papel blanco, velo suave del degradado,
  franja de degradado en el lomo) y **B «Columna»** (columna teñida muy clara del color del libro, logo vertical y número grande).
  Un color institucional por libro: Matemáticas azul, Lectura cian, Sociales turquesa, Ciencias menta, Inglés lima.
- La nota **«En la app»** va en estilo claro (fondo hielo muy suave, borde fino y filete azul arriba, logo en degradado), no en
  caja oscura. El pie de página lleva el cerebro en degradado.

## Archivos

- `docs/libros/tex/zuka-texto.sty` — la capa nueva (independiente de `zuka-libro.sty`).
- `docs/libros/tex/zuka-portadas.tex` — portadas A y B de los cinco libros.
- `docs/libros/tex/muestra-preicfes.tex` — la muestra: portadas, serie, contenido con miniaturas, apertura del capítulo 1,
  sección 1.2 completa (Promedio, mediana y moda: 7 ejemplos, 4 figuras, 32 ejercicios), sección 1.1 de Lectura Crítica y
  respuestas. Compilar: `cd docs/libros/tex && pdflatex -output-directory=salida muestra-preicfes.tex` (dos veces).
- Entrega: `Downloads/Zuka_Libros_Preicfes/Muestra_rediseno_Preicfes.pdf`.

## Estado

Muestras entregadas; esperan aprobación (concepto de portada A o B y el formato interior). Después: llevar los cinco libros a este
formato (el contenido de cada sección se escribe a mano a partir de la lección de la app; `arte/icfes.js` sigue sirviendo para
los ejercicios tipo examen y las evaluaciones), «Repaso del capítulo», índice alfabético y contraportadas.
