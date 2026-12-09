// Clase con tutor de icf-en-inferencia-2 (hecho u opinión, opinión con razón, aceptar y cambiar de idea, de quién es la opinión).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-inferencia-2'] = {
    saludo: 'Hoy vas a separar lo que se comprueba de lo que alguien piensa, y a descubrir de quién es cada opinión en un texto en inglés.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('«Bogotá is 2 600 metres above sea level» y «Bogotá is the best city». ¿Qué diferencia hay?', [
        no('La segunda es mentira', 'No es mentira: para mucha gente es cierto. ¿Se puede medir «la mejor»?'),
        si('La primera se mide; la segunda depende de quien la dice'),
        no('Las dos son opiniones', 'La altura se mide con un aparato y da lo mismo quién mida. ¿Pasa eso con «la mejor»?'),
      ], 'A eso se le llama opinar. Mira.'),
      2: q('«The town should plant more trees.» ¿Es hecho u opinión?', [
        no('Hecho: los árboles existen', 'Que existan árboles es un hecho, pero la frase dice lo que alguien cree que es mejor. ¿Todos estarían de acuerdo?'),
        si('Opinión'),
        no('Hecho, porque se puede hacer', 'Que algo se pueda hacer no lo vuelve comprobable. Fíjate en «should».'),
      ], 'Hay palabras que delatan una opinión.'),
      4: {
        antes: [{ elige: 'Opinión: «Students should have a longer break.» ¿Cuál sería una razón que la sostiene?', opciones: [
          no('«The school has a big yard»', 'Une con «because» y escúchalo: ¿un patio grande explica por qué el descanso debe ser más largo?'),
          si('«They come back more focused after resting»'),
          no('«Breaks are at ten o\'clock»', 'Eso es un dato, pero no responde el porqué. ¿Qué cambia si el descanso es a las diez?'),
        ], bien: 'Mira cómo se prueba una razón.' }],
        despues: [{ vamos: 4, otra: 'Es como pedir permiso en casa: «quiero salir» es la opinión; «porque ya terminé la tarea» es la razón que convence. Sin el porqué, no hay trato.' }],
      },
      5: { pistas: ['Une cada opción con «because» y escucha si suena.', 'Busca la que explique un daño de las bolsas.'] },
      6: q('«You are right that the bus is cheap, but I don\'t agree that it is fast.» ¿Qué piensa quien habla?', [
        no('Que está de acuerdo en todo', 'Acepta una parte, sí. Pero hay un «but». ¿Qué rechaza después?'),
        no('Que el bus es caro y lento', 'Mira bien la primera parte: «you are right that the bus is cheap».'),
        si('Que es barato, pero no rápido'),
      ], 'Aceptar algo no es aceptarlo todo.'),
      7: { antes: [{ solo: 'cero', di: '«I see your point» es «entiendo lo que dices», no «estoy de acuerdo». Y «still» es «todavía»: sigue pensando igual.' }] },
      8: {
        antes: [{ elige: '«Some parents say homework is useless. However, I believe it helps.» ¿Qué opina el autor?', opciones: [
          no('Que las tareas no sirven', 'Esa idea viene con «some parents say»: la dicen otros. ¿Qué dice él después de «however»?'),
          si('Que las tareas ayudan'),
          no('No se sabe, solo cuenta lo que otros dicen', 'Sí se sabe: hay un «I believe». Ahí habla él.'),
        ], bien: 'En un texto puede haber varias voces. Mira.' }],
        despues: [{ vamos: 8, otra: 'Es como una noticia de fútbol: «los hinchas dicen que el técnico debe irse» no es lo que piensa el periodista. Su voz llega con «en mi opinión».' }],
      },
      9: { pistas: ['Separa la voz de «many people» de la de quien escribe.', 'Busca «in my view»: ahí empieza lo suyo.'] },
      10: q('Un texto dice: «Some people think old buses are dangerous. I think they are not pretty, but they are safe.» ¿Qué opina el autor?', [
        no('Que los buses viejos son peligrosos', 'Eso viene con «some people think». ¿Es su voz o la de otros?'),
        no('Que los buses viejos son bonitos', 'Lee despacio: él acepta que no son bonitos. Eso dice lo contrario.'),
        si('Que no son bonitos, pero son seguros'),
        no('Que todos los buses son seguros', '«Todos» exagera: él habla de los buses viejos, no de todos.'),
      ], 'Mira cómo se separan las voces en el examen.'),
      11: { pistas: ['Lo de los amigos va antes de «I don\'t agree».', 'Él acepta que es pequeño. ¿Qué dice a favor del parque?'] },
    },
    final: { elige: 'Para cerrar: «Many students claim that the library is boring. I disagree: it is quiet, and that helps me study.» ¿Qué opina el autor?', opciones: [
      no('Que la biblioteca es aburrida', 'Esa voz llega con «many students claim». Mira qué dice él después.'),
      si('Que la biblioteca le sirve, porque es tranquila'),
      no('Que la biblioteca es tranquila: es un hecho y ya', 'Que sea tranquila es su razón, pero ¿para qué la usa? Te falta la opinión que sostiene.'),
      no('Que todos deben estudiar allí', 'Habla de él, «helps me». No dice nada de todos.'),
    ], bien: 'Hecho u opinión, de quién es y con qué razón: ya separas las voces.' },
    nota: 'Hecho y opinión no siempre se separan tan limpio: «la ciudad es ruidosa» se puede medir, pero «demasiado» depende de quien escucha.',
  };
})();
