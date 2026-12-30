# Aritmética: mover primero, responder después y siempre «Comprobar»

Pedido del usuario (2026-12-30): «deja que la persona use e interactúe con la animación para que pueda luego responder; además no
quiero que al mover y dar con la respuesta califique automáticamente, sino que siempre haya que darle comprobar, y si falla darle la
retroalimentación; hazlo para todas las lecciones de todos los mundos». Vale para las 51 lecciones de los 12 mundos de Aritmética.

## Qué cambia

1. **La escena se mueve desde el principio.** Ya no hay que predecir antes de tocar: la figura va arriba, viva, y la pregunta debajo.
   La opción se puede cambiar cuantas veces se quiera.
2. **Nada se califica solo.** Al mover, la escena, la cuenta y la frase siguen respondiendo (dicen qué se ve, no si está bien). El botón
   de abajo dice «Comprobar» y se activa con el primer movimiento; solo al tocarlo se mira la meta y la respuesta. Vale también para las
   fichas, las casillas, los conjuntos, los signos y el orden de las operaciones (se elige la operación y se comprueba).
3. **Si falla, se explica.** El recuadro de la idea se vuelve «Todavía no» y dice qué revisar. Primero la escena (`ayuda`: qué hay que
   conseguir y dónde mirar); con la escena lista, la respuesta (`no[k]`: por qué esa opción falla). Nunca trae la respuesta. Se puede
   seguir moviendo y comprobar de nuevo. Desde el segundo fallo aparece «Ver cómo era», que resuelve y explica: nadie se queda trabado.
4. **Las explicaciones que corren solas se pueden manejar.** Debajo llevan un deslizador: se arrastra para adelantar, devolver y dejar
   la animación en cualquier punto; «Continuar» la retoma. No piden respuesta, así que siguen con «Seguir».
5. **Los juegos de lanzar** (el último de cada lección) ya no salen al soltar: se pone la perilla y se toca «Probar».

## Cómo se escribe

- `xpNarra` marca cada paso con `revisa: true` y cada explicación con `recorre: true`; el motor (`js/explora.js`) hace el resto.
- Avisos: `js/explora-ari-avisos-<mundo>.js`, `xpAvisa('<lección>', [[ayuda, [no0, no1, no2]], …])`, una fila por paso que se responde (en
  orden; sin `muestra` ni `cierre`). La opción buena lleva `null`. Los pasos sin pregunta, solo `[ayuda]`.
- Lección nueva de Aritmética = sus avisos (lo exige `tests/ari-comprobar.test.js`). Ver los pasos: `node tools/ari-avisos.js <mundo>`.
