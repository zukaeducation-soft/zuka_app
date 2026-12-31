# Zuka · guía para sesiones nuevas

App web progresiva (PWA) de matemáticas en español, JavaScript sin frameworks. Lecciones = video corto
+ ejercicios (muchos son minijuegos de p5.js). Repositorio `github.com/zukaeducation-soft/zuka_app`
(`origin`, desde el 2026-11-19; el viejo `CarlosHurtado2024/zuka_app` quedó como remoto `repo-viejo` y ya no se usa),
rama `main`; Vercel publica cada push. **Los archivos pesados no van a GitHub** (pedido del usuario): mp4, mp3, wav, pdf
e imágenes dentro de `video/` se quedan solo en el computador (`.gitignore`); por eso en el Vercel nuevo faltan los
PDF de `media/resumenes/` y `media/clips/distancias.mp4` hasta que se alojen en otro lado (Bunny o Supabase Storage). Contenido basado en el *Manual de Álgebra y Trigonometría* de la
UdeA (Zarrazola, 2024), `C:\Users\User Acer\Documents\LIBRO DE ALGEBRA Y TRIGONOMETRIA.pdf`.

## Cómo trabaja el usuario (respetar siempre)

- Responder en **español**.
- **No hacer preguntas**: decidir con criterio y avanzar. Subir los cambios **automáticamente** a `main`
  (`git push origin main`) sin pedir permiso. Commits con la línea final
  `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Ejercicios **creativos y originales**: juegos interactivos; evitar opción múltiple y tarjetas
  (verdadero/falso, clasificar). Puede quedar algún cálculo numérico (`num`).
- **Juegos gráficos y de arrastrar, no de botones** (pedido del 2026-11-18, para todos los cursos): el modelo son `limonada` y
  `balanza-proporcion` (Razones y proporciones). Una escena con un objeto que reacciona en vivo (una jarra que cambia de color, una
  balanza que se inclina, un globo que sube) y que se manipula directamente arrastrando o deslizando; la cuenta se escribe sola.
  «Solo tocar botones es muy aburrido»: nada de filas de botones − / + / Listo como mecánica principal.
- **Estándar por lección** (pedido del 2026-11-18, spec `2026-11-18-preuda-mundo-1`, pruebas `tests/preuda-mundo-1.test.js`): 7 u 8
  ejercicios **distintos** (ningún juego repetido en la lección), todos gráficos e interactivos, y al final un **juego en
  movimiento**. Fuera `escala-solucion`, `arma-la-cuenta`, `une-parejas`, `clasifica-cartas` y `ordena-terminos` («aburridos»). Vale
  para razonamiento lógico, Álgebra y Trigonometría; se hace por mundos. Hecho: mundo 1 del Preuniversitario (Cálculo Mental) y las
  lecciones 1 y 2 del mundo 2, Geometría (spec `2026-11-18-preuda-geometria`, pruebas `tests/preuda-geometria.test.js`): kit de dibujo
  `GEO` en `js/games/geo-kit.js` (ángulos en grados: `at`, `angOf`, `wedge`, `line`, `knob`; va después de `kit.js`) y juegos
  `tijera-angulos`, `paralelas-gira`, `apice-triangulo` (modos `falta` y `tipo`), `suma-poligono`, `cuadrados-pitagoras`,
  `escalera-pared` y `billar-rebote` (el de movimiento: se arrastra la mira y al soltar sale la bola). **Todo el componente
  Razonamiento lógico está hecho** (16 mundos, cada uno con su evaluación; spec `2026-11-18-preuda-razonamiento-completo`, sección
  «Estado»): un archivo por mundo `js/courses/preuda-r-<mundo>.js` con `PU_JUEGOS.push(({ setLesson, setExam }) => …)`, y kits
  `ORD`, `CUBO`, `SUC` (término que sigue), `CODK` (casillas con fichas), `GRAF` (ejes y barras). Faltan la Comprensión lectora y
  Trigonometría. Al probar con arrastres simulados: si el panel del navegador
  está oculto el juego corre lento; montar el juego en un `div` propio, cargar `tests/robot-trig.js` (cambia `requestAnimationFrame`)
  y esperar con `peek()` en vez de tiempos fijos. **Comprensión lectora se rehace por mundos** (spec `2026-11-19-preuda-lectura-textos`,
  pruebas `tests/preuda-lectura.test.js`, estrategia general en `2026-11-19-preuda-estrategia-examen`): cada lección = un texto original
  de 330–560 palabras en 4–7 párrafos y 7 juegos distintos de arrastrar del kit HTML `LEC` (`js/games/lectura-kit.js`: `LEC.doc`,
  `LEC.drop`); la evaluación del mundo, otro texto con `pregunta-examen` (formato real A–D, solo en evaluaciones). Un archivo por mundo
  `js/courses/preuda-l-<mundo>.js` con `PU_LEC_JUEGOS.push(({ setLesson, setExam }) => …)`; **hechos los 12 mundos** (la lista de
  textos está en la sección «Estado» de la spec; en Lectura de dos textos cada ejercicio lleva `docs: [Uno, Dos]` y `doc: Uno`).
- **Razonamiento lógico con diez ejercicios por lección** (pedido del 2026-11-20, spec `2026-11-20-preuda-razonamiento-diez`,
  pruebas `tests/preuda-diez.test.js` y `tests/conceptos.test.js`; **reemplaza** el estándar de 7 u 8 en ese componente): el usuario
  encontró «tedioso y aburrido» que cada juego repitiera 3, 4 o 5 rondas. Ahora cada lección tiene **10 u 11 ejercicios, todos con un
  juego distinto y de UNA sola ronda** (los arcades, una ronda con 3 preguntas como máximo), con enunciados de contexto (tiendas,
  torneos, encuestas…): seis o siete juegos del concepto, el juego en movimiento y, al final, la **zona de examen** con tres formatos
  HTML de `js/games/examen-kit.js` (estilo `css/examen.css`, rótulo «Como en el examen»): `completa-solucion` (la solución con huecos:
  se arrastran fichas; un toque manda la ficha al primer hueco libre; sobran fichas con los errores típicos), `caza-error` (una solución
  con un paso equivocado: se toca y se le arrastra la corrección) y `opcion-examen` (la pregunta A–D, de última). Se escriben con los
  ayudantes `sol(q, lines, extra, explain, hint)` (huecos `[[valor]]`, fuera de las fórmulas), `err(q, steps, wrong, fixes, explain,
  hint)` (la corrección buena va primero en `fixes`) y `opc(q, options, answer, explain, hint)`, que reciben los archivos
  `preuda-r-<mundo>.js`. Cada archivo conserva arriba su `setLesson` viejo (con varias rondas) y al final un bloque
  `diezLesson(id, [[juego, ronda, enunciado, explicación]], [sol, err, opc])`, que deja una ronda de cada juego (`ronda` = índice u
  objeto), y `addExam(mundo, [[lección, repaso, opc(…)]])`, que añade a la evaluación una pregunta en formato real por lección. El
  mundo 1 está escrito entero en `preuda-r-calculo.js`. `PU_DIEZ` lista los mundos hechos: **los 16**. Los problemas salen de los
  simulacros y de los exámenes reales, con otros números; la prueba de los videos sigue vigilando que no se repitan los ejemplos de la
  película de la lección (ojo con las claves cortas: «mes», «tira», «solución», «amigo» son subcadenas). **Gimnasio**: cada mundo tiene
  al menos un reto (30 en razonamiento; los nuevos y los conceptos están en `js/gimnasio-razonamiento.js`, que va después de
  `gimnasio.js`) y un paso puede llevar `concept: '<id>'`: sale el botón **«Recordar el concepto»** (late tras el primer fallo) que abre
  una tarjeta con una **animación corta** hecha con anime.js (`js/conceptos.js`: `CONCEPTOS[id] = { title, scene, beats }`; escenas
  SVG por datos: `barra`, `recta`, `venn`, `arbol`, `tabla`, `ciclo`, `figura`, `pasos`; cada pieza lleva `b`, el tiempo en que
  aparece; con «reducir movimiento» muestra el cuadro final). `GYM_CONCEPT_DE` asigna conceptos a los pasos de los retos viejos. No se
  añadió three.js. Con una sola ronda ya no se dibuja la pestaña «1» (`drawTabs`). Para ver todos los conceptos: `CON.svg(id)` en una
  rejilla. Al escribir archivos con barras invertidas, usar la herramienta de escritura o un `.py` (los heredoc de Bash las comen).
- **Las instrucciones van sobre el juego, no en una ventana** (pedido del 2026-11-18, spec `2026-11-18-demo-en-juego`, pruebas
  `tests/demo-en-juego.test.js`): una mano hace el gesto en el lugar real del lienzo (`def.demo(G)` en `roundsGame` / `questGame`,
  `drawDemo` en `kit.js`) hasta el primer toque, y «Cómo se juega» la repite. Juego nuevo = con `demo`; los viejos conservan su
  tarjeta emergente hasta que se les escriba.
- **Explicación interactiva en lugar del video, «Explora»** (ensayo pedido el 2026-11-23, spec `2026-11-23-explora-leccion-interactiva`,
  pruebas `tests/explora.test.js`; referencias Mimo y Brilliant): el estudiante construye la idea paso a paso en vez de mirar. Motor
  `js/explora.js` (va antes de `player.js`: `makePlayer` entrega `exploraPlayer` si `EXPLORA[idLección]` existe; el video queda en
  «Prefiero ver el video») y estilos `css/explora.css` (raíz `.explora`, piezas `.xp-*`; **`.xp` a secas ya es la píldora de XP**).
  Contenido en `js/explora-<lección>.js` (fuera de `js/courses/`: muchas pruebas cargan esa carpeta entera): `{ caps, pasos }`, cada paso
  `{ cap, tipo, texto ≤ 170 letras, idea, … }` con una frase, una escena y una meta; al cumplirla se revela la idea y entra al «andamio».
  Sin vidas, reloj ni «Comprobar». Tipos: `apuesta`, `recta` (modos `llegar`, `espejo`, `distancia`, `salto`, `dos`), `saltos`, `signos`,
  `capas`, `casillas`, `conjunto` (membrana con fichas que se arrastran; las repetidas se funden), `muestra` (explicación que corre sola, sin toques), `cierre`; lógica pura en `XP[tipo]` (`ini`, `ok`, `sol`, `lee`, `dice`), dibujo en `XPD[tipo]`, sonidos sintetizados `XS`. Formato: cada capítulo abre con una explicación `muestra`, sigue «Tu turno» y el problema de contexto va al final. Escenas de números en `js/explora-numeros.js` (`barras` para fracciones, `cien` para porcentajes, `potencia` para potencias y raíces). Molde común: `tests/explora-estructura.test.js` revisa **todas** las explicaciones (una lección nueva no necesita prueba propia) y `tests/robot-explora.js` (en la página: `eval` del archivo y `await __robot(id, curso)`) recorre una lección arrastrando como un dedo. Hechas **todas** las de Razonamiento lógico del Preuniversitario (57; las de los mundos 2 a 16 con las escenas por datos `dibujo`, `fichas` y `rejilla` de `js/explora-escenas.js`, que se escriben con `xpLec`, `xpMira` y `xpHaz`; pruebas `tests/explora-escenas.test.js`, galería `tests/robot-explora-galeria.js`), `alg-0a` (Álgebra, `js/explora-alg-0a.js`, pruebas `tests/explora-alg-0a.test.js`) y `trig-41a` (Trigonometría, `js/explora-trig-41a.js`, escena `angulo` en `js/explora-angulo.js`: rueda con el lado terminal que se arrastra o se gira con teclado, más de una vuelta y hacia atrás; pruebas `tests/explora-trig-41a.test.js`). Una escena nueva puede ir en su propio archivo `js/explora-<escena>.js`, después de `explora.js`. **Voz** (prueba en `pu-cm-1`, 2026-11-23): `node tools/explora-frases.js <id> > media/voz/<id>/frases.json` (texto hablado con `tools/explora-habla.js`; `DICHO` corrige a mano lo que la regla dice mal) y `video/.venv-audio/Scripts/python.exe -X utf8 tools/explora-voz.py <id>` (Gemini `gemini-3.8-flash-tts`, voz Nika, `v1beta`; rota las llaves de `~/.zuka/gemini_keys.txt` como `voz.sh`; sigue donde iba). Deja `media/voz/<id>/*.m4a` y `voz.json`, que **se publican en Bunny Storage y ya no van a GitHub** (spec `2026-11-24-voz-en-bunny`, pruebas `tests/voz-bunny.test.js`; solo `pu-cm-1` queda en el repositorio de respaldo): `node tools/subir-voz.js <id>` sube lo nuevo a la zona `zuka-voz-lecciones`, lo comprueba en `zuka-voz-lecciones.b-cdn.net` y actualiza `js/explora-voces.js` (generado, no editar a mano; dice qué lecciones tienen voz); luego subir `VERSION` y push. `--revisa` comprueba lo publicado. Llave en `~/.zuka/bunny_voz_key.txt`. `explora-frases.js` lista todas las frases que muestra la app (también las de `*-pasos.js` y `explora-det-*.js`); `subir-voz.js` avisa «faltan N de M frases sin audio» y `--revisa` lo dice de lo publicado. **Aritmética** se dice con `tools/explora-habla-ari.js` (fracciones con palabras, mixtos, logaritmos, unidades y conjuntos; pruebas `tests/explora-habla-ari.test.js`), aparte de la regla común: cambiar una regla de habla cambia la clave del audio y obliga a rehacerlo. Sin audios la app funciona igual, con el tiempo de lectura. Con voz, cada momento dura lo que su frase; la práctica dice su enunciado.
  **Ejercicios con las escenas de la explicación** (pedido del 2026-11-24, spec `2026-11-24-ejercicios-explora`, pruebas `tests/ejercicios-explora.test.js`, robot `tests/robot-ejercicios.js`): los ejercicios se dibujan con las piezas `.xp-*` y el kit `js/games/explora-kit.js` (`XG.juego`, `XG.recta`, `XG.perilla`, `XG.camina`, `XG.arrastra`; SVG y HTML, sin p5 ni colores propios). La escena no dice el resultado mientras se responde; al comprobar, `fin(ok)` ejecuta la respuesta del estudiante y después la buena (`ui.muestra`, nunca `ui.set`). Evalúan la idea (armar algo que cumpla una condición), con toda condición en el enunciado. Hechos **los 16 mundos** (al comprobar, los de tocar se mueven: `js/games/marca-mueve.js`, tablas `XG.MUEVE` y `XG.PRUEBA`, pruebas `tests/marca-mueve.test.js`; y los de arrastrar, `js/games/rotula-mueve.js`, `XG.ROTULA`, pruebas `tests/rotula-mueve.test.js`): Probabilidad (`pu-pb-1` y `pu-pb-2`, `js/games/probabilidad-escena.js`, pruebas `tests/ejercicios-probabilidad.test.js`); Números (`pu-nu-1` a `pu-nu-3`, `js/games/numeros-escena.js`, pruebas `tests/ejercicios-numeros.test.js`); Conjuntos (`pu-cj-1` y `pu-cj-2`, `js/games/conjuntos-escena.js`, pruebas `tests/ejercicios-conjuntos.test.js`); Ecuaciones (`pu-ec-1` a `pu-ec-3`, `js/games/ecuaciones-escena.js`, pruebas `tests/ejercicios-ecuaciones.test.js`); Aritmética (`pu-ar-1` a `pu-ar-4`, `js/games/aritmetica-escena.js`, pruebas `tests/ejercicios-aritmetica.test.js`); Operadores (`pu-op-1` y `pu-op-2`, `js/games/operadores-escena.js`, pruebas `tests/ejercicios-operadores.test.js`); Lógica (`pu-lo-1` a `pu-lo-5`, `js/games/proposiciones-escena.js`, pruebas `tests/ejercicios-logica.test.js`); Gráficas (`pu-gr-1` a `pu-gr-3`, `js/games/graficas-escena.js`, pruebas `tests/ejercicios-graficas.test.js`); Códigos (`pu-cd-1` y `pu-cd-2`, `js/games/codigos-escena.js`, pruebas `tests/ejercicios-codigos.test.js`); Secuencias (`pu-se-1` a `pu-se-3`, `js/games/secuencias-escena.js`, pruebas `tests/ejercicios-secuencias.test.js`); Espacial (`pu-es-1` a `pu-es-4`, `js/games/espacial-escena.js`, pruebas `tests/ejercicios-espacial.test.js`); Conteo (`pu-co-1` a `pu-co-5`, `js/games/conteo-escena.js`, pruebas `tests/ejercicios-conteo.test.js`); Proporción (`pu-pr-1` a `pu-pr-5`, `js/games/proporcion-escena.js`, pruebas `tests/ejercicios-proporcion.test.js`); Orden (`pu-or-1` a `pu-or-4`) con los armazones `XG.puestos`, `XG.marca`, `XG.cartas` y `XG.tabla` de `js/games/logica-kit.js` (pistas con su regla; `js/games/orden-escena.js`, pruebas `tests/ejercicios-orden.test.js`; sirven para lógica, conjuntos y conteo); Geometría (`pu-ge-1` a `pu-ge-6`) se responde moviendo la figura, con los armazones `XG.figura`, `XG.rotula` y `XG.tiros` de `js/games/figura-kit.js` y un archivo por lección `js/games/geo-escena-N.js` (pruebas `tests/ejercicios-geometria.test.js`; **modelo para los mundos siguientes**), y el mundo 1 (`pu-cm-1` a `pu-cm-4`; `fracciones-escena.js`, `porcentajes-escena.js`, `potencias-escena.js`; los de perillas con `XG.conPerillas`). Lo que un ejercicio evalúa tiene que estar en la explicación, y el error típico tiene que poder responderse. **En computador** (spec `2026-11-24-explora-escritorio`; hoy en `css/leccion.css`, etapa 3 de «Interfaz nueva»): escena grande y el aviso en la columna del enunciado; cada lección nueva se mira también a 1440 × 820 y 1100 × 680; **modelo para las demás lecciones con Explora**.
  **Comprensión lectora con Explora** (pedido del 2026-11-24, spec `2026-11-24-lectura-explora`, pruebas `tests/lectura-explora.test.js`, robot `tests/robot-hoja.js`: `await __hoja.todos('pu-el-1')`): **el texto es la escena**. Explicación con la escena `hoja` (`js/explora-lectura.js`) y 8 ejercicios por lección sobre el texto de siempre, con los armazones `HOJA.toca`, `HOJA.zonas`, `HOJA.hilos` y `HOJA.ordena` (`js/games/hoja-kit.js`; juegos en `js/games/lectura-escena.js`, reutilizables porque el texto va en los datos). `PU_LEC_EXPLORA` lista los mundos hechos: **los 12** (armazones `HOJA.toca`, `zonas`, `pinta`, `regla`, `hilos`, `ordena`); los demás conservan 7 juegos LEC. En `HOJA.ordena` el aviso `mira[i]` sale cuando la tira i quedó demasiado arriba.
  **Gimnasio del Preuniversitario** (spec `2026-11-25-gimnasio-escenas`, pruebas `tests/gimnasio-escenas.test.js`): un reto de Fuerza y uno de Élite por mundo, con los ejercicios dibujados: `js/gimnasio-escenas.js` (razonamiento) y `js/gimnasio-lectura.js` (lectura, un texto corto por mundo).
  **Álgebra y Trigonometría con Explora** (spec `2026-11-25-explora-algebra-trigonometria`): explicaciones de todas las lecciones en `js/explora-alg-mundos-*.js` y `js/explora-trig-mundos.js` con el kit `js/explora-mate.js` (`XM`, `xpFila`, `xpMueve`); Trigonometría tiene 79 ejercicios con escenas (`js/games/trig-escena.js`, `js/courses/trig-escenas.js`, sin «arma la cuenta»); gimnasio de los dos cursos en `js/gimnasio-mate.js` (`js/games/alg-escena.js`, pruebas `tests/gimnasio-mate.test.js`). **Ejercicios de Álgebra con escenas**: siete por lección en `js/alg-practica-1.js` a `-3.js` con el motor `js/alg-practica.js` (`AP`: M perillas, F fichas, T tocar, S frases, V en movimiento; escenas `ESC`, tiros `TIRO`), después de `guia.js`; reemplazan a los p5 de la revisión del 2026-11-18, que siguen en las evaluaciones y en sus pruebas (`tests/alg-practica.test.js`).
  **Explicaciones vivas** (spec `2026-11-30-explicaciones-vivas`, pruebas `tests/explicaciones-vivas.test.js`, robot
  `tests/robot-vivas.js`): en matemáticas y ciencias (todos los cursos; no en lectura) los dibujos de Explora van de trazo plano y el
  motor `VIVA` (`js/explora-viva.js`) solo cambia lo que cambia; piezas `VV`. **Ninguna explicación que corre sola es solo texto o
  fichas**: es un `dibujo` que muestra la idea. Curso nuevo = su prefijo en `VIVA.prefijos`. Reemplaza el boceto a mano.
  No se añadió Rive (necesita archivos `.riv` de su editor): el movimiento es código (resortes, SVG). En este equipo no hay dispositivo
  virtual de Android creado: se prueba en el navegador a ancho de celular.
- **Paleta de lección** (pedido del 2026-11-30, pruebas `tests/leccion-neutra.test.js`): el color de un curso solo
  sirve para reconocerlo en el mapa e inicio; **dentro de la lección, la evaluación y el gimnasio no se usa**. **Todos los cursos** (`lecNeutra`,
  `js/app.js`) llevan la clase `.lx` con `--c: var(--brand)` y tres tintas de apoyo
  (`--lx1` hielo, `--lx2` oro, `--lx3` naranja: las negritas de una explicación se turnan con `k1`/`k2` de `xpPalabras`), los
  juegos usan una sola paleta, `LECCION_PALETA` (`COURSE_PALETTES` repite la misma por curso, todos planos), el video de la lección
  `clipTinta` (`js/player.js`; el feed de Clips sí lleva el color) y el gimnasio `gymColors`. La nave
  que viajaba al mundo **se quitó** el 2026-12-30: la lección abre de inmediato (no volver a ponerla).
  **Color por mundo y niveles como platos** (mismo día): cada mundo lleva su color (`MUNDO_TINTAS` y `mundoColor(c, ui)` en
  `js/app.js`, por su número en el componente) en la tarjeta del mapa, la pantalla del mundo; el del curso
  queda en la cabecera del curso. Cada nivel, el jefe y la evaluación son un plato en 3D (`plato(icono)`: `.pl-lado` canto y
  `.pl-cara` cara con pozo; estados por las variables `--pl`, `--pl-pozo`, `--pl-tinta`; el actual flota con `plFlota`). En
  computador toda la tarjeta del nivel abre la lección (clic en `.node-wrap`). La **hoja de inicio de una lección** (`openLessonSheet`) va en el color del mundo:
  lámina del mundo, el plato del nivel junto al título, «Primero entiendes / Luego practicas / Cerca de N min» (`lessonPlan`) y
  «Después: …»; el jefe también toma el color del mundo. La hoja de la **evaluación** (`js/exam.js`) también: lámina, plato del trofeo, cuatro
  reglas y «Entra: …»; la prueba y el informe van en el azul de acción (etapa 3 de «Interfaz nueva»). `examSolution` pide la solución con estado
  `null` (los juegos con escena se caían con `{}` y el informe no salía). El **gimnasio** (`js/gimnasio.js`): el héroe sigue en los colores de los niveles, pero cada reto
  lleva el color de su mundo (`gymUi`, `gymTinta`, `gymDonde`): la lista es una sola rejilla (en celular, tarjetas en fila con «Mundo N»
  y «Tu mundo»), la portada del reto lleva la lámina del mundo con el disco del nivel (`.gym-banda`) y el final, la lista
  `.fin-lista` (estrellas con ayudas, XP y racha). Pruebas en `tests/gimnasio-niveles.test.js`.
  *(Lo que sigue sobre Inicio y Mis cursos es anterior al 2026-12-30: manda «Interfaz nueva».)*
  **Inicio** (`renderHome`, `css/inicio.css`): cada curso es una tarjeta con su figura sobre un plato en 3D (`cursoEscena`, la misma en
  el Inicio de docentes y gestores); en celular van dos por fila (nombre y lecciones) y los que se están estudiando van primero y
  ocupan la fila (`.hc-card.mio`, con avance); en computador, hasta cuatro columnas. La semana es una fila de platos con los XP de
  cada día (`hmDia`). Sigue sin «Continuar» ni juguetes en el Inicio.
  **Mis cursos** (`renderMyCourses`): cada curso sobre su plato con avance; el elegido con cifras en fichas; el sendero son platos en
  el color de cada mundo (el borde se llena con el avance, la lámina va en el pozo) y el detalle del mundo toma su color, con las
  lecciones numeradas en platos pequeños. En celular, cursos y componentes se deslizan en una fila.
  **Menú lateral en computador** (pedido del 2026-11-30): «Administrar» es una opción más, bajo Tienda (`.tab-admin`, solo del
  administrador), y abajo va el perfil «Tú» con iniciales y nombre (`menuLateral`, `.yo-ini`, `.yo-nom`). La racha y los XP **no van
  en el menú**: salen arriba a la derecha solo dentro de un curso y su gimnasio (franja `--barra`) y en el Inicio (`.hm-chips`).
- **Identidad visual de Zuka en todo** (pedido del 2026-12-01, spec `2026-12-01-identidad-zuka`, pruebas `tests/marca-ui.test.js`): la gama oficial es **azul `#0066FF`, cian `#00C9EF`, turquesa `#00C990`, verde lima `#78E600` y azul profundo `#082344`**. De ahí salen la interfaz (`css/marca-ui.css`), el `color` de cada curso y su ilustración (`ART_PAL`: un tono de la gama por curso y otro de acento; **ya no hay cursos morados, rosas ni naranjas**), las tintas de los mundos (`MUNDO_TINTAS`) y los tableros (`--z1` … `--z4` en `admin/aspecto.css`, series `BI_COL`). Los botones llevan el degradado en toda la interfaz; solo acierto, error y peligro conservan su color. Curso o gráfica nuevos = colores de esa gama (la prueba lo exige). El Inicio en computador sigue la referencia «Fundamentos de Álgebra» (cabecera sin caja, pestañas, tarjetas horizontales y «Continúa aprendiendo», `hmSigueHTML`).
- **Interfaz nueva: un escritorio de estudio claro y tranquilo** (pedido del 2026-12-30: «un cambio total a la interfaz»; propuesta aprobada, láminas en `docs/propuesta-interfaz/`, spec `2026-12-30-interfaz-nueva` con las cinco etapas, pruebas `tests/interfaz-nueva.test.js`; **reemplaza** lo que en esta guía diga de platos en 3D, «Mis cursos» en el menú, pesa flotante, «Continuar» en lima y colores de fondo). **Hecha la etapa 1**: la app abre en **claro** (`temaClaro` en `js/app.js`: quien tenía «Según el sistema» de fábrica pasa a claro una vez; la misma regla en `index.html`, `admin/` y el portal), oscuro azul noche `#0d1d33`; azul = tocar, turquesa = hecho, lima = solo «Aquí vas», degradado solo en el logo; tarjetas blancas sin borde ni sombra; niveles como discos lisos. **Seis tamaños de letra** `--t1` … `--t6` (12, 14, 16, 20, 22/26 y 26/32 px reales; en `body`, `css/styles.css`): una pantalla nueva usa solo esos. **Menú por intención**: Aprender (`home`), Practicar, Tutorías, Explorar (`tienda`), Tú; `menuActivo(t, gestor)` dice cuál se marca; el gestor ve «Cursos» en vez de «Aprender»; la vista `cursos` sigue y se abre desde Aprender. **Practicar** (`js/practicar.js`, `prHoy` y `prFilas` puras): entrenamiento de hoy, gimnasio, evaluación del mundo, diagnóstico y simulacros del curso; una forma nueva de practicar es una fila ahí. **Hecha la etapa 2** (pruebas `tests/aprender-curso.test.js`, estilos `css/aprender.css`: `ap-` Aprender, `cu-` curso; esa hoja solo usa `--t1`…`--t6` y ningún color escrito): el **curso es una sola pantalla**, temario (`.cu-tem`) y mundo elegido (`mundoHTML`: lecciones, evaluación, «Entrenar este mundo», laboratorios, resumen), lado a lado en computador y una parte a la vez en celular (`.cu.en-mundo`); estados con `cuPt` (hecho, donde vas, por hacer, cerrado); ya no hay camino en zigzag, `renderWorld` ni `worldTrail`. **Aprender** (`renderHome`): lo que sigue con su lámina, tus cursos en filas (`cursoFilaHTML`), la semana, lo de hoy (`prPlan`, compartida con Practicar) y «Más cursos»; ya no existe el sendero de «Mis cursos». Lo que cuente pasos de una explicación en el Inicio lee `ZUKA_PAQUETES.pasos`, nunca `CARGA` (el Inicio se pinta antes de que corra `js/carga.js`); por eso un cambio del Inicio se prueba también con `?paquetes`. **Hecha la etapa 3** (pruebas `tests/leccion-nueva.test.js`, código `js/leccion.js`, estilos `css/leccion.css`): **una sola carcasa** para explicación, ejercicio, evaluación, gimnasio y simulacros. Cabecera `lecTop` (salir, nombre en computador, avance por segmentos, y a la derecha ideas, vidas o reloj y sonido); el avance es `lecTramos` + `lecAvance` (puras): un segmento por capítulo con sus ejercicios, turquesa lo hecho y azul el de ahora. En medio, el enunciado y el **lienzo** (`--lz` y `--lz2`; dentro de `.ex-area`, `.xp-lienzo` y `.lec-play` valen por `--bg` y `--card`, y `LECCION_PALETA` / `EXPLORA_TOKENS` de `kit.js` repiten esos colores: se cambian juntos). Abajo, un pie fijo con la ayuda (`lecPie`) y «Comprobar»; el aviso no mueve los botones. En computador, dos columnas (`--lado`) y la escena crece hasta llenar el lienzo (`lecAjusta` para `XG`, `exploraEscena` para Explora, `mountSketch` para p5). El riel de capítulos es ahora una hoja (botón de las ideas). **Final** (`finish`): `lecLogro` («Ya sabes sumar y restar» si el título empieza con verbo), aciertos a la primera, meta, racha, «Para repasar» (`lecRepaso`; abre `startLesson(c, l, { desde: capítulo })`) y al pie «Siguiente: …» (`lecSigue`). Informe de la evaluación en dos columnas (`.er-cols`). Una pantalla nueva dentro de `.lesson` usa `lecTop` y las listas `.fin-lista` / `.er-lista`. **Hecha la etapa 4** (pruebas `tests/etapa-4.test.js`): **Explorar** (`js/tienda.js`) tiene tres pestañas (Cursos, Asesorías, Mis pedidos), un paquete recomendado con el único botón azul y cada curso como una fila que abre su **ficha** (`tiendaFicha`, que usa `openComprar(id, null, ficha)`); ya no hay carrusel, vitrina ni reloj de horas; al final lleva a Curiosidades (los clips; en cuentas de colegio, desde Practicar). **Tutorías** (`css/tutorias.css`): próxima clase, materia, semana en rejilla, mundo en un selector, temas en lista y «Tu asesoría» con el único botón; nada del color del curso ni de arrastrar. **Tú** (`js/perfil.js`): encabezado, «Mi plan» con el código para copiar, actividad (meta, racha y mapa en turquesa) y logros plegados; la meta se cambia en Ajustes. **Portada**: capa «interfaz nueva» al final de `css/presentacion.css` (títulos en minúscula, tarjetas de 16 px sin borde, nada torcido, solo la gama); sus grabaciones y pantallas de la app salen de `node tools/portada-app.js` (Chrome y ffmpeg): **correrlo después de un cambio de diseño**. Sigue la 5, los paneles.
- **La app habla como su portada: un color, un significado** (pedido del 2026-12-28, spec `2026-12-28-diseno-como-la-portada`, pruebas `tests/diseno-portada.test.js`; **reemplaza** lo que abajo diga de botones con degradado, menú con olas, platillos en degradado, el fondo casi negro y «Continúa aprendiendo» al pie del Inicio). Todo en `css/marca-ui.css`: fondo oscuro azul profundo `#05162e`; **azul sólido** `--btn` = acción; **lima** `--paso` = «lo que sigue» (una sola por pantalla: Continuar, «Aquí vas», el nivel actual, Comprar en la vitrina); **turquesa** `--hecho` = avance y hecho; **degradado** solo en el logo, los aros y la evaluación; ámbar y rojo, estados. El campo azul (`--campo`, `.hm-hero` y `.learn.cv .home-continue`) redefine sus tintas y ahí `--btn` es lima: un botón toma `--btn-ink`, nunca `--on-brand`. **Inicio**: saludo, «Continuar» y robot en una sola tarjeta (o «Elige tu primer curso»), luego el día (meta, racha y semana: `.hm-dia`), cursos, rutas e instalar. **Página del curso**: «Continuar» antes de los mundos. El fondo de la app instalada (`manifest.json`, `background_color`) sigue siendo el del icono, `#07080f`. **Letra mínima de 12 px reales** también en computador: `--lm` (12 px entre el zoom) y `font-size: max(13px, var(--lm))` en todo texto de menos de 15 px de esas hojas; robot `tests/robot-letra.js` (`__letra.mira()`, lista vacía).
- **Rutas sugeridas** (pedido del 2026-12-04, spec `2026-12-04-rutas-aprendizaje`, pruebas `tests/rutas.test.js`): sección del Inicio del estudiante (`js/rutas.js`, después de `inicio.js`; estilos al final de `css/inicio.css`). `RUTAS` (Fundamentos, Ingeniería, Ciencias exactas, por etapas), `RUTA_PREVIOS` (prerrequisitos de los planes de la UdeA y la Nacional) y `rutaEstado` (pura: listo con el 80 % o «Ya lo sé», ahora, luego, pronto). Guarda `S.ruta` y `S.rutaSe` en la nube. Curso nuevo de ciencias o ingeniería = su entrada en `RUTA_PREVIOS`, `RUTA_POR` y en las rutas que le toquen.
- **«Elige un componente» compacta** (pedido del 2026-12-04, pruebas `tests/componentes-compactos.test.js`): cada componente es una fila (figura, nombre, avance) que se despliega al tocarla (`renderComponents`, `compAbre`; cabecera `.comp-open` con `aria-expanded`, panel `.comp-panel` con «Ver mundos» y los mundos; solo una abierta). Cada componente del Preicfes y del Preuniversitario tiene figura y tono propios de la gama (`BLOCK_ART`, `BLOCK_PAL`, `blockTinta` en `js/art.js`); componente nuevo = su figura ahí. **Los libros del Preicfes no se muestran por ahora dentro del curso** (`LIBROS_VER.ocultos` en `js/tienda.js`; para volver a mostrarlos, vaciar esa lista); Desde ese mismo día tampoco salen los del Preuniversitario ni «Mis libros» (`ocultos: ['preicfes', 'preuda']`; con la lista vacía vuelven). **Tampoco se ofrecen libros en la Tienda ni en la portada** (mismo día): `LIBROS_VER.venta = false` saca del catálogo todo artículo con libros, la pestaña y la sección «Libros»; `PZ_VER.libros = false` (`js/presentacion.js`) quita lámina, tarjeta, sección `#pz-libros`, pregunta y enlace. Para volver: poner los dos en `true`. Las pruebas viejas de la portada encienden el interruptor.
- **Simulacros por componente** (pedido del 2026-12-01, spec `2026-12-01-simulacros-por-componente`, pruebas `tests/simulacros-componente.test.js`): cada docente gestiona todos los simulacros de su componente en sus grupos (no solo los que creó) y ninguno de otro; migración `20261201000008_simulacros_por_componente.sql` (pendiente de correr en Supabase), regla pura `instSimPuede` y `simPuede` en `instituciones/portal/docente.js`.
- **«Cursos y lecciones» del portal sin saturar** (pedido del 2026-12-01, spec `2026-12-01-portal-contenido`, pruebas `tests/portal-contenido.test.js`): para gestor, docente y administrador, componentes en pestañas y una fila plegable por mundo con su avance (`instGrupos` en `js/instituciones.js`, `vContenido` en `instituciones/portal/portal.js`); nada de la cuadrícula `.po-mapa`.
- **Tienda con carrito tradicional** (pedido del 2026-12-01, spec `2026-12-01-tienda-carrito`, pruebas `tests/tienda-carrito.test.js`): nada de morral ni arrastrar. Botón del carrito arriba a la derecha (`tiendaCarritoBtn`), «Añadir» / «En el carrito» / «Quitar», panel a la derecha en computador y hoja abajo en celular, pasos del pedido (`tiendaPasos`). El carrito vive en `S.carro`; `tiendaFuera(cambia)` solo lo borra si había otra cuenta.
- **El gestor del colegio tiene un solo panel** (pedido del 2026-12-01, spec `2026-12-01-gestor-panel-unico`, pruebas `tests/gestor-panel.test.js`): su **Inicio es el panel de gestión** (`panelGestor()` en `js/equipo.js`; `go('home')` lo lleva al portal y `portalMarca` esconde el «Inicio» de la app). En el portal ve un solo menú (`menu()` en `instituciones/portal/vivo.js`: Inicio, sus secciones, «Ver los cursos» y «Tú») y el panel abre con los **servicios adquiridos** (`serviciosH()` en `gestor.js`, cuenta pura `instServicios` en `js/instituciones.js`): cupos, vigencia, cursos contratados y equipo. El docente no cambia. En el portal, `.pv-plano` es el plano del salón: no reutilizar ese nombre (el menú del gestor usa `.pv-una`). En la app, `body.gestor-unico` deja un solo «Inicio» (el del panel) de primero. Al tocar un archivo del portal, subir su `?v=` en `instituciones/portal/index.html`.
- **Nombres completos y letra de títulos** (pedido del 2026-12-01): `--display` es **Plus Jakarta Sans** en la interfaz (`css/marca-ui.css`; Jost queda en juegos y videos). Un nombre de curso, mundo o lección **nunca se parte dentro de una palabra** (nada de `overflow-wrap: anywhere` en títulos): si no cabe, se ensancha la tarjeta o se baja la letra. Tarjetas de curso del Inicio: columnas de 330 px o más en computador y una fila por curso en celular. Después de tocar esas tarjetas: `tests/robot-nombres.js` (`eval` en la página y `__nombres.mira()`, lista vacía de 320 a 1920 px).
- **Láminas con degradado** (pedido del 2026-12-01, spec `2026-12-01-laminas-y-viaje`, pruebas `tests/laminas-viaje.test.js`): en `js/worlds.js` el acento de cada lámina ya no es un color plano sino el degradado `ac-<id>` (variables `--plate-g0`, `--plate-ac`, `--plate-g2`, `--plate-g3`, que llena `css/marca-ui.css`), con dos luces de fondo y un polvo de puntos fijo por lámina; los trazos de `L()` llevan `pathLength="1"` y se dibujan al aparecer o al pasar el cursor. Una lámina nueva sale así sola si usa `plate()` y `L()`. En una animación de `el.animate` la curva `easing` de las opciones se aplica a TODA la duración (para un tramo, ponerla en su fotograma).
- **El personaje es el robot de Zuka** (pedido del 2026-12-01, spec `2026-12-01-robot-zuka`, pruebas `tests/personaje.test.js`): **el cerebro con antifaz ya no existe** (el logo, el cerebro de un trazo, sí sigue: es la marca). `mascotSVG(pose, cls)` en `js/mascota.js` conserva el nombre pero devuelve una `<img>` de `brand/robot/<pose>.webp`; poses `hola`, `think`, `cheer`, `gana`, `sad`, `duda`, `bien`, `abrazo` (tabla de dónde sale cada una en la spec; en el gimnasio el robot levanta la barra). Una pose nueva = su imagen original, una línea en `POSES` de `tools/robot.py` (quita el fondo negro y exporta: `python -X utf8 tools/robot.py <carpeta>`), su entrada en `MASCOT_POSES` y `MASCOT_MEDIDAS`. Va en una caja cuadrada (`img.mascot` en `css/marca-ui.css`).
- **Entrada con animación y login minimalista** (pedidos del 2026-12-01, spec `2026-12-01-entrada-animada`, pruebas `tests/entrada-animada.test.js` y `tests/entrada-diseno.test.js`): al tocar «Plataforma virtual» en la portada sale 3.2 s el logo con el eslogan **«Te acercamos a tus sueños»** (`authIntro` en `js/cuenta.js`; `authScreen('codigo', '', { intro: true })` solo desde `js/presentacion.js`). **Termina sola** (la cierra el final de su raya; un toque no la salta) y **solo después aparece el formulario**. Una vez por visita y nunca con «reducir movimiento». **No es la animación de arranque**, que sigue quitada. El login **no lleva foto**: una tarjeta con el logo, el eslogan, «Entra a Zuka», el campo con icono y pista en vivo (`entradaPista`, pura, en `js/acceso.js`), aviso de mayúsculas, sacudida al fallar y botón con aro de espera; estilos en `css/acceso.css`. El velo de `#auth` sobre la portada es liso: con `backdrop-filter` y zoom el navegador repetía la portada al revés.
- **Robot de la gama** (2026-12-01): `tests/robot-gama.js` (`eval` en la página y `await __gama.run(idCurso)`) lista los colores vivos fuera de la identidad en Inicio, Mis cursos, curso, mundo, Gimnasio, Tutorías, Tienda y Perfil; debe quedar vacío. Ámbar y rojo son **solo estados** (racha, medallas, pendientes, error): un adorno nuevo va en la gama. El personaje se tiñe por variables en `css/marca-ui.css` (cian, azul profundo y lima), los platillos llevan el aro en degradado (`--pl-aro`) y las láminas un solo acento; los juegos de la lección toman su paleta de `LECCION_PALETA` (acento cian o azul, apoyos turquesa y lima).
- **Reglas de interfaz que se revisan con robot** (auditoría del 2026-12-01 con las guías de la skill `ui-ux-pro-max`, tabla en la spec `2026-12-01-identidad-zuka`): texto 4.5 : 1 y bordes de campos 3 : 1 en los dos temas, toque de 44 px, cifras tabulares, duraciones y curvas comunes (`--mk-rapido`, `--mk-medio`, `--mk-lento`, `--mk-llega`, `--mk-sale`), listas que entran escalonadas y separaciones de 4 en 4. Después de tocar colores: `tests/robot-contraste.js` (`eval` en la página y `await __contraste.run(idCurso)`; debe quedar vacío a 375 y a 1440 px). Un color de curso o de mundo debe leerse con tinta oscura `#0b0d1a` encima (4.5 : 1; por eso el azul de las fichas es `#2079ff` y no `#0066ff`).
- **Interfaz con los colores de la marca** (pedido del 2026-12-01 con siete referencias del usuario, spec `2026-12-01-interfaz-marca`, pruebas `tests/marca-ui.test.js`): capa `css/marca-ui.css`, **la última hoja** (también en el `SHELL` de `sw.js`), sobre la interfaz «red». Acento = degradado del logo (`--grad`, `--grad-btn`; oscuro `--brand` cian `#2fd0f5` y `--brand2` azul, claro `--brand` azul `#0a5bd6` sobre `#f5f8fc` con tinta `#0b1b3f`), botones `.btn` con el degradado (con `:where`, y si hay `--c` lo tapa ese color), títulos 700, ola de la marca en la tarjeta de bienvenida y en el menú lateral oscuro, y en el celular el inicio lleva arriba logo, racha y XP. Un cambio de color de la interfaz va en esa capa; los colores de los cursos no cambian.
- **Boceto a mano en Razonamiento lógico** (2026-11-30, spec `2026-11-30-boceto-geometria`, pruebas `tests/boceto.test.js`; empezó en Geometría y el usuario lo aprobó para todo el componente): `js/boceto.js` redibuja con Rough.js (`js/vendor/rough.min.js`) las líneas y figuras de los SVG `.xd` de las lecciones de `BOCETO.prefijos` (los 16 mundos `pu-…` y Matemáticas y Ciencias del Preicfes, `icf-ma-` e `icf-cn-`; nunca dentro de una foto `.xlab`; la lección lleva `data-leccion`) y **encuadra las explicaciones por momentos**: el viewBox pasa a la caja de todos sus momentos (`BOCETO.marco`, hasta ×2.2), y en computador ese lienzo llega a 2/5 del alto (`--xp-wz` en `css/escritorio.css`). Ejercicios y «Tu turno» conservan su lienzo (el espacio vacío es para arrastrar). `BOCETO.on = false` quita el trazo; `BOCETO.encuadra = false`, el encuadre. Una pieza con `data-liso` se queda lisa.
- **Explicaciones vivas en Matemáticas y Ciencias del Preicfes** (pedido del 2026-11-30: «ese diseño de las simulaciones»,
  fluidas y entretenidas; spec `2026-11-30-explicaciones-vivas`, pruebas `tests/explicaciones-vivas.test.js`, robot
  `tests/robot-vivas.js`): en las lecciones `icf-ma-` e `icf-cn-` (**reemplaza** ahí el boceto a mano y el fondo de foto; el
  boceto conserva el encuadre) los dibujos van planos y `js/explora-viva.js` (`VIVA`) cambia solo lo que cambió: las piezas
  nuevas entran trazándose o creciendo. **Ninguna explicación es solo texto** (salvo «Así lo pregunta el examen»): cada una es
  una escena `dibujo` que muestra la idea y se mueve, con las piezas planas `VV` (flechas, ejes, carros, partículas, ondas,
  nodos…) y las clases de movimiento `xv-*`. Mundo nuevo de esos componentes = igual (la prueba lo exige).
  Siguiente, cuando el usuario lo pida: Sociales, Lectura, Inglés y los demás cursos.
- **Preicfes y Preuniversitario: muy detalladas, desde casi cero y con los ejercicios mezclados** (pedido del 2026-12-01,
  spec `2026-12-01-lecciones-detalladas`, pruebas `tests/lecciones-detalladas.test.js`): la lección **no** es explicación completa
  y después ejercicios: `xpRuta` (`js/explora.js`) parte la explicación por capítulos y pone los ejercicios entre ellos. Se asume que
  el estudiante no sabe casi nada; no importa que queden largas. Cada mundo se amplía en `js/explora-det-<mundo>.js` con
  `xpDetalla` (capítulos «Desde cero», «Paso a paso», errores comunes y `practica`: qué ejercicio va tras qué capítulo); modelo
  `js/explora-det-pu-cm-1.js`. Lección nueva de esos cursos = detallada. El usuario pidió además crear los mundos de base que falten: diagnóstico en `2026-12-01-vacios-preuda.md` y `-preicfes.md` (22 mundos; hechos `pu-cuentas` «Las Cuatro Cuentas», `pu-oracion`, `icf-ma-cuentas`, `icf-cn-organelos` «Dentro de la Célula», `icf-en-palabras` «Everyday Words», `icf-ma-frecuencias` «Contar y Graficar» e `icf-en-modales` «Advice, Rules and If»). Robot de textos encimados: `tests/robot-detalle.js`.
- **Preicfes: simulaciones dentro de la explicación, línea de tiempo y mapa de argumento** (pedido del 2026-12-01: revisar los cinco
  componentes y que «realmente aprendan»; spec `2026-12-01-preicfes-mejoras-aprendizaje`, con el diagnóstico, el tipo de ilustración
  de cada componente y el plan que sigue; pruebas `tests/explora-simula.test.js`). El «Tu turno» de Ciencias y Sociales era casi
  siempre tocar un texto. Ahora: kit `SIM` y tipo de paso **`simula`** (`js/explora-simula.js`, después de `explora-viva.js`): el
  estudiante mueve un mando y la escena responde, la cuenta se escribe sola y, con `predice`, antes elige qué cree que pasará y al
  final se le explica por qué (una predicción equivocada no impide seguir). Un modelo son datos (`SIM.modelos[n] = { alto, v, mandos,
  calc, dib, lee, dice }`) y se dibuja con el motor de `dibujo` (`sep` separa sus reglas); hechos `circuito`, `onda`, `flota`, `ph`,
  `neutraliza`, `punnett`, `piramide`, `gas`, `fuerzas`, `energia`, `calienta` y `mercado`. `simHaz` crea el paso, `simMira` la
  explicación, **`xpSuma(id, { 'Capítulo': [pasos] })`** añade práctica a un capítulo de una lección ya escrita (`XP_SUMA`) y
  `xpLinea` arma una línea de tiempo con `fichas` (Sociales). **`mapa`** (`js/explora-mapa.js`): texto arriba y su esqueleto abajo
  (tesis, «porque» razones, «aunque» contraargumento, «pero» respuesta); la oración que no entra lleva `nota` y dice por qué. Contenido
  en `js/explora-sim-icf-cn.js` (9 lecciones de Ciencias), `-sc.js` (economía, historia, fuentes) y `-lc.js` (argumentación), después
  de los `explora-det-*`. **Segunda entrega (2026-12-02, «mejorar inglés» y «añade ilustraciones al curso de inglés»; pruebas
  `tests/explora-charla.test.js`, robot `tests/robot-simula.js`: `__sim.todo()` recorre todos los pasos de `XP_SUMA`)**: Inglés en
  situación con `js/explora-charla.js`: **`charla`** (conversación con huecos y, arriba, la situación dibujada con `XLAB`:
  `xpEscena`, `XP_ESCENA`; la respuesta que no va lleva `nota`; al acertar sale el sentido en español) y **`letrero`** (avisos como
  placas que se cuelgan en su lugar, `XP_LUGAR`; se resalta la palabra que delata). Contenido en `js/explora-sim-icf-en.js` y
  `-en-2.js` (10 lecciones, ayudantes `enCharla`, `enDice`, `enHueco`). Más modelos en `js/explora-simula-2.js` (`mezcla`,
  `osmosis`, `rayo`, `atomo`, `diluye`, `precios`, `interes`, `media`) con contenido en `-cn-2.js`, `-sc-2.js` (inflación y tres
  líneas de tiempo) y `-ma.js` (finanzas y datos). Lección nueva de Inglés con diálogo o aviso = con su situación. Siguiente: lo
  que lista la sección 8 de la spec; los libros dibujados y la voz aún no conocen estos pasos.
- **Matemáticas del Preicfes con manipulación directa** (pedido del 2026-12-03, spec `2026-12-03-ma-interactiva`, pruebas
  `tests/ma-interactiva.test.js`, galería y robot `tests/robot-tacto.js`: `__tacto.galeria(lección | null, tema)`): el usuario no quiere
  ejercicios «de llenar o pulsar un botón» ni que todas las lecciones se vean igual. Muestra de tres lecciones (espera su visto bueno
  para seguir): `icf-ma-lineal-1` (ambiente «agua»), `icf-ma-forma-2` («plano de constructor») e `icf-ma-curvas-1` («campo abierto»).
  Armazones `XG.tacto` (se arrastra la figura misma: un punto, el final de una recta, una llama; al comprobar `f` va de 0 a 1 y la
  escena muestra lo que escondía) y `XG.suelta` (en movimiento: al soltar, la escena corre) en `js/games/tacto-kit.js`; juegos en
  `js/games/<tema>-tacto.js`; el ambiente de cada lección va al final de `css/explora.css` con `.lesson[data-leccion="…"] .xp-svg.xd`
  (claro y oscuro). En Explora, una manija con `cara: 'v' | 'h' | 'xy'` y `en`/`de` va sobre la figura (`xpAsa`).
  **Ya están rehechas las 56 lecciones de los 17 mundos con hilo** (pedido del 2026-12-03, spec `2026-12-03-ma-hilo`, pruebas
  `tests/ma-hilo.test.js`): la ruta sigue `PI_TEMARIO.matematicas` y cada lección recuerda una anterior (`conecta`) y prepara una
  posterior (`prepara`); 7 juegos por lección en `js/games/ma-<mundo>.js` (al menos 3 dinámicos: `XG.ensayo` con intentos y rastros,
  `XG.suelta` o `vive`), ninguno repetido en el curso; explicación cambiada con `xpCambia` en `js/explora-ma-<mundo>.js` y un ambiente
  por lección en el bloque `/* ── mundo <mundo> … */` de `css/explora.css`. Las evaluaciones y los gimnasios viejos aún usan los juegos
  anteriores. Siguen, en este orden: Ciencias, Inglés, Lectura y Sociales con el mismo enfoque.
- **El error enseña y se mide** (pedido del 2026-12-04, con Brilliant de referencia; spec `2026-12-04-aprendizaje-activo`, sección
  «Estado»; pruebas `tests/aprendizaje-activo.test.js`). Piloto en `pu-cm-1`, `icf-ma-lineal-1`, `alg-0a` y `trig-41a`
  (`ACTIVO_PILOTO` en `js/exercises.js`): el primer fallo no muestra la respuesta ni quita vida; la escena ensaya lo que respondió
  el estudiante (`ensaya: true` y `fin(ok, prueba)` en los juegos `XG`), el aviso «Todavía no» dice por qué esa idea falla
  (`errores: [{ si, dice, ej }]` en el juego o el ejercicio; si no, el `aviso` del armazón) y deja «Intentar otra vez» o «Empezar
  de nuevo»; al segundo fallo sale la solución. Un mensaje de error nunca trae la respuesta. `js/medida.js` cuenta por lección y
  juego (a la primera, al segundo, fallado, dejado, con pista; sin datos del estudiante) y `/admin#aprendizaje` lo muestra;
  migración `20261204000002_medida_ejercicios.sql`, **aplicada en Supabase el 2026-12-04** (con permiso del usuario). Faltan las fases 2 a 6 de la spec y pasar
  las demás lecciones (añadir el id al piloto y escribir lo que pida la prueba).
