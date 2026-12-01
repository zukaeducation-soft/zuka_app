# Aritmética: mundos propios y cómo se escribe cada uno

Pedido del 2026-12-01: «crea todas las lecciones de todos los mundos de aritmética y los ejercicios y los ejercicios del
gimnasio», usando como referencia (con contenido **original**) *Aritmética: teoría, ejemplos y problemas* (Arcila y Gómez, ITM,
2016) y la lista de temas del módulo de aritmética que tiene el usuario.

## El curso

Orden del camino (`js/curso-aritmetica.js`): Teoría de Conjuntos · **Operaciones con Naturales** · **Divisibilidad y Primos** ·
**Números con Signo** · **Fracciones** · **Decimales** · La Recta Real · Escalas y Proporciones · Exponentes y Radicales ·
**Logaritmos desde Cero** · **Magnitudes y Medidas**. En negrita, los siete mundos propios (28 lecciones; temario en
`ARI_TEMARIO`, `js/courses/aritmetica-base.js`). Los otros cuatro ya estaban; a los que tenían solo dos retos de gimnasio se les
añaden dos.

---

# Guía para escribir un mundo

Léela entera antes de empezar. `<m>` es la parte final del mundo (`operar`, `divisibilidad`, `signos`, `fracciones`,
`decimales`, `logaritmos`, `medidas`).

## Qué se entrega (solo estos cuatro archivos; no se toca ningún otro)

| Archivo | Contenido |
|---|---|
| `js/games/ari-escena-<m>.js` | los juegos nuevos del mundo (todo dentro de `{ … }`; armazones `XG.figura`, `XG.rotula`, `XG.tiros`, `XG.marca`, `XG.frases`, `XG.renglones`, `XG.cuenta`, `XG.mueve`) |
| `js/courses/aritmetica-<m>.js` | las lecciones y la evaluación: `ARI_MUNDOS.push((() => { const { leccion, mundo, x, guion } = ARI; … return mundo('ari-<m>', [l1, l2, …], items); })());` |
| `js/explora-ari-<m>.js` | la explicación de cada lección (`xpLec`, `xpMira`, `xpHaz`), dentro de un bloque `{ … }` |
| `js/gimnasio-ari-<m>.js` | los retos del gimnasio del mundo, dentro de un bloque `{ … }` |

Ya están registrados en `index.html` (hoy solo tienen un comentario). **No** se editan `index.html`, `js/guia.js`,
`js/worlds.js`, `tests/`, `sw.js` ni `js/paquetes/`; **no** se corre `tools/empaquetar.js`; **no** se hace commit, push ni se
usa el navegador. Otros agentes escriben los demás mundos en esta misma carpeta al mismo tiempo: si una prueba falla por un
archivo que no es tuyo, espera un momento y repítela; solo te importan los fallos que nombran tu mundo o tus juegos.

## Modelos que hay que leer primero

- `js/courses/preicfes-ma-base.js` y `js/courses/preicfes-base.js` (lecciones, ayudantes `x`, `guion`, `leccion`).
- `js/games/base-escena.js` y `js/games/figura-kit.js` (cómo se programa cada armazón); `js/games/logica-kit.js`,
  `js/games/trig-escena.js` (`XG.mueve`, `XG.cuenta`), `js/games/proposiciones-escena.js` (`XG.frases`, `XG.renglones`),
  `js/alg-practica.js` (perillas, fichas, tocar, frases y en movimiento a partir de datos).
- Juegos que ya existen y sirven con datos nuevos: `base-escena.js`, `aritmetica-escena.js`, `numeros-escena.js`,
  `fracciones-escena.js`, `porcentajes-escena.js`, `potencias-escena.js`, `potencias-plano-escena.js`, `proporcion-escena.js`,
  `medir-escena.js`. Reutiliza lo que calce de verdad con la idea; lo demás, juego nuevo.
- Explicaciones: `js/explora-det-pu-cm-1.js` (el tono y el detalle que se quiere), `js/explora-icf-ma-base.js` y la cabecera de
  `js/explora-escenas.js` (escenas `dibujo`, `fichas`, `rejilla`; piezas `XPK`: `t, l, r, c, p, pl, at, arc, sec, ang, ar, f,
  cota`), `js/explora-numeros.js` (`barras`, `cien`, `potencia`), `docs/superpowers/specs/2026-12-01-lecciones-detalladas.md`
  (qué significa explicar desde cero; sus consejos de redacción y de dibujo valen aquí, sus medidas mínimas no).
