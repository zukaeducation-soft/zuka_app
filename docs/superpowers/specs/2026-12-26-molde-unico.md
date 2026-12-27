# El molde único de una lección (2026-12-26)

> Desde el 2026-12-27 el orden de la lección es el de `2026-12-27-clases-narradas.md` (la historia y la explicación van primero).

Pedido del usuario: las clases no se sienten consistentes; estandarizarlas y que sean **muy interactivas**, sin aspecto de
chat. Este es el molde de toda lección nueva o rehecha. Mundo modelo: **Sucesiones y Series** (Álgebra, `alg-14`, `alg-14b`,
`alg-14c`, `alg-14d`, `alg-15`).

## El orden, siempre el mismo

| Parte | Qué hace el estudiante | Pieza |
|---|---|---|
| **El reto** | mueve la escena y resuelve algo sin que nadie le haya explicado | un paso que no es `muestra` |
| **3 o 4 ideas** | *predice* → *mueve la escena y lo comprueba* → la idea se nombra en una explicación corta → 1 o 2 ejercicios | `simula` con `predice`, `muestra`, ejercicios |
| **El error común** | mueve la escena donde el error se cae solo y luego corrige una solución | `simula` con `predice`, `caza-error` |
| **Un problema real** | lo resuelve en la escena; al final, lo construido | `simula`, `cierre` |
| **Para terminar** | un juego en movimiento y dos preguntas como las del examen | `XG.suelta`, `completa-solucion`, `opcion-examen` |

## Reglas (las exige `tests/molde.test.js`)

- Se escribe con `xpMolde(id, …)` (`js/explora-molde.js`), que pone los capítulos en ese orden. `EXPLORA[id].molde` la marca.
- Ninguna explicación (`muestra`) va antes de que el estudiante haya predicho y movido esa misma idea. Nunca dos seguidas.
- Cada explicación dura 20 segundos o menos y tiene 4 o 5 momentos.
- Ocho o nueve ejercicios, ningún juego repetido (fuera de la zona de examen). Los juegos se responden moviendo la figura
  (`XG.tacto`, `XG.ensayo`, `XG.suelta`); al menos la mitad de todas las acciones de la lección mueven algo **sobre el dibujo**, no
  con un deslizador debajo.
- **El primer fallo enseña** (`activoEn`): la lección con molde entra sola; el aviso dice por qué falla esa idea y no trae la respuesta.
- La predicción no se califica: equivocarse no frena; al comprobarlo se dice por qué.
- La escena no dice el resultado mientras se responde.
- Un hilo por lección (faroles, teatro, mensajes y pelota, trozos, máquina Σ).

## Cómo se pasa otra lección

1. Modelos de la escena en `SIM.modelos['<prefijo>-…']`; un mando con `en` y `de` va sobre la figura.
2. `xpMolde(id, { reto, ideas: [[título, predice, muestra, [juegos]]…], error, problema, cierre })`.
3. Juegos en `js/games/<mundo>-molde.js` y datos con `MOLDE.ejercicios(id, [...])` en `js/courses/<curso>-molde.js`.
4. `node --test tests/molde.test.js` y, en la página, `tests/robot-molde.js` (`await __molde.revisa()` y `__molde.galeria()`).

## Lo que no cambia

Las evaluaciones, el gimnasio, los videos («Prefiero ver el video») y las demás lecciones siguen como estaban.
