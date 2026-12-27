# Clase con tutor: Zuka más socrática y guiada (2026-12-09)

> **Retirada de la app el 2026-12-26**: el usuario no quiere lecciones con aspecto de chat. La explicación vuelve a ser Explora.

## Qué pidió el usuario

Reestructurar Zuka para que el enfoque sea **más socrático** y el aprendizaje **más guiado**, **reutilizando lo ya creado**, con
las reglas de su texto «clase interactiva con tutor»: arriba una figura fija, abajo una conversación; el tutor escribe, mueve la
figura y se detiene solo cuando el estudiante tiene que hacer algo. No entrega la respuesta: pregunta, deja predecir, deja
comprobar con las manos y solo entonces nombra la idea y escribe la cuenta. Cada opción equivocada tiene su propia pista, que
apunta al error de quien la eligió, y se vuelve a intentar. Pregunta nombre (opcional) y nivel, y ramifica. Tono cálido, de tú,
frases cortas, sin emojis. Cierra con resumen y una pregunta que conecta todo.

## Caminos considerados

1. **Una página aparte por clase** (el artifact del texto original). Se ve bien, pero no reutiliza nada: habría que rehacer 500
   lecciones a mano y vivirían fuera del progreso, los candados y los ejercicios.
2. **Reescribir Explora** para que sea conversación. Toca el motor que usan 507 lecciones y unas 60 pruebas: mucho riesgo.
3. **Elegido: un reproductor nuevo encima de Explora.** `tutorPlayer` usa las mismas escenas (`XPD`), la misma lógica pura
   (`XP`), la misma memoria (`XP_MEM`) y el mismo corte por capítulos (`xpRuta`, `xpTramo`), y cambia solo la forma: figura
   arriba, conversación abajo. Lo socrático de cada lección va en un **guion** corto (`TUTOR[id]`) que añade preguntas alrededor
   de los pasos que ya existen. Una lección sin guion sigue con Explora, igual que hoy. Se avanza por lecciones, como el piloto
   de «El error enseña».

## Cómo queda

- `js/tutor.js` (antes de `player.js`; `makePlayer` prueba primero `tutorPlayer`), estilos `css/tutor.css`, guiones
  `js/tutor-<lección>.js`. Ninguno se llama `explora-*` (esas pruebas tratan esos archivos como explicaciones).
- **Guion**: `TUTOR[id] = { saludo, pasos: { [índice del paso de Explora]: { antes: [actos], despues: [actos] } }, salta: { repaso: [índices] }, final, nota }`.
  Actos: `{ di }` (el tutor habla), `{ elige, opciones: [{ t, ok } | { t, pista }], bien }` (pregunta; cada equivocada con su
  pista), `{ vamos: índice }` («¿cómo vamos?»; deja ver otra vez la explicación de ese paso). Un acto con `solo: 'cero'` (o
  `'medio'`, `'repaso'`) sale solo para ese nivel: la idea previa y la pista antes de la pregunta difícil son actos `solo: 'cero'`.
- **Orden de cada concepto**: pregunta de predicción (`antes` del paso `muestra`) → la figura lo muestra (los momentos de la
  explicación entran como mensajes del tutor) → «tu turno» sobre la figura → al cumplir, ánimo y la idea con su cuenta.
- **Lógica pura** (se prueba en Node): `tutorActos(def, guion, nivel, lo, hi)` arma la lista de actos del tramo;
  `tutorResponde(acto, i)`; `tutorAnimo(aLaPrimera, n, nombre)` (distinto si acertó a la primera o tras fallar);
  `tutorRevisa(id, guion, def)` devuelve los problemas de un guion (una sola correcta, pista propia y distinta por cada
  equivocada, ninguna pista trae la respuesta, índices válidos, pregunta final, sin emojis, mensajes cortos).
- **Pantalla**: celular = figura fija arriba (hasta 42 % del alto), conversación debajo y el botón del tramo al fondo; desde
  900 px, dos columnas. El texto entra palabra a palabra con indicador de «escribiendo» y se adelanta con un toque. Se puede
  reiniciar el tramo en cualquier momento. Respeta «reducir movimiento» y los dos temas (hereda los de Explora).
- **Nombre y nivel**: se preguntan una vez (`S.tutorNombre`, `S.tutorNivel`; quedan en el dispositivo) y se cambian al reiniciar.
- **Volver a lo de antes**: botón «Explicación clásica» en la cabecera (cambia a Explora en el acto) y Ajustes → «Clase con tutor».
- Un fallo en una pregunta del tutor **no quita vidas** ni cuenta en la medida de ejercicios: es conversación.

## Fuera de esta entrega (decisiones)

- **Preguntas libres al tutor con IA**: el tutor de IA se quitó de la app el 2026-12-01 y volver a ponerlo es decisión del
  dueño (costo, función de Supabase, aviso de respuestas generadas). El panel deja el lugar, pero no se añade.
- **Voz**: la clase con tutor va sin narración (los mensajes nuevos no tienen audio y mezclar frases con y sin voz se oye roto).
  La explicación clásica conserva su voz.
- three.js: no hace falta; las figuras son las de Explora (SVG).

