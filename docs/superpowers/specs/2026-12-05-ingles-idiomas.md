# Inglés del Preicfes como una app de idiomas (2026-12-05)

Pedido del usuario: «pasa a inglés y que las lecciones queden como duolingo» (en cola desde el 2026-12-03: aprender jugando,
en contexto, todas las habilidades y foco en lectura, que es lo que evalúa el examen). Referencia de **ritmo y mecánica**
(lecciones cortas de muchos ejercicios rápidos, fichas de palabras, audio en cada frase, repetición del vocabulario,
recompensa inmediata), nunca la marca, el personaje, los colores ni el aspecto de esa app: todo va con la identidad de Zuka.

## 1. La lección

Cada una de las 29 lecciones de los 11 mundos de Inglés conserva su explicación (Explora detallada, con `charla` y `letrero`)
y cambia sus ejercicios por **doce ejercicios cortos de idioma** intercalados con la explicación, más dos para el gimnasio y la
pregunta A–D para la práctica (`piFormato` con `enLeccion: 12`). Una lección introduce de 6 a 10 palabras o estructuras
nuevas y **las repite** en varios ejercicios (se reconocen, se escuchan, se arman, se usan en una situación y se leen).

Reparto por lección (los doce de la lección):

| Tipo | Cuántos | Qué entrena |
|---|---|---|
| `en-arma` (traduce: español → inglés) | 2 | escribir armando la frase con fichas |
| `en-arma` (traduce: inglés → español) | 1 | entender |
| `en-arma` (escucha y arma) | 2 | escucha |
| `en-parejas` | 1 | vocabulario |
| `en-imagen` o `en-parejas` con dibujos | 1 | vocabulario con imagen |
| `en-hueco` | 2 | gramática en contexto |
| `en-dialogo` | 1 | respuestas en una conversación |
| `en-lee` | 1 | lectura de avisos y textos cortos |
| `en-habla` | 1 | pronunciación (se puede saltar) |

En los mundos de examen (avisos, gramática, diálogos, textos, vocabulario, largo, inferencia) el peso se corre hacia
`en-lee`, `en-hueco` y `en-dialogo` (al menos 5 de los 12), con textos más largos; en los de base, hacia `en-arma`, `en-imagen`
y `en-parejas`.

## 2. Los ejercicios (`js/games/idioma-kit.js`, estilos `css/idioma.css`)

Juegos HTML con el contrato de siempre (`grade` pura, `solve`, `create` → `getState`, `lock`, `destroy`, `peek`; `errores`
que explican sin dar la respuesta). Toda frase en inglés tiene su **botón de audio** (voz del navegador en inglés,
`speechSynthesis`; también «más despacio») y las palabras nuevas se pueden tocar para ver su traducción (`glosas`).

- `en-arma`  `{ modo: 'es-en' | 'en-es' | 'escucha', dice, frase, otras?, extra, glosas? }`: se tocan fichas de la bandeja y
  pasan al renglón de la respuesta (un toque las devuelve). Acepta `otras` respuestas. En `escucha` la frase suena al empezar
  y no se lee. Errores: palabras correctas en otro orden, una que sobra, una que falta.
- `en-parejas`  `{ pares: [[inglés, español | 'dib:<icono>']] }`: dos columnas; se toca una y su pareja; las halladas se
  apagan y la palabra suena. Gana con todas y como mucho dos fallos.
- `en-imagen`  `{ palabra, voz?, opciones: ['<icono>' ×3 o 4], answer }`: tarjetas con dibujos (`ENI`, dibujos planos propios
  en `js/games/idioma-dibujos.js`, colores por clase).
- `en-hueco`  `{ lines: ['I [[am]] a student.'], extra, es? }`: frase o diálogo con huecos y fichas; al terminar suena entera.
- `en-dialogo`  `{ lugar?, turnos: [[quién, texto]], opciones, answer }`: burbujas de chat; la última es la que se elige.
- `en-lee`  `{ texto: { tipo: 'aviso' | 'nota' | 'mensaje' | 'texto', titulo?, t }, q, opciones, answer, glosas? }`: un aviso,
  una nota o un texto corto dibujado como tal, y una pregunta sobre él.
- `en-habla`  `{ frase, es }`: se oye la frase y se dice con el micrófono (`SpeechRecognition` en inglés); pasa con el 70 %
  de las palabras. Si el navegador no escucha o se toca «Ahora no puedo hablar», se salta sin perder.

## 3. Archivos

- Kit y estilos: `js/games/idioma-kit.js` (`EN`), `css/idioma.css`, dibujos `js/games/idioma-dibujos.js` (`ENI`), guías en
  `GUIDES`.
- Lecciones: `js/courses/preicfes-en-<mundo>.js` (los ejercicios nuevos reemplazan a los de lectura) y `practica` de
  `js/explora-det-icf-en-<mundo>.js` con los nombres de los juegos (`en-arma`, …) y cuántos van tras cada capítulo.
- Pruebas: `tests/idioma.test.js` (kit) y `tests/en-idioma.test.js` (contenido: reparto, vocabulario repetido, inglés sin
  errores obvios, pistas que no regalan, ninguna respuesta igual a otra opción).

## 4. Lo que no cambia todavía

Evaluaciones y gimnasios de Inglés siguen con sus juegos; la voz narrada (Bunny) no conoce los ejercicios nuevos (el audio en
inglés lo pone el navegador).

## Estado

Hecho (2026-12-05): las 24 lecciones de los 11 mundos de Inglés tienen 12 ejercicios cortos de idioma, 2 en el gimnasio y la A–D;
cada una declara sus `palabras` (6 a 14), que salen en al menos 3 ejercicios, y su `practica` reparte los 12 entre los capítulos.
Kit `js/games/idioma-kit.js` (siete juegos `en-`), dibujos `js/games/idioma-dibujos.js` (151), estilos `css/idioma.css`.

Segunda entrega (2026-12-05): **evaluaciones y gimnasio**. En la evaluación de cada mundo, por lección, una pregunta A–D sobre el
texto del mundo (la forma del examen real) y dos o tres ejercicios de idioma nuevos (`en-arma`, `en-hueco`, `en-dialogo`, `en-lee`,
`en-imagen`; sin parejas, que avisan en vivo, ni micrófono). Los 22 retos del gimnasio se reemplazan por id en
`js/gimnasio-icf-en-<mundo>.js` (mismo id, nivel y lecciones): 3 o 4 pasos de idioma sobre una misma situación. Datos nuevos:
`tests/en-idioma.test.js` comprueba que ninguna frase, texto o diálogo repita los de las lecciones.

Dudoso o pendiente:
- `icf-en-corto` no tiene versión `xpDetalla`: su `practica` va sobre los capítulos de la explicación ampliada.
- Algunos `en-hueco` podrían admitir otra ficha gramatical; se acotaron con renglones de contexto.
- La prueba de vocabulario no reconoce una palabra justo después de `\n` (queda pegada a la «n» en el JSON).
- La voz del navegador (`speechSynthesis`) y el micrófono dependen del equipo; sin ellos, «Dilo en voz alta» se puede saltar.
- Siguiente: la voz grabada para las frases en inglés.
