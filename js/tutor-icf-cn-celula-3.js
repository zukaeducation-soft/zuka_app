// Clase con tutor de icf-cn-celula-3 (ADN, transcripción, código genético y mutaciones). Las preguntas parten de ideas
// previas reales: «el ADN sale al ribosoma», «toda mutación daña», «cada letra es un aminoácido», «cada célula tiene otro ADN».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-celula-3'] = {
    saludo: 'Hoy vas a ver cómo cuatro letras guardadas en el núcleo terminan siendo tu pelo, tu sangre y tus enzimas. Yo pregunto y tú predices.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Una proteína es una cadena de aminoácidos. ¿Qué crees que decide el trabajo que hace?', [
        no('Su tamaño: las grandes hacen más', 'Una llave enorme no abre una puerta si sus dientes no encajan. ¿Qué importa más que el tamaño?'),
        si('Su forma, que sale del orden de la cadena'),
        no('El color que tiene', 'Las proteínas no trabajan por su color. Piensa en por qué una llave abre una cerradura y otra no.'),
      ], 'Mira la cadena.'),
      2: { pistas: ['Piensa en una llave: primero cómo quedó hecha, después qué abre.'] },
      3: q('Tu ADN está escrito con letras. ¿Cuántas letras distintas crees que usa?', [
        no('Las 27 del alfabeto', 'Es un código mucho más sencillo que el idioma. ¿Te sorprendería que fueran muy pocas?'),
        si('Solo cuatro'),
        no('Veinte, una por aminoácido', 'Veinte son los aminoácidos, pero el ADN los escribe combinando unas pocas letras.'),
      ]),
      4: { pistas: ['La A siempre va con la T. ¿Cuál queda para la G?'] },
      5: q('Una tira del ADN tiene una G en un punto. ¿Qué crees que hay enfrente, en la otra tira?', [
        no('Otra G', 'Los peldaños son parejas que encajan como piezas distintas. ¿Dos piezas iguales encajan?'),
        si('Una C'),
        no('Cualquier letra', 'Si fuera cualquiera, no se podría copiar el ADN sin errores. Las parejas son fijas.'),
      ], 'Por eso una tira dice cómo es la otra.'),
      6: { pistas: ['Ve de a una letra: ¿qué va frente a C? ¿y frente a A?'] },
      7: {
        antes: [{ elige: 'El ADN está en el núcleo y las proteínas se fabrican afuera. ¿Qué crees que sale del núcleo?', opciones: [
          no('El ADN entero', 'Sacar el recetario original lo expone a dañarse. ¿Qué harías con un libro valioso de la biblioteca?'),
          si('Una copia de una receta'),
          no('La proteína ya hecha', 'El núcleo guarda instrucciones; no es una fábrica de proteínas. ¿Quién lleva la instrucción afuera?'),
        ], bien: 'Mira cómo se copia.' }],
        despues: [{ vamos: 7, otra: 'Es como fotocopiar una página de un libro que no se presta: el libro se queda y tú te llevas la hoja a la cocina.' }],
      },
      8: { pistas: ['Ojo: la A del ADN no se copia como T.'] },
      9: q('El ADN dice A. ¿Qué letra crees que pone el ARN enfrente?', [
        no('T, como en el ADN', 'El ARN tiene una diferencia en sus letras. Una de las cuatro la cambia por otra.'),
        si('U'),
        no('A, la misma', 'La copia no repite la letra: pone su pareja. ¿Cuál es la pareja de la A en el ARN?'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Ve letra por letra: C da G, A da U, T da A y G da C. En el ARN nunca queda una T.' }] },
      11: q('El ribosoma lee la copia y arma la proteína. ¿Quién crees que le trae los aminoácidos?', [
        no('El ADN', 'El ADN se quedó en el núcleo. ¿Puede estar en dos sitios a la vez?'),
        si('Otro ARN, el de transferencia'),
        no('Llegan solos y se pegan', 'Si llegaran al azar, la proteína saldría revuelta. Alguien tiene que reconocer cada trío.'),
      ]),
      12: { pistas: ['Uno es la copia, otro la máquina y otro el que trae piezas.'] },
      13: {
        antes: [{ elige: 'Un ARN tiene 9 letras. ¿Cuántos aminoácidos crees que indica?', opciones: [
          no('9: uno por letra', 'Con 4 letras solo saldrían 4 aminoácidos distintos, y hay 20. ¿Cómo se forman más?'),
          si('3'),
          no('4: uno por tipo de letra', 'El tipo de letra no cuenta: se cuentan grupos. ¿De a cuántas letras?'),
        ], bien: 'Mira la lectura.' }],
        despues: [{ vamos: 13, otra: 'Piensa en un mensaje donde cada palabra tiene tres letras exactas: «SOL ARO PAN». Lees palabra por palabra, no letra por letra.' }],
      },
      14: { pistas: ['Divide las letras entre 3.'] },
      15: q('Hay 64 codones y solo 20 aminoácidos. ¿Qué crees que pasa?', [
        no('Sobran codones que no sirven', 'Casi ninguno sobra. Si hay más palabras que cosas, ¿qué puede pasar con algunas palabras?'),
        si('Varios codones indican el mismo aminoácido'),
        no('Cada codón da un aminoácido distinto', 'Con 64 codones y 20 aminoácidos no alcanza para uno distinto cada uno.'),
      ], 'Y algunos tienen otro oficio.'),
      16: { pistas: ['Prueba cambiando la letra del medio.'] },
      17: { pistas: ['Cambia solo la tercera y mira el nombre que aparece.'] },
      18: q('En un gen, el codón GAA cambia a GAG, que indica el mismo aminoácido. ¿Qué le pasa a la proteína?', [
        no('Se daña: toda mutación daña', 'Si el aminoácido es el mismo, ¿cambió algo en la cadena?'),
        si('Queda igual'),
        no('Se corta en ese punto', 'Cortarse pasa con una señal de pare. ¿GAG lo es?'),
      ]),
      19: { pistas: ['Un cambio afecta un solo codón; el otro corre todos los que siguen.'] },
      20: {
        antes: [{ elige: 'En un mensaje se quita la cuarta letra. ¿Qué crees que pasa con los aminoácidos?', opciones: [
          no('Cambia solo uno', 'Si quitas una letra, ¿cómo quedan armados los grupos de tres que siguen?'),
          si('Cambian todos desde ese punto'),
          no('Nada: falta una letra, no importa', 'Lee «SOL ARO PAN» quitando la O: «SLA ROP AN». ¿Dice lo mismo?'),
        ], bien: 'Míralo en el mensaje.' }],
        despues: [{ vamos: 20, otra: 'Es como abotonar una camisa: si te saltas un ojal arriba, todos los botones de abajo quedan corridos.' }],
      },
      21: { pistas: ['Cuenta los aminoácidos distintos desde la letra 4 hasta el final.'] },
      22: q('En la anemia falciforme cambia una sola letra del gen de la hemoglobina. ¿Qué crees que pasa?', [
        no('Nada, una letra es muy poco', 'A veces una letra sí basta: depende del codón nuevo. ¿Indica el mismo aminoácido?'),
        si('Cambia un aminoácido y el glóbulo se deforma'),
        no('Desaparece toda la sangre', 'Los glóbulos siguen ahí, pero con algo distinto. Piensa en la forma de la proteína.'),
      ]),
      23: { antes: [{ solo: 'cero', di: 'Primero copia el ADN a ARN letra por letra. Después busca qué aminoácido indica ese trío.' }] },
      24: q('Una neurona y una célula de tu piel. ¿Crees que tienen el mismo ADN?', [
        no('No, cada órgano tiene su ADN', 'Todas tus células vienen de una sola. ¿De dónde sacarían otro libro?'),
        si('Sí, pero leen recetas distintas'),
        no('Sí, y por eso hacen lo mismo', 'Una neurona no fabrica uñas. Si el libro es el mismo, ¿qué cambia?'),
      ]),
      25: { pistas: ['Las dos vienen de la misma primera célula. ¿Qué es distinto entonces?'] },
      26: q('Un compañero dice: «el ADN viaja hasta el ribosoma». ¿Qué le dirías?', [
        no('Tiene razón: el ribosoma lo lee', 'El ribosoma lee algo, sí. ¿Es el original o la copia?'),
        si('No: el ADN se queda y viaja su copia'),
        no('Tiene razón, pero solo en bacterias', 'Aquí hablamos de células con núcleo. Recuerda la fotocopia.'),
      ], 'Es la primera confusión. Mira las otras.'),
      27: { pistas: ['Revisa qué sale del núcleo, qué letra usa el ARN en vez de T y cómo se cuentan los aminoácidos.'] },
      28: q('El ADN dice TAC. ¿Qué crees que dice su ARN?', [
        no('TAC', 'Copiar no es repetir: cada letra pone su pareja.'),
        no('ATG', 'Vas bien con las parejas, pero revisa: ¿el ARN usa T?'),
        si('AUG'),
      ]),
      29: { pistas: ['Revisa tres cosas: parejas, nada de T y contar de tres en tres.'] },
      31: { antes: [{ solo: 'cero', di: 'Cada hijo recibe una copia de cada progenitor. Haz el cuadro con las dos copias de uno arriba y las del otro al lado.' }] },
    },
    final: { elige: 'Para cerrar: en un gen se quita una sola letra al comienzo. ¿Qué es lo más probable para su proteína?', opciones: [
      no('Cambia un solo aminoácido', 'Quitar no es cambiar. ¿Cómo quedan los tríos que siguen?'),
      si('Cambian casi todos sus aminoácidos'),
      no('Queda igual: hay codones de repuesto', 'Los codones repetidos ayudan cuando una letra cambia, no cuando se corre toda la lectura.'),
    ], bien: 'ADN, copia en ARN, lectura de tres en tres y mutaciones que pesan distinto: ya lees un gen.' },
    nota: 'Se simplificó: el ADN real tiene partes que no son recetas y la célula corrige muchos errores. El ribosoma empieza a leer en un codón de inicio.',
  };
})();
