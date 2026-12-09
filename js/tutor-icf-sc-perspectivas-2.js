// Clase con tutor de icf-sc-perspectivas-2 (cosmovisión, prejuicio, motivos de una acción, supuestos escondidos).
// Antes de cada explicación va una predicción con casos cotidianos (un río, un cerro, un barrio, una tienda).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-perspectivas-2'] = {
    saludo: 'Hoy vas a descubrir las gafas con las que cada quien mira el mundo, y a cazar un prejuicio aunque venga disfrazado de dato. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Una ingeniera y una comunidad indígena miran el mismo río. ¿Ven lo mismo?', [
        no('Sí: un río es un río', 'El agua es la misma, pero ¿le dan el mismo valor? Piensa qué querría hacer cada una con él.'),
        si('No: cada una lo mira desde lo que valora'),
        no('No: una de las dos está equivocada', 'Mirar distinto no es equivocarse. ¿Hay una sola manera correcta de valorar un río?'),
      ], 'Mira de dónde sale esa diferencia.'),
      2: q('Un geólogo, una comunidad y un alpinista miran el mismo cerro y lo ven distinto. ¿De dónde sale esa diferencia?', [
        no('De qué tan bien ve cada uno', 'No es cosa de vista: los tres ven las mismas rocas. ¿Qué traen ellos en la cabeza?'),
        si('De lo que cada uno cree, hace y ha vivido'),
        no('De cuánta plata tiene cada uno', 'Al alpinista el cerro no le da plata y aun así lo valora. ¿Qué otra cosa moldea su mirada?'),
      ]),
      4: {
        antes: [{ elige: '¿Cuál es un prejuicio? A: «Los de ese barrio son peligrosos». B: «Juan, de ese barrio, robó». C: «En ese barrio hubo dos robos este año».', opciones: [
          no('La B, porque habla de un robo', 'Habla de una persona y de un hecho concreto. ¿Juzga a alguien más que a Juan?'),
          si('La A'),
          no('La C, porque le da mala fama al barrio', 'Un conteo se puede revisar. Busca la frase que no trae ningún dato y habla de todos.'),
        ], bien: 'Mira cómo se separan las tres.' }],
        despues: [{ vamos: 4, otra: 'Piensa en el profe que, sin conocerte, dice «los de once no estudian». No te ha visto estudiar: te juzgó por el grupo. Eso es un prejuicio.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Hazle a cada frase una pregunta: ¿juzga a todo un grupo o cuenta algo que se puede revisar? Las que juzgan a todos son las que buscas.' }] },
      6: q('Tres personas siembran árboles. ¿Tienen que tener el mismo motivo?', [
        no('Sí: si hacen lo mismo, piensan lo mismo', 'Tres personas madrugan: una por el trabajo, otra por el gimnasio, otra por el trancón. ¿Hacer lo mismo dice por qué?'),
        si('No: la misma acción puede tener motivos distintos'),
        no('Sí: todos lo hacen por el ambiente', 'Ese motivo lo supones tú. ¿Y si a alguno le dan un beneficio por sembrar?'),
      ]),
      8: {
        antes: [{ elige: 'Alguien dice: «Conozco tres vecinos de ese barrio que no pagan sus deudas; allá nadie paga». ¿Qué falla?', opciones: [
          no('Nada: trae casos reales', 'Que los casos sean ciertos no basta. ¿Cuántos vecinos tiene un barrio y cuántos casos trae él?'),
          si('Salta de unos pocos casos a todo el barrio'),
          no('Que se inventó los casos', 'Supón que los tres casos son verdad. Aun así, ¿qué no puede concluir con ellos?'),
        ], bien: 'Así se disfraza un prejuicio de dato.' }],
        despues: [{ vamos: 8, otra: 'Es como probar una uva verde y decir que todo el racimo está verde: la uva es real, pero el salto a todo el racimo no tiene base.' }],
      },
      10: q('Frase: «Para qué un colegio en la vereda, si los campesinos no quieren estudiar». ¿Qué da por cierto sin decirlo?', [
        no('Que el colegio cuesta mucho', 'La frase no habla de plata. ¿Qué cree sobre las personas de la vereda?'),
        si('Algo sobre todo un grupo, sin haberle preguntado'),
        no('Que en la vereda no hay profesores', 'Ese dato no está en la frase. Busca lo que ella necesita creer para sonar lógica.'),
      ], 'Mira cómo caen las demás opciones.'),
      11: { pistas: ['Una buena crítica no responde con otro grupo juzgado.', 'Busca la opción que habla del error de juzgar al grupo, no de quién es mejor o peor.'] },
    },
    final: { elige: 'Para cerrar: un tendero dice: «A los estudiantes no les fío: a uno le fié y nunca me pagó». ¿Qué le dirías?', opciones: [
      no('Que tiene razón: tuvo un caso real', 'El caso es real, pero ¿habla por todos los estudiantes del barrio?'),
      si('Que un caso no habla por todo un grupo'),
      no('Que los tenderos también son tramposos', 'Responder con otro grupo juzgado es caer en lo mismo. ¿Qué error comete él?'),
    ], bien: 'Lente, prejuicio y supuesto: ya sabes ver lo que una frase da por cierto.' },
    nota: 'Las frases son inventadas para practicar. Un dato real puede mostrar una tendencia de un grupo; lo que no vale es juzgar a cada persona por eso.',
  };
})();
