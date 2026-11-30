# Preicfes · Matemáticas · mundo base «Potencias, Raíces y Plano»

Segundo mundo de base de la ruta de Matemáticas (spec `2026-11-30-preicfes-formato-unico`): va después de Conteo y Probabilidad y
antes de Áreas y Volúmenes. Le da a un estudiante de nivel muy bajo lo que Áreas, Triángulos, Funciones y Ciencias dan por sabido:
el cuadrado como área, la raíz como lado, las potencias de diez con la notación científica y el plano cartesiano. Mundo
`icf-ma-potencias` (en el temario se llamaba «Potencias, Raíces y el Plano»; el mapa admite 26 letras), tres lecciones con el
formato único (tres tramos, siete ejercicios 2-3-2, la A–D a la práctica tipo examen y lo demás al calentamiento del gimnasio).

## Lecciones

| Lección | Tramo 1 (desde cero + primera idea) | Tramo 2 (las ideas) | Tramo 3 (más difícil y examen) |
|---|---|---|---|
| `icf-ma-potencias-1` Cuadrado y raíz cuadrada | el cuadrado es un área (5² = 25, no 10); la raíz es el lado | el signo y la potencia ((−4)² frente a −4²); raíces no exactas, encerradas entre dos cuadrados; si el lado se multiplica, el área crece al cuadrado | dos números con el mismo cuadrado (±7); examen: la cerca de un jardín de 144 m² |
| `icf-ma-potencias-2` Potencias de diez | un uno con ceros (10⁰ = 1); multiplicar es juntar ceros | hacia lo pequeño (10⁻³ = 0.001, el milímetro); notación científica; cuántas veces más (restar exponentes, escalera de × 10) | operar en notación científica; examen: la distancia a Marte |
| `icf-ma-potencias-3` El plano cartesiano | dos números para un lugar (primero x, de lado); moverse suma o resta | signos y reflejos en los ejes; la esquina que falta de un rectángulo; distancia en una misma línea | por las calles y a mitad de camino; examen: trasladar un punto |

`icf-ma-potencias-1` recuerda la lección de enteros (`icf-ma-base-1`); cada una de las otras, la anterior. Áreas-1
(`icf-ma-medida-1`) ahora recuerda los cuadrados en lugar del conteo.

## Ejercicios

Cinco juegos de concepto en la lección, los demás y el de movimiento en el gimnasio; `completa-solucion` y `caza-error` en la
lección, `opcion-examen` en la práctica tipo examen.

- potencias-1: `patio-cuadrado`★, `recta-muda`, `potencia-signo`, `raiz-bandera`, `cuadrado-justo` · gimnasio `lanza-potencia`.
- potencias-2: `crece-factor`, `estima-diez`, `corre-coma`, `coma-cientifica`, `saltos-de-diez`★ · gimnasio `opera-cientifica`,
  `lanza-ficha` (la recta cuenta exponentes).
- potencias-3: `ubica-punto`★, `traslada-punto`, `refleja-punto`, `cuarto-vertice` (un rectángulo), `mide-tramo`★ · gimnasio
  `punto-medio`, `dron-cuadras`★.

★ Juegos nuevos en `js/games/potencias-plano-escena.js`, sobre `XG.figura` y `XG.tiros`. Ninguno dice el resultado mientras se
responde:
- `patio-cuadrado`: el lado de un piso cuadrado con n baldosas; al comprobar, las baldosas entran y sobran o faltan.
- `saltos-de-diez`: saltos de × 10 de un tamaño a otro; al comprobar, aparece el tamaño buscado.
- `ubica-punto`: arrastrar un punto a (x, y); al comprobar, se camina desde el origen, de lado y luego de alto. Tiene avisos para
  el orden cambiado y para los signos.
- `mide-tramo`: la distancia entre dos puntos de una misma fila o columna; al comprobar, se tiende la cinta. Tiene un aviso para
  quien resta sin el signo.
- `dron-cuadras` (de movimiento): un dron vuela por las calles de A a B con las cuadras que se le den.

Números y contextos propios; los ejemplos de la explicación no se repiten en los ejercicios.

## Gimnasio y evaluación

Gimnasio `js/gimnasio-icf-potencias.js`:
- reto de Fuerza: la cancha del barrio (raíz y saltos de × 10);
- reto de Élite: el mapa del dron (coordenadas y distancia recta).

La evaluación del mundo lleva dos juegos y una A–D por lección.

## Paquetes

Los juegos de potencias que el Preicfes comparte ahora con el Preuniversitario llevaron el paquete común a más de 1 MB. Por eso
el común puede venir en trozos (`comun`, `comun2`), como los cursos grandes:
- `tools/empaquetar.js` usa `trocea`;
- `js/carga.js` pide los trozos en orden antes que el curso;
- prueba nueva en `tests/paquetes.test.js`.

Pruebas: `tests/preicfes-ma-potencias.test.js` y las de siempre del curso (`preicfes`, `preicfes-pasos`, `preicfes-formato`,
`explora-estructura`, `explora-escenas`).
