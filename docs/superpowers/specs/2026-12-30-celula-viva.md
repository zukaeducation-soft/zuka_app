# «Las partes de la célula»: una célula viva en 3D

Pedido del usuario (2026-12-30): «quiero que mires cómo está construido el curso de aritmética; quiero que hagas una clase sobre la célula
usando three.js para ir explicando de manera interactiva y en 3D, y algunas también en 2D, los conceptos, y que además se pueda también
jugar e interactuar con las animaciones».

## Decisión

Se rehace `icf-cn-organelos-1` (Preicfes → Ciencias → «Dentro de la Célula»), que ya existía con dibujos planos. No es una lección nueva:
conserva id, título, ejercicios, evaluación y gimnasio. La explicación se escribe con el molde de Aritmética (`xpNarra`).

## Cómo se aprende

- **La célula explica** (`muestra`, escena `celula`): la cámara vuela a cada parte mientras la frase la nombra. No está bloqueada: se puede
  girar durante la explicación.
- **El estudiante la usa** (paso `celula`): toca partes, mueve un mando o arma una célula. La escena siempre se mueve primero y no califica
  sola; **«Comprobar»** mira la escena y la respuesta. Si falla, dice por qué falla *eso* y nunca trae la respuesta; al segundo fallo sale
  «Ver cómo era» (mismo trato que la spec `2026-12-30-aritmetica-mover-y-comprobar`).
- **3D o 2D**: cada escena tiene las dos vistas con el mismo estado (botón arriba a la derecha). Sin WebGL o con «reducir movimiento» queda
  la de 2D, que también se toca y se mueve: la lección se completa igual.

## Recorrido

| Capítulo | Se explica | Se mueve | Ejercicio |
|---|---|---|---|
| La historia | Londres, 1665: Hooke, el corcho y las celdas vacías | La membrana: empujar oxígeno, glucosa y una proteína (de «Célula y Organismos» 1) | |
| Por dentro | membrana, citoplasma, núcleo y ADN; la célula se abre | tres misiones de tocar la parte | |
| Los organelos | ribosomas, retículo, Golgi, mitocondria, lisosoma | averías: tocar el organelo que falla; el mensaje del ADN | rótulos cruzados, ruta de la proteína |
| La célula vegetal | pared, vacuola, cloroplastos; conserva mitocondrias | el agua de la vacuola y la planta que se marchita | arma la vegetal |
| La bacteria | sin núcleo, ADN suelto, flagelo, tamaño | por qué la penicilina mata bacterias: dos misiones | |
| Qué tan pequeñas son | micrómetros: hoja, glóbulo rojo, bacteria, virus | laboratorio del microscopio | escala |
| Dónde aparece | insulina hecha por bacterias, riego, colibrí | | |
| El error común | | apagar la lámpara: ¿quién da energía de noche? | completa la solución |
| Un problema real | final: Palade, Claude y de Duve | armar una levadura; seguir la proteína con el reloj; el gameto | completa la solución |

## Piezas

- `js/explora-celula-3d.js`: `CELULA3(host, { v, toca, esc })`, la célula en three.js (se abre con planos de corte, se vuelve de hoja, bacteria,
  viaje de la proteína, membrana de cerca).
- `js/explora-celula.js`: `CEL` (reglas puras y dibujo 2D) y el paso `celula` (`celMira`, `celHaz`). Van después de `explora-inmersa.js`.
- `js/explora-icf-cn-organelos-viva.js`: la lección. Va de última entre las explicaciones: reemplaza la anterior.
- `css/celula.css`. Pruebas `tests/celula-viva.test.js`; robot `tests/robot-celula.js`.
- La lección anterior se borró de los archivos viejos (guion, ampliación, detalle, hilo y maqueta de `-1`) y sus audios salen de
  `js/explora-voces.js`: sus frases ya no existen.

## Respaldo de los datos

- Hooke, *Micrographia* (1665), observación XVIII: el corcho, «muy parecido a un panal»; vio paredes de células muertas (UCMP Berkeley).
- Ruta de la proteína: Jamieson y Palade 1967 (J Cell Biol 34), páncreas de cobaya, marca de 3 minutos; al Golgi en los primeros 7 a 20
  minutos y a las vacuolas de condensación entre 37 y 57. Las curvas de la escena son un **modelo redondeado** con esos tiempos.
- Nobel de Medicina 1974: Claude, de Duve y Palade (nobelprize.org). De Duve describe los lisosomas en 1955.
- Insulina humana en bacterias: 1978. Colibrí: las mitocondrias ocupan cerca del 35 % de la fibra del músculo de vuelo (Suarez 1991, PNAS).
- La levadura es un hongo de una célula: pared, núcleo y mitocondrias, sin cloroplastos.

## Revisión (2026-12-30)

Un revisor resolvió todo sin mirar la clave: ninguna respuesta equivocada. Se corrigió: la 3D volvía a su inicio al cambiar de vista a mitad
de una explicación; las misiones en 2D no tenían teclado; «Tócala otra vez» no repetía el recorrido; rótulos cruzados iba antes de enseñar
mitocondria y ribosoma; el enunciado del error común y el rótulo de la puerta daban la respuesta; «gránulos» y «gameto» sin explicar; y datos
imprecisos (insulina, lo que se vio antes del microscopio electrónico, el colibrí).
