# Clases narradas: la historia primero

Pedido del 2026-12-27: explicar primero los conceptos y conectarlos con la realidad o la naturaleza, con clases narradas como
historias (el modelo es la de conjuntos con los grupos sanguíneos) y que usen lo aprendido en otras clases. Reemplaza el orden de
`2026-12-26-molde-unico.md`; lo demás de esa spec sigue (escena que se manipula, `predice`, errores que enseñan, sin aspecto de chat).

## Orden de una lección (`xpMolde`, `js/explora-molde.js`)

1. **La historia** (`historia`): alguien de verdad, un año, un problema y una pregunta que queda abierta. 4 a 6 momentos dibujados.
2. **Recuerda** (`recuerda`): se resuelve un trozo de la historia con una idea de otra lección.
3. **Tres o cuatro ideas** (`ideas: [[título, explicación, paso con predice, [juegos]]]`): se explica dentro de la historia, se mueve
   la escena y se practica con uno o dos ejercicios.
4. **Dónde aparece** (`aparece`): tres lugares reales o más, dibujados (`hisVueltas` turna las viñetas).
5. **El error común** y **Un problema real**.
6. **Final de la historia** (`final`): se contesta la pregunta del comienzo con la fórmula aprendida. Luego, el cierre.

## Reglas

- Historias reales, con datos comprobados y anotados aquí. Lo que es leyenda se dice («cuentan que…»).
- El protagonista del dibujo es el concepto: las cigarras son los términos, los tramos de la rampa son los sumandos.
- Tres enlaces o más con otras lecciones (`xpLazo(id, paso)`), a dos distintas como mínimo y siempre anteriores. El estudiante ve
  «Lo viste en «…»» y el paso **usa** esa idea; no basta nombrarla.
- Frases cortas, para oír: un momento, una idea, 22 palabras como máximo. Nunca dos explicaciones seguidas.
- Ilustraciones con el kit `HIS` (`js/explora-historia.js`): `noche`, `suelo`, `persona`, `arbol`, `carro`, `hoja`… Un objeto nuevo
  se añade ahí si sirve para más historias. Color solo con las clases `.hi` de `css/historias.css`.
- Pruebas `tests/molde.test.js`; robot `tests/robot-molde.js` (`revisa`, `galeria`, `__moldeJuega`).

## Historias hechas (Sucesiones y Series, `js/explora-alg-series.js`)

| Lección | Historia | Usa ideas de |
|---|---|---|
| `alg-14` | Benjamin Banneker y las cigarras que salen cada 17 años (1749, 1766, 1783, 1800) | conjuntos, mínimo común múltiplo, operar |
| `alg-14b` | Galileo frena la caída con una rampa: 1, 3, 5, 7 (Padua, 1604); Apolo 15 (1971) | aritméticas, potencias, promedio |
| `alg-14c` | Kary Mullis imagina la copia del ADN manejando de noche (1983; Nobel 1993) | aritméticas, potencias, signos, raíces, proporciones |
| `alg-14d` | Zenón: Aquiles y la tortuga | geométricas, racionales, fracciones |
| `alg-15` | Euler y la letra Σ (Berlín, 1755) | aritméticas, sumas, fracciones |

## Lo que conviene saber al escribir otra

- Un dibujo de historia cambia en vivo: cada figura lleva `data-xk` (su nombre) para que el motor `VIVA` no la confunda con otra.
  Hay que mirarlo **en movimiento**, no solo en la galería: una figura mal emparejada sale volando a mitad del cambio.
- La situación tiene que respetar la ciencia aunque los números no: una bola soltada desde el reposo siempre va 1 : 3 : 5 : 7, así
  que las listas 7, 11, 15… llevan «con un empujón».
- Que el dibujo no muestre desde el principio lo que se va a hallar.

## Respaldo de los datos

- Banneker recordaba las salidas de 1749 (tenía unos 17 años), 1766 y 1783, y anunció la de 1800 en su diario
  (boundarystones.weta.org). Es la camada X: 1970, 1987, 2004, 2021. En 1803 y 2024 coincidieron la XIII (17 años) y la XIX (13).
- Galileo: ley de la caída, 1604; Scott, Apolo 15, 1971 (NASA). Mullis: 1983, Nobel de 1993. ADN: 521 años de media en huesos de moa.
- Leibniz y Huygens: París, 1672; Leibniz sumó el doble de los pedazos que se dibujan. Euler: Σ en 1755; los topes se escribieron
  después (Fourier, 1820); perdió la vista del ojo derecho hacia 1738 y casi toda desde 1771.
- Sin fuente consultada (de conocimiento general, por confirmar con un docente): 6 °C por km en los Andes, 30 °C por km en una mina,
  bacterias cada 20 minutos, reloj de agua de Galileo, fecha de Zenón. Lo de Gauss se cuenta como «cuentan que…».
