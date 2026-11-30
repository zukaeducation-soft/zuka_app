# Preicfes · Ciencias Naturales · mundo base «De Qué Está Hecho Todo»

Segundo mundo base de Ciencias (spec `2026-11-30-preicfes-formato-unico`): va entre Indagación Científica y Materia y Mezclas.
Separa las tres confusiones que encontró la revisión: átomo y molécula, elemento, compuesto y mezcla, y calor y temperatura vistos
en las partículas. Mundo `icf-cn-particulas`, tres lecciones con el formato único.

## Lecciones

| Lección | Tramo 1 | Tramo 2 | Tramo 3 | Ejercicios (lección · gimnasio) |
|---|---|---|---|---|
| `icf-cn-particulas-1` Átomo y molécula | todo son átomos; moléculas; el numerito | varias moléculas; átomo o molécula | lo que se acaba primero; examen | `nombra-atomos`, `arma-molecula`★, `lee-formula`, `toca-moleculas`, `cuenta-atomos`★ · `paquetes-limite`, `sube-atomos` |
| `icf-cn-particulas-2` Elemento, compuesto y mezcla | una clase o varias; elemento | compuesto; mezcla y cómo separarla | parecen iguales; examen | `llena-frasco`★, `toca-elementos`, `que-sustancia`, `cuenta-clases`★, `separa-mezcla` · `arma-molecula`, `sube-atomos` |
| `icf-cn-particulas-3` Calor y temperatura en las partículas | partículas inquietas; el termómetro; el calor viaja | hasta empatar; temperatura no es calor | igual temperatura, distinta energía; examen | `agita-particulas`★, `ordena-agitacion`, `flecha-calor`★, `temperatura-final`★, `toca-calor` · `calor-o-temperatura`, `sube-grados` |

★ Juegos nuevos de `js/games/particulas-escena.js` sobre `XG.figura`; ninguno dice el resultado mientras se responde. Los demás
nombres nuevos son los armazones de siempre (renglones, frases y ascensor) con datos propios.

Explicaciones en `js/explora-icf-cn-particulas.js` con ilustraciones XLAB: átomos como bolitas con su símbolo, frascos de partículas
y vasos con estelas que crecen con la temperatura. Cada átomo tiene el mismo tono en la explicación y en los juegos (H claro, O
rojizo, C gris, N azul, He violeta; en los juegos, las clases `fz` y `fv` de `css/explora.css`). El CO₂ se dibuja recto y el agua,
doblada.

## Evaluación, gimnasio y ruta

- **Evaluación:** dos juegos y una A–D por lección (seis juegos distintos).
- **Gimnasio:** `js/gimnasio-icf-particulas.js`, un reto de Fuerza («El frasco sin etiqueta») y uno de Élite («La cocina de la
  abuela»).
- **Ruta:** recuerda `icf-cn-indaga-2`. `icf-cn-materia-1` ahora recuerda `icf-cn-particulas-3` y `icf-cn-atomo-1`,
  `icf-cn-particulas-1`.

## Datos y simplificaciones

Dos vasos iguales de agua quedan en la temperatura del medio (sin pérdidas). El calor se explica con choques, como ejemplo de paso de
energía; la radiación queda para más adelante. La sal se trata como compuesto sin llamarla molécula.

## Peso del arranque

Con los datos por curso (otro trabajo del mismo día) el arranque queda en unos 1 577 KB; los de este mundo llegan al abrir el curso.

## Pruebas

`tests/preicfes-cn-particulas.test.js`, además de las de siempre del curso.

## Revisión independiente (aplicada)

- Crítico: en varios juegos las perillas quedaban encima del dibujo; ahora van debajo.
- El CO₂ salía doblado como el agua; los tonos de los átomos no coincidían entre explicación y juegos.
- Se enseña que un símbolo empieza en mayúscula.
- «Lo que se acaba primero» dibuja los átomos sueltos y los que sobran.
- Dos respuestas defendibles: la mezcla que se filtraba (ahora se cuela) y los bloques «que se tocan mucho tiempo» (ahora en una caja
  aislada).
- Ejemplos repetidos, avisos que regalaban la respuesta y textos sueltos.