- **Ilustraciones con volumen y movimiento** (pedido del 2026-12-04, con las «directivas estilo Brilliant» del usuario y las reglas
  de oficio de la skill `anatomy`; spec `2026-12-04-ilustraciones-vivas`, pruebas `tests/ilustra.test.js`). Kit `IL`
  (`js/explora-ilustra.js`, después de `explora-simula-2.js`; estilos `.il*` al final de `css/explora.css`): piezas con sombra de
  contacto, tres tonos y brillo (`caja`, `pelota`, `rueda`, `carro`, `pesa`, `cuerda`, `flecha`, `suelo` con regla en metros), por
  familias de color `a b c d n` que salen de `--z-azul` … `--z-profundo` (**ni el JS ni ese bloque de CSS escriben un color**), y
  movimiento (`IL.suave`, `IL.resorte`, `IL.bucle`, que se detiene solo, `IL.particulas`). Paso **`vive`** (`ilHaz`, mismas opciones
  que `simHaz`): un mundo `IL.mundos[n]` que corre con la física de verdad (`ini`, `paso`, `dib`), se manipula sobre el dibujo
  (`asas`: se arrastra la punta de una flecha), deja marcas de estroboscopio y la corrida anterior como fantasma. El objeto es la
  explicación: un aparato reconocible con piezas que pertenecen al mecanismo (en `empuje`, cada pesa del carrito es 1 kg). Muestra
  en `icf-cn-movimiento-2`; **espera el visto bueno del usuario** para pasar más lecciones (lista en la spec). Para abrir un paso
  suelto en el navegador: `XP_MEM[id] = { memo: {}, estados: [], hechos: […], i }` antes de `startLesson`.
