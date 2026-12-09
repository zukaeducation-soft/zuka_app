// Clase con tutor de icf-lc-filosofico-2 (conceptos en un texto filosófico: definir, distinguir, ejemplo, analogía,
// objeción y la palabra que el autor redefine). Antes de cada explicación, una predicción sobre cómo se lee el texto.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-filosofico-2'] = {
    saludo: 'Hoy vas a leer como lee un filósofo: fijándote en cómo el autor usa cada palabra. Yo pregunto primero y tú miras el texto.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Una silla de madera, una de plástico y una de ruedas se ven muy distintas. ¿Por qué a las tres las llamamos «silla»?', [
        no('Porque están hechas del mismo material', 'Una es de madera y otra de plástico. ¿Qué tienen en común si no es el material?'),
        si('Porque las tres sirven para que alguien se siente'),
        no('Porque tienen la misma forma', 'Una lleva ruedas y las otras no. Mira mejor para qué sirven, no cómo se ven.'),
      ], 'Eso que comparten tiene nombre. Mira.'),
      2: q('Un autor escribe «Llamaré "saber" a un dato que sé usar». ¿Qué está haciendo con esa frase?', [
        no('Está contando una anécdota', 'No cuenta algo que le pasó. ¿Qué anuncia la palabra «llamaré»?'),
        si('Está definiendo cómo usará esa palabra'),
        no('Está dando un ejemplo de saber', 'Un ejemplo sería un caso concreto, como arreglar algo. Aquí no hay ningún caso: hay otra cosa.'),
      ], 'Y con dos definiciones separa dos ideas. Mira.'),
      4: q('«La costumbre nos vuelve ciegos. Es como unas gafas: terminas por no verlas». ¿Qué papel cumplen las gafas ahí?', [
        no('Son un caso de costumbre', 'Usar gafas no es una costumbre que nos ciegue. ¿El autor habla de gafas o las trae para parecerse a otra cosa?'),
        si('Son una comparación para imaginar la idea'),
        no('Son la idea principal del texto', 'La idea principal está en la primera frase. Las gafas aparecen después, para ayudar a algo.'),
      ], 'El ejemplo y la comparación no son lo mismo. Mira la diferencia.'),
      6: {
        antes: [{ elige: '«Mentir siempre está mal». Alguien objeta: «¿y una fiesta sorpresa?». Si el autor es honesto, ¿qué hace?', opciones: [
          no('Ignora la objeción y repite su idea', 'Repetir no responde el caso de la fiesta. ¿Un buen pensador puede hacerse el que no oyó?'),
          no('Abandona su idea por completo', 'Un solo caso no tumba todo. ¿Engañar para sacar provecho dejó de estar mal?'),
          si('La acepta y ajusta su idea'),
        ], bien: 'Mira cómo queda la idea después.' }],
        despues: [{ vamos: 6, otra: 'Piensa en un sastre: si el pantalón queda largo, no bota la tela; lo recorta para que quede justo. Precisar es eso.' }],
      },
      7: { pistas: ['Lee la idea antes de «preciso» y después: ¿a cuántos trabajos se aplica en cada caso?', 'El autor sigue creyendo en el pago. Lo que cambió es el tamaño del grupo del que habla.'] },
      8: {
        antes: [{ elige: '«Llamo pobreza a no poder elegir cómo vivir». Según ese autor, ¿puede alguien con mucha plata ser pobre?', opciones: [
          no('No: pobre es quien no tiene dinero', 'Ese es el sentido de siempre. Pero el autor acaba de decir cómo usará la palabra. ¿Qué dice él?'),
          si('Sí, si no puede elegir cómo vivir'),
          no('Depende de cuánta plata tenga', 'Para este autor la plata no decide. Vuelve a leer qué llama pobreza.'),
        ], bien: 'Suena raro, pero así funciona. Mira.' }],
        despues: [{ vamos: 8, otra: 'Es como un juego de mesa con reglas de la casa: si en tu casa el 6 hace retroceder, juegas con esa regla, no con la del manual.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Olvida por un momento lo que «pobreza» significa en la calle. Usa solo la frase del autor y pruébala en cada caso.' }] },
      10: q('Un texto dice: «Entiendo por generosidad no dar lo que sobra, sino dar tiempo a quien lo necesita». Para el autor, generosidad es…', [
        no('Dar las cosas que sobran', 'Mira la palabra «no» en la frase: el autor descarta justo esa idea.'),
        no('Regalar mucho dinero', 'Ese es el sentido de diccionario. ¿Aparece el dinero en la definición del autor?'),
        si('Dedicar tiempo a quien lo necesita'),
      ], 'Mira cómo se descartan las trampas.'),
      11: { pistas: ['Fíjate en el «no a obedecer»: esa opción queda por fuera.', 'Busca un caso en el que la persona misma decidió la meta y la cumplió.'] },
    },
    final: { elige: 'Para cerrar: un ensayo dice «Llamo valentía a decir lo que piensas aunque te cueste». Según el autor, ¿qué caso es valentía?', opciones: [
      no('Saltar de un puente por apostar', 'Eso es valentía en el sentido de siempre. ¿Hay ahí algo dicho, una idea propia?'),
      si('Contarle al grupo que no estás de acuerdo, aunque se burlen'),
      no('No tenerle miedo a nada', 'El autor no habla de no tener miedo. Usa su definición: qué hace la persona y qué le cuesta.'),
    ], bien: 'Definición del autor, ejemplo, analogía y objeción: ya lees un texto filosófico por dentro.' },
    nota: 'Los textos de la lección son cortos y escritos para practicar: un ensayo filosófico real define y precisa a lo largo de varias páginas.',
  };
})();
