// Clase con tutor de icf-lc-estructura-1 (función de párrafos y oraciones: qué hace cada parte, comienzos que anuncian,
// sostener o adornar, idea y prueba, respuesta a otro). Antes de cada explicación, el estudiante predice qué hace un fragmento.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-estructura-1'] = {
    saludo: 'Hoy vas a leer un texto como se mira un equipo en la cancha: no solo de qué habla, sino qué trabajo hace cada parte. Yo pregunto y tú pruebas en la hoja.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('«Cayó un árbol. El viento sopló toda la noche». Las dos hablan de lo mismo. ¿Hacen el mismo trabajo?', [
        no('Sí: si hablan de lo mismo, hacen lo mismo', 'Un martillo y un serrucho trabajan en la misma mesa, pero no hacen lo mismo. ¿Qué aporta la segunda que la primera no?'),
        si('No: una cuenta el hecho y la otra dice por qué pasó'),
        no('No: la segunda cambia de tema', 'Las dos tratan del árbol y del viento de esa noche. El tema sigue; lo que cambia es otra cosa.'),
      ], 'Eso que cambia tiene nombre: la función. Mira.'),
      2: q('Un texto tiene tres párrafos sobre un barrio sin agua. ¿Qué crees que hace cada uno?', [
        no('Los tres dicen lo mismo con otras palabras', 'Si repitieran lo mismo, sobrarían dos. Piensa en un equipo: ¿todos juegan de arqueros?'),
        si('Cada uno cumple un papel distinto, como en un equipo'),
        no('Solo el primero importa; los demás rellenan', 'Si quitas el último y era el que traía la salida, ¿el texto queda completo?'),
      ], 'Mira qué papel juega cada uno.'),
      1: { antes: [{ solo: 'cero', di: 'Un truco: para cada oración pregúntate si **cuenta** algo que pasó, **explica por qué** pasó o **pide** que algo pase.' }] },
      4: {
        antes: [{ elige: 'Un párrafo dice que el 40 % de los estudiantes llega tarde. El siguiente empieza «Eso significa que pierden la primera clase». ¿Qué hace ese segundo párrafo?', opciones: [
          no('Da otro dato distinto', 'No trae un número nuevo: mira la palabra «eso». ¿A qué apunta y qué hace con ella?'),
          si('Muestra por qué el dato es un problema'),
          no('Propone una solución', 'Proponer sería decir qué hacer. ¿Esa oración dice qué hacer o qué pasa por el dato?'),
        ], bien: 'Un párrafo se entiende frente al anterior. Mira la cadena completa.' }],
        despues: [{ vamos: 4, otra: 'Piensa en una conversación en familia: uno cuenta, otro se preocupa, otro propone, alguien no está de acuerdo y el primero le contesta. Cada turno responde al anterior.' }],
      },
      5: { pistas: ['Las primeras palabras de cada párrafo delatan su trabajo.', '«Conviene» dice qué hacer; «algunos creen» trae una voz que no está de acuerdo.'] },
      6: q('«Hay que poner semáforo en la esquina». ¿Qué oficio cumple esa oración?', [
        no('Da la causa de algo', 'Una causa explica por qué pasó algo. ¿Esa oración explica algo o dice qué hacer?'),
        no('Compara dos situaciones', 'Para comparar se necesitan dos cosas lado a lado. ¿Cuántas situaciones ves ahí?'),
        si('Propone qué hacer'),
      ], 'Ese es uno de los oficios más usados. Mira los demás.'),
      8: q('Un texto sobre las cartas abre con: «¿Por qué ya casi nadie escribe cartas?». ¿Qué hace ese primer párrafo?', [
        no('Responde la pregunta de una vez', 'Una pregunta abre algo, no lo cierra. ¿Ya sabes la respuesta con solo leerla?'),
        si('Pone el asunto sobre la mesa'),
        no('Da un ejemplo de alguien que escribe', 'Un ejemplo cuenta un caso concreto. ¿Aparece alguna persona o caso en esa pregunta?'),
      ], 'Sigue párrafo por párrafo.'),
      9: { antes: [{ solo: 'cero', di: 'Lee solo las tres o cuatro primeras palabras de cada párrafo. Casi siempre ahí está su oficio: «conviene» aconseja, «porque» explica, «así» muestra lo que resulta.' }] },
      10: q('Un párrafo empieza «La primera causa es…». ¿Qué esperas encontrar más adelante?', [
        no('Un ejemplo de esa causa, y nada más', 'Fíjate en la palabra «primera». Si hay primera, ¿qué número esperas después?'),
        si('Otra causa más'),
        no('La conclusión de inmediato', 'Se puede concluir al final, sí, pero «primera» promete algo antes de cerrar.'),
      ], 'Los comienzos son el mapa del texto.'),
      12: {
        antes: [{ elige: '¿Cuál de estos comienzos NO puede abrir un texto?', opciones: [
          no('«Muchas casas botan el aceite por el lavaplatos»', 'Esa oración presenta algo nuevo sin apoyarse en nada. ¿Necesita que algo venga antes?'),
          si('«Ese hábito tapa las tuberías»'),
          no('«El aceite usado se puede reciclar»', 'Esa se entiende sola: cuenta algo sin señalar hacia atrás.'),
        ], bien: 'Las palabras que apuntan hacia atrás ordenan el texto.' }],
        despues: [{ vamos: 12, otra: 'Es como un chiste que empieza «Y entonces él le dijo…»: si nadie sabe quién es «él», falta algo antes. Una palabra como «ese» funciona igual.' }],
      },
      14: q('«Todavía recuerdo el olor del pan en casa de mi abuela». ¿Qué hace esa oración?', [
        no('Define qué es el pan', 'Definir sería decir qué es algo: «el pan es…». ¿Dice eso la oración?'),
        si('Evoca: trae un recuerdo'),
        no('Recomienda comer pan', 'Recomendar sería «hay que…» o «es mejor…». ¿Aparece alguna de esas?'),
      ], 'Mira los cuatro oficios con sus palabras pista.'),
      16: q('Idea: «Las ferias del barrio ayudan a la economía». ¿Cuál oración NO la sostiene?', [
        no('«Dan trabajo a muchos vecinos»', 'Si quitas esa, ¿la idea pierde una razón? Dar trabajo tiene mucho que ver con la economía.'),
        si('«Las carpas son de colores»'),
        no('«Los vendedores pagan sus arriendos con lo que ganan»', 'Pagar arriendos con lo ganado habla de dinero. ¿Quitarla deja la idea igual de firme?'),
      ], 'Hay una prueba fácil para saberlo.'),
      18: q('Idea: «Leer en voz alta ayuda a los niños». «El libro tenía tapa azul». ¿Qué hace esa oración frente a la idea?', [
        no('La prueba con un caso', 'Una prueba muestra que la idea se cumple. ¿El color de la tapa demuestra que leer ayude?'),
        no('Explica por qué leer ayuda', 'Explicar sería decir cómo o por qué ayuda. ¿Qué dice el color sobre eso?'),
        si('Solo adorna'),
      ], 'Mira las cuatro oraciones y cuáles sostienen.'),
      20: {
        antes: [{ elige: '«El agua quita la sed rápido. En la obra, los obreros tomaban agua y seguían trabajando». ¿Cuál resumen es justo?', opciones: [
          no('Los obreros de la obra tomaban agua', 'Eso es cierto, pero solo cuenta la escena. ¿Para qué se contó lo de la obra?'),
          no('Sin agua es imposible hacer cualquier cosa', 'Fíjate en «imposible» y «cualquier». ¿El texto promete tanto?'),
          si('El agua quita la sed rápido, como se vio en la obra'),
        ], bien: 'La prueba apoya; la idea es lo que demuestra.' }],
        despues: [{ vamos: 20, otra: 'Como un abogado: la foto del choque es la prueba, pero lo que defiende es quién tuvo la culpa. Resumir solo la foto se queda corto.' }],
      },
      21: { pistas: ['Pon cada resumen al lado de las dos oraciones y mira si se pasa, cubre o se queda corto.', 'Uno de ellos promete más que «necesitan luz»; otro solo habla del clóset.'] },
      22: q('Te preguntan qué función cumple: «Por ejemplo, mi primo ahorró así para su bicicleta». ¿Cómo empiezas a responder?', [
        no('Diciendo que habla de una bicicleta', 'Eso dice de qué habla. Te preguntan otra cosa: ¿para qué está ahí esa oración?'),
        si('Con un verbo: qué hace frente a lo anterior'),
        no('Mirando si es la última oración', 'El puesto no basta. Una oración del final puede dar un dato y no cerrar nada.'),
      ], 'Función se responde con un verbo.'),
      23: { antes: [{ solo: 'cero', di: 'Pregúntale a la segunda oración: ¿para qué estás aquí? Si contesta «por qué» de la primera, ya tienes su función.' }] },
      24: q('«Hay quien pide cerrar la biblioteca. No obstante, es el único lugar con internet gratis». ¿De quién es la idea de cerrarla?', [
        no('Del autor', 'Fíjate en «hay quien pide». ¿Habla el autor por sí mismo o cuenta lo que dicen otros?'),
        si('De otras personas, y el autor le contesta'),
        no('De nadie: es un dato', 'Un dato no se «pide». Alguien quiere algo: ¿quién?'),
      ], 'Hay que distinguir la idea ajena, la respuesta y la salida.'),
      26: q('«Solo los socios pueden sacar libros. A Ana le prestaron uno». ¿Qué puedes asegurar de Ana?', [
        no('Que le gusta leer', 'Ninguna oración cuenta qué siente Ana. ¿Lo dicho obliga a aceptarlo?'),
        si('Que es socia'),
        no('Nada: no se dice nada de ella', 'Sí se dice algo: le prestaron un libro. Júntalo con la palabra «solo».'),
      ], 'Ese es el escalón de lo deducido.'),
      28: q('En «Como llovió, se suspendió el partido», ¿qué hace «como»?', [
        no('Compara la lluvia con el partido', 'Prueba cambiar «como» por «porque». ¿La oración sigue teniendo sentido?'),
        si('Da la causa'),
        no('Da un ejemplo', 'Un ejemplo muestra un caso de algo dicho. ¿De qué sería caso la lluvia?'),
      ], 'Una misma palabra puede hacer trabajos distintos. Mira los errores.'),
      30: {
        antes: [{ elige: 'Alguien dice que los libros de papel van a desaparecer. El autor responde: «Claro, se venden menos que antes». ¿Qué hace esa oración?', opciones: [
          no('Muestra que el autor está de acuerdo con todo', 'El autor discute la idea del comienzo. Aceptar un pedacito no es aceptarlo todo.'),
          si('Concede una parte del otro lado'),
          no('Da un ejemplo de un libro', 'No aparece ningún libro concreto. Mira la palabra que abre la oración.'),
        ], bien: 'Así se resuelve en el examen.' }],
        despues: [{ vamos: 30, otra: 'Como en una discusión de amigos: «Bueno, sí, el bus es más barato… pero el metro llega primero». El «sí» da algo para luego ganar el punto.' }],
      },
      32: { pistas: ['Fíjate qué hace la última con la idea del veneno.', '¿El agua limpia apoya lo del veneno o lo pone en duda?'] },
    },
    final: { elige: 'Para cerrar: «Hay que sembrar árboles en el colegio. En el patio no hay sombra y a mediodía nadie aguanta». ¿Qué función cumple la segunda oración?', opciones: [
      no('Habla del patio del colegio', 'Eso es el tema. La pregunta es para qué está esa oración frente a la primera.'),
      no('Concluye el texto', 'Va al final, pero no recoge nada. Mira qué hace con lo de sembrar.'),
      si('Da una razón para sembrar los árboles'),
      no('Solo adorna la escena', 'Quítala: ¿la propuesta queda igual de firme o pierde su porqué?'),
    ], bien: 'Pregúntale a cada parte qué hace y ya lees la estructura de cualquier texto.' },
    nota: 'Los nombres de las funciones (proponer, objetar, conceder…) son una guía: un fragmento real puede cumplir dos a la vez.',
  };
})();