- **Matemáticas del Preicfes revisada y con atmósfera** (pedido del 2026-12-04, spec `2026-12-04-matematicas-lista`, pruebas
  `tests/atmosfera.test.js`): primer componente de la revisión de contenido para usar el curso con estudiantes reales. Método: un
  revisor por mundo resuelve todo sin mirar la clave, verifica la explicación armada y corrige lo claramente mal (ninguna clave
  estaba equivocada; unas 60 correcciones de avisos, enunciados y orden). Segunda entrega el mismo día: «Desde cero» de Finanzas, evaluaciones de Dispersión, Lineal y Finanzas con juegos de su mundo, simulacros con tablas y lo que se pedía sin enseñar; y tercera: las 17 evaluaciones con juegos de su mundo, «Así lo pregunta el examen» con la figura del problema (`figura: { alto, alt, dib: (K, n) }` en la escena `hoja`, momentos con `fig`), mecánicas variadas y `otro` en los tiros de `XG.suelta`; lo menor que queda está en la sección 3 de la spec.
  Diseño: `js/explora-atmosfera.js` (`ATM`, después de `explora-viva.js`) pone detrás de la explicación un **motivo propio por
  mundo**, a línea fina, que se mueve despacio y se corre al pasar de paso; en `icf-ma-` la cuenta
  va en un visor. Mundo nuevo de Matemáticas = su motivo en `ATM.motivos` (la prueba lo exige). Siguen Ciencias, Inglés, Lectura
  y Sociales con el mismo método.
- **Ciencias del Preicfes revisada y con atmósfera** (2026-12-04, spec `2026-12-04-ciencias-lista`, pruebas
  `tests/atmosfera-ciencias.test.js`): segundo componente de la revisión (mismo método: un revisor por mundo; ninguna clave
  equivocada, 28 correcciones). Motivos de fondo en `ATM.ciencias` (mundo nuevo de Ciencias = su motivo; la prueba lo exige).
  La spec guarda, por mundo, lo que se pide sin enseñarse y dónde falta dinámica: es el insumo para **rehacer Ciencias**
  (diez mundos aún sin `xpDetalla`; casi todos los ejercicios son de lectura). Siguen Inglés, Lectura y Sociales.
- **Ciencias del Preicfes «desde cero»** (2026-12-04, spec `2026-12-04-ciencias-desde-cero`, pruebas
  `tests/ciencias-desde-cero.test.js`): primera etapa de rehacer Ciencias. Los 16 mundos tienen ya versión detallada
  (`js/explora-det-icf-cn-<mundo>.js`): cada lección enseña antes lo que sus ejercicios piden y lleva tres «Tu turno» o más
  que se responden moviendo la escena. Un mundo declara sus simulaciones en su propio archivo (`SIM.modelos['<mundo>-…']`,
  unas 45 nuevas; lista en la spec) y suma sus pasos `simula` a `XP_SUMA` al final. Mundo nuevo de Ciencias = así. Falta:
  cambiar los ejercicios de lectura por juegos de ciencia e hilo entre lecciones. **Seres vivos con el kit `BIO`**
  (`js/explora-bio.js`, pruebas `tests/bio.test.js`): 36 ilustraciones naturalistas con volumen y variantes de color; un ser
  vivo nuevo en biología se dibuja con `BIO.<nombre>(variante)`, nunca como silueta de un tono. Van en un grupo `data-bio`.
- **Ciencias del Preicfes con ejercicios que se manipulan** (2026-12-05, spec `2026-12-04-ciencias-ejercicios`, pruebas
  `tests/cn-hilo.test.js`, una sola con `CN=<mundo>`): las 44 lecciones cambiaron los juegos de leer un texto por 7 juegos
  propios de `XG.tacto`, `XG.ensayo` o `XG.suelta` (como Matemáticas), en `js/games/cn-<mundo>.js` con nombres `<mundo>-…`;
  `practica` de cada `explora-det-icf-cn-<mundo>.js` los nombra. Las evaluaciones también usan los juegos del mundo (datos
  nuevos) y los retos del gimnasio van en `js/gimnasio-icf-cn-<mundo>.js` (reemplazan por id a los viejos). **Hilo y
  ambiente** (como Matemáticas): cada lección recuerda una anterior (`conecta`) y prepara una posterior (`prepara`) con un paso
  que se mueve, en `js/explora-cn-<mundo>.js` (`xpCambia`, después de `explora-sim-icf-cn-2.js`), y tiene su fondo en el bloque
  `/* ── mundo cn-<mundo> … */` de `css/explora.css`; robot `tests/robot-hilo.js` (`__hilo.revisa()`, `__hilo.galeria()`). Lo dudoso de cada mundo está en la sección «Estado» de la spec.
- **Inglés del Preicfes como una app de idiomas** (pedido del 2026-12-05: «que las lecciones queden como» una app de idiomas
  conocida, solo de referencia de ritmo, nunca su marca ni su aspecto; spec `2026-12-05-ingles-idiomas`, pruebas
  `tests/en-idioma.test.js` con `EN=<mundo>` y `tests/idioma.test.js`): las 24 lecciones tienen **12 ejercicios cortos** (`piFormato`
  deja 12 cuando todos son `en-`), 2 de gimnasio y la A–D; reparto fijo (traducir, escuchar y armar, parejas, dibujos, huecos,
  diálogo, lectura y una frase en voz alta) y `palabras` de la lección, que vuelven en 3 ejercicios o más. Kit HTML
  `js/games/idioma-kit.js` (`EN`; juegos `en-arma`, `en-parejas`, `en-imagen`, `en-hueco`, `en-dialogo`, `en-lee`, `en-habla`; voz
  del navegador y micrófono, con «saltar»), dibujos de tarjeta `js/games/idioma-dibujos.js` (`ENI_NOMBRES`, `ENI`; solo clases de
  color `k1`…`kb`) y estilos `css/idioma.css`. Enunciados fijos por tipo («Traduce esta frase», «Escucha y arma lo que oíste»…).
  Evaluaciones: por lección una A–D sobre el texto del mundo y 2–3 ejercicios `en-` nuevos (sin parejas ni voz); gimnasio en
  `js/gimnasio-icf-en-<mundo>.js` (reemplaza por id los 22 retos viejos, pasos `en-` sobre una situación, datos que no repiten la lección).
- **Lectura Crítica del Preicfes: leer bien, leer rápido y cada lección con su forma** (pedido del 2026-12-03, hecho el 2026-12-05;
  spec `2026-12-05-lectura-creativa`, pruebas `tests/lc-kit.test.js` y `tests/lc-viva.test.js` con `LC=<mundo>`): cada una de las 27
  lecciones presenta su texto en una forma de la vida real que no se repite (`forma`: revista, periódico, chat, cómic, poema,
  debate…; tabla en la spec y `FORMAS` en la prueba) y usa 7 juegos `lc-` distintos, con **«Lee a tu ritmo»** (`lc-ritmo`: el texto
  avanza frase a frase a la velocidad que elige el estudiante y se pliega; nunca califica por tiempo). Kit `js/games/lc-kit.js`
  (`LC.doc(doc)` pinta las 27 formas; juegos `lc-ritmo`, `lc-vineta` con modos globo/orden/falta, `lc-evidencia`, `lc-puente`,
  `lc-titular`, `lc-balanza`, `lc-voces`, `lc-ordena`, `lc-detective`, `lc-tijera`, `lc-lupa`, `lc-esquema`; sin avisos en vivo),
  estilos `css/lectura-viva.css`, personas de los cómics con `DIB.persona` (`pc: 3` es canoso), muestras `tests/lc-muestras.js`,
  galería `tests/robot-lc.js`. Evaluación: una A–D por lección y dos `lc-`; gimnasio en `js/gimnasio-icf-lc-<mundo>.js`.
- **Sociales del Preicfes con mapas reales, líneas de tiempo y escenas** (pedido del 2026-12-03, hecho el 2026-12-06; spec
  `2026-12-06-sociales-mapas`, pruebas `tests/sc-viva.test.js` con `SC=<mundo>`, `tests/sc-mapa.test.js` y `tests/sc-kit.test.js`):
  mapas guardados en la app con datos libres (`tools/sc-geo.py` → `js/games/sc-geo.js` `SC_GEO`, generado: 33 departamentos reales,
  ríos, capitales, vecinos y 221 países en Equal Earth; relieve y altura en `brand/mapas/*.webp`, fuentes en `brand/mapas/FUENTES.md`).
  Kit de mapas `js/games/sc-mapa-kit.js` (`SCM.carta`, juegos `sc-ubica`, `sc-pinta`, `sc-ruta`, `sc-tematico`; estilos
  `css/sociales-mapas.css`) y kit `js/games/sc-kit.js` (**`SOC`**, no `SC`; juegos `sc-linea`, `sc-causa`, `sc-red`, `sc-poder`,
  `sc-puerta`, `sc-actores`, `sc-fuente`, `sc-mercado`, `sc-grafica`, `sc-urna`, `sc-camino`; iconos `SOC.ICONOS`; estilos
  `css/sociales.css`); muestras `tests/sc-mapa-muestras.js` y `tests/sc-muestras.js`, galerías `tests/robot-sc-mapa.js` y
  `tests/robot-sc.js`. Paso de Explora **`territorio`** (`js/explora-territorio.js`, `terrHaz`): un mapa real por momentos (encender,
  acercar, rutas, marcas) y, con `meta`, «Tu turno» de tocar el mapa; las explicaciones de historia y mapas lo usan. Cada lección: 7
  juegos `sc-` distintos; evaluación con una A–D y dos `sc-` por lección más las A–D viejas de `js/courses/preicfes-sc-repaso.js`;
  gimnasio en `js/gimnasio-icf-sc-<mundo>.js`. En el navegador, para probar, quitar `#landing` del todo (ocultarlo deja `#overlay`
  inerte por `tapa.js`).
- **Las lecciones no tienen aspecto de chat** (pedido del 2026-12-26: «que sigan la interactividad que tuvo la app en lecciones
  pasadas», no una conversación). La explicación de todas es **Explora** (`js/explora.js`): escena grande que se manipula, una frase,
  «Tu turno». La clase con tutor y la voz del navegador **ya no van en la app** (fuera de `index.html`, los
  paquetes y `sw.js`; prueba en `tests/tutor.test.js`; sus escenas 3D volvieron como pasos de Explora, punto siguiente); los archivos
  `js/tutor*.js`, `js/habla.js` y `css/tutor.css`
  siguen en el repositorio, sin uso. No proponer burbujas, «Sigue» de conversación ni un tutor que escribe. Una lección nueva **no**
  lleva guion. Lo que sigue en este punto es historia.
- **Preicfes inmersivo: laboratorios y escenas en 3D** (pedido del 2026-12-27: «muy inmersivas e interactivas, con gráficas tanto en
  2D como en 3D […] que el estudiante realmente aprenda»; spec `2026-12-27-icfes-inmersivo`, pruebas `tests/inmersa.test.js`, robot
  `tests/robot-inmersa.js`: `__inm.todos({ ancho: 320 })`, `__inm.maquetas('icf-')`, `__inm.hoja()`; estilos `css/inmersa.css`). Dos
  tipos de paso de Explora, nunca un chat: **`inmersa`** (`js/explora-inmersa.js`, kit `INM`: escena 3D + gráfica 2D + mandos unidos al
  mismo valor; se predice, se busca una meta y se explica por qué; `INM.mundos[n]` con `calc` pura, `inmHaz` e `inmSuma(id, { 'Capítulo':
  [pasos] })`; 14 mundos en `js/explora-inmersa-cn.js` y `-ma.js`, este también con el relieve de Colombia) y **`maqueta`**
  (`js/explora-maqueta.js`): **las 589 escenas de `js/tres-icf-*.js` y el escenario `TRES` volvieron a la app** como pasos normales,
  después de la explicación con la que hacen pareja; `xpMaquetas(id)` las mete al abrir, solo si hay 3D. El número de un acto cuenta los
  pasos **sin** los `inmersa`. Sin WebGL o con «reducir movimiento», el laboratorio queda en 2D y las maquetas no salen. Regla: 3D donde el
  espacio es la idea; lo que es un dibujo, en plano. Una escena 3D nueva se añade a `escena3d` de `tools/empaquetar.js` si su archivo no
  sigue esos nombres. **Todas las lecciones de Ciencias
  (44) tienen laboratorio** (pedido del mismo día: «aplica esta estructura inmersiva para todas las clases, comienza con las de
  ciencias»; 35 nuevos en `js/explora-inmersa-cn2.js` a `-cn5.js`; `-cn2.js` va primero porque trae `INM.util`); la prueba lo exige
  a toda lección de Ciencias. Siguen Matemáticas y Sociales del Preicfes y luego los demás cursos.
- **La célula viva: una célula en 3D que se abre, se toca y se arma** (pedido del 2026-12-30, spec `2026-12-30-celula-viva`, pruebas
  `tests/celula-viva.test.js`, robot `tests/robot-celula.js`: `await __cel.abre(paso, momento)` y `await __cel.todos()`): la lección
  `icf-cn-organelos-1` se cuenta con el molde de Aritmética (`xpNarra`) en `js/explora-icf-cn-organelos-viva.js`. Paso y escena **`celula`**
  (`js/explora-celula.js`: `CEL` reglas puras y dibujo 2D, `celMira` explica, `celHaz` se manipula; `js/explora-celula-3d.js`: `CELULA3`):
  la misma escena en 3D o en 2D con un botón, y nada se califica hasta «Comprobar». Tipos de `celHaz`: `misiones` (tocar la parte),
  `mandos` con pregunta `q` y `falta`, `arma` (taller de piezas) y `esc: 'membrana'`. Sirve para otras lecciones de células cambiando `v`. Sus pasos traen su propio
  «Comprobar» (sin `revisa`).
- **Molde único de lección** (pedido del 2026-12-26: «no hay una consistencia en la app», clases «muy interactivas»; spec
  `2026-12-26-molde-unico`, pruebas `tests/molde.test.js`, robot `tests/robot-molde.js`: `__molde.revisa()`, `__molde.galeria(id)` y
  `await __moldeJuega(id)`, que recorre la lección arrastrando y fallando una vez a propósito). Toda lección nueva o rehecha sigue el
  mismo orden, sobre Explora, y **desde el 2026-12-27 es una historia** (pedido: «primero la explicación de los conceptos y su conexión
  con la realidad», «narradas mediante historia», «que usen los conceptos de otras clases»; spec `2026-12-27-clases-narradas`):
  **La historia** (real, con una pregunta abierta) → **recuerda** (un paso que usa otra lección, `xpLazo(id, paso)`, «Lo viste en…») →
  3 o 4 **ideas**, cada una explicación corta dentro de la historia (`simMira`), «predice y mueve» (`simHaz` con `predice`) y uno o dos
  ejercicios → **Dónde aparece** (tres lugares reales o más, `hisVueltas`) → **El error común** → **Un problema real** y el final de la
  historia → juego en movimiento y zona de examen. Nunca dos explicaciones seguidas; tres enlaces o más a lecciones anteriores; datos
  comprobados. Dibujos con el kit `HIS` (`js/explora-historia.js`). Se arma con `xpMolde(id, { historia, recuerda, ideas, aparece, error,
  problema, final, cierre })`
  (`js/explora-molde.js`) y `MOLDE.ejercicios(id, ex)` (`js/courses/algebra-molde.js`); los juegos son `XG.tacto`, `XG.ensayo` o
  `XG.suelta` y dan `errores`: con el molde, el primer fallo siempre enseña y deja reintentar (`activoEn`), y la escena nunca dibuja
  la respuesta buena. **Modelo: Sucesiones y Series de Álgebra** (`alg-14` a `alg-15`; `js/explora-alg-series.js`,
  `js/games/series-molde.js`). **Todo Aritmética está hecho** (12 mundos, 51 lecciones;
  pedido del 2026-12-27, spec `2026-12-27-aritmetica-narrada` con la guía, las historias y el respaldo de los datos; pruebas
  `tests/aritmetica-narrada.test.js` con `ARI=<mundo>`): se arma con `xpNarra(id, { historia, recuerda, ideas, … })`
  (`js/explora-molde.js`), que conserva los ocho ejercicios de siempre repartidos tras la idea que los enseña (sin zona de examen), en
  `js/explora-ari-<mundo>.js`. **Fotos de una lección entera**: `node tools/foto-leccion.js <id> [--claro] [--ancho 375] [--alto 760]
  [--pasos 0-5] [--sale carpeta]` abre un Chrome propio, deja hojas con cada momento y lista lo que se pisa, se sale o no cabe. El estado
  inicial de un paso con `predice` no puede mostrar la respuesta. Faltan los demás cursos; se pasan por mundos.
- **Aritmética: mover primero, responder después y siempre «Comprobar»** (pedido del 2026-12-30: «no quiero que al mover y dar con la
  respuesta califique automáticamente»; spec `2026-12-30-aritmetica-mover-y-comprobar`, pruebas `tests/ari-comprobar.test.js` con
  `ARI=<mundo>`, robot `tests/robot-comprobar.js`: `await __comp.todo()`). `xpNarra` marca los pasos con `revisa` (la escena viva arriba,
  la pregunta debajo, nada se cumple hasta «Comprobar»; al fallar, «Todavía no» con `ayuda` o `no[k]`, y desde el segundo fallo «Ver cómo
  era») y las explicaciones con `recorre` (un deslizador adelanta y devuelve la animación). Los avisos van en
  `js/explora-ari-avisos-<mundo>.js` con `xpAvisa`; lección nueva = sus avisos (`node tools/ari-avisos.js <mundo>` lista los pasos). Las
  preguntas van en presente, no en futuro. Los juegos de lanzar salen con «Probar», no al soltar (`GAMES[n].aparte`, lo pone `ariGuia`).
  Los demás cursos siguen con predicción y meta automática hasta que el usuario lo pida.
- **Gimnasio de Aritmética por niveles** (pedido del 2026-12-28: «que sean adecuados según el nivel»; spec y guía
  `2026-12-28-gimnasio-aritmetica`, pruebas `tests/gimnasio-aritmetica.test.js` con `ARI=<mundo>`): Calentamiento = dos ejercicios
  nuevos y fáciles por lección (`ARI.calienta(id, [ex, ex])` al final de `js/courses/aritmetica-<mundo>.js`, campo `lesson.gym`);
  Fuerza = 3 pasos y el entrenador guía; Élite = 4 pasos, con ideas de mundos anteriores (`usa`), un dato que sobra y el entrenador
  solo pregunta (ni el enunciado ni la estrategia pueden contestarle). Retos con `ariReto` (`js/gimnasio-ari-base.js`) en
  `js/gimnasio-ari-<mundo>.js`, datos puros; se abren con todas las lecciones de `after` hechas. El problema trae todos los datos para
  responderlo. Al fallar sale el aviso del juego y luego la ayuda. Ver un mundo: `node tools/gimnasio-ari.js <mundo> [--juegos]`;
  robots `__ari.gym(true)` (dibujo) y `tests/robot-gimnasio-ari.js`
  (`await __gimAri.todos()`: juega los 51 retos arrastrando y fallando una vez).
- **(Retirada el 2026-12-26) Clase con tutor: enfoque socrático y guiado** (pedido del 2026-12-09, con el texto «clase interactiva con tutor» y un ejemplo
  `tutor.html` del usuario; spec `2026-12-09-clase-con-tutor`, pruebas `tests/tutor.test.js`, robot `tests/robot-tutor.js`:
  `await __tutor.run(id, { falla: true, nivel, ancho, alto, deja, para })`). La explicación de una lección pasa a ser una
  **conversación**: figura fija arriba (las mismas escenas `XPD` de Explora) y abajo un tutor que escribe, **pregunta antes de
  explicar**, deja comprobar en la figura y solo entonces nombra la idea; se detiene solo cuando el estudiante hace algo. Motor
  `js/tutor.js` (`tutorPlayer`, que `makePlayer` prueba antes que Explora; reutiliza `XP`, `XP_MEM`, `xpTramo`), estilos
  `css/tutor.css` (clases `.tu-*` bajo `.explora.tutor`; **ojo: Tutorías también usa `.tu-*`**, no repetir sus nombres) y un guion
  por lección `js/tutor-<lección>.js`: `TUTOR[id] = { saludo, pasos: { índice: { antes, despues } }, salta: { repaso: [...] }, final, nota }`
  con actos `{ di }`, `{ elige, opciones: [{ t, ok } | { t, pista }], bien }` y `{ vamos: índice }`; `solo: 'cero'` = solo para quien
  empieza. Reglas que la prueba exige a todo guion (`tutorRevisa`): pregunta antes de cada `muestra`, una sola correcta, **pista
  propia por cada error y que no delate**, pregunta final que conecta todo (va antes del cierre), sin emojis. Nombre y nivel se
  preguntan una vez (`S.tutorNombre`, `S.tutorNivel`); se vuelve a lo de antes con «Ver la explicación clásica» o Ajustes →
  «Clase con tutor» (`S.tutor`). Sin voz ni preguntas libres con IA (el tutor de IA sigue quitado). Va en los paquetes diferidos
  (`esDiferido` en `tools/empaquetar.js`). **Todo el Preicfes tiene clase con tutor** (190 guiones, pedido del 2026-12-09; la prueba exige guion
  en cada lección `icf-` nueva: su `js/tutor-<lección>.js` y su `<script>` antes de `player.js`; `node tools/tutor-leccion.js <id>` muestra
  los pasos y `--revisa` aplica las reglas; robot `__tutor.todas('icf-')`). **Ritmo**: cada momento de una explicación espera «Sigue» y el
  tutor escribe a 70 ms por palabra con tiempo de lectura (`tutorLectura`); el usuario dijo que iba muy rápido. **Segunda entrega, mismo día** (ideas de un
  proyecto de referencia que pasó el usuario; no se copió código): pistas que crecen en cada «Tu turno» (`pistas: [...]` en el paso,
  botón «Dame una pista»), diario de errores (`S.tutorErr`: lo fallado vuelve como calentamiento en la parte siguiente,
  `tutorRepaso`), cada `{ vamos }` lleva `otra` (otra comparación; la prueba lo exige), rachas de tres a la primera y el robot
  cambia de gesto.
  **Clase en 3D y narrada** (pedido del 2026-12-09, spec `2026-12-09-clase-3d-narrada`, pruebas `tests/tres.test.js`, robot
  `tests/robot-tres.js`: `await __tres.todas('icf-')` recorre todos los actos con three.js de verdad, `__tres.maqueta(id, k)` y
  `__tres.lamina(id, k)` muestran uno):
  - **Pantalla.** La figura ocupa el 60 % de alto en el celular (64 % en computador) y el chat va abajo.
  - **Narración.** Las letras aparecen como narradas (`.tu-l`, `TU_LETRA`).
  - **Voz.** Es la del navegador (`TUVOZ`: speechSynthesis, prefiere es-CO; botón `.tu-voz`, `S.tutorVoz`). Dice cada frase
    sincronizada con las letras. El texto hablado sale de `js/habla.js` (`zukaHablar`; `tools/explora-habla.js` solo lo
    reexporta). Si el navegador no deja hablar, la clase sigue escrita.
  - **three.js** está permitido en la app, solo para la clase con tutor. `js/vendor/three.min.js` es r187 con
    RoundedBoxGeometry y SVGLoader; lo genera `sh tools/three/construir.sh` desde `Documents/estudio_3d`. Se baja al abrir la
    clase, nunca al arrancar.
  - **Kit `TRES`** (`js/tres.js`). Piezas con la gama por nombre: `a b c d n`, `gris`, `blanco`, `oro`.
    - Gira con el dedo y encuadra solo: se aleja hasta que cabe lo visible y las etiquetas.
    - Las etiquetas HTML no se enciman.
    - Mandos con deslizador accesible (`T.arrastra`). Toques con botón de teclado (`T.toca`, `.tres-tecla`).
  - **Lámina 3D.** `TRES.lamina` convierte cada dibujo SVG de una explicación en una lámina 3D que se arma pieza por pieza.
  - **Maqueta por mundo** (`js/tres-<mundo>.js`, **las 66 del Preicfes**). Se declara así:
    `TRES.escenas['<mundo>'] = { titulo, camara, monta(T), actos: { '<lección>': { k: { invita, pon, meta: { cumple, bien, resuelve } } } } }`.
    - Antes del paso k, el tutor invita a manipular. Con meta, la clase espera a que se logre; tras 25 s ofrece «Prefiero seguir».
    - Lo que `pon` añade se quita solo al terminar el acto (`T.alcance`).
    - Mundo nuevo del Preicfes = su maqueta (la prueba lo exige), registrada en `index.html` entre `tres.js` y `explora-maqueta.js`.
    - El reparto en paquetes lo hace `tools/empaquetar.js` por el nombre del archivo.
  - **Sin WebGL**, con «reducir movimiento» o con `TRES.apagado`, todo sigue en 2D.
  - **2D o 3D** (pedido del 2026-12-09: «hay lecciones que quedan mejor en 2D, sobre todo las de matemáticas»): la lámina 3D
    está apagada (`TRES.laminaEn`, lista `TRES.laminas` vacía) y cada acto de maqueta tiene su vista, `TRES.vistaDe(lección,
    paso)`: `'3d'` solo donde el espacio es la idea; `'frente'`, `'arriba'` o `'plano'` (elige sola) para lo que es un dibujo
    (vista casi sin perspectiva, sin girar ni sombras, con los mismos toques y arrastres). Tablas `vistaMundo` (todo
    Matemáticas en plano) y `vistas` (excepciones por acto) al final de `js/tres.js`. Acto nuevo que sea un dibujo = su vista
    ahí; se revisa con `__tres.galeria(prefijo, { vistas: ['plano'] })` y `__tres.hoja(n)`.
