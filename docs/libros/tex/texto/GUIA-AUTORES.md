# Guía para escribir un capítulo de los libros del Preicfes (formato «libro de texto»)

Spec: `docs/superpowers/specs/2026-11-29-libros-preicfes-formato-texto.md`. El usuario aprobó el formato con el capítulo modelo
**`docs/libros/tex/texto/ma/icf-ma-datos.tex`** (Matemáticas, capítulo 1). **Léelo entero antes de escribir**: es la vara de
calidad, de extensión y de estilo. El formato imita la estructura de un texto universitario clásico (Zill, *Ecuaciones
diferenciales*): apertura de capítulo, secciones con «Repaso de material» e «Introducción», títulos en línea, definiciones y
propiedades numeradas, ejemplos con «Solución», figuras al margen, comentarios, ejercicios agrupados y respuestas al final.

## Qué es cada capítulo

- Un **capítulo = un mundo** de la app; una **sección = una lección** de ese mundo, en el mismo orden y con el **mismo título**
  de la lección (está en `texto/fuentes/<mundo>.md`).
- Lo que enseña la app está en `docs/libros/tex/texto/fuentes/<mundo>.md`: la ruta de la explicación interactiva (sus capítulos
  e ideas) y los ejercicios. El libro **cubre todo lo que cubre la app y va más lejos**: notación, definiciones precisas, el porqué
  (una demostración corta cuando cabe), casos especiales, más ejemplos, las trampas del examen y muchos más problemas.
- **No repitas los ejemplos ni los datos de la app** (ni en ejemplos ni en ejercicios): otros números, otros contextos, otros
  textos. La app y el libro se complementan.
- **Todo es original.** Nunca copies ni adaptes preguntas del Icfes, de exámenes o de otros libros, y nunca digas de qué examen o
  año sale algo. Los textos para leer los escribes tú (salvo citas breves de documentos públicos, como un artículo de la
  Constitución, que deben ser exactas).
- Idioma: **español** de Colombia, claro, para jóvenes de 15 a 17 años: frases cortas, intuición primero y formalidad después,
  sin infantilizar. Se trata de «usted» al lector en las instrucciones (como el modelo). Decimales con punto.

## Archivo y prueba

- Escribe **un archivo por mundo**: `docs/libros/tex/texto/<ma|lc|sc|cn|en>/<mundo>.tex` (crea la carpeta si no existe).
- **No toques** ningún otro archivo (ni `zuka-texto.sty`, ni `zuka-portadas.tex`, ni `libro-icf-*.tex`, ni `capitulos-*.tex`,
  ni el capítulo de otro). No hagas commit. Si te falta un comando, defínelo dentro de tu archivo con un nombre que empiece por
  el id del mundo sin guiones (p. ej. `\icfmaazarArbol`) y dilo en tu informe. Los comandos van **arriba, antes de
  `\capitulo`**, y con `\providecommand`, `\DeclareRobustCommand` o `\def`, **nunca `\newcommand`**: el libro lee esa parte dos
  veces (`\definiciones`), porque el contenido con miniaturas del principio ya usa los comandos de los títulos y las figuras.
  `probar-capitulo.sh` compila el capítulo solo y no lo detecta; al terminar, compila también el libro entero
  (`sh docs/libros/build-texto.sh <libro>`).
- Compila con: `sh docs/libros/probar-capitulo.sh <libro> <mundo> <número de capítulo> <carpeta de imágenes>`
  (libro 1 Matemáticas, 2 Lectura Crítica, 3 Sociales, 4 Ciencias, 5 Inglés; el número de capítulo es la posición del mundo en
  `docs/libros/tex/texto/capitulos-<área>.tex`). Debe decir «compila bien» y **ninguna caja que se salga más de 5 pt**, sin
  referencias indefinidas. Mira las imágenes de las páginas (herramienta de lectura de imágenes) y corrige lo que se vea mal:
  figuras que se pisan, tablas que se salen, textos de figura ilegibles, cajas cortadas.
- En este Windows los *heredoc* de Bash se comen las barras invertidas: escribe y edita el `.tex` **solo con las herramientas de
  escritura y edición de archivos**, nunca con `cat <<EOF`, `sed -i` ni `python -c` con barras.

## Estructura del capítulo (copia la del modelo)

