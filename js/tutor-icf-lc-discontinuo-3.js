// Clase con tutor de icf-lc-discontinuo-3 (textos mixtos: titular, dato, voz y foto; piezas que se completan o se
// contradicen; la conclusión que cabe en todas; la foto que no prueba). Antes de cada explicación, una predicción.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-discontinuo-3'] = {
    saludo: 'Hoy vas a leer una página con muchas piezas a la vez: titular, foto, datos y voces. Yo pregunto y tú pruebas qué aporta cada una.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En una página de periódico hay titular, foto y texto largo. ¿Cuál da los datos con detalle?', [
        no('El titular', 'El titular es corto a propósito. ¿Caben ahí todos los detalles?'),
        no('La foto', 'La foto deja ver, pero no cuenta cifras ni explica. ¿Dónde se explica con calma?'),
        si('El texto'),
      ], 'Cada pieza aporta algo distinto. Mira.'),
      2: q('Una noticia del río trae: titular, «de 3 especies a 11 en cinco años», la voz de un pescador y una foto. ¿Qué pieza dice **cuánto** cambió?', [
        no('El titular', 'El titular da la noticia, pero ¿trae algún número?'),
        si('El dato de las especies'),
        no('La voz del pescador', 'Luis cuenta lo que significó para él. ¿Dice cuántas especies hay?'),
      ], 'Cada una aporta lo que las otras no tienen. Mira.'),
      4: {
        antes: [{ elige: 'Una encuesta dice: «9 de cada 10 exalumnos que contestaron tienen empleo». ¿Qué te preguntarías antes de creer que casi todos tienen empleo?', opciones: [
          no('Nada: 9 de 10 es un número claro', 'Fíjate en «que contestaron». ¿Contestaron todos?'),
          si('Quiénes no contestaron y por qué'),
          no('Cuánto gana cada uno', 'El sueldo es otro tema. La duda está en el grupo que respondió.'),
        ], bien: 'Mira qué trae la otra pieza.' }],
        despues: [{ vamos: 4, otra: 'Es como preguntar en un salón «¿quién trajo la tarea?» y contar solo las manos levantadas: los que no la trajeron no levantan la mano.' }],
      },
      5: { pistas: ['Piensa en cómo se respondía esa encuesta.', '¿Qué necesitaba una persona para poder contestar en una página web?'] },
      6: q('Una tabla dice: menos basura en el parque y más en el río. Un niño del parque dice: «Da gusto jugar aquí». ¿Qué conclusión es justa?', [
        no('La basura se acabó', 'Esa cabe en la voz del niño, pero choca con una parte de la tabla. ¿Qué pasó en el río?'),
        si('La basura bajó en el parque y subió en el río'),
        no('El parque está igual que antes', 'Choca con la tabla y con el niño. Revisa qué dice cada pieza.'),
      ], 'La buena cabe en todas las piezas. Mira.'),
      7: { antes: [{ solo: 'cero', di: 'Un método: toma cada conclusión y pásala por la tabla y luego por la voz. Si una de las dos la contradice, descártala.' }] },
      8: {
        antes: [{ elige: 'Foto: una cancha llena de niños. Pie: «Domingo en el barrio Las Flores». ¿Qué puedes afirmar?', opciones: [
          no('Que en la ciudad los niños juegan mucho', 'La foto es de un barrio. ¿Sabes qué pasa en los demás?'),
          no('Que la cancha siempre está llena', 'La foto es de un día. ¿Sabes cómo está el lunes?'),
          si('Que ese domingo había niños jugando en esa cancha'),
        ], bien: 'Mira por qué las otras dicen de más.' }],
        despues: [{ vamos: 8, otra: 'Una foto es como una ventana abierta un segundo: ves ese pedacito, en ese momento. No ves la calle entera ni lo que pasa mañana.' }],
      },
      9: { pistas: ['Busca las palabras que agrandan: «nadie», «toda la ciudad», «siempre».', 'La que se queda solo en lo que el pie de foto dice (cuándo y dónde) no se tacha.'] },
      10: q('Titular: «Más turistas en el pueblo». Gráfica: de 2 000 a 5 000. Una vendedora: «Vendo más, pero el arriendo se me duplicó». ¿Qué se concluye?', [
        no('A todos en el pueblo les fue mejor', 'Pruébala con la voz de la vendedora. ¿A ella todo le salió mejor?'),
        no('La vendedora vende menos que antes', 'Ella misma dice lo contrario. Vuelve a leer su frase.'),
        si('Llegaron más turistas, aunque no todo fue ganancia'),
      ], 'Mira cómo se prueba cada opción con las tres piezas.'),
    },
    final: { elige: 'Para cerrar: titular «Los jóvenes ya no leen». Gráfica: libros prestados bajaron. Voz: «Leo todo en el celular», dice una joven. ¿Qué crítica al titular es justa?', opciones: [
      no('Ninguna: la gráfica lo prueba', 'La gráfica habla de libros prestados. ¿Y lo que cuenta la joven?'),
      si('Dice de más: bajó el préstamo, pero algunos leen de otra forma'),
      no('Que la joven miente', 'Nada en las piezas dice que mienta. Pon la conclusión a prueba con cada una.'),
    ], bien: 'Qué aporta cada pieza y qué conclusión cabe en todas: ya lees una página completa.' },
    nota: 'Las noticias y gráficas de la lección son inventadas para practicar; los datos no son reales.',
  };
})();