- **Cada ejercicio con pista** (`hint`) que oriente sin dar la respuesta.
- **Entender, no mecanizar:** los juegos no deben exigir cálculos rápidos ni reflejos. Nada de responder antes de que
  algo llegue o se acabe; si algo avanza solo, se detiene y espera. El juego dibuja la idea del video (barras, áreas,
  vueltas) y el estudiante compara, construye o ajusta; las cuentas las hace y las muestra el juego. Spec
  `2026-11-14-juegos-conceptuales-valle`.
- Videos: explicar con **intuición primero y fórmula después**, ejemplos resueltos con detalle,
  **sin ejercicios ni preguntas al espectador**, sin voz ni subtítulos quemados. Los ejemplos del video
  **no se repiten** en los ejercicios. Narración de videos y clips según `docs/storytelling-videos.md` (personaje con
  un deseo y un problema, frase que atrape, una sorpresa anunciada, cerrar el círculo; sacada de los libros de storytelling
  que pasó el usuario).
- Todo lo visual debe verse bien en **tema claro y oscuro** y en celular (300–380 px de ancho).
- Proceso: diseñar → pruebas primero (TDD) → implementar → probar en el navegador → revisión fresca con un
  subagente (modelo opus) → corregir lo crítico/importante con prueba → subir. Diseños en
  `docs/superpowers/specs/`.

## Estructura

| Ruta | Qué hay |
|---|---|
| `index.html`, `css/styles.css` | página única; variables de tema en `:root` y `:root[data-theme="light"]`. **Interfaz «red»** (spec `2026-11-27-interfaz-red`, pruebas `tests/interfaz-red.test.js`): negro azulado `#07080f`, acento hielo `--brand: #6fd3ff` (tinta encima: `--on-brand`, nunca blanco fijo), bordes de 1 px, **sin sombras duras** (`0 Npx 0 color`), sin peso 800, títulos en Jost (`--display`); el brillo es `color-mix(in srgb, <color> var(--halo), transparent)` y solo va en lo que toca ahora (botón principal, nodo actual, opción elegida). El camino es una red: nodo = aro fino, hecho = encendido, cerrado = apagado, aristas finas. `.btn` toma su tinta de `--c-on` y lleva un degradado suave de su propio color |
| `tools/marca.js`, `js/marca.js`, `brand/`, `icons/` | **marca (desde el 2026-11-24, spec `2026-11-24-logo-nuevo`): cerebro de un trazo con dos destellos y ZUKA**, monocromo, blanco sobre `#060d1a` o al revés. `node tools/marca.js [--png]` guarda los contornos y genera `js/marca.js` (`brainSVG()`, `brainTile(cls)`, `logoHTML()`; toman el color del texto), `brand/*`, los iconos (sin la palabra). **Ya no hay animación de entrada** (el usuario pidió quitarla el 2026-11-24: la app debe abrir de inmediato; la portada `#boot` va vacía y solo cubre mientras la app se arma; no volver a ponerla). No editar `js/marca.js` a mano. `zukaWord()` es `logoHTML()`. El personaje (`js/mascota.js`) sigue solo dentro de la app |
| `js/art.js` | iconos de los cursos (`COURSE_ART`, 64×64): se dibujan con la paleta base `ART_C` y se pintan con la del curso, `ART_PAL[id]` (cuatro tonos de su color y un acento que combina). Curso nuevo = su figura y su paleta (lo exige `tests/figuras.test.js`) |
| `js/app.js` | estado `S`, pestañas, ruta de lecciones, `startLesson` (cola de videos y ejercicios, retroalimentación), tema (`applyTheme`) |
| `js/content.js` | ayudantes `sc, mc, num, ord, sld, play`, `clipsOf`, `buildQueue`, `BUNNY_CDN` |
| `js/exercises.js` | tipos de ejercicio (`mc`, `input`, `order`, `slider`, `play`), `renderExercise`, `hintBlock` (botón «Ver pista») |
| `js/courses/algebra.js`, `trig.js`, `calculo.js`, `js/data.js` | cursos: Álgebra (unidad 0 «Conjuntos» desde cero: lecciones `alg-0a`, `alg-0b`, `alg-0c`, sin números ni desigualdades, spec `2026-11-11-conjuntos-desde-cero`, luego «Sistemas numéricos y axiomas», el mundo «Razones, proporciones y porcentajes» (`alg-12`, `alg-12e`, `alg-12f`, `alg-13`, `alg-13c`, `alg-13d`; spec `2026-11-11-razones-desde-cero`) y el resto en el orden del cronograma 2026-2 de Álgebra y Trigonometría; el interés `alg-13b` va tras la función exponencial `alg-71`), Trigonometría (3), Cálculo Diferencial (5, cronograma 2026-2 de Cálculo; sus unidades 1–2 son lecciones `alg-*` movidas desde Álgebra, ids sin cambiar para no perder progreso); Física, etc. en `data.js`. Spec `2026-11-07-cronograma-algebra-calculo-design.md` |
| `js/curso-aritmetica.js` | curso **Aritmética** (id `aritmetica`, coral; spec `2026-12-01-curso-aritmetica`, pruebas `tests/aritmetica.test.js`): los mundos `conjuntos`, `numeros`, `razones` y `potencias` (19 lecciones, ids `alg-*` sin cambiar) salieron de Álgebra, que queda con progresiones en adelante (24). Se siguen escribiendo en los archivos de Álgebra (`COURSE_ALGEBRA` los tiene todos) y este archivo, que va **después de `alg-practica-3.js`**, los reparte; los dos cursos comparten el paquete de datos (`DATOS_COMPARTIDOS`). **Álgebra incluye Aritmética** (`INCLUIDOS` en `js/acceso.js` y `privado.puede`): sin producto propio, se compra con Álgebra. Donde abajo se diga que esas unidades son de Álgebra, hoy son de Aritmética. Migración `20261201000001_curso_aritmetica.sql`: **aplicada el 2026-12-01** en Supabase (con permiso del usuario); el SQL de `tools/sync-lecciones.js` se niega a correr en una base sin ella |
| `js/courses/aritmetica-base.js`, `aritmetica-<mundo>.js`, `js/games/ari-escena-<mundo>.js` | **mundos propios de Aritmética** (pedido del 2026-12-01; spec y **guía para escribir un mundo** `2026-12-01-aritmetica-mundos`, pruebas `tests/aritmetica-mundos.test.js` con `ARI=<mundo>`, robot `tests/robot-aritmetica.js`): operar, divisibilidad, signos, fracciones, decimales, logaritmos y medidas (28 lecciones). Cada lección: explicación desde cero en `js/explora-ari-<mundo>.js` con los ejercicios intercalados (`xpRuta`), ocho ejercicios con escena distintos (el último en movimiento) y, por mundo, evaluación y gimnasio (`js/gimnasio-ari-<mundo>.js`, dos retos de Fuerza y dos de Élite). Un juego nuevo anota su guía con `ariGuia` (`js/games/ari-kit.js`). Referencia de temas: libro de Arcila y Gómez (contenido original; la app no lo nombra). Sin videos, resúmenes ni voz **Revisión completa del 2026-12-03** (spec `2026-12-03-aritmetica-revision`, pruebas `tests/aritmetica-revision.test.js`): 12 mundos y 51 lecciones; los cuatro mundos heredados (`conjuntos`, `numeros`, `razones`, `potencias`) se rehicieron al mismo estándar con `ARI.rehace` en `js/courses/aritmetica-<mundo>.js` (conservan ids, títulos, videos y el id de la evaluación; `ARI_REHECHOS`; explicaciones en `js/explora-ari-<mundo>.js`, que van después de las de Álgebra; juegos `cj-`, `rr-`, `rz-`, `pt-`), Sistemas numéricos mira el sistema completo sin repetir Signos ni Fracciones, y el mundo nuevo `ari-problemas` («Problemas del Día a Día»: promedio, repartos, interés simple, varios pasos; juegos `pb-`; migración `20261204000001_aritmetica_problemas.sql`). Los ejercicios de `alg-practica.js` de esas 19 lecciones ya no se ven |
| `js/courses/preuda-razonamiento.js`, `preuda-lectura.js`, `preuda.js` | curso **Preuniversitario UdeA** (id `preuda`, color lima, spec `2026-11-18-curso-preuda`, pruebas `tests/preuda.test.js`; el usuario lo pidió como «preUDA» pero se llama Preuniversitario UdeA). Sale del temario `Contenidos_Preuniversitario_UdeA_Zuka.pdf`: dos componentes (`blocks`: Razonamiento lógico, 16 mundos y 57 lecciones; Comprensión lectora, 12 mundos y 33 lecciones), un mundo por tema en orden de prioridad, ids `pu-…`. Cada unidad lleva `block`. **Al entrar al curso se elige primero el componente** (`renderComponents`, tarjetas `.comp-card`); al tocar uno se ven solo sus mundos, numerados desde 1 (`openBlock`, `worldNo`), con «Componentes» para volver. «Sigue aquí» se queda en el componente y la primera lección de cada uno se abre sola y es gratis (`blockStart`, `catalogo`). Ejercicios con juegos genéricos (`escala-solucion`, `arma-la-cuenta`, `ordena-terminos`, `encuesta-venn`) y, en lectura, el juego nuevo **`subraya-texto`** (HTML: se tocan los trozos del texto que responden; `text` en trozos con «|»). Textos de lectura originales. **Lección `pu-cm-1` completa** (spec `2026-11-18-preuda-enteros`, pruebas `tests/preuda-enteros.test.js`): juegos `globo-lastre` (globos +1 y sacos −1; soltar sacos sube), `voltea-flecha` (deslizador que repite y refleja la flecha) y `capas-operacion` (arrastrar un número sobre su vecino para operarlos por capas), y video `video/preuda-cosmos` película `enteros` (`sh video/preuda-cosmos/build.sh`; HUD propio con franja lima y **sin reloj ni barra abajo**, pedido del usuario; entregado en `Downloads/Zuka_Preuniversitario`, espera ID de Bunny). **Modelo para las demás lecciones del curso.** Nace en **borrador** (fila en `supabase/migrations/20261118000001_curso_preuda.sql`, sin publicar) hasta la revisión docente; faltan videos y juegos propios por mundo |
| `js/courses/preicfes-base.js`, `preicfes-temario.js`, `preicfes-<área>-<mundo>.js`, `preicfes.js` | curso **Preicfes Saber 11** (id `preicfes`, fucsia; specs `2026-11-20-curso-preicfes` y **`2026-11-25-preicfes-estructura`**, pruebas `tests/preicfes.test.js`). Cinco componentes (`PI_BLOCKS`); el temario completo (51 mundos, sacado de los marcos del Icfes) está en `PI_TEMARIO` y lo que falta sale en el mapa como «En preparación» (`COURSE_PREICFES.soon`, `soonHTML`). Cada lección: explicación interactiva en `js/explora-icf-<área>.js`, ocho ejercicios dibujados con los juegos del Preuniversitario (`ICF.x`, `F`, `T`, `P`, `S`) y, en Matemáticas y Ciencias, la zona de examen (`sol`, `err`, `opc`); gimnasio en `js/gimnasio-icf.js` (Fuerza y Élite por mundo); evaluación con `preg` sobre otro texto. Mundo nuevo = archivo que hace `PI_MUNDOS.push(ICF.mundo(…))` con el título y las lecciones del temario, lámina en `worlds.js` y etiqueta en `index.html`. **Explicaciones paso a paso** (spec `2026-11-28-preicfes-paso-a-paso`, pruebas `tests/preicfes-pasos.test.js`): cada lección empieza «Desde cero», recuerda una lección anterior (`conecta`), sube a «Más difícil» y cierra con «Así lo pregunta el examen» (A–D con sus trampas); se escriben con `xpAmplia` en `js/explora-icf-<área>[-N]-pasos.js`, justo después de su original; ilustraciones realistas con `XLAB` (`js/explora-lab.js`) (el usuario las prefiere a las fotos reales, que se probaron y se quitaron el 2026-11-28). Hechos: los siete primeros mundos de Inglés (completo), los ocho de Lectura (completo) y los diez de Sociales (completo) y los trece de Matemáticas y los trece de Ciencias: **los 51 mundos del temario están hechos**. Borrador hasta la revisión docente. **Todo original** (el Icfes prohíbe reproducir o transformar sus preguntas con fines de lucro) y nunca decir de qué examen o año sale un problema |
| `js/games/discontinuo-kit.js`, `css/discontinuo.css` | **textos discontinuos dibujados** (spec `2026-11-30-discontinuos-dibujados`, pruebas `tests/discontinuo.test.js`, galería `tests/robot-discontinuo.js`: `__dis.galeria(tema, ancho)`, `__dis.explora(…)`, `__dis.todos(id)`). Infografía, cómic, cartel, tabla, carta, mapa o foto **nunca se describen en prosa**: `doc.piezas` (una por párrafo, `{ t, f: letreros, alt }`; `paras` = letreros), `luz` con `#marca` enciende una parte dibujada y la escena `hoja` acepta `piezas` y `figura`. Hecho el mundo `icf-lc-discontinuo`; faltan los discontinuos de los simulacros y de otros mundos |
| `js/courses/euclidiana-base.js`, `euclidiana-<mundo>.js`, `euclidiana.js` | curso **Geometría Euclidiana** (id `euc`, turquesa `#2dd4bf`, después de `geo`, borrador; spec `2026-11-26-curso-euclidiana`, guía para escribir un mundo `2026-11-26-curso-euclidiana-guia-mundos`, pruebas `tests/euclidiana.test.js`, galería `tests/robot-euclidiana.js`: `__euc(mundo, tema)`). Sigue el libro de Londoño (Ude@, `Documents/Biblioteca/Matemáticas/euclideana`): 8 mundos (uno por capítulo, `EUC_TEMARIO`) y 26 lecciones, cada una con Explora (`js/explora-euc-<n>.js`), 7 u 8 ejercicios con escena distintos y la zona de examen; evaluación con 3 por lección. Juegos propios en `js/games/euc-escena-<n>.js` (≈150, sobre `XG.figura`, `rotula`, `tiros`, `marca`); su guía va por nombre en `GUIDE_EUC` de `js/guia.js` (un juego nuevo del curso se añade ahí). Catálogo de los juegos de geometría reutilizables: `docs/superpowers/specs/catalogo-juegos-geometria.md`. Pitágoras se usa como saber previo antes del mundo 6. Faltan videos, resúmenes, gimnasio y voz |
| `js/courses/geometria.js`, `vectorial-base.js`, `vectorial-geo-N.js`, `vectorial.js` | curso **Geometría Vectorial y Analítica** (id `geo`, azul, borrador; spec `2026-11-27-curso-geometria-vectorial`, guía para rehacer una lección `2026-11-27-geometria-vectorial-guia-lecciones`, pruebas `tests/geometria-vectorial.test.js`). Seis mundos y 23 lecciones `geo-1`…`geo-23` en el orden del cronograma 2020-1 (`GVA_TEMARIO`); `geometria.js` guarda unidades y escenas de respaldo, y cada lección rehecha va en `vectorial-geo-N.js` (`GVA.leccion(id, guion, ex, items)`), que `vectorial.js` (después de `data.js`) pone en el curso y, con el mundo completo, arma su evaluación `exam-geo-<mundo>`. Rehecha = Explora (`js/explora-gva-N.js`), 8 juegos con escena **sin repetir ninguno en el curso** (`js/games/gva-escena-N.js`, guía en `GUIDE_GVA` de `js/guia.js`, que rehace `node tools/guia-gva.js`), el último con `XG.tiros`, y la zona de examen. **Los seis mundos están rehechos**, con evaluación, gimnasio (`js/gimnasio-gva-<mundo>.js`, dos retos de Fuerza y dos de Élite) y **simulacros de los cuatro parciales y los cuatro quices** del cronograma (`GVA_CORTES`, `GVA.prueba`, `js/courses/vectorial-pruebas-<corte>.js`; sección «Parciales y quices» de la pantalla del curso, con `startExam`). Los juegos viejos de p5 del curso ya no van en la app. Faltan videos, resúmenes y voz |
| `js/courses/integral-base.js`, `integral-int-N.js`, `integral.js` | curso **Cálculo Integral** (id `int`, `#00b386`, Semestre 2, borrador; spec `2026-12-07-curso-calculo-integral`, guía para escribir una lección `2026-12-07-calculo-integral-guia-lecciones`, pruebas `tests/calculo-integral.test.js`). Sale de las notas de clase del curso y del texto de elementos de cálculo integral (la app no los nombra): 10 mundos y 39 lecciones `int-1`…`int-39` (`INT_TEMARIO`). Mismo molde que Geometría Vectorial: una lección por archivo con `INT.leccion(id, guion, ex, items)`, Explora en `js/explora-int-N.js`, 7 juegos con escena sin repetir en el curso en `js/games/int-escena-N.js` (último `XG.tiros`) y la zona de examen; kit de plano y áreas `INTK` (`js/games/int-kit.js`, también lo cargan las pruebas de Explora). `integral.js` pone el curso en `COURSES` (no está en `data.js`) y un mundo entra al mapa solo cuando **todas** sus lecciones están escritas, con su evaluación `exam-int-<mundo>`; los demás salen «En preparación». Guías: `node tools/guia-int.js` (`GUIDE_INT`). **Los 10 mundos están hechos** (39 lecciones, unos 270 juegos, cada mundo con su lámina y su evaluación); `tests/load.js` y `tools/explora-frases.js` cargan `INTK` antes de las explicaciones `explora-int-*`; faltan gimnasio, simulacros de parciales, videos y voz |
| `js/courses/lineal-base.js`, `lineal-lin-N.js`, `lineal.js`, `js/games/lin-kit.js` | curso **Álgebra Lineal** (id `lin`, `#5aa0ff`, Semestre 2, borrador; spec `2026-12-07-curso-algebra-lineal`, guía para escribir una lección `2026-12-07-algebra-lineal-guia-lecciones`, pruebas `tests/algebra-lineal.test.js` con `LIN=<mundo>`). Sale de tres textos universitarios, notas de clase, talleres y exámenes de un curso de Álgebra Lineal (la app no los nombra; todo enunciado es propio): 10 mundos y 37 lecciones `lin-1`…`lin-37` (`LIN_TEMARIO`), **todos hechos**: vectores, sistemas, matrices, determinantes, espacios, bases, transformaciones (mundo `lineal`), valores propios, ortogonalidad y diagonalización ortogonal. Mismo molde que Geometría Vectorial: `LIN.leccion(id, guion, ex, items)`, Explora en `js/explora-lin-N.js`, 7 juegos con escena por lección (≈260, ninguno repetido en el curso; prefijo por mundo en `LIN_PREFIJO`: `lv- ls- lm- ld- le- lb- lt- lp- lw- lq-`) en `js/games/lin-escena-N.js`, último `XG.tiros`, y la zona de examen; evaluación `exam-lin-<mundo>` con tres preguntas por lección; gimnasio `js/gimnasio-lin-1..10.js`; simulacros de tres cortes (parcial de 110 min y quiz) en `js/courses/lineal-pruebas-N.js`, guardados en `COURSE_LIN.pruebas`/`cortes` y mostrados por `js/lin-pruebas.js` (`cursoPruebasHTML`). Kit `LK` (`js/games/lin-kit.js`): cuentas exactas con fracciones (`det`, `inv`, `rref`, `nulo`, `gs`…) y dibujo (matriz con corchetes, flechas con punta llena, rejilla deformada `malla`, 3D `p3`); las explicaciones llevan copias locales porque las pruebas de Explora no cargan el kit. `lineal.js` pone el curso al final de `COURSES` (no está en `data.js`). Guías: `node tools/guia-lin.js` (lee el armazón de cada juego cargándolo). Faltan videos, resúmenes y voz |
| `js/tienda.js`, `js/lector.js` | **libros**: 1–4 del Preuniversitario y 5–9 del Preicfes (`libros.curso`). **Vienen con el curso** (spec `2026-11-30-libros-con-el-curso`): un pago propio y vigente los abre (`librosDeCurso`, `privado.libro_del_curso`); la prueba y el contrato de una institución no. Migración aplicada en Supabase el 2026-11-30. Los PDF se suben en el panel, Tienda → Libros, y ahí se publican (los nueve ya están publicados). Cada componente muestra los suyos arriba de sus mundos (`libros` en `blocks`, `libroBloqueHTML`): uno en el Preicfes, dos en el Preuniversitario, y también al pie de su tarjeta en «Elige un componente» (con sus mundos tocables, `compMundosHTML`); el curso ya no tiene estante ni «Ver el paquete» |
| `js/worlds.js` | mundos del mapa (`WORLDS`): nombre de capítulo y lámina técnica SVG 160×80 (estilo neón desde el 2026-11-27: el mismo degradado negro azulado para todos, **sin cuadrícula ni color propio del mundo**, diagrama a línea fina que brilla; sus cuatro colores son variables `--plate-bg0/bg1/ink/ac` que `css/styles.css` llena en `.world-art` y `.wnode-art`: el acento es **el color del curso** (`--c`) y en tema claro la lámina pasa a papel claro con tinta oscura; idea en el centro x 44–116 porque el mapa la recorta en círculo). Spec `2026-11-24-mundos-sobrios`, pruebas `tests/mundos-sobrios.test.js`. Los nombres viejos (Pradera de Venn, Valle de los Números, Mercado de las Razones, Torres de Potencias, Escalera de Sigma, Taller de los Bloques, Fuente de la Parábola, Cordillera Cúbica, Río de las Asíntotas, Selva Exponencial, Mar de las Ondas, Faro de los Ángulos, Galaxia Polar) siguen en specs, pruebas y videos: son los mundos que hoy se llaman Teoría de Conjuntos, La Recta Real, Escalas y Proporciones, Exponentes y Radicales, Sucesiones y Series, Álgebra de Polinomios, Parábolas y Complejos, Raíces de Polinomios, Fracciones Algebraicas, Crecimiento Exponencial, Funciones Periódicas, Identidades y Triángulos y El Plano Complejo. Al nombrar un mundo nuevo: nada de lugares de cuento |
| `js/games/kit.js` | `GAMES`, `PALETTES`/`PALETTE`/`setGameTheme`, **`COURSE_PALETTES`/`setGameCourse(id)`** (paleta del curso sobre la del tema; la llaman `startLesson` y `startExam`, y pone `--play-bg`. Los siete cursos tienen la suya (Álgebra morado, Trigonometría cian, Cálculo rosa, Geometría azul, Física ámbar, Integral verde, Lineal naranja); `ok`/`bad` no cambian. El Preuniversitario usa fondo neutro y plano, sin brillo de su color (`FLAT_COURSES`; el verde teñido tapaba los juegos). Curso nuevo = su entrada ahí, la prueba `tests/tema-juegos.test.js` comprueba contraste), `mountSketch`, `shuffledOrder`, `lineMap`, `nearest` |
| `js/games/*.js` | un archivo por juego (≈59) |
| `js/player.js` | reproductor de clips (Bunny HLS o escenas animadas) |
| `js/presentacion.js`, `css/presentacion.css` | **página principal** (`#landing`, `?presentacion`): carrusel, programas y banners de **tutorías individuales** (`#pz-tutorias`, fotos `brand/tutoria-*.webp`), **fundamentación en Ciencias e Ingeniería** (`#pz-fundamentacion`, `PZ_AREAS`; lo no publicado y Estadística, que aún no existe, salen «Muy pronto»), **libros** (`#pz-libros`: los del Preuniversitario UdeA y del Preicfes se anuncian incluidos en digital al comprar el curso e impresos bajo pedido; pedido del 2026-11-30) y **capacitación a instituciones** (`.pz-capa`). Las láminas con foto a un lado llevan `pz-lam-lado` |
| `js/curiosidades.js`, `media/clips/` | pestaña Clips: videos cortos de datos curiosos (`CURIOS`, `CURIO_TOPICS`, `curioFeed`, `findCurio`); spec `2026-11-12-clips-curiosidades`, pruebas `tests/curiosidades.test.js` |
| `js/tutorias.js` | pestaña Tutorías: el estudiante separa una asesoría virtual eligiendo materia, temas (lecciones de esa materia), día y hora; **sin nombres de tutores** (`TUTORIAS` con el horario `hours`, `tutoriaDays`, `bookTutoria`, `renderTutorias`, `openBooking`). Reservas en `S.tutorias`, sin servidor: solo quedan en el celular hasta poner `TUTORIAS.whatsapp`. Spec `2026-11-12-tutorias`, pruebas `tests/tutorias.test.js` |
| `docs/resumenes/tex/`, `media/resumenes/` | resúmenes en PDF de los mundos de **Álgebra y Trigonometría** (lista `RESUMENES` en worlds.js; los demás cursos aún no), en LaTeX (fondo blanco, TikZ/pgfplots, taller de 10 ejercicios con respuestas): plantilla `zuka-resumen.sty`, fuente `<mundo>.tex` (id del mundo) → `sh docs/resumenes/build.sh [mundo]` deja `media/resumenes/<mundo>.pdf`; `summaryOf(u)` (worlds.js) y `renderWorld` muestran «Resumen del mundo» al final del camino. Mundo nuevo de esos cursos = su `.tex` y su PDF (la prueba lo exige). Hay borradores sin terminar de Cálculo, Geometría, Física, Integral y Lineal en `docs/resumenes/tex/` (sin commit). Spec `2026-11-13-resumenes-pdf`, pruebas `tests/resumenes.test.js` |
| `js/acceso.js`, `js/cuenta.js`, `admin/`, `supabase/` | **cuentas y planes** (spec `2026-11-17-usuarios-planes-admin`, pruebas `tests/acceso.test.js`): Supabase (proyecto `zuka`) guarda usuarios, planes, códigos de un solo uso y progreso; el estudiante paga por Nequi y canjea un código. `acceso.js` es la lógica pura (`estadoPlan`, `motivoBloqueo`, `catalogo`, `NIVEL_TIPO`: primera lección de cada curso y clips gratis, videos Básico, resúmenes y evaluaciones Medio, tutorías Pro); `cuenta.js` la sesión, «Mi plan», canje, candados (`planMotivo(id)`, `openBloqueo(id)`) y avance en la nube; `admin/` el panel (`/admin`, solo rol admin); `supabase/migrations` las tablas en español (`perfiles`, `planes`, `codigos`, `progreso`, `lecciones`…; las tablas viejas en inglés no se usan ni se tocan) y `supabase/functions/video-url` firma los enlaces de Bunny. **En `localhost` no hay candados** (con `?candados` sí). Al añadir lecciones o IDs de Bunny: `node tools/sync-lecciones.js` y correr ese SQL en Supabase (el servidor solo entrega videos que están en la tabla `lecciones`) |
| `sw.js`, `vercel.json`, `.vercelignore`, `tools/servir.js` | **configuración** (spec `2026-11-24-configuracion-rapida-segura`, pruebas `tests/configuracion.test.js`). Service worker: `VERSION` y lista `SHELL`; en producción es **caché primero** (abre sin tocar la red; **sin subir `VERSION` un cambio no le llega a nadie**, la prueba lo compara con `origin/main`), en `localhost` red primero; la narración va en la caché `zuka-voz-v2`. `vercel.json` manda las cabeceras de seguridad y la política de contenido (CSP): un script en línea que cambie necesita su huella nueva ahí (la prueba la dice) y un servidor externo nuevo, su permiso; las librerías de CDN llevan `integrity` (dirección con `?sri`). `.vercelignore` deja sin publicar `video/`, `docs/`, `tests/`, `tools/`, `supabase/` y los `.md`. Probar como en Vercel: vista previa «zuka-vercel» (`node tools/servir.js`, puerto 5199) en `http://zuka.localhost:5199` |
| `tools/empaquetar.js`, `js/paquetes/` | **arranque rápido** (spec `2026-11-24-arranque-rapido`, pruebas `tests/paquetes.test.js`): la app publicada no carga los scripts sueltos sino paquetes de `js/paquetes/` (generados, no editar). **Después de cambiar cualquier archivo de `js/` y antes de subir: `node tools/empaquetar.js`** (la prueba falla si quedaron viejos; si chocan al mezclar ramas, se corre otra vez). **Arranque liviano** (spec `2026-11-26-arranque-liviano`): al abrir solo se piden seis paquetes de arranque (núcleo, esqueletos de los datos y los kits de `EN_ARRANQUE`); el resto de `js/games/` y `js/explora*.js` va en un paquete por curso y uno `comun`, que `js/carga.js` (último de la lista; envuelve `startLesson`, `startExam`, `startReto`, `simIcfAbre` y `renderLearn`) pide al abrir el curso. **Datos de cada curso al abrirlo** (spec `2026-11-30-datos-por-curso`): el contenido (`js/courses/`, `js/data.js`, `alg-practica*`, `gimnasio-*.js`, `simulacro-icf-*.js`) va en `zuka-d-<curso>`; al abrir la app solo hay un **esqueleto** (títulos, ids, videos y de cada ejercicio su tipo y su juego). Una pantalla que no sea lección, evaluación, reto o simulacro y necesite enunciados llama antes `CARGA.abre(cursoId, {}, sigue)`; un campo nuevo que pinte una lista se añade a la máscara de la herramienta. Un archivo de `js/courses/` nuevo se llama como su curso (tabla `DATOS`); los retos van en `js/gimnasio-*.js` (`gimnasio.js` es solo el motor) y la interfaz no puede usar nombres declarados en archivos de datos. El service worker no baja los datos al instalar: sin conexión abren los cursos ya abiertos. El reparto se calcula solo (`plan()`); una pantalla nueva que monte juegos por otro camino llama `CARGA.abre(cursoId, { juegos }, sigue)`. Cada paquete lleva la huella de su contenido en el nombre (`zuka-a1.<huella>.js`); la lista va en `js/paquetes/lista.js` (`ZUKA_PAQUETES`) y dentro de `sw.js` (marcas `<paquetes>`), y el service worker los guarda en la caché `zuka-paquetes-v1`, que sobrevive a los cambios de `VERSION`. **Un juego que ningún ejercicio usa no va en la app** (`node tools/juegos-en-uso.js [--quita]`, pruebas `tests/registro.test.js`): el archivo se queda en `js/games/` y sus pruebas lo cargan con `enRepo()` / `htmlRepo()` de `tests/load.js`. Robot: `tests/robot-paquetes.js` en `http://localhost:5199/?paquetes` (sin candados). La lista de `<script defer src>` sigue en `index.html`, dentro de `<template id="fuentes">`: es el orden de carga y ahí se registra un script nuevo (ya **no** va en el `SHELL` de `sw.js`, que solo guarda página, estilos, paquetes e iconos). En `localhost` se cargan los archivos sueltos, como siempre; `?paquetes` o `zuka.localhost` prueban los paquetes. En las pruebas, «viene con la app» = `require('./load').shell().includes("'js/x.js'")`. Ningún archivo empieza con `'use strict'` |
| `tests/` | `node --test tests/` (≈352 pruebas); `tests/load.js` carga scripts en un `vm` |
| `video/` | videos con manimgl (ver abajo) |