- Gimnasio: `js/gimnasio-icf-base.js` (formato de un reto).
- Clases de dibujo (`css/explora.css`): rellenos `fa` (acento), `fg`, `ff`, `fo`, `fk`, `fn`, `fc`; líneas `la`, `lg`, `lf`,
  `lo`, `lm`, `ls`, `lr`, con `gr` (gruesa) y `d` (punteada); textos `ta`, `tg`, `tf`, `tm`, `s`. Sin colores propios ni
  lienzo/p5.

## La referencia

Texto del libro:
`C:\Users\USERAC~1\AppData\Local\Temp\claude\2f44dd97754d3fde\7744717a-1bc8-43c1-abf9-04989dd53893\scratchpad\libro-aritmetica.txt`
(las líneas 60–140 son el índice). Sirve para **el orden, los temas, el vocabulario y el nivel**. **No se copia nada**: ni
frases, ni definiciones literales, ni ejemplos, ni ejercicios, ni sus números. Todo enunciado, número, contexto y dibujo es
propio. Nada en la app nombra el libro, sus autores, editoriales, módulos, universidades ni exámenes (la prueba lo rechaza).

## A quién se le habla

A alguien que casi no sabe nada y le teme a la materia. Español de Colombia, contextos de aquí (pesos, tienda, bus, cancha,
cocina). Intuición primero y la regla después. Ninguna palabra ni signo sin explicar antes. **Decimales con punto** (`3.5`) y
miles con espacio (`25 000`). Datos reales correctos; si dudas de un dato, no lo uses.

## Estándar de cada lección (lo exige `tests/aritmetica-mundos.test.js`)

1. **Escenas de respaldo**: `guion([título, texto], …)` con 4 o 5 ideas.
2. **Ocho ejercicios con escena** (`x(juego, enunciado, params, explicación, pista)`), **los ocho con juegos distintos**, todos
   con `G.xp === true`, y el **octavo en movimiento** (un `XG.tiros`). Un juego puede repetirse en otra lección con otros datos,
   pero prefiere variedad: en el mundo, la mayoría de los juegos de cada lección son propios de esa idea.
   - Juegos **gráficos y de arrastrar**: una escena con algo que reacciona (bloques, barras, rectas, balanzas, rejillas,
     vasos, reglas, relojes) y se manipula; no filas de botones. Nada de escribir, opción múltiple, verdadero/falso suelto,
     reloj ni reflejos. Nunca los aburridos (`escala-solucion`, `arma-la-cuenta`, `une-parejas`, `clasifica-cartas`,
     `ordena-terminos`).
   - Evalúan la **idea** (armar o mover algo hasta que cumpla una condición), con toda condición dicha en el enunciado. La escena
     no dice el resultado mientras se responde (`f = 0`); al comprobar (`f → 1`) ejecuta y muestra por qué. Cada error típico se
     puede responder y tiene su aviso (`aviso`, `mira`, `trampas`, `falla`).
   - Figuras: pocas posiciones valen (≤ 25 % de las alcanzables; lo normal, una), la solución cae justo en la rejilla de la
     manija y es distinta del inicio, `ok` compara con `===` o tolerancia explícita. La manija queda dentro del lienzo (340 de
     ancho, x entre 8 y 332) en todo su recorrido y `de(en(v))` devuelve el mismo valor. Alto entre 120 y 300. Textos de 12 px o
     más, sin pisarse (calcula ≈ 8 px por letra).
   - Pista (> 40 letras) que orienta sin dar la respuesta; explicación (> 40 letras) con la cuenta. TeX entre `$…$` con barra
     doble en las cadenas JS (`'$\\tfrac{3}{4}$'`); dentro de la escena y de las fichas, texto plano con Unicode.
