# Ciencias del Preicfes «desde cero»: los diez mundos que faltaban (2026-12-04)

Primera etapa de **rehacer Ciencias** (pedido del 2026-12-03: como Matemáticas, con biología casi real y física y química
desde lo más básico). La revisión de contenido (`2026-12-04-ciencias-lista`) dejó dos insumos: la lista de lo que cada mundo
pide sin haberlo enseñado y la queja de que los «Tu turno» eran casi todos de tocar un texto.

## 1. Qué cambia

Diez mundos no tenían versión detallada (`js/explora-det-icf-cn-<mundo>.js` vacío): `atomo`, `energia`, `celula`,
`reacciones`, `ecosistemas`, `gases`, `herencia`, `ondas`, `electrico` y `cts` (25 lecciones). Ahora cada lección:

1. Abre con **«Desde cero»**: lo más básico, con algo de la vida diaria; cada palabra técnica se explica antes de usarse.
2. Enseña **lo que se pedía sin enseñarse** (tabla de la sección 3 de `2026-12-04-ciencias-lista`) antes del ejercicio que
   lo pide; `practica` pone ese ejercicio después del capítulo que lo enseña.
3. Lleva un **«Paso a paso»** antes de cada tipo de cuenta.
4. Dibuja los **errores comunes como situación** (lo que se cree frente a lo que pasa), no como tabla «mal / bien».
5. Tiene **al menos tres «Tu turno» que se responden moviendo la escena** (`simula`, `dibujo` con manijas o `vive`); como
   máximo la mitad de los «Tu turno» nuevos son `hoja` o `fichas`.
6. En biología, las estructuras se dibujan con `XLAB`, lo más realistas posible.

Los ejercicios quedan **intercalados** con la explicación (`xpRuta`), como en los seis mundos que ya la tenían.

## 2. Modelos de simulación nuevos

Cada mundo declara los suyos dentro de su archivo (`SIM.modelos['<mundo>-…']`), como datos; la cuenta la hace el modelo.
La lista con lo que calcula cada uno está en la sección «Estado».

## 3. Pruebas

- `tests/lecciones-detalladas.test.js` (ya exigía todo lo de arriba a cualquier lección con `detalle`).
- `tests/ciencias-desde-cero.test.js`: los 16 mundos de Ciencias tienen versión detallada en todas sus lecciones; cada
  lección de los diez mundos nuevos tiene tres «Tu turno» manipulables o más; cada modelo `SIM` nuevo calcula sin números
  rotos en todo el recorrido de sus mandos.

## 4. Lo que sigue en Ciencias (no es parte de esta entrega)

- Cambiar los ejercicios de leer un texto (`genero-o-cita`, `descarta-prueba`, `dice-deduce`, `balanza-tesis`…) por juegos
  de ciencia que se manipulan, sin repetir juego en el curso, y cerrar cada lección con uno en movimiento.
- Hilo entre lecciones (`conecta`, `prepara`) y un ambiente por lección.
- Completar «falta enseñar» en los seis mundos que ya tenían versión detallada (medir, indaga, particulas, materia,
  movimiento, organelos).

## Estado

Hecho el 2026-12-04. Las 25 lecciones de los diez mundos tienen de 13 a 18 capítulos y de 1 170 a 1 900 palabras; todo
lo de la lista «falta enseñar» quedó cubierto. Los 16 mundos de Ciencias tienen ya versión detallada.

| Mundo | Modelos de simulación nuevos |
|---|---|
| atomo | `atomo-ion` (carga y capas), `enlace-jala` (electronegatividad), `probador` (conduce o no), `cargas-cero` |
| energia | `energia-roce` (potencial, cinética y calor), `energia-vaso` (enfriamiento según el material), `energia-cajas` (color y radiación) |
| celula | `celula-difusion`, `celula-bomba`, `celula-calor` (termostato), `celula-glucosa`, `celula-co2`, `celula-gen` (transcribir y traducir, 64 codones reales), `celula-marco` (mutación) |
| reacciones | `reacciones-balanza-*` (seis ecuaciones), `reacciones-limite-*` (reactivo límite), `reacciones-indicador` |
| ecosistemas | `ecosistemas-red`, `ecosistemas-bio` (bioacumulación), `ecosistemas-carbono`, `ecosistemas-presa` |
| gases | `gases-buzo`, `gases-charles`, `gases-vaso` (porcentaje en masa) |
| herencia | `herencia-flores`, `herencia-ligada` (ligada al X), `herencia-divide` (mitosis y meiosis), `herencia-poblacion` |
| ondas | `ondas-sonido`, `ondas-eco`, `ondas-lente` |
| electrico | `electrico-dos` (serie y paralelo), `electrico-alambre`, `electrico-casa` (interruptor automático), `electrico-coulomb`, `electrico-induce` |
| cts | `cts-cobertura`, `cts-resiste`, `cts-riesgo`, `cts-casa` (kWh), `cts-muestra`, `cts-juntos` (correlación) |

Cada archivo suma sus pasos `simula` a `XP_SUMA` al final (lo cuenta `tests/explora-simula.test.js`).

Revisado: pruebas, robot de textos encimados (`tests/robot-detalle.js`, 2 559 cuadros, un rótulo corregido) y una muestra
en el navegador a 375 px en claro y oscuro. **No** se recorrió cada lección entera a mano.

Pendiente de esta etapa:

- En un deslizador con valores de texto («verde», «no hay») la palabra no cabe en la perilla.
- En computador (1024 × 768) algunos pasos con predicción son más altos que la pantalla.
- Cifras ilustrativas, no medidas: constantes de enfriamiento, 720 en Coulomb, ×10 de bioacumulación, curvas de glucosa.
- Las cajas negra, gris y blanca de `energia-cajas` llevan su color escrito (tienen que verse iguales en los dos temas).
- Las explicaciones nuevas no tienen voz y los libros dibujados no las conocen.

## Biología real (mismo día)

El usuario pidió primero la biología realista. Kit **`BIO`** (`js/explora-bio.js`, después de `explora-lab.js`; pruebas
`tests/bio.test.js`): 36 ilustraciones naturalistas por código, con anatomía reconocible, colores naturales, volumen y
sombra de contacto, centradas en (0, 0) y mirando a la derecha en una caja de unos 44 × 34. `BIO.<nombre>(variante)` y
`BIO.en(x, y, s, nombre, variante)`.

- Plantas y hongos: pasto, mata, alga, arbol, hoja, flor (cinco colores), tomate (tres), hongo.
- Pequeños: saltamontes (verde, pardo), grillo, hormiga, garrapata, abeja, bacteria, lombriz, caracol (cinco conchas).
- Vertebrados: pez (seis colores, con patas), rana, anfibio, culebra, garza, rapaz, pajaro, raton, cuy, chiguiro, hipo,
  vaca, liebre (blanca, parda), persona. Cosas: sol, nube, gota, piedra, termo, fuego.

Ecosistemas y Herencia ya dibujan con él (sus bancos de figuras son delegados finos). Cada figura va en un grupo
`data-bio` y `VIVA` la hace entrar entera, no pieza por pieza. **Un ser vivo nuevo en una lección de biología = una figura
de `BIO`**, no una silueta de un tono. Es vectorial con volumen, no fotografía; a escala menor que 1 la bacteria y el
saltamontes casi no se distinguen, y las patas de chigüiro, hipopótamo y vaca son algo rígidas.
