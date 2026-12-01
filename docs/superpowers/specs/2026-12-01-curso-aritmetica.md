# Curso de Aritmética, separado de Álgebra

Pedido del 2026-12-01: «crea el curso de aritmética que quede separado del curso de álgebra para separar las
unidades que son de aritmética de las de álgebra».

## Reparto

Se mueven **unidades enteras**, sin cambiar ningún id (lecciones `alg-*`, evaluaciones `exam-alg-*`, mundos): así se
conserva el avance, los videos, la voz y los resúmenes. Mismo precedente que Cálculo.

| Curso | Mundos | Lecciones |
|---|---|---|
| **Aritmética** (`aritmetica`, coral `#ff7a6b`) | Teoría de Conjuntos, La Recta Real, Escalas y Proporciones, Exponentes y Radicales | 19: `alg-0a`…`alg-0c`, `alg-11`…`alg-12d`, `alg-12`…`alg-13d`, `alg-21a`…`alg-22b` |
| **Álgebra** (`algebra`) | Sucesiones y Series, Álgebra de Polinomios, Parábolas y Complejos, Raíces de Polinomios, Fracciones Algebraicas, Crecimiento Exponencial | 24 |

Criterios: aritmética es el trabajo con números y sus operaciones. Sucesiones y Series se queda en Álgebra (trabaja
con el término general, sumatoria y demostraciones de fórmulas, y el binomio de Newton usa su factorial). El interés
(`alg-13b`) se queda en su unidad, tras la función exponencial. Álgebra conserva su orden.

## Cómo se hace

`js/curso-aritmetica.js` va **después del último archivo que modifica Álgebra** (`alg-practica-3.js`): quita las
cuatro unidades de `COURSE_ALGEBRA`, arma `COURSE_ARITMETICA` con esos mismos objetos y lo pone en `COURSES` antes
de Álgebra. El contenido sigue escrito en los archivos de Álgebra; por eso los dos cursos comparten el paquete de
datos `zuka-d-algebra` (`DATOS_COMPARTIDOS` en `tools/empaquetar.js`). Las pruebas de contenido que leen
`COURSE_ALGEBRA` sin este archivo siguen viendo las diez unidades.

## Nadie pierde lo que tenía

**Álgebra incluye Aritmética** (`INCLUIDOS` en `js/acceso.js`, y `privado.puede` en la base):

- Un acceso a Álgebra (pago, prueba, vencido o por institución) vale también para Aritmética; si además hay uno propio
  de Aritmética, gana el mejor.
- Aritmética no tiene producto propio: en la Tienda no sale como tarjeta; comprar o renovar desde Aritmética lleva a
  Álgebra, cuya tarjeta dice que la incluye. Si el administrador le crea un producto, sale y se vende sola.
- Mientras la base no tenga la fila de Aritmética en `cursos`, su publicación sigue la de Álgebra. La app funciona
  sin la migración: el servidor mira `lecciones.curso`, que sigue en `algebra`.
- Quien iba por una lección que se mudó, abre la app en Aritmética (una sola vez, `cursoPartido`).
- Instituciones: un contrato o estudiante con Álgebra recibe también Aritmética (disparador en la base; para quitarla
  se quitan las dos), que no se cotiza aparte; las metas
  hechas solo con lecciones mudadas pasan a Aritmética.

## Base de datos

`supabase/migrations/20261201000001_curso_aritmetica.sql`: fila en `cursos` (publicada como Álgebra), `lecciones`
al curso nuevo, primer mundo de cada curso abierto en la prueba, `privado.puede` y las instituciones. **Se aplica con
permiso del usuario** (cambia los permisos en producción). **Aplicada el 2026-12-01.**

## Al aplicar la migración

- `tools/sync-lecciones.js` se niega a cambiar filas mientras falte la migración (cerraría videos a quien tiene Álgebra).
- Conviene aplicarla cuando la mayoría ya tenga la versión nueva: una app vieja no muestra las metas que pasan a
  Aritmética. Mientras no se aplique, quien prueba Álgebra ve abierto Sucesiones y Series, pero su video no carga.
- El panel de administración muestra los accesos tal como se dieron (no añade la fila incluida).
- Las asesorías de Aritmética de quien pagó Álgebra se separan a nombre de Álgebra (`js/tutorias.js`).

## Fuera de este cambio

Videos, resúmenes en PDF y libros no cambian (sus rótulos pueden decir «Álgebra»). Precio propio de Aritmética: lo
decide el usuario en el panel.

## Pruebas

`tests/aritmetica.test.js`; `tests/estructura.test.js` carga ahora el reparto.