3. **Explicación** `xpLec('ari-<m>-k', [[capítulo, xpMira(…), xpHaz(…)], …, ['Ahora sí, un problema', xpHaz(…)]], idea)`:
   - de **6 a 9 capítulos**; el primero se llama **«Desde cero: …»** y usa objetos de todos los días; el último, exactamente
     **«Ahora sí, un problema»**, es un `xpHaz` de contexto. Uno de los capítulos muestra los **errores comunes**.
   - Cada capítulo (menos el último) **abre con `xpMira`** (4 a 7 momentos; cada momento `[dice, cambios]`, `dice` de 4 a 22
     palabras y ≤ 115 letras; `texto` ≤ 170 letras, `idea` ≤ 135) y sigue con al menos un `xpHaz` (con `pista`), fácil primero.
     En total, **al menos 600 palabras** de explicación por lección. En matemáticas se **dibuja** (la escena cambia con cada
     idea): ninguna explicación es solo texto o fichas.
   - Los ejemplos de la explicación **no** son los de los ejercicios ni los del gimnasio. Lo que un ejercicio evalúa tiene que
     estar explicado antes.
   - **Los ejercicios van intercalados** (`xpRuta`, `js/explora.js`): sin más, los siete primeros se reparten en orden entre los
     capítulos que no son «Desde cero» ni el último, y el octavo cierra. Escribe los ejercicios en ese orden, o fija el reparto
     con `EXPLORA['ari-<m>-k'].practica = { 'Título de capítulo': ['juego', …] }` (cada ejercicio una vez, máximo dos por
     capítulo).
4. **Evaluación del mundo** (`items` de `mundo`): **2 por lección**: `[idLección, 'nota de repaso (> 15 letras)', ejercicio]`,
   dos juegos con escena **distintos** y con **datos distintos** a los de la lección.
5. **Gimnasio** (`js/gimnasio-ari-<m>.js`): **dos retos de Fuerza (`level` 2) y dos de Élite (`level` 3)** por mundo, que
   crucen lecciones y pidan pensar en dos o tres pasos. Formato:

   ```js
   {
     const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-a-${id}`, after, level, title, strategy, problem, answer, wrap,
       steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });
     reto('<m>-1', ['ari-<m>-1', 'ari-<m>-2'], 2, 'Título', 'Estrategia', 'El problema en una o dos frases.', [ [ … ], [ … ] ], 'La respuesta.', 'La idea que queda.');
   }
   ```

   `after`: lecciones que hay que haber hecho. Cada reto con 2 o 3 pasos, cada paso con dos ayudas (`hints`), `explain` y `note`;
   sus juegos son con escena (propios o reutilizados) con datos que **no** repitan ejercicios de las lecciones.

## Nombres de los juegos nuevos

Son globales: en minúsculas con guiones, con el **prefijo de tu mundo** (`op-`, `dv-`, `sg-`, `fr-`, `de-`, `lg-`, `md-`), y
cada uno llama `ariGuia('nombre', 'figura' | 'rotula' | 'tiros' | 'marca')` (`js/games/ari-kit.js`) para su guía (usa `'marca'`
para los de tocar). Antes de registrar uno, comprueba que no existe.

## Cómo comprobar

```
node --check js/games/ari-escena-<m>.js && node --check js/courses/aritmetica-<m>.js && node --check js/explora-ari-<m>.js && node --check js/gimnasio-ari-<m>.js
ARI=ari-<m> node --test tests/aritmetica-mundos.test.js
node --test tests/explora-estructura.test.js tests/explora-escenas.test.js tests/guia.test.js tests/gimnasio.test.js
```

Además **revisa la matemática a mano y con un guion**: en tu carpeta temporal, un `.js` que cargue todo como la prueba
(`require('./tests/load')`, `loadScripts`) y compruebe, para cada ejercicio, que la solución que acepta el juego es la correcta,
que ninguna otra respuesta correcta se rechaza, y que la explicación dice la misma cuenta. Dibuja en un HTML suelto algunas
escenas (`GAMES[j].dib(GAMES[j].solve(p), XPK, p, 1)` dentro de `<svg viewBox="0 0 340 alto">`) solo si necesitas comprobar que
no se pisan textos. Con barras invertidas, escribe los archivos con la herramienta de escritura (los heredoc de Bash las comen).

## Al terminar

Responde corto: juegos nuevos (nombre y qué hace, una línea), juegos reutilizados, resultado de las pruebas y cualquier cosa
que no pudiste cumplir o que la prueba pide y te parece equivocada (no cambies la prueba: dilo).
