# Preicfes · Matemáticas · mundo base «Operar sin Miedo»

Primer mundo de base de la ruta (spec `2026-11-30-preicfes-formato-unico`, informe `2026-11-30-preicfes-revision/matematicas.md`):
va antes de Proporciones y le da a un estudiante de nivel muy bajo las cuatro herramientas que el examen nunca pregunta solas pero
usa en cada pregunta. Mundo `icf-ma-base`, cuatro lecciones con el formato único (tres tramos, siete ejercicios 2-3-2, la A–D a la
práctica tipo examen y lo demás al calentamiento del gimnasio).

## Lecciones

| Lección | Tramo 1 (desde cero + primera idea) | Tramo 2 (las ideas) | Tramo 3 (más difícil y examen) |
|---|---|---|---|
| `icf-ma-base-1` Enteros: deber y tener | el signo como deber/tener y arriba/abajo del cero; ubicar y ordenar; sumar es moverse | restar es caminar al revés; multiplicar es repetir deudas; contar los signos menos | la distancia entre dos temperaturas; examen: el submarino que sube y baja |
| `icf-ma-base-2` Fracciones con barras | qué es una fracción (partes iguales, numerador y denominador); equivalentes y simplificar | comparar y sumar con pedazos del mismo tamaño; la fracción de una cantidad | la parte de lo que quedó; examen: «gasta un tercio y luego la mitad del resto» |
| `icf-ma-base-3` Decimales y el porcentaje como factor | décimas y centésimas en la cuadrícula de 100; correr la coma al multiplicar por 10, 100, 0.1 | el porcentaje es «de cada 100»; el porcentaje como factor (× 1.35, × 0.7) | volver atrás dividiendo por el factor; examen: el precio antes del descuento |
| `icf-ma-base-4` Orden de operaciones y despeje | la cuenta por capas; reemplazar en una fórmula como una máquina | la máquina al revés: deshacer en orden inverso; la balanza | traducir del español a la ecuación; examen: la tarifa del taxi |

Cada explicación empieza «Desde cero», sube a «Más difícil», cierra con «Así lo pregunta el examen» (A–D) y el problema. Los «Tu
turno» se responden **sobre la escena** (recta, saltos, signos, barras, cuadrícula de 100, capas, fichas, dibujo con perilla), nunca
con «subraya A, B o C»; solo la práctica del examen es A–D.

## Ejercicios

Siete juegos de concepto por lección (los cinco primeros quedan en la lección, los otros dos van al gimnasio), uno en movimiento
(gimnasio) y la zona de examen (`completa-solucion` y `caza-error` en la lección, `opcion-examen` en la práctica tipo examen):

- base-1: `recta-muda`, `termometro-cambio`★, `arma-viaje`, `taller-saltos`, `signos-condiciones` · gimnasio `dos-radares`,
  `lanza-ficha` (seis de concepto: las potencias con signo no se piden en la base).
- base-2: `corta-iguales`, `fraccion-gemela`, `entre-fracciones`, `resta-falta`, `parte-de-parte` · gimnasio `piezas-exactas`,
  `total-escondido`, `lanza-fraccion`.
- base-3: `cuelga-decimales`, `corre-coma`★, `rejilla-otra`, `pedazos-porciento`, `factor-final` · gimnasio `que-porcentaje`,
  `etiqueta-vieja`, `tiro-porciento`.
- base-4: `parentesis-justo`, `misma-x`, `maquina-formula`★, `sigue-equilibrada`, `pasos-despeje` · gimnasio
  `desde-el-final`, `traduce-frases`, `lanza-regla`.

Lo que evalúa cada juego está en la explicación: la balanza tiene x en los dos platos (para `sigue-equilibrada` y
`pasos-despeje`) y la lección 2 muestra la fracción de una fracción (para `parte-de-parte`).

★ Juegos nuevos en `js/games/base-escena.js` (sobre `XG.figura`): `termometro-cambio` (se arrastra la temperatura final tras uno o
dos cambios; al comprobar, las flechas de los cambios recorren el termómetro), `corre-coma` (se corre la coma de un número; al
comprobar, cada cifra salta de casilla) y `maquina-formula` (se elige qué entra a una máquina de dos pasos; al comprobar, el número
recorre la máquina). Ninguno muestra el resultado mientras se responde.

Números y contextos propios; los ejemplos de la explicación no se repiten en los ejercicios.

## Gimnasio y evaluación

Gimnasio `js/gimnasio-icf-base.js`: un reto de Fuerza (enteros y fracciones) y uno de Élite (porcentaje y despeje), con escenas.
Evaluación del mundo: dos juegos por lección y una A–D por lección (como los demás mundos de Matemáticas).

## Ruta

Al existir la base, `icf-ma-proporcion-1` deja de ser la primera lección del componente: ahora recuerda `icf-ma-base-2` (las
fracciones), y al abrir Matemáticas la primera lección gratis es `icf-ma-base-1`.

Pruebas: `tests/preicfes-ma-base.test.js` y las de siempre del curso (`preicfes`, `preicfes-pasos`, `preicfes-formato`,
`explora-estructura`).
