# Formato de un mundo de la cartilla y de la guía docente

Cada mundo del Preicfes ocupa **dos páginas A4 en la cartilla del estudiante** y **una página en la guía del docente**. Las dos
salen del mismo archivo `docs/kit-impreso/cartilla/bloque-N/<componente>.js`, que exporta **un arreglo de mundos**. El modelo es
`bloque-1/matematicas.js`: leerlo entero antes de escribir.

La cartilla no explica el tema (eso está en la plataforma): trae lo que se hace **en clase, con lápiz y con compañeros**.

## Campos

```js
module.exports = [{
  id: 'icf-ma-proporcion',            // id del mundo en js/courses/preicfes-temario.js
  estudiante: {
    gancho: '…',                      // una frase (≤ 110 letras) que conecta el tema con la vida real
    ilustracion: '<svg …>…</svg>',    // ilustración principal, viewBox="0 0 360 230"
    recuerda: ['…', '…', '…'],        // 3 ideas de la plataforma, ≤ 95 letras cada una
    reto: { q: '…', fig: null, renglones: 3 },                       // pregunta para responder solo, en 5 min
    actividad: {
      titulo: '…', organizacion: 'En parejas', tiempo: '20 min',
      intro: '…',                      // la situación, ≤ 330 letras
      fig: '<svg …> o <table class="ftab">…',                        // el material de la actividad (opcional, casi siempre va)
      pasos: [{ t: '…', renglones: 2 }, …],                          // 3 o 4 pasos, cada uno con espacio para escribir
    },
    examen: [{ q: '…', fig: null, o: ['…', '…', '…', '…'] }, { … }], // 2 preguntas A–D originales
    boleto: '…',                      // una pregunta corta para entregar al salir (≤ 150 letras)
  },
  docente: {
    proposito: '…',                   // qué debe poder hacer el estudiante al final (una frase)
    plataforma: ['…', '…'],           // qué trae ya la plataforma en este mundo (2 o 3 frases)
    tablero: ['…', '…'],              // qué mirar en el tablero antes de clase (2 frases)
    clases: { base: '…', normal: '…', reto: '…' },                   // cómo cambia la actividad en cada clase (≤ 230 letras c/u)
    respuestas: {
      reto: '…',
      actividad: ['…', '…', '…'],     // una por paso
      examen: [{ r: 1, porque: '…', trampas: '…' }, { … }],          // r = índice 0–3; trampas = por qué atraen las otras
      boleto: '…',
    },
    errores: [['Si el grupo…', 'entonces…'], […], […]],              // 3 errores frecuentes y qué hacer
    refuerzo: '…',                    // qué asignar en la plataforma a quien quedó flojo y a quien va sobrado
  },
}];
```

## Reglas de contenido

- **Todo original.** No copiar ni adaptar preguntas del Icfes ni de otro examen, y nunca decir de qué examen sale algo.
- No repetir los ejemplos de la plataforma: usar otros números, otros textos y otros contextos (colombianos, de la vida de un
  estudiante de 16 años).
- La actividad es algo que **la plataforma no puede dar**: discutir, corregir un procedimiento ajeno, anotar un texto, diseñar un
  experimento, defender una postura. No es otra lista de ejercicios.
- Las dos preguntas «Como en el examen» son A–D, con distractores que correspondan a errores típicos. Las respuestas correctas de
  las dos preguntas van en letras distintas. En Inglés, las preguntas y las opciones van en inglés; las instrucciones, en español.
- Texto plano: sin TeX ni HTML (salvo en `ilustracion` y `fig`). Negrita con `**así**`. Coma decimal («2,5»), miles con espacio
  («12 000»), pesos como «$ 48 000». Hueco para completar: `____`.
- Verificar cada cuenta y cada respuesta dos veces. La explicación del docente debe bastar para dar la clase sin preparar más.
- Lenguaje llano y directo, de tú. Sin «¡» de entusiasmo ni frases de relleno.

## Reglas de las ilustraciones (SVG)

Estilo: ilustración editorial plana, limpia, con contorno de tinta. Debe verse profesional impresa en A4 y también en blanco y negro.

- `ilustracion`: `<svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg">`. Una escena concreta del tema (no un adorno
  abstracto), que llene el cuadro, con 25 a 60 piezas. Sin caras de caricatura ni emojis; personas, si hay, como siluetas simples.
- `fig`: SVG con el viewBox que haga falta (ancho 360) o una tabla `<table class="ftab"><tr><th>…`.
- **Colores solo con estas clases** (el motor les pone el color del componente):
  `k` relleno del color del componente · `kt` relleno del tinte claro · `kd` relleno del tono oscuro · `pp` papel blanco con
  contorno de tinta · `sf` gris azulado muy claro · `ik` relleno tinta · `ln` trazo de tinta 2 px sin relleno · `lf` trazo fino
  1 px gris · `lk` trazo del color del componente 2.5 px sin relleno · `am` relleno ámbar (un solo acento, con moderación).
  Se pueden combinar con `stroke`: añadir la clase `o` da contorno de tinta de 2 px a cualquier relleno.
- Texto dentro del SVG: `<text class="tx">` (11 px, tinta), `tb` (negrita 12 px), `ts` (9 px gris), `tw` (negrita blanca, sobre
  `k` o `ik`). `text-anchor` permitido. Nada más pequeño que 9 px. El texto del SVG no debe dar la respuesta del reto.
- Sin `style`, sin colores escritos a mano, sin degradados, filtros ni fuentes. Esquinas redondeadas (`rx`) y formas simples.
- Dentro de una cadena JS con comillas invertidas; no usar barras invertidas.
