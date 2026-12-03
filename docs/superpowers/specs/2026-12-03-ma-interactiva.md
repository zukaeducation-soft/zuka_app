# Preicfes · Matemáticas con manipulación directa (muestra de tres lecciones)

Pedido del usuario (2026-12-03): «que sean más interactivos y no solo los típicos de llenar o pulsar un botón; quiero que realmente
el estudiante interactúe con los gráficos; además no quiero que todas las lecciones tengan el mismo aspecto. Comienza con unas
lecciones y yo te digo si está bien.»

## Qué se hizo

Tres lecciones de mundos distintos, como muestra para aprobar antes de seguir con el componente:

| Lección | Ambiente (CSS por `data-leccion`) | Lo que se arrastra |
|---|---|---|
| `icf-ma-lineal-1` Pendiente como razón de cambio | **agua**: franjas de nivel como la pared de un tanque; a la izquierda lo que pasa de verdad (tanque, vela, calle) y a la derecha su gráfica, a la misma altura | el primer escalón de una escalera, los puntos de una gráfica quebrada, la llama de una vela, el final de una recta |
| `icf-ma-forma-2` Pitágoras | **plano de constructor**: papel azul con cuadrícula fina y trazo de regla | los catetos (los cuadrados crecen con ellos), el lado de un cuadrado que llena otro, el pie de una escalera, una tabla que gira, la punta de un techo |
| `icf-ma-curvas-1` Cuadráticas: trayectorias y máximos | **campo abierto**: cielo que aclara hacia el horizonte y suelo de pasto | el punto más alto de un arco, tres alturas de una pelota, un punto y su espejo, los pies de un chorro, el fondo de un corral |

En cada una, los siete juegos son nuevos y propios (21 en total). Por el formato único del curso (spec
`2026-11-30-preicfes-formato-unico`) en la lección quedan los cinco primeros más la zona de examen (`completa-solucion`,
`caza-error`); el sexto y el de movimiento van al calentamiento del gimnasio y la pregunta A–D a la práctica tipo examen.

En la explicación (Explora), los «Tu turno» que eran de poner fichas en casillas pasan a ser pasos `dibujo` con la manija **sobre
la figura** (`manijas: [{ cara: 'v' | 'h' | 'xy', en, de }]`, motor `xpAsa` en `js/explora-escenas.js`).

## Armazones (`js/games/tacto-kit.js`, va después de `figura-kit.js`)

- `XG.tacto(nombre, d)`: se arrastran partes de la figura y la escena reacciona en vivo. `d = { ini, asas(p) → [{ k | [kx, ky],
  min, max, paso, en(v, p), de(x, y, v, p), cara, limita, teclaH }], ok, sol, texto, alto(p), dib(v, K, p, f, mem), vivo, aviso,
  bien, lee, pie }`. Al comprobar, `f` va de 0 a 1 y la figura muestra lo que escondía (la bajada del arco, la curva de verdad, las
  medidas); si estaba mal, después de la pausa la figura se mueve sola a la solución (`ui.muestra`). Teclado: flechas y espacio.
- `XG.suelta(nombre, d)`: en movimiento y sin prisa. Se arrastra una parte de la escena y, **al soltarla**, la escena corre (sale
  la recta y se llena el tanque, vuela la viga, cae el chorro). Tres tiros (`p.tiros`, cada uno con su `q`), un fallo perdonado.
- `XG.asa.v / h / xy / punto`: las fichas con flechitas que dicen hacia dónde se mueve cada asa.

Reglas que cumplen (pruebas `tests/ma-interactiva.test.js`): ni fichas ni botones; el estado inicial no gana y no deja comprobar;
la solución cae en un paso de las asas y es única (o las que valen son las que el enunciado acepta); la escena no dice el
resultado mientras se responde (lo que se dibuja en vivo es lo que el estudiante arma, no la respuesta); ningún número roto en
`f = 0, 0.5, 1`; ningún color fijo; cada lección con su ambiente en los dos temas.

## Archivos

- Juegos: `js/games/pendiente-tacto.js` (`PEND`), `pitagoras-tacto.js` (`PITA`), `trayectoria-tacto.js` (`TRAY`).
- Datos: los `ex` de las tres lecciones en `js/courses/preicfes-ma-lineal.js`, `-forma.js`, `-curvas.js`.
- Explicación: `js/explora-icf-ma-5.js`, `-5-pasos.js`, `-6.js`, `-6-pasos.js`, `-10.js`, `-10-pasos.js`.
- Estilos: final de `css/explora.css` (asas, agua `ag`/`ag2`, suelo `su` y los tres ambientes).
- Guías: `GUIDES` en `js/guia.js`. Galería y robot: `tests/robot-tacto.js` (`__tacto.galeria(lección | null, tema)`,
  `__tacto.resuelve()`).

## Para seguir (si el usuario aprueba)

Una lección nueva = su archivo `js/games/<tema>-tacto.js` con seis `XG.tacto` y un `XG.suelta`, su ambiente en `css/explora.css`
con `[data-leccion="…"]` (claro y oscuro) y sus «Tu turno» con asas sobre la figura. Ningún ambiente se repite entre lecciones
vecinas. Los juegos viejos de las tres lecciones (`lee-pendiente`, `cuadrado-catetos`, `vertice-parabola`…) siguen en el
repositorio para el Preuniversitario o quedan sin uso (`node tools/juegos-en-uso.js`).