## Estado

- Piloto: `icf-ma-lineal-1` (Preicfes, Matemáticas, «pendiente»), guion `js/tutor-icf-ma-lineal-1.js`. Pruebas
  `tests/tutor.test.js`; robot `tests/robot-tutor.js` (`await __tutor.run(id, { falla: true })` recorre la clase, también con
  respuestas equivocadas, y avisa de desbordes).
- Siguiente, cuando el usuario apruebe el piloto: escribir guiones por mundos (un guion son unas 60 líneas; la prueba revisa
  todos los que existan).

## Segunda entrega (2026-12-09): método «profesor» y lección de electricidad

El usuario pasó como referencia un proyecto de código abierto (licencia MIT) que convierte un asistente en profesor particular.
No es código que se pueda poner en la app (son instrucciones para un asistente que conversa y busca en la web), así que **no se
copió nada**: se tomaron cuatro ideas de su método y se escribieron para el tutor por guion de Zuka.

| Idea del método | En Zuka |
|---|---|
| Pistas que crecen: cada petición da un empujón algo mayor, nunca la respuesta | Botón «Dame una pista» en cada «Tu turno». `pistas: [...]` en el paso del guion y, de última, la `pista` del paso de Explora (`tutorPistas`, `tutorPista`). Pedir pista cuenta como no haberlo logrado a la primera |
| Diario de errores y repaso corto de lo que se está olvidando | Las preguntas falladas se anotan (`S.tutorErr[lección]`, clave «paso:orden»). Al empezar una parte posterior vuelven hasta dos como calentamiento (`tutorRepaso`); la que sale a la primera se borra del diario |
| Si no se entendió, explicar desde otro ángulo, no repetir | Cada «¿cómo vamos?» lleva `otra`: otra comparación, que se dice antes de volver a mostrar la figura. La prueba lo exige |
| Reconocer el avance sin puntajes | Rachas: cada tres aciertos seguidos a la primera el tutor lo dice. El robot del tutor cambia de gesto (piensa, duda, celebra) |

Quedó fuera, igual que antes: preguntas libres, «explícamelo tú» (el estudiante escribe y alguien lo lee) y buscar recursos en la
web. Las tres necesitan un modelo de IA en vivo, que sigue quitado de la app.

Segunda lección con tutor: `icf-cn-electrico-1` (circuitos, ley de Ohm, serie y paralelo, potencia), `js/tutor-icf-cn-electrico-1.js`.
18 predicciones sacadas de la vida diaria (la manguera, el forro del cable, las luces de Navidad, el recibo, «se va la luz»), dos
pausas «¿cómo vamos?» y pistas propias en los «Tu turno» más difíciles. La nota de honestidad dice que el agua es una comparación
y que los circuitos son ideales.

## Tercera entrega (2026-12-09): ritmo y todo el Preicfes

Pedido del usuario: «las explicaciones pasan muy rápido en el chat» y «que todas las lecciones sigan este método; aplícalo a todo
el Preicfes».

**Ritmo.** Dentro de la clase con tutor, la explicación ya no avanza sola con los tiempos de Explora: el motor de `muestra` le pide
al tutor que diga cada momento (`api.decir`) y el momento siguiente no empieza hasta que el estudiante toca **«Sigue»**. Después de
cada «Tu turno», la idea queda a la vista con otro «Sigue». El tutor escribe palabra a palabra a 70 ms (antes 26) y deja leer
0.6 s + 0.15 s por palabra, hasta 4.5 s (`tutorLectura`); un toque en la conversación adelanta. La explicación clásica no cambia.

**Todo el Preicfes.** Las 190 lecciones `icf-` con explicación tienen guion (`js/tutor-<lección>.js`), con una pregunta antes de cada
explicación. La prueba exige guion para toda lección `icf-` nueva. Los guiones viajan en el paquete del Preicfes
(`TUTOR` cuenta como `EXPLORA` en `tools/empaquetar.js`; nadie depende de un guion). Herramienta para escribir y revisar:
`node tools/tutor-leccion.js <lección>` (los pasos), `--lista <prefijo>` y `--revisa [ids]` (las reglas de `tutorRevisa`, que
ahora también exigen la pregunta antes de cada explicación, algo para quien empieza de cero, algo que se salta quien repasa y dos
pausas «¿cómo vamos?»). Robot: `__tutor.todas('icf-')` recorre todas en modo rápido (sin animaciones) y devuelve las que fallan.

Revisión independiente de esta entrega (mismo día), arreglos:
- «Dame una pista» usa solo las `pistas` del guion; sin ellas, la `pista` del paso de Explora, salvo si es la reacción a un error
  («Esa…», «Eso…», «Así no…»), que en Explora sale después de equivocarse. Antes la de Explora se añadía al final y repetía.
- Con «Sigue», el momento ya no espera además el tiempo de lectura (el botón marca el ritmo).
- Pesos con «$» en un guion de economía (la app lo lee como fórmula): ahora «pesos». Varias ayudas `solo: 'cero'` y pistas que
  resolvían el «tu turno» se reescribieron para orientar sin dar la cuenta.