## Lecciones (datos)

```js
{
  id: 'alg-11', title: '…',
  clip: { bunny: '<id de Bunny>', duration: 462, scenes: [sc(5, 'texto', { steps: [...] })] },
  more: [{ after: 7, bunny: '<id parte 2>', duration: 379, scenes: [] }],   // parte 2 justo antes del ejercicio 7
  ex: [
    mc(q, opciones, índiceCorrecto, explicación, { hint }),
    num(q, respuesta, explicación, { tol, prefix, suffix, answerText, hint }),
    play('nombre-juego', enunciado, params, explicación, { hint }),
  ],
}
```

- Textos con KaTeX: dentro de cadenas JS la barra va doble (`'$\\tfrac{\\pi}{2}$'`); el seno se escribe
  `\\operatorname{sen}`. Decimales con punto.
- `scenes` son el respaldo si el video no carga. Al recibir un ID de Bunny: poner `bunny` y la
  `duration` **que reporta Bunny** (medir con `video.duration` en el navegador; puede diferir de la local).
- Al cambiar contenido o juegos: subir `VERSION` en `sw.js` (`zuka-vNN`).
- **Dos bibliotecas de Bunny** (desde el 2026-11-17): los videos nuevos se suben a la biblioteca **811556**
  (`BUNNY_CDN = vz-1a76d229-c83.b-cdn.net`, sin token; pide `Referer`). Los que ya estaban en la vieja
  (`vz-2449e89f-b51`, con token que firma la función `video-url`) están listados en `BUNNY_VIEJOS` de `js/content.js` y
  `bunnyHost(id)` elige el servidor. **Un ID nuevo no se añade a esa lista.** Duración de un video nuevo: sumar los
  `#EXTINF` de `https://vz-1a76d229-c83.b-cdn.net/<id>/720p/video.m3u8` con `Referer: http://localhost:5173/`. La llave
  de la API de Bunny nunca va al repositorio. Al poner un ID: actualizar su fila en la tabla `lecciones` de Supabase.

## Juegos (p5.js)

Contrato: `GAMES['nombre'] = { grade(state, params) → { ok, solution }, create(host, params, api) →
{ loaded, getState, lock, destroy } }`. `grade` es pura (se prueba en Node). En `create`:

- `const C = api.palette` y **leer los colores al dibujar** (`C.bg, C.card, C.line, C.ink, C.mute, C.brand,
  C.ok, C.bad`, familias `C.N, C.Z, C.Q, C.I, C.R`). Así se repintan solos al cambiar de tema. Nada de
  colores fijos para texto o fondo.
- **Estilo «estudio»** (spec `2026-11-25-juegos-sobrios`, pruebas `tests/juegos-sobrios.test.js`): tinta azul profunda o papel azul muy claro con papel milimetrado quieto (`backdropGrid`), fichas con radio 8 y labio de 2 px, carteles con borde fino y barra de color, corazones pequeños, confeti fino, sin caras de caricatura ni emojis (los elementos de los conjuntos son letras, números o griegas). Los botones de la app ya no llevan sombra dura (spec `2026-11-27-interfaz-red`). Reemplaza lo que sigue sobre el fondo con estrellas y la paleta «azul noche».
- **Teoría de Conjuntos en «lámina»** (spec `2026-11-26-conjuntos-lamina`, pruebas `tests/conjuntos-lamina.test.js`, galería `tests/robot-conjuntos.js`: `await __conj.gallery(juegos | null, tema, ancho)` y `__conj.play(i)`): los juegos del mundo 1 usan el lenguaje de su lámina con las piezas `SK` de `js/games/conjuntos-kit.js` (va después de `formula.js`): `panel` (el universo), `membrane` (la curva de un conjunto, con brillo), `tag`, `chip` (píldora de un elemento: idle, on, ok, bad, ghost), `serif` (cursiva de libro), `formal` (franja de escritura formal con TeX), `zones` (zonas de un Venn con recorte exacto, rellenas o rayadas; pinta con el contexto del lienzo, no con `p.fill`), `ease`, `sets(C)` (A verde azulado, B coral, C azul). Pantalla en tres franjas: rótulo, diagrama, escritura formal en vivo. Juegos nuevos con `questGame`, sin reloj: `lazo-conjunto` (rodear elementos con el dedo; final de `alg-0a`), `cubo-partes` (retículo de las partes: armar con interruptores cada uno de los 2ⁿ subconjuntos y encenderlo, sin repetir), `orbita-conjuntos` (marcar los que cumplen ⊆, =, disjunto o unitario; final de `alg-0b`) y `descifra-zona` (armar con tres ruedas la operación que pinta la zona rayada; nada avisa que coincide hasta tocar «Listo»; final de `alg-0c`). `lluvia-elementos`, `revienta-globos`, `luciernagas-venn` y `fabrica-subconjuntos` siguen en el repositorio pero ya no están en las lecciones. **Modelo para rediseñar los demás mundos**: un kit de dibujo por mundo con el motivo de su lámina.
- **Estilo de los videos** (spec `2026-11-13-juegos-estilo-video`, pruebas `tests/estilo-video.test.js`): el kit pone a
  todos los juegos la paleta de los videos zoom (azul noche en tema oscuro; en tema claro un papel azul muy claro, no crema:
  sobre crema las piezas amarillas se perdían), fondo con estrellas al limpiar con
  `p.background(C.bg)`, letra Jost, pestañas como fichas, onda al tocar y confeti al acertar (`playFx`). Rellenos
  vivos: `C.sun, C.coral, C.mint, C.sky`; texto encima con `inkOn(color)`. Animar con `fxTween(obj, props, opts)`
  (anime.js 3.2.2 en `js/vendor/anime.min.js`; sin anime o con «reducir movimiento» pone el valor final).
  Piezas de dibujo de los videos, al final de `kit.js`: `drawTile` (ficha con relieve; negativos coral, cero sol),
  `drawSlot`, `drawKicker` (rótulo con barrita), `drawPill`, `drawDot`, `drawNumLine`, `shade`. Cambian alineación,
  estilo y relleno: volver a fijarlos después. **Álgebra U0 (Conjuntos), U1, Razones y porcentajes, y Progresiones y sumatoria ya están rediseñados con ellas**; faltan las demás unidades.
- `mountSketch(host, (p, size) => {...}, aspecto)`; solo escribir `mousePressed/Dragged/Released`
  (los toques se enlazan solos). `p.onResize` para reacomodar.
- **Guía «Cómo se juega»** (`js/guia.js`, spec `2026-11-16-guia-y-colores`, pruebas `tests/guia.test.js`): la primera vez que se ve
  un juego o un tipo de ejercicio sale una tarjeta con un ejemplo animado (una mano hace el gesto); luego queda el botón
  «Cómo se juega» junto a la pista. **Cada juego nuevo necesita su entrada en `GUIDES`** (`[escena, texto, opciones]`, uno o
  dos pasos; escenas en `GUIDE_SCENES`: tap, drag, step, slide, turn, hold, fling, swipe, trace, keys, paint, touch) y, si usa
  vidas, su nombre en `GUIDE_ARCADE`; el cartel, las vidas, las rondas y «Comprobar» se añaden solos. No sale sola en las
  evaluaciones. Se recuerda en `S.guides`.
- **Mundos altos de Álgebra** (spec `2026-11-19-mundos-altos`, pruebas `tests/mundos-altos.test.js`): los ejercicios de Taller de los
  Bloques, Fuente de la Parábola, Cordillera Cúbica, Río de Asíntotas y Selva Exponencial, su jefe final y su evaluación están en
  `js/courses/mundos-altos.js` (va después de `algebra.js` y reemplaza los `ex` de 16 lecciones; los viejos de `algebra.js` ya no se
  usan). Juegos: `bloques-area`, `division-sintetica`, `cancela-factores` y `jefe-ruta`, un **jefe genérico** por rutas de pasos
  (`{ name, color, rounds: [{ title, attacks: [{ say, levels }] }] }`, el paso válido primero) que sirve para cualquier mundo. Los diez
  mundos de Álgebra tenían jefe y evaluación (spec `2026-11-20-jefes-valle-a-escalera`); desde el 2026-11-18 ya no tienen jefe.
- **Juegos dinámicos por retos con `questGame(def)`** (al final de `kit.js`; spec `2026-11-21-dinamicos-mundos-altos`): armazón de un juego
  de acción sin prisa (rondas de dos o tres retos, tres vidas, cartel, pausa tras acertar, resumen). El juego da `init`, `ok` y
  `answer` (puras), `solution`, `prompt`, `draw`, `press` y `peek` con `solve` (cajas por tocar, para el robot). Hechos con él, uno
  por lección de los cinco mundos altos (`DYN` en `mundos-altos.js`): `torre-grados`, `arma-la-mesa`, `camino-pascal`,
  `reparte-barras`, `gira-complejos`, `balanza-cajas`, `apunta-chorro`, `donde-cae`, `empaca-filas`, `sondea-niebla`,
  `cruza-o-rebota`, `rio-o-hueco`, `llena-estanque`, `bote-corriente`, `cruce-curvas`, `lirios-laguna`, `dos-bancos`,
  `regla-de-calculo`, `piedras-selva`. Las escenas de respaldo de esas 19 lecciones (`SC`, mismo archivo) cuentan su video zoom.
- **Fórmulas con TeX en el lienzo** (`js/games/formula.js`, spec `2026-11-18-formulas-tex`, pruebas `tests/formula.test.js`): los
  textos que dibuja un juego (`fitText`, `drawTile`, `p.text` de un renglón centrado en vertical) pueden llevar TeX entre `$…$`
  (`rac`, `^`, `_`, `sqrt`, `	ext`…; barra doble en cadenas JS) y se dibujan con fracciones apiladas, exponentes y raíces, con la
  tipografía de KaTeX. Los textos viejos con símbolos (x², 3/4, √12) se convierten solos (`plainToTex`, `formulaWanted`). Las
  `solution` de los juegos pasan por `texify` antes de `tex()`. **En juegos nuevos, escribir la matemática en TeX.** Sabe también lógica y operadores (¬ ∨ ∧ ↔ ⋆ ⊕ ⊙ ⊗ ⋄) y `\overline`; `tests/tex-lienzo.test.js` avisa si un juego del Preuniversitario usa un comando que el lienzo no dibuja (saldría escrito con letras).
- **Sin escribir** (spec `2026-11-17-sin-escribir`, pruebas `tests/sin-escribir.test.js`): la app no muestra ningún ejercicio de
  teclear. Los `num(...)` que quedan en los cursos se cambian al cargar (`js/courses/sin-escribir.js`, tabla `SIN_ESCRIBIR` con clave
  `lección#posición`) por `arma-la-cuenta` (se plantea la operación con fichas y el juego la calcula) o `escala-solucion` (se elige
  el paso válido en cada nivel). **No añadir `num` nuevos**; si se mueve un ejercicio de una lección que tiene alguno, ajustar su
  clave en la tabla (la prueba avisa).
- **Colores que no se pisan**: el amarillo de relleno (`C.sun`) nunca va como color de letra (para letras, `C.N`); el texto
  sobre un relleno usa `inkOn(color)`. `tests/robot-colores.js` (se carga en la página con `fetch` + `eval`;
  `await __colores.run()`) monta todos los juegos en los dos temas y avisa de textos sin contraste y de figuras del mismo
  color que su fondo.
- **Fondo liso, una pantalla y sin encimados** (2026-11-27, pedido del usuario): el fondo de los juegos ya no lleva papel milimetrado (`drawBackdrop`: color del tema y del curso con un brillo suave; `backdropGrid` se quitó). **El ejercicio cabe en una pantalla**: `mountSketch` achica el lienzo con su ancho y alto de CSS (`fitScale`, hasta `FIT_MIN` = 0.66; nunca con `transform`, que p5 no corrige) cuando enunciado + juego no caben en `.lesson-body`; el juego sigue dibujando en su tamaño de diseño. Una fórmula de un renglón bajo las pestañas se encoge para no meterse en ellas (`formulaRoom`). Robot `tests/robot-encimados.js` (fetch + eval; `await __encima.run(juegos | null, porJuego, ancho)`): avisa de textos que se pisan, que cruzan el borde de una ficha o que se salen del lienzo; los avisos «tapado» en fase «inicio» son el cartel «Toca para empezar» (normal). Pendientes vistos por el robot a 300 px: fichas de `cajas-numericas` al mostrar la solución y etiquetas de `lazo-conjunto`.
- **Celular angosto** (spec `2026-11-12-juegos-algebra-u1-u3-calidad`, pruebas `tests/juegos-celular.test.js`): el lienzo
  conserva el alto de diseño (`heightFor`: `max(ancho, 328) × aspecto`) y todo `p.text` pasa por `safeText` (encoge o
  corre lo que se sale; el texto en caja se dibuja renglón a renglón y nunca se corta). Sobre el lienzo se puede
  desplazar la lección (`touch-action: pan-y`): **`mousePressed` debe devolver `false` siempre que agarre o toque
  algo**; si no, ese toque se toma como desplazamiento y el juego no recibe el arrastre ni el final.
- `api.ready(true)` cuando se puede comprobar; `lock()` congela y muestra la solución en verde.
- Patrón común: pestañas de rondas (44×30 px arriba), texto que se encoge con `textWidth` para caber,
  botones − / + cuando un arrastre necesita precisión.
- **Juegos dinámicos** (de acción; spec `2026-11-13-juegos-dinamicos-pradera`, pruebas `tests/juegos-dinamicos-conjuntos.test.js`):
  cada lección lleva al menos uno, como último ejercicio, ligado a su video y **con mecánica distinta a los demás**
  (no repetir). Hechos: Pradera de Venn → `lluvia-elementos` (arrastrar una canasta: ∈ / ∉), `revienta-globos` (tocar a
  tiempo globos con conjuntos: subconjunto, iguales, disjuntos, unitario) y `luciernagas-venn` (tocar luciérnagas cuando
  están en la zona de la operación); Valle de los Números (spec `2026-11-13-juegos-dinamicos-valle`, pruebas
  `tests/juegos-dinamicos-valle.test.js`) → `buzo-enteros` (subir y bajar a la altura del resultado), `carrera-fracciones`
  (la fila de puertas espera; tocar una puerta la mide en una regla junto al número pedido y tocarla otra vez hace pasar) y
  `frena-aguja` (conserva el nombre, pero ya no hay aguja: se arrastra un punto y crece un cuadrado de área pedida, o rueda
  una rueda de diámetro 1 para π; ambos rehechos sin prisa en la spec `2026-11-14-juegos-conceptuales-valle`), `dispara-inverso` (apuntar a burbujas que pasan),
  `salta-signos` (saltar según el signo) y `serpiente-orden` (comer de menor a mayor). Razones, proporciones y porcentajes (spec `2026-11-13-juegos-dinamicos-razones`,
  pruebas `tests/juegos-dinamicos-razones.test.js`) → `sirve-la-razon` (mantener presionado para servir y soltar),
  `corta-proporciones` (cortar fichas al vuelo con el dedo), `resortera-tres` (estirar y soltar), `caja-veloz` (teclado
  numérico contra la paciencia del cliente), `vuela-precios` (volar a toques por el aro correcto) y `rompe-cambios`
  (paleta y pelota; la pelota sale al soltar el dedo). Progresiones y sumatoria (spec
  `2026-11-13-juegos-dinamicos-progresiones`, pruebas `tests/juegos-dinamicos-progresiones.test.js`) → `traza-progresion`
  (trazar un camino por los términos), `encesta-suma` (lanzar un balón deslizando el dedo),
  `dobla-fichas` (tablero tipo 2048 con razón 2; una sola vida), `rana-zenon` (saltos que se achican y banderas) y `maquina-sigma` (arrastrar de una bandeja el término de cada k); desde la spec
  `2026-11-15-escalera-de-sigma` ninguno apura (sin mecha, reloj, garza ni cinta que corre; pruebas `tests/escalera-de-sigma.test.js`). Los del Valle, los de Razones y los de Progresiones usan la base común
  `makeArcade` del kit (fases, vidas, cola de preguntas, aviso, parar al terminar). Reglas: «Toca para empezar», tres vidas (`drawHearts`), sin vidas la ronda se
  reintenta (no se pierde el ejercicio), `api.ready(true)` al terminar todas las rondas, movimiento con `p.deltaTime`
  (tope 50 ms), cartel con `drawBanner`, y `peek()` en lo que devuelve `create` para probarlos con un robot en el
  navegador. Si el panel del navegador está oculto todo corre en cámara lenta: los tiempos del robot no sirven.
  Torres de Potencias (spec `2026-11-15-torres-de-potencias`, pruebas `tests/torres-de-potencias.test.js`; ya sin reloj,
  cartel «Sin prisa») → `torre-pisos` (el piso n es aⁿ; se cuentan pisos con un ascensor y se entregan paquetes), `escala-leyes`
  (tarjetas «· xᵏ», «÷ xᵏ», «( )ᵏ» que hay que usar en el orden correcto), `siembra-raices` (elegir enteros y verlos crecer
  hasta xⁿ; ecuación frente a raíz) y `muro-radicales` (ladrillos de largo √n a escala, con costuras). Faltan los demás mundos.
- **Trigonometría** (spec `2026-11-22-trigonometria-juegos`, pruebas `tests/trig-juegos.test.js`, robot `tests/robot-trig.js`: `await __trig.run()` juega con `peek().solve` cualquier juego `questGame`): las 20 lecciones ya no tienen `une-parejas` y cada una termina en un juego `questGame` propio (`TRIG_EXTRA` en `js/courses/trig-juegos.js`, que va después de `trig.js`): `quita-vueltas`, `rueda-rodante`, `toca-lados`, `figuras-notables`, `multiplica-razon`, `proyecta-punto`, `espejo-cuadrantes`, `ola-entre-lineas`, `crestas-faroles`, `ventana-inversa`, `escala-triangulo`, `todo-en-senos`, `rectangulo-suma`, `tira-doble`, `red-periodica`, `pareja-opuesta`, `bisagra-area`, `parientes-polares`, `multiplicador-oculto` (se ve una figura y su imagen al multiplicar por w una o dos veces; se toca w: girar y estirar, y con w² las dos raíces cuadradas), `hermanas-raiz`. **Galaxia Polar tiene tres lecciones**: `trig-151` forma polar, `trig-152` producto, cociente y potencias (De Moivre) y `trig-153` raíces n-ésimas (antes era la parte 2 de `trig-152`). Ayudas comunes `TK` al final de `kit.js` (`piTex`, valores notables, `ring`, `row`, `steps`, `hitSeg`, `sideLabel`). El rótulo (`prompt`) de un `questGame` debe ser corto (unas 60 letras): si no, sale diminuto. **Jefes finales de Trigonometría** (spec `2026-11-23-trig-jefes-y-movimiento`, pruebas `tests/jefes-trig.test.js`): juego `jefe-rueda` (un `questGame`: se marcan como runas los nudos de una rueda de ángulos que responden cada reto y se toca «¡Atacar!»; con `rings` la rueda tiene anillos de módulos, para complejos y raíces), datos en `TRIG_BOSS` al final de `trig-juegos.js`: El Kraken de las Olas, El Guardián del Faro y La Nebulosa Polar. Movimiento en los juegos `questGame`: `TK.glide(G, clave, destino)` (valor dibujado que se acerca suave) y `TK.fire(G)` / `TK.prog(G, dur)` (animación al lanzar); solo para dibujar, la lógica usa el valor real. Todo `questGame` suelta chispas al acertar. Faltan las evaluaciones de Trigonometría.
- **Juegos por rondas con `roundsGame(def)`** (al final de `kit.js`; spec `2026-11-15-torres-de-potencias`): armazón con
  pestañas, enunciado, pie y estado `{ rounds: [...] }`; el juego solo da `init, ok, solution, prompt, draw, press` (y
  `answered`, `foot`, `layout`, `peek` si hacen falta). Con `sup(n)`, `drawStepper` y `stepHit`. Hechos con él, todos del
  mundo Torres de Potencias: `arbol-potencia`, `pares-negativos`, `cuenta-factores`, `cambia-de-piso`, `salta-la-coma`,
  `reparte-factores`, `parte-baldosa`, `tabla-conjugado`. Ese mundo ya no tiene opción múltiple ni tarjetas. Escalera de Sigma
  (spec `2026-11-15-escalera-de-sigma`): `cuenta-saltos` (saltos y no términos; modos `value` y `count`, `arit` y `geo`),
  `resta-corrida` (rS − S: se tachan las parejas iguales) y `parte-sigma` (Σ(ck + d) = c·Σk + d·n); tampoco le quedan tarjetas. El robot
  `tests/robot-torres.js` (se carga en la página con `fetch` + `eval`) resuelve con `peek()` los juegos de los dos mundos.
