# Explicaciones vivas: Matemáticas y Ciencias del Preicfes con el diseño de las simulaciones

Pedido del 2026-11-30: «analiza los diagramas que se usan en las simulaciones; quiero que todas las lecciones sigan ese diseño de
gráfica e ilustración dinámica para las explicaciones en ciencia y matemáticas, fluidas y entretenidas. Comienza con todas las
lecciones de todos los mundos del Preicfes».

## Qué tienen las simulaciones (spec laboratorios-virtuales) y no las explicaciones

| Simulaciones | Explicaciones antes |
|---|---|
| Vector plano con los colores del tema | Boceto a mano y «fotos» con fondo de pared y madera |
| Trazo fino, un acento para lo que importa, números grandes | Mismo acento, pero rótulos pequeños |
| El dibujo nunca parpadea: cambia lo que cambia | Cada cuadro se borraba y se volvía a pintar |
| Siempre hay algo en movimiento (péndulo, partículas) | Quieto entre momentos |
| La idea se ve en objetos | 204 pasos (sin contar el examen) eran solo texto o fichas |

Medida (30 mundos, 90 lecciones, 1 293 pasos): 263 dibujos, 204 explicaciones de solo texto, 87 de examen.

## Diseño

1. **Motor** (`js/explora-viva.js`, `VIVA`), solo en lecciones `icf-ma-` e `icf-cn-`:
   - `VIVA.pinta(svg, html)`: en vez de borrar el SVG, compara pieza por pieza (etiqueta + clase, con búsqueda hacia adelante),
     cambia solo los atributos distintos, las piezas nuevas **entran** (las líneas se dibujan, las figuras crecen, el texto aparece;
     escalonadas) y las que sobran se desvanecen. Así los halos y el movimiento continuo no se reinician. Con «reducir
     movimiento» no hay animaciones.
   - Sin trazo a mano (el boceto conserva el encuadre); las ilustraciones `XLAB.foto` pierden pared, madera, cielo y calle: queda
     una superficie lisa del tema con una línea de suelo (agua y noche conservan un tinte plano) y los objetos oscuros toman un
     gris del tema.
   - Movimiento continuo por clases: `xv-flota`, `xv-late`, `xv-fluye` (trazos que corren), `xv-gira`, `xv-orbita` (alrededor de un punto), `xv-vibra`, `xv-vaiven`, `xv-p` (partícula).
   - Los pasos de texto y fichas que queden entran escalonados.
2. **Kit** `VV` (piezas planas para escenas nuevas): `flecha`, `ejes`, `curva`, `punto`, `num`, `barra`, `carro`, `bloque`, `bola`,
   `suelo`, `chip`, `tarjeta`, `nodo`, `arista`, `particulas`, `onda`.
3. **Contenido**: cada explicación que corría sola y era solo texto (`hoja` o `fichas`, menos «Así lo pregunta el examen») pasa a
   una escena `dibujo` que muestra la idea: objetos, gráficas y números que cambian con cada momento, con algo vivo. Se conservan
   `texto`, `idea` y lo que dicen los momentos (se pueden ajustar para que apunten al dibujo). Piloto: «La Física del Movimiento»;
   después, todos los mundos.

## Reglas para dibujar (iguales para todos los mundos)

- Lienzo de ancho 340, alto 190–240; nada fuera del lienzo; texto de 12 px o más; nada encimado en ningún momento.
- La figura cuenta la idea: lo que dice el momento se ve cambiar (posición, tamaño, color, número). Nada de «diapositivas» con
  párrafos dentro del SVG: rótulos de pocas palabras.
- Colores solo por clases (`fa`, `fg`, `ff`, `fo`, `fc`, `la`, `lm`…): primero hielo (`fa`/`la`), segundo oro (`fg`), tercero naranja
  (`ff`); verde solo para «correcto» y lo vivo (plantas).
- Valores que cambian van en `v` (números) y se interpolan; usar `Math.round` al escribirlos.
- Algo vivo en cada escena cuando tenga sentido (partículas, flujo, latido), sin distraer del cambio principal.

## Pruebas

`tests/explicaciones-vivas.test.js`: emparejado puro de `VIVA`, piezas de `VV` sin `NaN`, boceto sin trazo en estas lecciones, y
ningún paso de explicación de solo texto fuera del examen en los mundos convertidos (todos al final).
