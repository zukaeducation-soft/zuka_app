# Preicfes · Matemáticas · mundo «Cuentas desde Cero»

Primero de la ruta de Matemáticas, antes de «Operar sin Miedo» (propuesta en `2026-12-01-vacios-preicfes.md`). Para quien casi no
sabe nada, ni las tablas ni dividir. Mundo `icf-ma-cuentas`, tres lecciones muy detalladas (17 capítulos con los ejercicios
intercalados), nueve preguntas de evaluación, un reto de Fuerza y uno de Élite y lámina de bloques de cien, diez y uno.

## Lecciones

| Lección | Qué enseña | En la lección (más completar solución y cazar el error) | Gimnasio (el último, en movimiento) |
|---|---|---|---|
| `-1` Valor posicional | diez cifras, grupos de diez, lugares, el cero, comparar, recta, redondear, canjear, hasta millones | `mc-bloques`, `mc-ruedas`, `mc-ubica`, `mc-redondea`, `mc-canjea` | `mc-vale`, `mc-mayores`, `mc-lanza-redondeo` |
| `-2` Operar por partes | sumar llevando, restar prestando, qué es multiplicar, las tablas y sus atajos, por partes, repartir, residuo | `mc-resta`, `mc-areas`, `mc-billetes`, `mc-empaca`, `mc-area-pedida` | `mc-tabla`, `mc-suma`, `mc-sube-reparto` |
| `-3` Múltiplos, divisores y primos | división exacta, múltiplos, divisores, criterios, primos, criba, factores primos, mcm y mcd | `mc-rectangulos`, `saltos-cada-una`, `mc-criba`, `mc-primas`, `mc-cintas` | `tabla-criterios`, `cifra-que-falta`, `sube-divisores` |

Lo anterior a `icf-ma-base`: no se explica el signo, las fracciones como tema, los decimales, el orden de operaciones ni el despeje.

## Archivos

`js/courses/preicfes-ma-cuentas.js`, `js/games/icf-cuentas-escena.js` (veinte juegos, prefijo `mc-` para no chocar con otros
cursos), `js/explora-icf-ma-cuentas.js`, `js/explora-det-icf-ma-cuentas.js`, `js/gimnasio-icf-cuentas.js`. Pruebas:
`tests/preicfes-ma-cuentas.test.js` y las de siempre del curso.

## Ruta

`icf-ma-base-1` deja de ser la primera lección: recuerda `icf-ma-cuentas-2` (sumar y restar). La primera lección gratis y de prueba
de Matemáticas es `icf-ma-cuentas-1`.

## Pendiente

- Aplicar en Supabase `supabase/aplicar/20261201_lecciones_icf_ma_cuentas.sql` (volver a generarlo si antes se unen otras ramas).
- Mirar el mundo en el navegador (`tests/robot-detalle.js`, `tests/robot-vivas.js` con `icf-ma-cuentas`) a 300–380 px y en los dos temas.
- Revisión docente, videos, resumen y voz.