- **Revisión a fondo de Álgebra** (pedido del 2026-11-18, spec `2026-11-18-algebra-revision`, pruebas `tests/algebra-revision.test.js`):
  otro agente (commits `74352a0` y `587631a`, archivos `js/courses/algebra-taller.js`, `js/games/algebra-taller.js` y
  `algebra-escenas.js`) había llenado cada lección con nueve motores genéricos `taller-*` (membrana, mosaico, plano, barra, sonda,
  área, balanza, trazo, giro), que se repetían hasta 26 veces y a veces sin sentido (un plano cartesiano para la recta, una balanza
  sin ecuación). El usuario pidió: **ningún juego repetido**, una escena propia por idea, **sin jefes finales** y una **evaluación
  completa** por mundo. Ya no hay jefes en Álgebra (`assess` borra `u.boss` y pasa sus retos a la evaluación). Los mundos se rehacen
  en `js/courses/algebra-revision.js` (va después del taller): `setLesson` y `setExam`; `ALG_REVISADOS` lista los terminados y la
  prueba les exige 7 u 8 juegos distintos, ninguno `taller-*`, ningún juego usado en dos lecciones del curso, último en movimiento
  y al menos dos preguntas por lección en la evaluación. **Los diez mundos están rehechos** (mundo 1 primero; los mundos 2 a 10
  juntos, con unos 185 juegos nuevos; la lista de cada lección está en la spec). Los juegos nuevos de los mundos 2 a 10 se dibujan
  con el kit `RK` de `js/games/recta-kit.js` (`chip`, `strip`, `track` + `pick` para deslizadores por pasos, `tile`, `plane` + `curve`
  para el plano cartesiano). Con ellos se pueden armar los de Trigonometría y Cálculo si se pide la misma revisión.
- **Jefe final de un mundo** (ya no se usa en Álgebra: ver la revisión de arriba) (spec `2026-11-14-jefe-final-pradera`, pruebas `tests/jefe-venn.test.js`): `unit.boss = { id, title,
  clip: { scenes }, ex: [play(…)] }`, definido junto a las evaluaciones al final de `js/courses/algebra.js`. Es un nodo propio
  del camino (`.node.boss`, rojo con corona, entre la última lección y la evaluación; `bossUnlocked`, `openBossSheet` en
  `js/app.js`) y se lanza con `startLesson(c, unit.boss)`; **no es una lección** (no entra en `unit.lessons` ni en el avance).
  Hecho: Pradera de Venn → `jefe-venn` («El Guardián de la Pradera», `jefe-alg-0`): batalla por turnos sin reloj en tres
  fases, una por lección (tocar los elementos del conjunto pedido, arrastrar elementos entre zonas hasta que A y B cumplan
  una relación, operaciones; el vacío se ataca sin elegir nada). Faltan los demás mundos.
- Registrar cada juego en `index.html` (`<script defer src="js/games/x.js">`, dentro de la plantilla `fuentes`) y correr `node tools/empaquetar.js`
  (lo exige `tests/registro.test.js`).
- Pruebas: `const { loadGame } = require('./load'); loadGame('js/games/x.js')['x']`. Los arreglos que
  vienen del `vm` no son `deepEqual` con los de la prueba: comparar con `.join()` o `JSON.stringify`.
- Pruebas de contenido por unidad (`tests/contenido-*.test.js`): índices válidos, pistas presentes, que la
  pista no regale la respuesta y que cada ronda tenga solución alcanzable con los controles.

Juegos recientes: Álgebra unidad 0 (conjuntos) `arma-notacion`, `cumple-notacion`, `tacha-repetidos`, `arma-conjunto`,
`atrapa-elementos` (con `given`/`expr` sirve para escribir el resultado de una operación), `mueve-circulos`, `fabrica-subconjuntos`,
`reparte-venn`, `pinta-venn` (operación como `f(a, b, c)` en params; zonas por máscara de bits), `encuesta-venn`;
Álgebra unidad 1 (spec `2026-11-09-algebra-unidad-1-videos-y-juegos`, reemplazan las
tarjetas) `fuga-de-familia` (fichas `r + k√2`), `candado-fraccion`, `compas-raiz`, `lupa-densidad`,
`duplica-magnitud`, `engranajes`, `estira-barra`, `tragamonedas`, `cadena-cambios`, `crece-planta`,
`alcancias-gemelas`; Álgebra 1.1 `recta-espejo` (opuestos en la recta de enteros), `pasaporte-numeros`, `ascensor`, `pon-la-rayita`, `acorrala-raiz`;
Álgebra 1.2 `inversos-gemelos` (opuesto y recíproco), `corta-rectangulo` (distributiva), `cancela-balanza` (cancelativa), `tren-ordenado` (orden), `atajo-axiomas`, `arma-producto`, `dobla-la-recta`; Álgebra razones `bolsa-razon` (parte a parte y parte al todo), `estira-foto` (escalar sin deformar), `sombra-arbol` (cuarto proporcional con sombras), `pinta-personas` (porcentaje de un grupo), `porcentaje-cambio` (cambio sobre el valor de antes); Álgebra progresiones `pisa-huellas` (a₁ y d con dos términos), `dos-escaleras` (suma de Gauss con bloques), `rebota-pelota` (razón geométrica); Trigonometría U1 `rueda-angulo`,
`corta-pizza`, `arma-triangulo`, `mide-altura`, `atrapa-punto`, `noria`, `sintoniza-onda`; Trigonometría U2
`canon-inverso`, `tanque-pitagorico`, `detector-identidades` (funciones `f`, `g` en params), `encadena-angulos`,
`corredores-dobles`, `pesca-raices`, `compas-ambiguo`, `brazo-robot`; Trigonometría U3 `mapa-tesoro`,
`telarana-polar`, `espiral-potencias`, `flor-de-raices`; Álgebra
`completa-cuadrado`, `mueve-parabola`, `balanza-exponencial` (ecuaciones con la incógnita en x: sirve para
cualquier `L(x) = R(x)`). Reutilizables:
`une-parejas`, `ordena-terminos` (`sep`), `clasifica-cartas`, `ubica-en-recta`, `cajas-numericas`…

- **Laboratorios virtuales** (spec `2026-11-30-laboratorios-virtuales-design`, plan `2026-11-30-laboratorio-pendulo`, pruebas
  `tests/lab-pendulo.test.js`, robot `tests/robot-lab.js`): el estudiante ensaya, el cuaderno anota y la gráfica se dibuja sola; se
  califica la conclusión **y** que los ensayos sean justos (solo cambia una cosa). No es un ejercicio de lección: `PI_LABS`
  (`js/courses/preicfes-labs.js`) cuelga en `unit.labs`, sale como tarjeta al final del camino del mundo y se abre con `startLesson`
  (`lab: true`, sin video; candado de su nivel en `llave`, el primero del mundo o el de `tras`, la lección que enseña su
  contenido: todo lo que mire candados usa `l.llave || l.id`). Kit
  `js/games/lab-kit.js`: `LAB.juego(nombre, d)` pone estado, calificación, cuaderno, gráfica, conclusión y corrección (misión sin
  `ops` = armar algo, cuenta el último ensayo) y `LAB.asas` los gestos; cada laboratorio pone modelo y aparato (SVG de 340 de
  ancho). Hechos: `lab-pendulo` (Indagación Científica) y `lab-disolucion` (Gases y Disoluciones, plan
  `2026-11-30-laboratorio-disoluciones`, mismas solubilidades que las lecciones) y `lab-piston` (también Gases, antes que el de
  disoluciones; plan `2026-11-30-laboratorio-piston`: gas ideal con P = n·T/(500·V), la presión solo se ve al tocar «Medir») y
  `lab-empuje` (Movimiento y Fuerzas, plan `2026-11-30-laboratorio-empuje`: roce μ·m·10, se empuja al tocar «Empujar 2 s»)
  y `lab-circuito` (Electricidad, plan `2026-11-30-laboratorio-circuitos`: tres ramas de tres casillas, bombillos de 4 Ω; una
  rama cerrada sin bombillo es cortocircuito). Con él queda completa la tanda 1 de la spec. **Tanda 2 (Matemáticas)**:
  `lab-recta` (Datos y Gráficas, plan `2026-11-30-laboratorio-recta-datos`: cinco datos de 0 a 12; media, mediana y moda se
  ven al tocar «Medir»; un punto de la gráfica puede decir su `serie` y su ensayo `i`) y `lab-planes` (Funciones Lineales,
  plan `2026-11-30-laboratorio-rectas-planes`: cargo fijo más valor por hora; su plano es la gráfica, `grafica` devuelve
  `null`) y `lab-doble` (Proporciones y Porcentajes, plan `2026-11-30-laboratorio-doble-recta`: abajo solo se ve el dato
  conocido hasta tocar «Medir») y `lab-muestras` (Datos y Gráficas, plan `2026-11-30-laboratorio-muestras`: resultados de
  listas fijas, no al azar). Con él queda completa la tanda 2. **Tanda 3 (más ciencias)**: `lab-flotar` (Materia y Mezclas,
  plan `2026-11-30-laboratorio-flotar`: el bloque se arrastra de la balanza a la probeta; la gráfica solo compara los ensayos
  que coinciden en lo demás; la densidad de la pieza final no se confirma hasta comprobar) y `lab-rampa` (Energía y Calor,
  plan `2026-12-01-laboratorio-rampa`: el carrito se arrastra para escoger la altura y rueda al tocarlo; g = 10; una misión
  puede traer sus `alturas`; en la de la bandera no se ve energía ni bajada hasta comprobar) y `lab-reactivo` (Reacciones y
  Cantidades, plan `2026-12-01-laboratorio-reactivo`: cada molécula dibujada es 1 mol; los deslizadores van desde lo que
  pide la receta hasta 10; al comprobar solo dice «cambian una sola cosa» la misión que de verdad lo hace).
  Un botón del aparato actúa **al soltar un toque quieto** (apoyar el dedo para desplazar no cuenta) y el ensayo se anota de
  una vez; la animación solo muestra. Un
  mundo puede tener varios laboratorios (las pruebas y el robot buscan el suyo por `id`). Se escriben desde la spec y ciencia pública: **nunca copiar código, arte, textos ni marca de PhET** (casi todo es GPL
  y desde el 2026-03-29 sus simulaciones no admiten uso comercial sin acuerdo).

## Evaluaciones de fin de unidad

- `unit.exam = { id, title, minutes, items: [{ lesson, review, ex }] }` (Álgebra U0 Conjuntos y U1–U3, al final de
  `js/courses/algebra.js`; spec `2026-11-12-evaluaciones-algebra-u1-u3`). Nodo de trofeo al final del camino del
  mundo (`renderWorld`); no cuenta como lección. Motor en `js/exam.js` (`startExam`, `openExamSheet`, `examReport`):
  cronómetro, sin decir si acierta hasta el final, saltar / dejar en blanco, pista = media pregunta, informe con
  «Lo que dominas», «Para repasar» (nota `review` + botón a la lección) y detalle; mejor resultado en `S.exams`.
- Juegos propios de las evaluaciones (no usarlos en lecciones; cada uno tiene `solve(params)`): `laberinto-valor`,
  `domino-equivalencias`, `piramide-numerica`, `detective-pasos`. Pruebas: `tests/evaluaciones.test.js`.

## Instituciones (colegios)

Spec `2026-11-25-instituciones`, pruebas `tests/instituciones.test.js`. `/instituciones/` (pública, cotizador), `/instituciones/portal/`
(gestores y docentes; `?demo` = datos inventados), `/admin#instituciones`, sección `#pz-inst` de la landing; cuentas puras en
`js/instituciones.js`, metas del estudiante en `js/metas.js`. La base es `supabase/migrations/20261125000001_instituciones.sql`
(aplicada el 2026-11-25; se prueba antes con pglite). El acceso por contrato no se copia a `accesos`: lo mira `privado.puede`.

**Aspecto de los tableros** (2026-11-30, spec `2026-11-30-tableros-aspecto`): administración, gestor y docente usan `admin/aspecto.css` (va de último; menú oscuro con la marca, colores `--z1`…`--z4` en claro y oscuro) y las piezas de `admin/bi.js`. Una pantalla nueva ahí toma el aspecto sola; al cambiar esos archivos, subir su `?v=` en los dos `index.html`.

**Códigos del panel** (2026-11-30, spec `2026-11-30-codigos-separados`): separados en Instituciones (gestor, docentes, estudiantes), Clientes (filtro por curso y fecha, lo más reciente primero) y Otros; cuentas en `admin/codigos.js`. La consulta `codigos_de_institucion` está en producción desde el 2026-11-30 (respaldo: el panel de cada institución).

## Tamizaje y escala Saber 11

Spec `2026-11-30-tamizaje-saber11`, pruebas `tests/saber11.test.js`. `js/saber11.js` (app y portal): escala 0–100 y global 0–500,
niveles por prueba (`SABER_CORTES`; los de Inglés no están confirmados en un documento del Icfes), promedio nacional 2025 (se cambia
con la fila `saber11_nacional` de `ajustes`) y `saberRadar`. La prueba diagnóstica de 8 preguntas por área que había aquí **la
reemplazó el 2026-12-03 el diagnóstico de entrada** (ver abajo), que sigue escribiendo en `S.simIcf['icf-diag']` para estas gráficas. `S.simIcf` sube en `estado_app`; el colegio ve el **primer intento**. Portal:
`instituciones/portal/saber.js` (radar por estudiante, evolución, niveles, comparativo, horarios, alertas y ranking; el docente
solo sus componentes) sobre la función `inst_saber` (migración `20261130000003_saber11.sql`, **aplicada el 2026-11-30**; las
horas de uso se anotan desde ese día).

## Interfaz compacta en computador

Desde 1000 px la app va con `zoom` en `body` (0.88 desde 1000 px y 0.9 desde 1200 px; la landing no; spec `2026-11-25-interfaz-compacta`, pruebas
`tests/compacta.test.js`). En CSS, `calc(100 * var(--dvh))` y `--dvw` en vez de `100dvh`/`100vw`; en JS, lo que sale de `clientX` o
`getBoundingClientRect` se divide por `zk()` antes de escribirlo en px.

- **Sin avisos en vivo en las evaluaciones** (`tests/velo-examen.test.js`): `velo(ok)` y `VELO.on` (kit.js) callan la comprobación mientras se dibuja con `data-examen`; un juego nuevo por rondas pone `ok = velo(ok);` antes de `roundsGame`, y su texto neutro no debe decir que está mal (`VELO.on ? …`).

- **Simulacros del Preicfes del estudiante** (spec `2026-11-26-simulacros-preicfes`, pruebas `tests/simulacros-icf.test.js`): en la pantalla del curso, cinco pruebas de 24 preguntas A–D nuevas por simulacro, reloj de 48 min por prueba, revisión explicada y global de 0 a 500. Motor `js/simulacros-icf.js`, datos `js/simulacro-icf-N.js`. Distintos de los que asigna el docente (`js/simulacros.js`).

- **Diagnóstico de entrada del Preicfes** (spec `2026-12-03-diagnostico-preicfes`, pruebas `tests/diagnostico-icf.test.js`): tarjeta arriba de los componentes del curso. Por prueba, multietapa de 12 preguntas (enrutadora `e` de 6; con 0–3 aciertos módulo `b`, con 4–6 `a`), Rasch/EAP → puntaje 0–100 con intervalo, nivel con los cortes del examen, competencias, confiabilidad (muy rápidas o misma letra), ritmo y ruta (`bases`, `nucleo`, `mixta`, `profundiza`); con las cinco, global y plan semanal hasta el mes del examen. Motor y pantallas `js/diagnostico-icf.js` (estado `S.diagIcf`, en `ESTADO_CAMPOS`), bancos `js/diagnostico-icf-<prueba>.js` (`PI_DIAG.<prueba>`, 18 preguntas escritas solo para esto, correcta primero, que no sea la más larga en más de 5), estilos `css/diagnostico.css`. El resumen sin respuestas sube con `diagnostico_guardar` a `inst_diagnosticos` (migración `20261203000001_diagnostico.sql`, **aplicada el 2026-12-03**, valida la forma con `privado.diagnostico_valido`) y el portal lo muestra con `diagnosticos_ver` (ficha del estudiante y niveles del componente; `docente.js` limpia todo con `dgLimpia`). Niveles con la escala de `saber11.js` (`saberNivel`), radar frente al país en el informe y, al terminar cada sección, su puntaje en `S.simIcf['icf-diag']` (`diagAlPanel`: el primer intento queda como partida) para las gráficas de `inst_saber`. Las preguntas van en el paquete de datos del Preicfes (`DATOS` de `tools/empaquetar.js`); `js/carga.js` envuelve `diagAbre` y `diagResultado` para bajarlas antes. Los mundos base aún no están en el curso: las rutas los saltan.

## Interfaz de la lección

- Al fallar: «Incorrecto» + «La respuesta correcta es:»; la lección deja espacio abajo para ver el juego.
- **Modo revisión** (`S.unlockAll`, activo por defecto en `DEFAULTS` de `js/app.js`): todas las lecciones
  abiertas y sin perder vidas; interruptor en Perfil → Ajustes. Apagarlo (o poner `false`) antes de abrir
  la app a estudiantes.
- **Recorrido guiado de bienvenida** (`js/tour.js`, spec `2026-11-12-recorrido-guiado`, pruebas `tests/recorrido.test.js`):
  sale solo la primera vez (`S.tourDone` falso y sin progreso) y se repite en Perfil → Ajustes. Pasos en `TOUR_STEPS`
  (hueco iluminado sobre el elemento real + tarjeta); si cambia la interfaz que describen, actualizar sus textos y selectores.
- **Pestaña Clips = curiosidades**, nunca videos de lecciones. Cada clip es `{ id: 'cur-…', topic, title, fact, clip }`
  en `js/curiosidades.js`; `clip.video` apunta a un mp4 de `media/clips/` (720×1280, unos 5 MB; el service worker no
  lo guarda) o `clip.bunny` a su id. Riel: «Me gusta» y «Guardar»; sonido y velocidad en esa misma columna; el pie
  (tema, título, dato) solo se ve en pausa. Si el video falla, el feed cambia a `clip.scenes`. En el video, lo que se
  lee debe quedar entre el 14 % y el 86 % del ancho y por encima del 85 % del alto.
- **Inicio y barra de arriba** (spec `2026-11-15-interfaz-referencias`, pruebas `tests/interfaz.test.js`): racha, XP y vidas son
  píldoras (`.tb-stat`); la racha abre `openStreakSheet` (`S.maxStreak`). El inicio abre
  arriba con la tarjeta «Sigue aquí» (`.next-card`), que lanza la lección que toca de un toque. Botones `.btn` sin mayúsculas.
- **Perfil, Ajustes y Actividad** (spec `2026-11-17-perfil-ajustes-actividad`, pruebas `tests/perfil-ajustes.test.js`): el Perfil solo
  tiene lo del estudiante (cuenta, datos, meta de hoy, progreso, guardados); el piñón abre **Ajustes** (`renderSettings`, subvista
  `profileSub`; filas `.set-row` con icono: meta diaria, sonido, tema, modo revisión del administrador, instalar, recorrido, reiniciar).
  Un ajuste nuevo va ahí, no en el Perfil. La racha abre **Actividad**: calendario del mes (`monthGrid`, `streakDays` en `js/ui.js`)
  con `S.days` (XP por día, local, 400 días).
- Durante una lección el menú inferior se esconde (`body.in-lesson`); en la pestaña Clips se esconde
  mientras el video se reproduce y vuelve al pausar.

## Videos (manimgl, 9:16, 1080×1920)

- Motor: **manimgl 1.7.2** (3b1b/manim) en `video/.venv-gl`. Cada clase es una carpeta
  `video/clase_*` con: escenas `<tema>.py`, `mb_common.py` (plantilla), `build.py`, `custom_config.yml`,
  `assets/` (fondo y mascota).
- Plantillas: álgebra usa `mb_common.py` (fondo morado `fondo_algebra.png`); trigonometría usa
  `video/trig_common.py` (generado por `make_trig_common.py`: fondo azul `fondo_trig.png`, colores
  `C_SEN` rosa, `C_COS` cian, `C_TAN` lima, `C_ANG` amarillo, fondo y encabezado fijos y **zoom de
  cámara** `self.zoom_to(obj, scale)` / `self.zoom_reset()` sobre `self.frame`). Portada y cierre
  compartidos en `trig_scenes_common.py` (`TrigPortada`, `TrigCierre`).
- Nueva clase de trigonometría: `python mk_trig_class.py clase_trig_tN tema "Título" TN S00_Portada S01_… S0k_Cierre`.
- Fondo de otro curso: `python make_background.py "#color" salida.png [intensidad brillo]`
  (trig: `"#22d3ee" … 0.36 0.24`).
- Escena base `MBScene`: `mark(título)`, `say(texto)` (reserva el tiempo de lectura y va al guion),
  `hold()`, `set_header(tex, nombre, color, relleno)`, `clear_scene()`, `end_section()`. Ayudas `T`, `TB`
  (texto) y `M` (fórmula).
- Renderizar (Git Bash, desde la carpeta de la clase):
  `export PATH="../.venv-gl/Scripts:$PATH"`; borrador `python build.py --quality=-l`; HD `python build.py`;
  una escena suelta: `export PYTHONPATH="$(pwd -W)"; manimgl tema.py S02_X -w -l`.
  Salen `dist/<tema>_<parte>.mp4`, `_guion.md` y `_guion.srt`. Correrlos en segundo plano y de uno en uno.
- Revisar con hoja de contacto: `ffmpeg -i dist/x.mp4 -vf "fps=1/4,scale=150:-1,tile=8x5" -frames:v 1 -update 1 hoja.png`.
- Entrega: copiar `dist/` a `C:\Users\User Acer\Downloads\Zuka_…` y enviar los mp4. **El usuario los sube a
  Bunny** y pasa los ID; nunca hay claves de Bunny en la sesión.
- Trampas de manimgl: no existe `BraceBetweenPoints` (usar `Brace(Line(a, b), DOWN)`);
  `SurroundingRectangle` no acepta `corner_radius`; en `Tex` solo ASCII (`\'u` en vez de «ú», `\times`
  en vez de «×»); `Tex` dentro de `always_redraw` compila en cada cuadro (lento): redondear el valor;
  lo que deba quedarse quieto durante un zoom va con `.fix_in_frame()`; dibujar con la misma escala en x
  y en y si se muestra un ángulo; recortar gráficas (tangente) al rango de los ejes.

## Probar en el navegador

- Servidor de vista previa «zuka» (`python -m http.server 5173`), pestaña del panel.
- Tras cambiar archivos: `fetch(archivo, {cache:'reload'})`, desregistrar service workers, borrar
  `caches` y navegar a una URL nueva (`?v=NN`).
- Abrir un ejercicio suelto: `startLesson(curso, { ...lección, clip: { scenes: lección.clip.scenes }, ex: [lección.ex[i]], more: [] })`
  y tocar `.clip-skip`; simular toques con `TouchEvent` sobre `.play canvas`.
- Probar a 340–375 px y en los dos temas (`S.theme = 'light'; applyTheme()`); volver a escritorio al terminar.

## Trampas del entorno (Windows)

- Los *heredoc* de Bash a veces comen las barras invertidas: escribir JS/Python con barras usando las
  herramientas de edición o archivos de script, no `cat <<EOF` ni `python - <<EOF`.
- Python con acentos en la salida: `python -X utf8`. `ffmpeg` está en `video/.venv-gl/Scripts`.
- Cambiar de rama mientras se renderiza puede fallar por archivos bloqueados.

## Herramientas de contenido (instaladas en el equipo, fuera del repositorio)

Sirven para este y otros proyectos. Los videos de las lecciones siguen saliendo con manimgl; esto es para
material extra (promos, cortos, efectos, 3D, audio).

- Skills globales en `~/.claude/skills/`: `video-shotcraft` (promos con Remotion a partir de páginas reales),
  `lemo-opuscar` (cortos hechos en código en 99 estilos; biblioteca en `~/lemo-opuscar`, paquetes base ya
  instalados; voz y música con `sh ~/.claude/skills/lemo-opuscar/scripts/setup.sh deps voice music`) y `pixelfx`
  (244 efectos de pixel art; copia en `~/pixelfx`, `node tools/render.mjs fire/torch` deja la hoja en `records/`).
  Los tres necesitan `ffmpeg` y `ffprobe` en el PATH: están instalados con winget (`Gyan.FFmpeg`; las sesiones nuevas
  los ven solos; en una vieja, anteponer `%LOCALAPPDATA%/Microsoft/WinGet/Packages/Gyan.FFmpeg_*/ffmpeg-*/bin`).
- MCP de Blender: servidor `blender` (`uvx mcp-for-blender`) en `~/.claude.json`. Blender 5.3 y su complemento
  (`blender_mcp`) ya están instalados y activados. Para usarlo: abrir Blender y revisar el panel lateral
  (tecla `N` → «MCP for Blender»; «Start MCP Server» si no está corriendo).
- Audio: `video/.venv-audio` (Python 3.12 de uv) con `librosa` y `soundfile`, para sacar tempo y golpes de una
  pista y sincronizar animaciones. No instalar librosa en `.venv-gl`: su Python de miniconda no tiene `lzma`.
- 3D: `C:\Users\User Acer\Documents\estudio_3d` (Vite + React) con `three`, `@react-three/fiber`, `drei`,
  `@react-three/rapier` (física) y `@react-three/postprocessing`; `npm run dev` (puerto 5183, vista previa
  «estudio-3d»). La app Zuka no usa React ni three: no añadirlos al PWA.

## Cortos de curiosidades (lemo-opuscar)

- Un corto por carpeta `video/<nombre>/` (el primero: `video/origen-numeros`, estilo pizarra con tiza, 1080×1920, 30 fps,
  sin voz): `TREATMENT.md`, `FACTS.md` (cada dato con su respaldo), `CREDITS`, `js/film.js` (toda la película como datos:
  columnas de 900 de ancho en una pizarra de 6400×1700, cámara por claves, textos con `lat()`), `audio.py` y `build.sh`.
- Construir: `sh video/origen-numeros/build.sh` (unos 6 min; baja letra y grabaciones de tiza la primera vez). Deja
  `origen-numeros.mp4` y `poster.jpg`; `out/readcheck.txt` comprueba que cada texto alcanza a leerse.
