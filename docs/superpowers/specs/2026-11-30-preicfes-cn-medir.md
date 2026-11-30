# Preicfes · Ciencias Naturales · mundo base «Medir y Leer Datos»

Primer mundo de la ruta de Ciencias (spec `2026-11-30-preicfes-formato-unico`), antes de Indagación Científica. Le da a un
estudiante de nivel muy bajo lo que las preguntas de ciencias dan por sabido: unidades y prefijos, la diferencia entre masa, volumen
y peso, leer una gráfica de dos ejes y reconocer si una relación es directa, inversa o al cuadrado. Mundo `icf-cn-medir`, cuatro
lecciones con el formato único: tres tramos, siete ejercicios 2-3-2, la A–D a la práctica tipo examen y los demás al calentamiento
del gimnasio.

## Lecciones

| Lección | Tramo 1 | Tramo 2 | Tramo 3 | Ejercicios (lección · gimnasio) |
|---|---|---|---|---|
| `icf-cn-medir-1` Unidades y prefijos | medir con la regla; kilo, centi, mili | convertir; elegir la unidad | no empieza en cero; examen | `regla-mide`★, `elige-unidad`, `escalera-unidades`, `corre-coma`, `convierte-unidades` · `llena-probeta`★, `sube-medida` |
| `icf-cn-medir-2` Masa, volumen y peso | tres preguntas; masa y balanza | volumen y probeta; peso y gravedad | misma masa, distinto peso; examen | `balanza-masa`★, `que-mide`, `probeta-desplaza`★, `capas-caja`, `peso-planeta`★ · `convierte-unidades`, `sube-medida` |
| `icf-cn-medir-3` Gráficas de dos ejes | dos ejes; leer un punto | sube, quieto o baja; qué tan rápido | dos líneas; examen | `toca-ejes`, `pon-dato`★, `lee-escala`, `pasa-tabla`, `historia-grafica` · `lee-pendiente`, `sube-dato` |
| `icf-cn-medir-4` Directa, inversa y al cuadrado | cambiar una; directa | inversa; al cuadrado | reconocer; examen | `tabla-directa`, `precio-unidad`, `crece-o-baja`, `rectangulo-trabajo`, `caida-cuadrado`★ · `tipo-relacion`, `cuadrado-justo`, `lanza-regla` |

★ Juegos nuevos de `js/games/medir-escena.js` (sobre `XG.figura`), ninguno dice el resultado mientras se responde: `regla-mide`,
`probeta-desplaza`, `llena-probeta`, `balanza-masa`, `peso-planeta`, `pon-dato` y `caida-cuadrado`. El resto de nombres nuevos
(`convierte-unidades`, `que-mide`, `tipo-relacion`, `elige-unidad`, `toca-ejes`, `escalera-unidades`, `sube-medida`, `sube-dato`) son
los armazones de siempre (renglones, frases, cuenta y ascensor) con datos propios.

Explicaciones en `js/explora-icf-cn-medir.js` con ilustraciones XLAB (la regla, la balanza, la probeta, el dinamómetro, gráficas
sobre papel, barras y baldosas). Los «Tu turno» se hacen sobre la escena; solo la práctica del examen es A–D. Ejemplos propios,
distintos de los de los ejercicios.

## Evaluación, gimnasio y ruta

- Evaluación: dos juegos por lección (ocho juegos distintos) y una A–D por lección.
- Gimnasio `js/gimnasio-icf-medir.js`: un reto de Fuerza («El laboratorio del colegio») y uno de Élite («La finca del abuelo»).
- `icf-cn-indaga-1` deja de ser la primera lección: ahora recuerda `icf-cn-medir-4`.

## Datos

1 km = 1 000 m; 1 m = 100 cm = 1 000 mm; 1 L = 1 000 mL; 1 m³ = 1 000 L; g ≈ 10 N/kg en la Tierra, 1.6 N/kg en la Luna y
3.7 N/kg en Marte (aproximados); la caída libre con g ≈ 10 cumple d = 5 t².
La distancia de frenado crece con el cuadrado de la rapidez (modelo escolar).

## Peso del arranque

Queda en unos 6 053 KB (con los cambios del mismo día) y el tope pasa a 6 100. Antes de volver a subirlo conviene cargar
los datos de cada curso solo al abrirlo.

## Revisión independiente (aplicada)

- Crítico: la lección 1 evaluaba la resta de marcas y la elección de unidad antes de enseñarlas. Ahora «no empieza en cero» es el
  segundo capítulo desde cero, «elegir la unidad» va en el primer tramo y el caso difícil es el tiempo (de 60 en 60).
- Las frases falsas de `elige-unidad` y `toca-ejes` no mostraban aviso (el aviso va en cada caso; la prueba ya las revisa).
- La gravedad de la Luna es 1.6 N/kg en todo el mundo y la de Marte, 3.7.
- Antes de pedirlos, la explicación enseña cubitos de 1 cm³ y m³, y cómo leer barras entre líneas.
- Una pareja mal planteada en `crece-o-baja`, la gráfica de `lee-pendiente` (puntos sobre las líneas) y `pasa-tabla` (ninguna barra
  nace resuelta).
- Ejemplos de la explicación que repetían los ejercicios.