```latex
\capitulo{Título del mundo\\partido en dos renglones}{%
  \lista{N.1}{Título de la lección 1}
  \lista{N.2}{Título de la lección 2}}{%
  <figura TikZ del capítulo, unos 80 × 45 mm, a color>}{%
  <3 párrafos de entrada: de qué trata, qué se aprenderá y cómo lo pregunta el examen>}

\seccion{Título de la lección 1}
\begin{entrada}
\begin{repaso}
  \item <lo que hay que saber antes, con «(sección X.Y)» si está en el libro>
\end{repaso}
\introduccion <una situación concreta y la pregunta que responde la sección; termina en una pregunta destacada opcional>
\end{entrada}

\enlaapp{Lección N.1 de <Componente>. <Qué se hace en la app y qué añade el libro, una o dos frases.>}

\tema{Primer tema} <texto> … \begin{definicion}{Nombre} … \end{definicion} … \begin{ejemplo}{Título} … \solucion … \fin \end{ejemplo}
\tema{…} … \begin{propiedad}{…} … \end{propiedad} … \figmargen{<tikz>}{<pie>} …
\begin{procedimiento}{Cómo …} \begin{enumerate} … \end{enumerate} \end{procedimiento}
\begin{comentarios} \begin{enumerate}[label=(\roman*),leftmargin=7mm,itemsep=2pt] … \end{enumerate} \end{comentarios}
\begin{asiexamen} <pregunta> \opc{A}{…} \opc{B}{…} \opc{C}{…} \opc{D}{…}
  \par\vspace{2mm}{\zsf\footnotesize\bfseries\color{zgris}POR QUÉ CADA OPCIÓN}
  \trampa{zverde}{\textbf{X es la correcta.} …} \trampa{zcoral}{\textbf{Y} …} … \end{asiexamen}

\ejercicios
\begin{problemas}
\grupo{En los problemas 1 a 6 …}
\begin{probs}
  \item <enunciado> \res{<respuesta>}      % \res en TODOS los problemas que tengan respuesta corta; solo se imprimen los impares
  \item …
\end{probs}
\subtitulo{Problemas de aplicación} \begin{probs} … \end{probs}
\subtitulo{Así lo pregunta el examen} \begin{probs} \item … \abcd{A}{B}{C}{D} \res{B. <por qué>} \end{probs}
\subtitulo{Para pensar} \begin{probs} … \end{probs}
\end{problemas}

\seccion{Título de la lección 2}
…
\repasocapitulo
\begin{problemas}\begin{probs}
  \item <problema que mezcla el capítulo> \resp{<respuesta>}   % en el repaso van TODAS las respuestas: \resp
\end{probs}\end{problemas}
```

### Medidas (como el modelo)

- Por sección: 4 a 7 títulos en línea (`\tema`), 2 a 5 definiciones o propiedades, **5 a 8 ejemplos resueltos**, 2 a 4 figuras,
  un procedimiento, unos comentarios, un «Así lo pregunta el examen» y la nota `\enlaapp`.
- Ejercicios por sección: **24 a 32** en Matemáticas y Ciencias; **14 a 22** en Lectura, Sociales e Inglés (allí cada pregunta
  sobre un texto cuenta). Siempre los cuatro grupos: práctica (agrupada por instrucción), aplicación, «Así lo pregunta el
  examen» (A–D; en Inglés A–C con `\abc` cuando el formato real de esa parte usa tres opciones) y «Para pensar».
- Repaso del capítulo: **12 a 18** problemas que mezclan todas las secciones, todos con `\resp`.
- Pon `\res{…}` en todo problema con respuesta corta (el libro imprime solo los impares, como el modelo). Las respuestas de
  «Para pensar» pueden ser una o dos frases. **Verifica cada cuenta y cada respuesta dos veces**; una clave mala es el peor error.

## Piezas disponibles (todas en `zuka-texto.sty`)

| Comando | Uso |
|---|---|
| `\tema{Título}` | título en línea en azul que abre un tema dentro de la sección |
| `definicion`, `propiedad` | recuadros numerados por sección (Definición 2.3.1, Propiedad 2.3.1) |
| `ejemplo{título}` + `\solucion` + `\fin` | ejemplo numerado; `\fin` pone el cuadrito final |
| `\anota{nota}{fórmula}`, `\anotab{nota}{fórmula}` | nota azul con flecha encima o debajo de una parte de una fórmula (en modo matemático) |
| `\figmargen{<tikz>}{pie}` | figura numerada en la columna izquierda (40 mm de ancho; se encoge sola si es más ancha). Llámala **justo antes o dentro** del párrafo que la usa, nunca al final de una página llena |
| `\figura{<tikz>}{pie}` | figura numerada a lo ancho del texto (126 mm) |
| `procedimiento{Título}` | pasos o criterios (ámbar) |
| `comentarios` | advertencias y casos especiales (verde) |
| `asiexamen` + `\opc{A}{…}` + `\trampa{zverde\|zcoral}{…}` | pregunta tipo examen con el porqué de cada opción |
| `\enlaapp{…}` | nota «En la app» al margen |
| `\ejercicios` · `problemas` · `\grupo{…}` · `\subtitulo{…}` · `probs` | ejercicios a dos columnas, numeración corrida en la sección |
| `\abcd{A}{B}{C}{D}`, `\abc{A}{B}{C}` | opciones dentro de un problema |
| `\res{…}` / `\resp{…}` | respuesta (impares / todas) que va al final del libro |
| `\repasocapitulo` | encabezado del repaso del capítulo |
| `lectura{Título}{Fuente}` | texto para leer con renglones numerados de 5 en 5. Marca un renglón con `\linelabel{clave}` dentro del texto y cítalo con `\renglon{clave}` («renglón 7»). **No** va dentro de `problemas`: cierra `\end{problemas}`, pon la lectura y abre otro `\begin{problemas}` (la numeración sigue) |
| `\zsf`, `\zcaps{…}` | letra de títulos; mayúsculas espaciadas |
| `equation`, `align*` | ecuaciones numeradas (1), (2)… por sección, como el modelo |