- Para la app: `ffmpeg -i origen-numeros.mp4 -vf scale=720:1280 -c:v libx264 -preset slow -crf 26 -movflags +faststart
  -c:a aac -b:a 112k media/clips/<nombre>.mp4` y una entrada en `CURIOS`. El HD se entrega en Descargas para Bunny.
- Revisar con hoja de contacto (`fps=1/3,scale=200:-1,tile=10x3`): que no se asome texto de la columna vecina.
- `video/origen-numeros-zoom` es la versión que usa la app: estilo «Scale Zoom Explainer» (SVG plano, 24 fps, 80 s), un
  solo zoom continuo por cinco niveles (`DIVE` en `film.js`: punto de afuera, radio del anillo y punto de adentro),
  guía con lente (`orbi.js`), cinta «hace … años» y etiquetas con placa opaca. `NARR` en `film.js` es la narración;
  `mix.py` la escribe como `origen-numeros-zoom.srt`. El video no lleva voz: la mezcla deja sitio para ponerla.
- `video/abejas` («Matemáticas de abeja», tema Ciencia): estilo «Tablet Sketch Explainer» (lienzo crema, lápiz y luego
  color, 24 fps, 75.5 s). Una página alta de 1200 × 5320 unidades que se recorre de arriba abajo; `film.js` la dibuja con
  `PEN` (lápiz), `BLOB` (bloque de color corrido), `TXT` (letra Caveat trazo a trazo) y `arrow`; `CAM` son los gestos de
  dos dedos; `NARR` es la narración (`mix.py` escribe `abejas.srt`). `engine.js`/`engine2.js` son el motor de la demo en
  vertical. Renderiza con 2 trabajadores (cada página usa cerca de 1 GB). Datos y lo que quedó fuera: `FACTS.md`.

## Libros impresos del Preuniversitario (2026-11-20)

**Diseño y enfoque vigentes (2026-11-24, spec `2026-11-24-libros-profesional`)**: A4, capa `tex/zuka-pro.tex` (azul tinta, un acento
lima, líneas finas, logo nuevo) y, en razonamiento, la **ruta de la app**: `arte/desde_app.js` (lo corre `build.sh`) saca de
`js/explora-pu-*.js` la ruta y «Lo que construiste» de las 57 lecciones. El mundo 1 ya va por pasos (`\capitulo`, `	urno`, `rmar`);
faltan los mundos 2 a 16. Lo que sigue describe la base; donde se contradiga, manda la spec nueva.

**Libros del Preicfes Saber 11** (2026-11-26, spec `2026-11-26-libros-preicfes`): uno por componente (`libro5.tex` a `libro9.tex`, «Libro 1 de 5» a «5 de 5»), generados de los datos del curso por `arte/icfes.js` (capa `tex/zuka-icfes.tex`, fucsia); `sh docs/libros/build.sh 5 6 7 8 9` deja `docs/libros/pdf/Zuka_Preicfes_Libro_N.pdf`; entrega en `Downloads/Zuka_Libros_Preicfes`. Cada lección lleva un ejemplo resuelto con dibujos propio del libro (`arte/ejemplos/icf-<área>.js`, mismo formato `EJ` que los del Preuniversitario).
**Versión que se publica en la app: libros dibujados** (2026-11-25, spec `2026-11-25-libros-dibujados`): cada explicación de Explora
sale cuadro por cuadro en vectorial (`arte/escenas.mjs` + `arte/pasos.js`, capa `tex/zuka-dibujo.tex`), «Tu turno» con su dibujo,
ejemplos resueltos con dibujos en `arte/ejemplos/*.js` y «Soluciones dibujadas» al final; `SIN_ESCENAS=1` compila sin redibujar.

Cuatro libros en LaTeX en `docs/libros/` (spec `2026-11-20-libros-preuda`): 1 y 2 de Razonamiento lógico («Número y forma»,
«Orden, lógica y azar»), 3 y 4 de Comprensión lectora («Leer lo que dice», «Leer lo que quiere decir»); contenido original, un
capítulo por mundo de la app y una sección por lección (mismo id `pu-…`). `sh docs/libros/build.sh [1 2 3 4]` deja
`docs/libros/pdf/Zuka_Preuniversitario_Libro_N.pdf` (no van al repositorio; entrega en `Downloads/Zuka_Libros_Preuniversitario`).
Plantilla `tex/zuka-libro.sty` (17 × 24 cm, Palatino + Fira Sans): `\mundo`, `\leccion`, `reto`, `regla`, `ejemplo`, `trampa`,
`atajo`, `\taller` + `ejercicios` con `\sol{…}` (las claves se imprimen solas al final), `texto` + `comentada` en lectura.
**El usuario pidió: sin fondos negros**, muy visuales, analogías y lenguaje sencillo, muchos ejemplos y las formas en que cada
concepto se pregunta en el examen. Por eso cada lección lleva su analogía (`analogias-*.tex`) y «Así lo preguntan en el examen»
(`examen-*.tex`), que se insertan solas por id. Arte de portadas por código (`arte/portadas.py`: Julia, Clifford, libro con
letras, árbol de letras). En este Windows, `sed -i` y los heredoc con barras fallan sobre los `.tex`: editar con la herramienta
de edición. Pendiente: revisión independiente de las claves y más ejemplos resueltos por lección.

## Pendiente (a la fecha)

Videos hechos y entregados que esperan su ID de Bunny (`clip.bunny` + `duration`):
- **Preuniversitario UdeA, razonamiento, mundo 1 completo en video** (spec `2026-11-19-preuda-videos-mundo-1`, pruebas
  `tests/preuda-videos-mundo-1.test.js`): `video/preuda-cosmos` películas `enteros` (`pu-cm-1`, rehecho el 2026-11-19 con el mismo formato), `fracciones`, `porcentajes` y
  `potencias` (`pu-cm-2` a `pu-cm-4`, ≈ 4 min 52 s). Cada una abre con una **pregunta real del examen de admisión UdeA** como reto
  (tarjeta `examCard` de `preu.js`, opciones A–D) y la resuelve al final, con otra pregunta real o de los talleres del
  preuniversitario en medio (material en `Documents/PreU`). `sh video/preuda-cosmos/tools_stills.sh <película>` deja una hoja de
  contacto. Entregados en `Downloads/Zuka_Preuniversitario` (mp4 1080 + `.srt`); las escenas de respaldo ya cuentan el video.
  **Modelo para los mundos siguientes del preuniversitario**: reto real del examen, conceptos con intuición y cierre en la opción.
  **En el video solo va el enunciado** (pedido del usuario, 2026-11-19): nada de «pregunta del examen de admisión», «UdeA
  2024-2», «taller del preuniversitario» ni «la opción B del examen», ni en narración, rótulos, nombre de escena ni tarjeta (la
  tarjeta dice «RETO» o «PROBLEMA»); tampoco en las escenas de respaldo. La prueba lo comprueba.
- **Voz y Bunny de los videos del Preuniversitario (2026-11-20, mundos 2 a 16)**: `video/preuda-cosmos/tools/voz.py` (Python de
  `video/.venv-audio`, con google-genai, faster-whisper, num2words y scipy) sigue el proceso del usuario: el `.srt` pasa a texto sin
  «Un problema para empezar.», Gemini TTS lo lee entero (`gemini-3.8-flash-tts`, voz Cruz, temperatura 1.2; **el SDK debe ir con
  `api_version: 'v1beta'`**, si no responde «Unknown name speechConfig»), se alinea palabra por palabra con whisper y difflib, cada
  frase va en su línea con ≥ 0.3 s entre frases (programa lineal), se quitan los tramos quietos de la imagen entre frases con fundido
  de 0.15 s, la música baja −9 dB con ducking y se verifica transcribiendo otra vez (informe en `out/voz/<película>/informe.txt`).
  Deja `<nombre>_con_audio.mp4` y `.srt` junto al original en `Downloads/Zuka_Preuniversitario/<NN_Mundo>/`. `tools/bunny.py
  --watch` los sube a Bunny Stream (biblioteca 811556, colección «Preuniversitario · Razonamiento»), espera la codificación, mide la
  duración sumando los `#EXTINF` y corre `tools/app-videos.js`, que escribe **`js/courses/preuda-videos.js`** (generado, no editar a
  mano: `clip.bunny`, `duration` y escenas de respaldo sacadas de los rótulos de la película), prueba, sube `VERSION` y hace commit y
  push. IDs y duraciones en `video/preuda-cosmos/out/voz/bunny.json`. **Llaves fuera del repositorio**: `~/.zuka/gemini_key.txt` y
  `~/.zuka/bunny_key.txt` (la «API Key» de la biblioteca). Se lanzan con `sh tools/voz.sh` y `sh tools/bunny.sh`; los dos siguen donde
  iban. La fila de cada lección en la tabla `lecciones` de Supabase (proyecto `zuka`) se pone al día aparte, con `update … set videos`.
- **Preuniversitario UdeA, razonamiento, mundos 2 a 16 en video (2026-11-19)**: una película por lección (53 más, todas las del
  componente; spec `2026-11-19-preuda-videos-razonamiento`, con la tabla de retos y problemas por lección; pruebas
  `tests/preuda-videos.test.js`, que exige película para cada lección de los mundos de `HECHOS`, el formato, que los ejemplos (`KEYS`)
  no salgan en los ejercicios de la lección y la matemática de cada mundo). Mismo formato del mundo 1: reto con opción A al inicio,
  teoría con intuición, otros problemas con tarjeta, resolución y cierre; problemas sacados de los simulacros (`docs/simulacros/src`,
  la primera opción `@` es la correcta) y de los exámenes, sin decir de dónde salen. Piezas de dibujo comunes en
  `video/preuda-cosmos/piezas.js` (geometría, sólidos, tablas `gridT`, árboles, barras `barsC`, torta `pieC`, `closeOpts`). Antes de
  renderizar: `node video/preuda-cosmos/tools/chk.js <película…>` (rótulos ≤ 36/58 letras, narración ≤ 3.4 palabras/s, sin ¿?),
  `node video/preuda-cosmos/tools/dry.js <película>` (la corre sin navegador y avisa de errores) y `sh tools_stills.sh <película>`
  (hoja de contacto). Render en cola: `sh video/preuda-cosmos/cola.sh` en segundo plano lee `out/cola.txt` («película carpeta»),
  reintenta 3 veces y copia mp4 + `.srt` a `Downloads/Zuka_Preuniversitario/<NN_Mundo>`; registro en `out/cola.log` (unos 15 min por
  película; no correr hojas de contacto a la vez si se puede). Esperan su ID de Bunny: al recibirlo, poner `clip.bunny` + `duration` y
  cambiar las `scenes` de respaldo de esa lección por el reto y los ejemplos del video.
- Clips: `cur-origen-numeros` ya está en Bunny (versión zoom, 80 s). `cur-abejas` también (75.5 s). Un clip nuevo puede vivir como mp4 en `media/clips/`
  mientras llega su ID; al recibirlo, cambiar `clip.video` por `clip.bunny`, poner la `duration` de Bunny y borrar el mp4.
  Bunny solo responde con `Referer` de la app o de localhost. **`cur-arroz`** («El arroz del rey», estilo Data Physicalization, 72.5 s, `video/arroz-ajedrez`,
  `sh video/arroz-ajedrez/build.sh`, unos 25 min; escena 3D con three.js; `render.mjs` guarda cuadro a cuadro y reintenta si el GPU
  se cuelga, porque `video.mjs` aborta): ya está en Bunny (`f68c6ba7-…`, 72.5 s); el HD está en `Downloads/Zuka_Arroz_rey`.
  Granos reales en las casillas 1–10 y luego 1 placa = un año de cosecha mundial (443 + 443); datos en `FACTS.md`, pruebas `tests/arroz-ajedrez.test.js`. **`cur-curva`** («La curva más corta», estilo 3D Map Explainer, 82.5 s, `video/curva-corta`,
  `sh video/curva-corta/build.sh`, unos 15 min): Nueva York–Tokio, el mapa Mercator se enrolla en el globo, corte por el centro
  (d = R·θ = 10 829 km frente a 12 745 km de la recta del mapa), vuelo bajo sobre Alaska y placas de 1 000 km. Imagen Sentinel-2
  cloudless 2016 de EOX (CC BY 4.0) y AWS Terrain Tiles (se bajan solos a `raw/`). Ya está en Bunny (`b0f02e88-…`, 82.5 s); el HD está en
  `Downloads/Zuka_Curva_corta`; pruebas `tests/curva-corta.test.js`. **`cur-razon-deco`** («La razón que no cambia», estilo Art Deco,
  90 s, `video/razon-deco`, `sh video/razon-deco/build.sh`, unos 10 min): ya está en Bunny (`688591e8-…`, 90 s); el HD está en
  `Downloads/Zuka_Razon_deco`. Una barra partida en razón áurea (el único elemento en coral) va de
  Euclides a Pacioli, el SI, el Modulor y la regla de tres de la gentamicina (80 mg / 2 mL → 20 mg = 0.5 mL); motor deco de
  lemo-opuscar copiado en `engine/` (MIT); rótulos = `CARDS` en `film.js` (también el `.srt`). Ideas del mismo texto que no cupieron: Grecia y
  la demostración, al-Juarismi y Fibonacci, quipus y yupana, binario y hexadecimal.
- **`cur-ia`** («La IA está hecha de álgebra», estilo Sci-fi Hologram HUD de lemo-opuscar, 90 s, `video/ia-algebra`,
  `sh video/ia-algebra/build.sh`, unos 15 min; motor `engine/holo.js` + `engine/hud.js`, todo en canvas 2D). Sofía, su gato Mishi
  en 16 × 16 píxeles (con la tabla 0 120 240 / 30 180 255 / 10 90 200 adentro), la última neurona x = (2, 3), w = (0.4, −0.2),
  b = 0.1 → z = 0.3 → σ = 0.574 → L = 0.181, la montaña L(w₁, w₂) y 12 pasos con η = 0.25 (91 %, L = 0.008), y palabras como
  vectores. Números en `data.js`, pruebas `tests/ia-algebra.test.js`. Ya está en Bunny (`cf9e8c95-…`, 90 s); el HD está en
  `Downloads/Zuka_IA_algebra`.
- **`cur-pi`** («¿Por qué el 14 de marzo?», estilo Caption News de lemo-opuscar, vertical, 77 s, `video/dia-pi`,
  `sh video/dia-pi/build.sh`, unos 10 min): 14/3 en Colombia frente a 3/14 en EE. UU. → 3.14 → π; la taza de Terra X
  (26.1 ÷ 8.3 ≈ 3.14), el círculo que se desenrolla, 1988 (Larry Shaw, Exploratorium), la resolución H. Res. 224 de 2009
  subrayada, UNESCO 26 nov 2019 y primera fiesta 14 mar 2020. Material real con licencia libre (Commons: Terra X CC BY 4.0,
  Lycée Georges Baptiste CC BY 3.0, Mythomen CC0, fotos CC BY; `tools/fetch.sh` baja solo los tramos usados a `raw/`;
  `SOURCES.md`, `CREDITS`, `FACTS.md`). Pruebas `tests/dia-pi.test.js`. Ya está en Bunny (`62d296c8-…`, 77 s); el HD está en
  `Downloads/Zuka_Dia_Pi`.
- **`cur-distancias`** («¿Cómo se mide el universo?», tema Ciencia, estilo Radar Sweep Documentary de lemo-opuscar, 97 s,
  `video/distancias-radar`, `sh video/distancias-radar/build.sh`, unos 6 min; canvas 2D: barrido plano o ping radial en
  coordenadas de pantalla, ecos, bloom por desenfoque; textos escritos por una barra). Mateo busca la estrella más cercana al
  Sol; escalones: láser a la Luna (2.56 s → 384 000 km), paralaje de Próxima Centauri (p = mitad del corrimiento, 0.768″ →
  1.30 pc → 4.2 años luz; moneda a 5 km), velas estándar (2 × lejos → ¼; cefeidas, Leavitt 1912, Andrómeda), corrimiento al
  rojo (656.3 → 669.4 nm, z ≈ 0.02, 86 Mpc ≈ 280 millones de años luz) y la escalera. Cifras en `data.js`, respaldo en
  `FACTS.md`, pruebas `tests/distancias-radar.test.js`. Vive como mp4 en `media/clips/`; el HD está en
  `Downloads/Zuka_Distancias_universo` y espera su ID de Bunny.
- Álgebra unidad 0: los tres videos (alg-0a, alg-0b, alg-0c) ya están en Bunny; desde el 2026-11-17 las tres lecciones usan los videos «showreel» (`conjunto-cosmos`, `-2`, `-3`). **Nuevo video de `alg-0a` en estilo Scale Zoom Explainer** (lemo-opuscar; `video/conjunto-zoom`, 116.5 s, sin voz, `sh video/conjunto-zoom/build.sh`, 1 trabajador si otro render corre a la vez): entregado en `Downloads/Zuka_Conjuntos_zoom`, espera su ID de Bunny. Al recibirlo, cambiar `clip.bunny` + `duration` de `alg-0a`; sus escenas de respaldo ya usan los mismos ejemplos (semáforo, azul, vocales, PAPAYA; el conjunto de PAPAYA se llama L y su cardinal es n(L) = 3). **Videos zoom de `alg-0b` y `alg-0c`** (`video/conjunto-zoom-2` y `-3`, 118 y 120 s, mismo estilo; el motor común es `zoomkit.js`, copiado en cada carpeta; `mix.py` escribe además `<nombre>.srt` y `narracion.txt` desde `FILM.NARR`): entregados en `Downloads/Zuka_Conjuntos_zoom`, **ya están en Bunny y puestos en las lecciones** (2026-11-13: `de65d162-…`, 118 s y `099c6af5-…`, 120 s), con las `scenes` de respaldo al día (alg-0b: meses de 32 días, {Bogotá}, {∅}, letras y vocales, AMOR/ROMA, frutas y herramientas, toppings; alg-0c: siete amigos, fútbol y música). **Nuevo video de `alg-0b` en estilo Bauhaus Shapes** (lemo-opuscar; `video/tipos-conjuntos-bauhaus`, 237.5 s, `sh video/tipos-conjuntos-bauhaus/build.sh`, unos 25 min con 2 trabajadores: con 3 la captura se cuelga): entregado, espera su ID de Bunny. Al recibirlo, cambiar `clip.bunny` + `duration` de `alg-0b` y poner sus `scenes` de respaldo al día con los ejemplos nuevos ({s, a} frente a las letras de SOL, redondas y cuadradas, las formas {●, ■, ▲}). `film.js` trae escenas en pulsos de 0.625 s (`BEATS`), una función por escena, `EV` (sonido) y `NARR` (narración → `.srt`). Los videos viejos C0 y EC0
  (`clase_alg_u0_conjuntos`, `clase_alg_u0_ej_conjuntos`) quedaron reemplazados.
- **Video de `alg-0a` en versión «estudio», para público de 17 años en adelante** (`video/conjunto-estudio`, 126 s, 30 fps, sin voz;
  `sh video/conjunto-estudio/build.sh`, unos 10 min; pruebas `tests/conjunto-estudio.test.js`). El usuario pidió que los videos **no se
  vean infantiles**: sin mascota ni cartilla. Dirección de arte nueva y **modelo para los próximos videos de lección**: escenario de tinta
  azul con retícula fina, superficies con luz suave, un solo acento (ámbar = el conjunto; coral solo mientras dura el problema), fórmulas
  en letra de libro (Cambria) y texto en Jost, entradas rápidas sin rebotes, y el zoom continuo de la serie entre cuatro niveles. Historia:
  Sofía arma una playlist («las mejores canciones» no está bien definida; «canciones del álbum Marea baja» sí; el aleatorio no cambia el
  conjunto; Costa repetida no alarga la lista; n(M) = 4). Canvas 2D propio (`film.js`) sobre las herramientas de render y sonido de
  lemo-opuscar; tiempos y textos en `data.js`; rótulos fijos arriba a la izquierda. Entregado en `Downloads/Zuka_Conjuntos_estudio`;
  espera su ID de Bunny: al recibirlo, cambiar `clip.bunny` + `duration` de `alg-0a` y sus `scenes` de respaldo a los ejemplos de la playlist.
- **Videos de `alg-0b` y `alg-0c` en el mismo estilo «showreel» (2026-11-27)**, con un ejemplo real cada uno, como pidió el usuario («continúa con ese enfoque en los demás videos»): `video/conjunto-cosmos-2` «Donar es ser subconjunto» (292 s: Viena 1901, Landsteiner; la sangre de cada persona es el conjunto de sus marcas A, B y Rh; donar = ser subconjunto, O− = ∅ donante universal, los 8 tipos = conjunto de partes, mapa en cubo) y `video/conjunto-cosmos-3` «Tres luces, ocho colores» (282 s: la pantalla y Maxwell 1861; U = los 8 colores de un píxel, R y G = colores con luz roja y verde; unión, intersección = amarillo y blanco, diferencia, complemento, diferencia simétrica y n(A ∪ B)). Motor común **`kit.js`** (copia de `conjunto-cosmos/film.js` sin escenas: letras `T`/`F`, trazos, HUD, `film`); cada película = `data.js` + `film.js` (objeto `S`) + `FACTS.md`; `sh video/conjunto-cosmos-N/build.sh` (1080×1920, 60 fps, unos 10 min). Pruebas `tests/conjunto-cosmos-23.test.js` (también comprueban la matemática de los ejemplos). Entregados en `Downloads/Zuka_Conjuntos_videos_2_y_3`. **Ya están en Bunny y en las lecciones** (2026-11-17, cortes con audio que subió el usuario: `alg-0b` `e4d2c680-…`, 218.5 s; `alg-0c` `fa037ef4-…`, 191.4 s; respaldo con la sangre y las luces; filas de Supabase al día; reemplazan a los zoom `de65d162-…` y `099c6af5-…`). **Video nuevo de una lección = este formato**: historia real al inicio, la sorpresa anunciada, cierre que vuelve al principio.
- **Escalas y Proporciones (mundo 3 de Álgebra) en estilo «showreel» (2026-11-17)**: proyecto `video/escala-cosmos` (copia del de La Recta Real: `kit.js` + `escala.js`, que añade `bar`, `grid100`, `chip`, `axes`, `curve` y toma el mundo de `D.WORLD`; `sh video/escala-cosmos/build.sh [nombres…]`; `FACTS.md`; pruebas `tests/escala-cosmos.test.js`). Seis películas de 286–294 s: `razones` (`alg-12`, «La medida de Leonardo»: Hombre de Vitruvio, pantalla 16 : 9, concreto 1 : 2 : 4, Bolt, tren 1 : 87), `proporciones` (`alg-12e`, «El pozo de Eratóstenes»: 7.2 / 360 = 5 000 / C, el trueno, Boyle 1662, reparto 2 : 3 : 5), `reglatres` (`alg-12f`, «La regla de oro»: Aryabhata 499, café, víveres de una expedición, impresoras), `porcentajes` (`alg-13`, «La centésima de Augusto»: el aire en 100 casillas, 60 % de agua, 250 % y 0.04 %), `aumentos` (`alg-13c`, «El factor escondido»: propina del 10 %, Ley 1935 de 2018, × 1.10 y ÷ 1.10, entrada de cine; **no usa el IVA porque ya sale en un ejercicio**) y `sucesivos` (`alg-13d`, «La predicción de Moore»: 40 % y 25 %, la acción que cae 50 %, 2²⁵, 1.07¹⁰). Entregados en `Downloads/Zuka_Escalas_Proporciones` (mp4 1080 + `.srt`); esperan su ID de Bunny: al recibirlo, poner `clip.bunny` + `duration` y las `scenes` de respaldo con los ejemplos del video. **Mundo nuevo en este formato = copiar la carpeta, cambiar `D.WORLD` y escribir `films/`.**
- **Mundos 4 a 10 de Álgebra en estilo «showreel» (2026-11-17/18)**, un proyecto por mundo con el mismo motor (`kit.js` + un archivo de piezas que se copia y amplía del mundo anterior; guiones en `films/<nombre>.json` → `.data.js`, escenas en `films/<nombre>.js`, `FACTS.md`, pruebas `tests/<proyecto>.test.js`; `sh video/<proyecto>/build.sh [nombres…]`, unos 13 min por video): `potencia-cosmos` (Exponentes y Radicales: `potencias`, `leyes`, `raices`, `radicales`), `sigma-cosmos` (Sucesiones y Series: `sucesiones`, `sumaarit`, `geometricas`, `sumageo`, `sumatoria`), `polinomio-cosmos` (`polinomios`, `notables`, `binomio`, `factorizacion`), `parabola-cosmos` (`complejos`, `lineales`, `parabola`, `cuadraticas`), `ceros-cosmos` (`division`, `residuo`, `ceros`), `fraccion-cosmos` (`dominio` `alg-25a`, `operaciones` `alg-25b`, `sistemas` `alg-101`, `parciales` `alg-102`) y `expo-cosmos` (`exponencial` `alg-71` «El reloj del carbono», `interes` `alg-13b` «El testamento de Franklin», `logaritmos` `alg-72` «Las tablas de Napier», `ecuaciones` `alg-73` «El hombre del hielo»; su `kit.js` añade en `F` los tipos `sb` subíndice y `sp`/`spi` exponente). Cada uno de 4 a 5 min con historia real, ejemplos que no salen en los ejercicios y cierre que vuelve al principio. Entregas (mp4 1080 + `.srt`) en `Downloads/Zuka_Exponentes_Radicales`, `Zuka_Sucesiones_Series`, `Zuka_Polinomios`, `Zuka_Parabolas_Complejos`, `Zuka_Raices_Polinomios`, `Zuka_Fracciones_Algebraicas` y `Zuka_Crecimiento_Exponencial`; esperan su ID de Bunny: al recibirlo, poner `clip.bunny` + `duration` y las `scenes` de respaldo con los ejemplos del video.
- **La Recta Real (mundo 2 de Álgebra) en estilo «showreel» (2026-11-17)**: proyecto `video/recta-cosmos` (motor `kit.js` de conjunto-cosmos + `recta.js`; `index.html?f=<nombre>` carga `films/<nombre>.data.js` y `films/<nombre>.js`; `sh video/recta-cosmos/build.sh [nombres…]`, 60 fps, unos 10 min cada uno; `FACTS.md`; pruebas `tests/recta-cosmos.test.js`). Seis películas de 282–290 s, cada una con historia real y analogías: `naturales` (`alg-11`, «La deuda de Brahmagupta»: Ishango, 628, cuenta de banco, sin año cero), `racionales` (`alg-11b`, «La cuerda de Pitágoras»: monocordio, papiro Rhind, 1/7), `reales` (`alg-11c`, «El secreto de la hoja A4»: √2, Hipaso, girasol), `campo` (`alg-12b`, «Las reglas del juego»: Euclides, zoom de una foto, el 0 sin recíproco), `consecuencias` (`alg-12c`, «El barco que dividió entre cero»: USS Yorktown 1997, a·0 = 0 y signos demostrados) y `orden` (`alg-12d`, «Los signos de Harriot»: termómetros, deudas, tolerancia 50 ± 0.2 mm). Entregados en `Downloads/Zuka_Recta_Real` (mp4 1080 + `.srt`); esperan su ID de Bunny: al recibirlo, poner `clip.bunny` + `duration` y las `scenes` de respaldo con los ejemplos del video.
- **Video de `alg-0a` en estilo «showreel matemático»: «El día que Plutón cambió de conjunto»** (`video/conjunto-cosmos`, 298 s, 1080×1920 a **60 fps**, sin voz; `sh video/conjunto-cosmos/build.sh`, unos 10 min; pruebas `tests/conjunto-cosmos.test.js`, datos en `FACTS.md`). Lo pidió el usuario el 2026-11-27 con un video suyo de referencia y es **el modelo que prefiere ahora**: cada cuadro es función pura de `t` (canvas 2D), fondo azul casi negro con viñeta, trazos neón de **varios colores**, fórmulas y títulos en letra de KaTeX, etiquetas monoespaciadas con valores en vivo, HUD fijo (ZUKA, contador «01 / 10», reloj `t = …`, barra de avance y la fórmula de la escena) y música sintetizada con numpy (`mix.py`: base grave, pulso cada 0.25 s, otra textura en cada corte, notas que suben al cierre). Pide **no repetir la estructura de los videos anteriores**: historia al inicio, ejemplos de la naturaleza y un cierre que vuelve al principio (aquí: Praga 2006 y Plutón, Eris, Peano 1889, la Vía Láctea, el ADN). Entregado en `Downloads/Zuka_Conjuntos_Pluton` (solo 1080 y `.srt`). **Ya está en Bunny y es el video de `alg-0a`** (`70757aa9-…`, corte con audio de 212.5 s que subió el usuario; respaldo con los planetas, Plutón y el ADN; fila de Supabase al día).
- **Video de `alg-0a` en estilo neón** (`video/conjunto-neon`, 297 s, 1080×1920, sin voz; `sh video/conjunto-neon/build.sh`, unos 6 min; pruebas `tests/conjunto-neon.test.js`). Pedido del usuario el 2026-11-27 como **modelo de los videos del curso de Álgebra**: fondo negro, **sin cuadrícula**, trazos finos que brillan, solo blanco + el morado del curso (`#B18CFF`) + un rosa que combina (`#FF6FB5`, para lo que no pertenece), **letra fina** (Jost 300–340 en rótulos, fuentes de KaTeX en fórmulas, como su video de referencia), 4 a 5 minutos, cada concepto y notación explicados. Usa el guion (`data.js`) de `video/conjunto-lamina` y corre un 3.5 % más rápido (`K` en `index.html`) para no pasar de 5 min. **Solo se entrega el mp4 en 1080 y el `.srt`** (nada en 720). Entregado en `Downloads/Zuka_Conjuntos_neon`; espera su ID de Bunny (al recibirlo: `clip.bunny` + `duration` de `alg-0a`).
- **Video de `alg-0a` en «modelo lámina»** (`video/conjunto-lamina`, 308 s, 30 fps, sin voz; `sh video/conjunto-lamina/build.sh`, unos
  12 min; pruebas `tests/conjunto-lamina.test.js`; diseño en su `TREATMENT.md`). Lo pidió el usuario después de la versión estudio: videos
  **consecuentes con la lámina del mundo** (`plate` de `js/worlds.js`: tinta teñida con el color del mundo, retícula, trazo blanco, un
  solo acento, cursiva de libro con borde), **rigor matemático**, animación sencilla, lenguaje llano con intuición, y **cada concepto y
  cada notación explicados aunque dure 4 o 5 minutos**. Pantalla en tres franjas: rótulo arriba, diagrama en el centro (el mismo V de las
  vocales casi todo el video), escritura formal abajo. 13 escenas con tiempos relativos en `data.js`. Entregado en
  `Downloads/Zuka_Conjuntos_lamina`. Está en Bunny (`2c656c56-…`, corte corto con audio de 249.4 s) y fue el video de `alg-0a` hasta que lo reemplazó el de Plutón. **El usuario eligió este modelo para los videos de sus cursos** (2026-11-17; descartó la
  versión estudio). Aún no ha pedido rehacer las demás lecciones: esperar a que lo diga. Al hacerlas: otro mundo = su color de acento y su diagrama; al recibir el ID de Bunny, cambiar `clip.bunny` +
  `duration` de `alg-0a` y sus `scenes` de respaldo (vocales, «salsa»).
