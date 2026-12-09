# Clase con tutor: Zuka más socrática y guiada (2026-12-09)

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
