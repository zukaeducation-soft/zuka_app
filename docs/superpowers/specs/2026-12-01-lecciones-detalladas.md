# Preicfes y Preuniversitario: explicaciones muy detalladas, desde casi cero y mezcladas con los ejercicios

Pedido del usuario (2026-12-01): «todas las lecciones del Preicfes y del Preuniversitario muy detalladas en las explicaciones, no
importa que queden más largas; mezclar los conceptos con los ejercicios, no que los ejercicios queden después de la lección; explicar
asumiendo que el estudiante no sabe casi nada o tiene un nivel muy básico».

## 1. Ruta intercalada (hecho, todas las lecciones)

`xpRuta(lección)` (`js/explora.js`) parte la explicación por capítulos y mete entre ellos los ejercicios (`more` + `clip.xp`, que la
cola de la lección ya entendía). La usa `startLesson` solo para ids `pu-…` e `icf-…`. Sin `practica` (lecciones aún sin detallar) los
ejercicios se reparten en orden entre los capítulos de ideas y la zona de examen cierra. Reemplaza los tres tramos fijos del formato
único del Preicfes.

## 2. Lecciones detalladas (mundo por mundo)

Cada mundo tiene su archivo `js/explora-det-<mundo>.js` (`<mundo>` = id de lección sin el número: `pu-ar`, `icf-ma-datos`), que
llama una vez por lección a `xpDetalla(id, { antes, previo, luego, practica, cierre })` (`js/explora-escenas.js`). **Modelo:
`js/explora-det-pu-cm-1.js`** (léelo entero antes de escribir). No se editan los archivos de explicaciones que ya están.

- `antes`: capítulos nuevos al principio. `previo` / `luego`: `{ 'Título de un capítulo que ya está': [capítulos] }`, justo antes o
  después de él. Un capítulo es `[título, paso, paso…]`.
- `practica`: `{ 'Título de capítulo': ['juego', …] }` con **cada ejercicio de la lección exactamente una vez** (el nombre del juego,
  `l.ex[i].game`), máximo dos por capítulo, en cinco capítulos o más; `completa-solucion`, `caza-error` y `opcion-examen` van de
  últimos.
- Un archivo envuelve todo en `{ … }` para que sus funciones no choquen con las de otros.

### Qué significa «muy detallada»

Escribe para alguien de 16 o 17 años que casi no sabe nada y se asusta con la materia.

1. **Empieza más abajo de lo que parece necesario.** El primer capítulo se llama «Desde cero: …» y explica con objetos de todos los
   días qué es la cosa de la que trata la lección y las palabras que se van a usar.
2. **Ninguna palabra ni signo sin explicar antes.** Si aparece «cociente», «hipótesis», «fotosíntesis», `%`, una potencia o un
   conector, primero se dice qué es, con un ejemplo.
3. **Un paso a la vez.** Cada momento cuenta una sola cosa. Nada de «es evidente», «simplemente», «como ya sabes».
4. **Antes de cada ejercicio, un ejemplo resuelto muy despacio** («Paso a paso: …») que enseñe justo lo que ese ejercicio pide. Lee
   cada ejercicio (`q`, `params`, `explain`) y comprueba que alguien que solo vio los capítulos anteriores puede resolverlo.
5. **Errores comunes**: un capítulo que muestre en qué se equivoca la gente y por qué.
6. **Cada capítulo (menos el último) tiene su «tu turno»** (`xpHaz`), fácil primero. La respuesta no puede estar a la vista en el
   momento anterior (mismos números o mismas frases).
7. Ejemplos nuevos: no repitas los números, textos ni casos de los ejercicios de la lección, del gimnasio ni de la explicación que
   ya está. Contexto colombiano cuando ayude.
8. Datos correctos (ciencia, historia, Constitución, gramática, inglés). Si dudas de un dato, no lo uses.
9. Nunca se dice de qué examen, universidad o año sale algo (ni «UdeA», «Icfes», «simulacro», «cuadernillo»).
10. En Inglés, la explicación va en español y los ejemplos en inglés con su sentido.

Medidas mínimas (las exige la prueba):

| | Preuniversitario | Preicfes |
|---|---|---|
| Capítulos | 9 | 10 |
| Explicaciones (`muestra`) | 8 | 10 |
| Palabras de explicación | 900 | 1 100 |

En el **Preuniversitario** el último capítulo sigue siendo el problema: no se pone nada en `luego` de él. En el **Preicfes** los dos
últimos son «Así lo pregunta el examen» y el problema: nada en `luego` de ninguno de los dos, y lo que vaya `antes` empieza por un
capítulo «Desde cero: …».

### Pasos

- `xpMira(escena, texto, datos, momentos, idea)`: explicación que corre sola. De **4 a 7 momentos**; cada momento
  `[dice, cambios, cuenta?]` con `dice` de 4 a 22 palabras y ≤ 115 letras. `texto` ≤ 170 letras, `idea` ≤ 135. En `recta`, `saltos`
  y demás, `cambios` son las claves del momento (`{ de, a, marcas }`); en `dibujo` son los valores de `v`.
- `xpHaz(tipo, texto, parámetros, idea)`: práctica (`casillas`, `fichas`, `hoja`, `dibujo` con manijas, `rejilla`, `recta`…). Se
  puede cumplir y no nace cumplida; con `pista` que oriente sin dar la respuesta. «**Tu turno.**» se añade solo.
- Escenas y ayudantes: `js/explora-escenas.js` (`dibujo`, `fichas`, `rejilla`, `XPK`), `js/explora-lectura.js` (`hoja`, para
  textos), `js/explora-viva.js` (`VV`: flechas, ejes, partículas, carros, nodos…), `js/explora-lab.js` (`XLAB`, ilustraciones),
  `js/explora-numeros.js`, `js/explora-mate.js`. Mira cómo las usa el archivo original de la lección.

### Dibujos (`dibujo`)

Lienzo de ancho 340, alto 170–240; nada fuera ni encimado en ningún momento; letra de 12 px o más; textos de **40 letras o menos**
(el dibujo no es una diapositiva). Colores solo por clases (`fa` hielo, `fg` oro, `ff` naranja, `fo` verde = correcto o vivo, `fc`,
`fn`; líneas `la`, `lg`, `lf`, `lm`). Los valores que cambian van en `v` (números se interpolan: `Math.round` al escribirlos). La
escena cambia con cada idea. En Matemáticas y Ciencias ninguna explicación es de `fichas` o `hoja` (salvo «Así lo pregunta el
examen»): se dibuja. Calcula el ancho de los textos (≈ 8 px por letra) para que no se pisen.

## Revisar

```
DET=<mundo> node --test tests/lecciones-detalladas.test.js
node --test tests/explora-estructura.test.js
```

(`DET` acepta un prefijo de id.) Al integrar: `node tools/registrar-detalle.js`, subir `VERSION` en `sw.js` (solo si ya se publicó la
actual), `node tools/empaquetar.js`, `node --test tests/`, y en el navegador `tests/robot-vivas.js` (`__vivas.revisa(prefijo)`) para
textos encimados.

## Estado

Hechas:
Primera tanda (26 lecciones): `pu-cm-1`…`4`, `pu-el-1`…`3`, `icf-ma-base`, `icf-lc-bases`, `icf-sc-bases`, `icf-cn-medir` e
`icf-en-base`, con dos revisiones independientes. Robot de encimados: `tests/robot-detalle.js`. Mundos que faltan:
`2026-12-01-vacios-preuda.md` y `2026-12-01-vacios-preicfes.md`.