Colores para figuras y textos: `znoche` (tinta), `ztinta`, `zgris`, `zazul`, `zhielo`, `zcoral`, `zverde`, `zambar`, `zviol`,
`zlinea` (líneas de cuadrícula). Rellenos suaves con `!15`–`!30`. Las figuras se dibujan en TikZ (o pgfplots), a color, limpias,
con letra `\zsf\tiny` o `\zsf\scriptsize`; nada de imágenes externas.

## Cómo adaptar el formato a cada área

- **Matemáticas (libro 1)**: exactamente como el modelo.
- **Ciencias Naturales (libro 4)**: las leyes y conceptos en `definicion` / `propiedad` (con su fórmula y unidades); ejemplos
  con cálculos y unidades, y ejemplos de **experimentos**: variables, control, qué concluyen los datos (tablas y gráficas). Muchas
  figuras: esquemas (célula, circuito, fuerzas, ondas, átomo), gráficas de datos. Ejercicios con cálculos, lectura de tablas y
  gráficas de experimentos, y preguntas de explicación. Rigor científico: cifras y nombres correctos.
- **Lectura Crítica (libro 2)**: cada sección trabaja con **textos originales** en `lectura` (de 150 a 400 palabras; variados:
  crónica, opinión, divulgación, cuento, poema, filosofía, infografía descrita en tabla o TikZ, caricatura dibujada en TikZ si
  cabe). Las ideas de lectura van en `definicion` (p. ej. «Tesis», «Conector de contraste», «Narrador en primera persona»).
  Los ejemplos resuelven preguntas citando renglones con `\renglon{…}`. Los ejercicios son preguntas sobre 2 o 3 textos más
  (cada texto con 5 a 8 preguntas), de respuesta corta o A–D, más algunas de escribir (resumir, identificar la tesis).
- **Sociales y Ciudadanas (libro 3)**: conceptos en `definicion` (Estado social de derecho, tutela, inflación…), con exactitud
  jurídica e histórica (Constitución de 1991, instituciones colombianas, fechas); si no estás seguro de un número de artículo o
  una fecha, no lo pongas. Fuentes y casos en `lectura` (testimonios, noticias, discursos o documentos **originales y
  verosímiles**, o fragmentos breves y exactos de documentos públicos); líneas de tiempo y mapas esquemáticos en TikZ. Tono
  **neutral y plural**: presenta perspectivas, no tomes partido. Ejercicios: análisis de casos y fuentes, identificar actores,
  intereses, causas y consecuencias, y A–D.
- **Inglés (libro 5)**: explicaciones en español; ejemplos, textos y ejercicios en inglés. La gramática en `definicion` con
  tablas (`tabular`) de formas y usos; los textos en `lectura`. Los avisos y letreros se dibujan en TikZ (marcos con el texto del
  aviso). Ejercicios en los formatos de cada parte de la prueba (avisos con su significado, emparejar palabras con
  definiciones, completar diálogos, completar textos con huecos, comprensión de textos) más traducción y uso. Las respuestas van
  en `\res` como siempre.

## Antes de entregar

1. Compila con `probar-capitulo.sh`: sin errores, sin cajas que se salgan más de 5 pt, sin referencias indefinidas.
2. Revisa las imágenes de **todas** las páginas y corrige lo que se vea mal.
3. Revisa otra vez cada cuenta, cada dato y cada respuesta (`\res`, `\resp`, opción correcta y trampas).
4. Comprueba que ningún ejemplo ni dato repite los de `texto/fuentes/<mundo>.md`.
5. Informe final (corto): archivo escrito, páginas, secciones, cuántos ejemplos, figuras y ejercicios por sección, comandos
   locales que definiste y cualquier duda de contenido que el revisor deba mirar.