- **Serie lámina de Álgebra (en curso, pedida por el usuario el 2026-11-17): un video por lección de todos los mundos, ~5 min,**
  en el modelo lámina que el usuario eligió. Motor común `video/lamina/` (`kit.js` dibujo y mini-TeX propio: `\frac`, `\sqrt`, `^{}`,
  `_{}`, `\bar`, `\op{Σ}{…}{…}`, `\hl` acento, `\no` negación, `\s{n}` aparición, `\id{…}` cajas; `timeline.js` pone portada desde la
  lámina del mundo y resumen; `plates.js` copia las láminas con `node video/lamina/tools/plates.js`; `films/<nombre>.js` = `FILM` con
  escenas `{ id, name, dur, caps, narr, ev, draw(t) }`). Fórmulas y rótulos con barras SIEMPRE en `R\`…\`` (una barra en '…' se
  come la letra: `python video/lamina/tools/rawify.py` lo arregla). Antes de renderizar: `node video/lamina/tools/check.js <película>`
  (ritmo ≤ 3.25 palabras/s, rótulos ≤ 31 letras y legibles) y `node --test tests/lamina.test.js` (lección, mundo, número, siguiente,
  ejemplos que no salen en los ejercicios: `node video/lamina/tools/lesson.js <id>` los muestra). Render: `sh video/lamina/build.sh
  <películas…>` (copia congelada, 3 reintentos, ~11 min por video; deja `out/<nombre>/`); no correr capturas pesadas a la vez.
  **Escritas las 42 películas** (todas las lecciones de Álgebra menos `alg-0a`, que tiene `video/conjunto-lamina`; la prueba lo
  exige): de `tipos` a `ecuaciones`, un archivo por lección en `films/`. `\log` y `\ln` van en letra de libro; los rótulos miden su
  alto (una fracción en el primer renglón baja el segundo). Cola de render: `out/cola.txt` (un `build_<nombre>.txt` por video).
  Entrega en `Downloads/Zuka_Lamina_<mundo>`; al recibir los ID de Bunny, poner
  `clip.bunny` + `duration` y cambiar las `scenes` de respaldo a los ejemplos del video.
- Álgebra unidad 1, **un video por lección** (nuevos, fondo `fondo_algebra_vivo.png`, zoom y 3D; carpetas
  `video/clase_alg_u1_*`, plantilla `video/mk_alg_class.py` + `video/alg_u1_fx.py`; borrador escena por escena con
  `bash video/render_each.sh carpeta archivo.py Escenas…`): A5 `alg-13b` (A3 y A4 quedaron reemplazados por R1–R3 y C1–C3) (A3 quedó reemplazado por R1–R3). Mientras llegan los ID, las lecciones siguen con sus videos viejos; al recibirlos, poner
  `clip.bunny` + `duration` y **quitar `more`** (y ajustar `tests/pistas.test.js` y `tests/contenido.test.js`,
  que hoy comprueban los ID viejos y la parte 2).
- Álgebra, **razones desde cero** (spec `2026-11-11-razones-desde-cero`, sin zoom ni 3D, mundo `razones`): la antigua `alg-12`
  se partió en `alg-12` (R1 razones, `video/clase_alg_u2_r1_razones`), `alg-12e` (R2 proporciones y magnitudes,
  `…_r2_proporciones`) y `alg-12f` (R3 regla de tres, `…_r3_regla_tres`). Hoy solo tienen escenas; al recibir cada ID
  poner `clip.bunny` + `duration`. Reemplazan a la Clase 2, la regla de tres vieja, A3 y E3. Los videos se revisan
  solos al renderizar: `alg_u1_fx.py` anota en `videos/layout_warnings.txt` textos que se salen, se enciman, quedan
  cortados por un recuadro o tapados por una figura o una línea (corregir hasta que no quede ninguno).
- Álgebra, **porcentajes desde cero** (spec `2026-11-11-porcentajes-desde-cero`, sin zoom ni 3D, mundo `razones`): la
  antigua `alg-13` se partió en `alg-13` (C1 qué son, `video/clase_alg_u2_c1_porcentajes`), `alg-13c` (C2 aumentos y
  descuentos, `…_c2_aumentos`) y `alg-13d` (C3 cambios sucesivos, `…_c3_sucesivos`). Hoy solo tienen escenas; al recibir
  cada ID poner `clip.bunny` + `duration`. Reemplazan a los dos videos viejos de porcentajes.
- Álgebra, **progresiones desde cero** (spec `2026-11-11-progresiones-desde-cero`, sin zoom ni 3D): la antigua `alg-14` se partió
  en `alg-14` (P1 sucesiones y aritméticas, `video/clase_alg_u3_p1_aritmeticas`), `alg-14b` (P2 suma aritmética,
  `…_p2_suma_aritmetica`), `alg-14c` (P3 geométricas, `…_p3_geometricas`, ya en Bunny) y `alg-14d` (P4 suma geométrica e infinita,
  `…_p4_suma_geometrica`). Hoy solo tienen escenas; al recibir cada ID poner `clip.bunny` + `duration`. Reemplazan a la
  Clase 5 (`video/clase_progresiones`).
- Álgebra unidad 1, **ejemplos resueltos** E4–E5 (`video/clase_alg_u1_ej_*`, escena `ExScene`): un video por
  lección para justo después del de conceptos; al recibir su ID va en `more: [{ bunny, duration }]` **sin `after`**.
- **Nuevo video de `alg-11` en estilo Scale Zoom Explainer** (`video/naturales-zoom`, 118 s, mismo motor `zoomkit.js` que
  la Pradera, con ℕ y ℤ de doble trazo; `sh video/naturales-zoom/build.sh`, unos 5 min). Un solo zoom por cuatro niveles:
  manzanas → fila de naturales → hueco a la izquierda del 1 (termómetro 2 − 5 = −3, nacen los enteros) → el cero como
  espejo (4 y −4, mar y deuda) → ℕ ⊆ ℤ. Entregado en `Downloads/Zuka_Valle_zoom` con `.srt` y narración; espera su ID
  de Bunny (es alternativa a la versión en lápiz: el usuario elige cuál sube).
- **Valle de los Números en zoom, lecciones 2 a 6** (mismo estilo y motor que `naturales-zoom`; un solo proyecto
  `video/valle-zoom`, `index.html?f=<nombre>` carga `films/<nombre>.js`; `zoomkit.js` ampliado con fracciones `{fr: [n, d]}`,
  rayita de período `{ov}` y ℚ ℝ 𝕀 ∀ ⇒; piezas comunes en `valle.js`; `sh video/valle-zoom/build.sh [nombre …]`, unos 5 min
  cada uno, deja `out/<nombre>/`): `racionales` (`alg-11b`, 128 s), `reales` (`alg-11c`, 138 s), `campo` (`alg-12b`, 129 s),
  `consecuencias` (`alg-12c`, 141 s), `orden` (`alg-12d`, 124 s). Mismos ejemplos que los videos actuales (las escenas de
  respaldo siguen valiendo). Entregados en `Downloads/Zuka_Valle_zoom_2a6`; esperan su ID de Bunny: al recibirlo, cambiar
  `clip.bunny` + `duration` de esa lección.
- **Mercado de las razones en zoom, lecciones 1 a 6** (mismo proyecto `video/valle-zoom`; hilo: Ana, Beto y Caro en el
  mercado, según `docs/storytelling-videos.md`): `razones` (`alg-12`), `proporciones` (`alg-12e`), `reglatres` (`alg-12f`),
  `porcentajes` (`alg-13`), `aumentos` (`alg-13c`), `sucesivos` (`alg-13d`), 123–135 s. Mismos ejemplos que los videos actuales.
  Entregados en `Downloads/Zuka_Mercado_zoom`; esperan su ID de Bunny: al recibirlo, poner `clip.bunny` + `duration`.
- **Torres de Potencias en zoom, lecciones 1 a 4** (mismo proyecto `video/valle-zoom`; token `{rad, idx}` para raíces):
  `potencias` (`alg-21a`), `leyes` (`alg-21b`), `raices` (`alg-22a`), `radicales` (`alg-22b`), unos 130 s. Ejemplos nuevos, que
  no salen en los ejercicios. **Ya están en Bunny y puestos en las lecciones** (130–131 s), con las escenas de respaldo
  al día y sin la parte 2 vieja de `alg-21b`.
- **Escalera de Sigma en zoom, lecciones 1 a 5** (mismo proyecto `video/valle-zoom`; tokens `{big: 'sum'|'prod', hi, lo}` para Σ y Π
  y `{sub}` para subíndices): `sucesiones` (`alg-14`), `sumaarit` (`alg-14b`), `geometricas` (`alg-14c`, ya tiene video en Bunny:
  el usuario elige), `sumageo` (`alg-14d`), `sumatoria` (`alg-15`), 130 s. Usan los ejemplos de las escenas de respaldo más
  algunos nuevos; `tests/sigma-zoom.test.js`. **Ya están en Bunny y puestos en las lecciones** (130 s cada uno; el de `alg-14c` reemplazó al video viejo P3).
- **Taller de los Bloques en zoom, lecciones 1 a 4** (mismo proyecto `video/valle-zoom`; bloques algebraicos `blk` y `cube` en
  `valle.js`): `polinomios` (`alg-23a`), `notables` (`alg-3`), `binomio` (`alg-24c`), `factorizacion` (`alg-24b`), 130 s.
  Ejemplos nuevos (las escenas de respaldo de estas lecciones repiten los de sus ejercicios: al recibir los ID, cambiarlas a
  los del video); `tests/bloques-zoom.test.js`. Entregados en `Downloads/Zuka_Bloques_zoom`; esperan su ID de Bunny. Estas
  lecciones aún tienen ejercicios de opción múltiple y sin pistas.
- **Fuente de la Parábola en zoom, lecciones 1 a 4** (mismo proyecto `video/valle-zoom`; ejes y curvas `axes`, `curve` en
  `valle.js`): `complejos` (`alg-23c`), `lineales` (`alg-1`), `parabola` (`alg-4a`, su video viejo `video/clase_cuadratico`
  sigue sin ID: el usuario elige), `cuadraticas` (`alg-4`), 130 s. Hilo: el chorro de la fuente de Caro y = −x² + 4x + 1.
  Ejemplos nuevos; `tests/fuente-zoom.test.js`. Entregados en `Downloads/Zuka_Fuente_zoom`; esperan su ID de Bunny (al
  recibirlos, poner las escenas de respaldo con los ejemplos del video).
- **Cordillera Cúbica en zoom, lecciones 1 a 3** (mismo proyecto `video/valle-zoom`; cordillera `ridge`, vía `rail` y escala
  vertical `M.sy` en `valle.js`): `division` (`alg-23b`), `residuo` (`alg-92`), `ceros` (`alg-93`), 130 s. Hilo: la
  cordillera de Ana P(x) = x³ − 2x² − 5x + 6 con la vía a altura 0 (Beto apuesta por un cruce en 2; la de Caro,
  x³ − 3x² + 4x − 2, esconde 1 ± i). Ejemplos nuevos; `tests/cubica-zoom.test.js`. Entregados en
  `Downloads/Zuka_Cordillera_zoom`; esperan su ID de Bunny (al recibirlos, poner las escenas de respaldo con los ejemplos
  del video). `alg-92` y `alg-93` aún tienen ejercicios de opción múltiple y sin pistas.
- **Río de las Asíntotas en zoom, lecciones 1 a 4** (mismo proyecto `video/valle-zoom`; río vertical `river` y hueco `hole`
  en `valle.js`): `dominio` (`alg-25a`), `fracciones` (`alg-25b`), `sistemas` (`alg-101`), `parciales` (`alg-102`), 130 s.
  Hilo: el río (asíntota): el sendero de Beto, el estanque de Ana y Beto, el bote de Caro y la curva de dos ríos.
  Ejemplos nuevos; `tests/asintotas-zoom.test.js`. Entregados en `Downloads/Zuka_Rio_zoom`; esperan su ID de Bunny. Al
  recibirlos, cambiar las escenas de respaldo (las de `alg-25a` y `alg-25b` repiten hoy los ejercicios) por los ejemplos
  del video. Estas lecciones aún tienen ejercicios de opción múltiple y sin pistas.
- **Selva Exponencial en zoom, lecciones 1 a 4** (mismo proyecto `video/valle-zoom`; laguna `lagoon` y lirios `pad` en
  `valle.js`): `lirios` (`alg-71`), `interes` (`alg-13b`), `logaritmos` (`alg-72`), `ecuaciones` (`alg-73`), 130 s. Hilos:
  la laguna de Caro (lirios que se duplican) y los ahorros de Beto (2 000 000 al 6 % anual). Ejemplos nuevos;
  `tests/exponencial-zoom.test.js`. Entregados en `Downloads/Zuka_Selva_zoom`; esperan su ID de Bunny (al recibirlos, poner
  las escenas de respaldo con los ejemplos del video). `alg-13b` y `alg-73` ya tienen otros videos sin ID (A5 y Clase 13):
  el usuario elige. `alg-71` y `alg-72` aún tienen ejercicios de opción múltiple y sin pistas.
- **Video de bienvenida al curso de Álgebra** (`video/valle-zoom/films/intro.js`, 108 s, mismo motor zoom con capturas
  reales de la app en un celular; capturas con `node video/valle-zoom/tools/capture-intro.mjs` y la app servida en el puerto
  5191; `FILM.preload` en `index.html`; `tests/intro-algebra.test.js`): recorrido, diez mundos, un mundo con PDF, jefe y
  evaluación, video y juegos de una lección, pista, Clips y progreso. Entregado en `Downloads/Zuka_Bienvenida_algebra`;
  aún no está en la app (espera su ID de Bunny y un lugar donde mostrarlo, p. ej. al abrir el curso por primera vez).
  Si cambia la interfaz, volver a capturar. **Versión video-shotcraft** (la que pidió el usuario, más creativa; Remotion en
  `video/bienvenida`, `npm install` una vez, diseño en `video/bienvenida/DISENO.md`): nueve tomas de las fichas de shotcraft
  adaptadas a vertical (máquina de escribir, foco sobre el recorrido, carrusel 3D de los 10 mundos, grúa por la Pradera,
  escaneo del PDF, pila de pantallas, escaneo del ejercicio con el acierto real, celular de Clips, foto de grupo), 60 s, música
  «House Vibez» (Mixkit). Capturas: `node video/bienvenida/tools/capture.mjs` y `capture-juego.mjs` (app en el puerto 5191);
  render: `node video/bienvenida/tools/render.mjs` (por tramos; el CLI de Remotion se traba cargando la letra). Sin efectos
  de sonido: Freesound no estuvo disponible sin red. Entregado en `Downloads/Zuka_Bienvenida_algebra` (`…_shotcraft.mp4`).
- **Valle de los Números en lápiz** (estilo Tablet Sketch Explainer, lemo-opuscar; `video/valle-sketch`, un solo motor
  `kit.js` + `films/v1.js … v6.js` para `alg-11`, `alg-11b`, `alg-11c`, `alg-12b`, `alg-12c`, `alg-12d`; 177–246 s, sin voz;
  `sh video/valle-sketch/build.sh [vN …]`, unos 40 min por video con 2 trabajadores; deja `out/vN/vN.mp4`, `vN.srt` y
  `vN_narracion.txt`). Entregados en `Downloads/Zuka_Valle_lapiz`, esperan su ID de Bunny: al recibir cada uno, cambiar
  `clip.bunny` + `duration` de esa lección (usan los mismos ejemplos que los videos actuales). El cuadro con zoom muestra
  x ≈ 125–1070 de la hoja: no dibujar texto fuera de ese rango.
- Álgebra unidad 1, **sistemas numéricos desde cero** (spec `2026-11-11-sistemas-numericos-desde-cero`, sin zoom ni
  3D): la antigua `alg-11` se partió en `alg-11` (N1 naturales y enteros, `video/clase_alg_u1_n1_naturales`),
  `alg-11b` (N2 racionales, `…_n2_racionales`) y `alg-11c` (N3 irracionales y reales, `…_n3_reales`). Los tres
  ya están en Bunny. Reemplazan a A1 y E1 (`alg-11`).
- Álgebra unidad 1, **axiomas desde cero** (spec `2026-11-11-axiomas-desde-cero`, sin zoom ni 3D): la antigua `alg-12b`
  se partió en `alg-12b` (F1 campo, `video/clase_alg_u1_f1_campo`), `alg-12c` (F2 consecuencias: resta, división,
  signos, cancelativa, `…_f2_consecuencias`) y `alg-12d` (F3 orden y valor absoluto, `…_f3_orden`). Los tres ya están
  en Bunny. Reemplazan al video viejo de la Clase 7 y a A2/E2.
- Álgebra: (la Clase 4 de interés quedó reemplazada por A5), Clase 6 sumatoria
  (`alg-15`), Clase 8 potencias (`alg-21a`), Clase 9 leyes de exponentes (`alg-21b`, parte 2 en `more`
  con `after: 6`), Clase 10 raíces (`alg-22a`), Clase 11 radicales (`alg-22b`), Clase 12 polinomio cuadrático
  (`alg-4a`, `video/clase_cuadratico`), Clase 13 ecuaciones exp./log. (`alg-73`, `video/clase_ecuaciones_exp_log`).
- **Trigonometría completa en zoom** (estilo Scale Zoom Explainer, proyecto `video/trig-zoom`, motor de `valle-zoom` + `trig.js`;
  Noto Sans solo para θ α β ω y superíndices; spec `2026-11-15-trig-zoom`, tratamiento `video/trig-zoom/TREATMENT.md`,
  pruebas `tests/trig-zoom.test.js`). Un video por lección (130 s, sin nombres de personas: rueda, reloj, cometa, faros,
  noria, nave…): `grados` `arco` `soh` `notables` `seis` `unitaria` `signos` `amplitud` `periodo` (Mar de las Ondas),
  `inversas` `identidades` `demostrar` `suma` `doble` `ecuaciones` `senos` `cosenos` (Faro de los Ángulos), `polar`
  `demoivre` `raices` (Galaxia Polar; `raices` es el video de la lección `trig-153`). `sh video/trig-zoom/build.sh
  [nombre …]` (unos 3 min cada uno; **no correr capturas de navegador a la vez**: se cuelga), `check.sh` (ritmo y lectura)
  y `sheet.sh` (hoja de contacto). Entregados en `Downloads/Zuka_Trig_zoom`; esperan su ID de Bunny: al recibirlo, poner
  `clip.bunny` + `duration` y cambiar las escenas de respaldo por los ejemplos del video. Reemplazan a T1–T20 (manimgl).
- Trigonometría unidad 1: T1–T9 (`trig-41a`, `trig-41b`, `trig-1`, `trig-2`, `trig-42c`, `trig-3`,
  `trig-43b`, `trig-44a`, `trig-44b`).
- Trigonometría unidad 2: T10–T17 (`trig-45`, `trig-4`, `trig-47b`, `trig-48a`, `trig-48b`, `trig-49`,
  `trig-46a`, `trig-46b`). En estas clases `zoom_to` (en su `mb_common.py`) no deja que el objetivo se salga
  por los lados y desvanece el encabezado mientras dura el zoom.
- Trigonometría unidad 3: T18 (`trig-151`), T19 (`trig-152`) y T20 (raíces, hoy lección `trig-153`, solo con escenas).
- Cálculo: faltan lecciones de su cronograma (ver spec `2026-11-07-cronograma-algebra-calculo`).
- El resto de Álgebra aún tiene ejercicios de opción múltiple y
  sin pistas.

## Auditoría del 2026-11-26

Informe y estado de cada hallazgo en `docs/auditoria-2026-11-26.md` (pruebas `tests/auditoria-arreglos.test.js` y `tests/auditoria-6-20.test.js`). Lo que deja para sesiones nuevas:
- **Pantallas completas** (`js/tapa.js`): lo que se abre en `#overlay` o `#auth` deja inerte lo de atrás y recibe el foco solo; una pantalla nueva ahí no tiene que hacer nada. Una capa completa nueva con otro id debe tapar lo suyo y, si convive con esas, añadirse a `otra` en `tapaSync`.
- **Colores de estado como letra**: `--ok-ink`, `--bad-ink`, `--gold-ink`, `--fire-ink` (nunca `--ok`/`--bad` como color de texto). **Letra mínima 12 px** en `css/styles.css` y zona táctil de 44 px con `::after` en `.icon-btn`, `.hint-btn` y `button.tb-stat`.
- **Errores de producción**: `js/errores.js` los manda a la tabla `errores_app` de Supabase (solo la lee el administrador; se mira en el editor de tablas). En `localhost` no manda nada.
- `tools/servir.js` solo atiende a este computador (`--red` para probar desde el celular). Los informes de la skill `threat-model` van en `threat-model/`, fuera de git y de Vercel.
- El banco de simulacros (`instituciones/banco.json`) son los mismos ejercicios de las lecciones: sus respuestas son públicas por diseño; lo que no se filtra son las preguntas que escribe el docente.

## Presencia: quién está en línea (2026-12-04)

Spec `2026-12-04-presencia-en-linea`, pruebas `tests/presencia.test.js`. El administrador ve en `/admin#enlinea` («En línea», bajo
Personas) quién usa la app ahora, como en Teams: en línea, en pausa o no conectado. `js/presencia.js` (después de `cuenta.js`; el
panel también lo carga) manda un latido cada 45 s con `presencia_marca` (`activo` / `pausa` / `fuera` y dónde está) y tiene las reglas
puras (`presenciaEstado`: en línea hasta 100 s de un latido activo, pausa hasta 3 min, luego no conectado); el panel lee
`admin_presencia()` cada 20 s y decide con la hora del servidor. En `localhost` no late (`?presencia` lo prueba). Migración
`20261204000003_presencia.sql`: **aplicada en Supabase el 2026-12-04** (con permiso del usuario). Maqueta: `/tests/admin-maqueta.html#enlinea`.
