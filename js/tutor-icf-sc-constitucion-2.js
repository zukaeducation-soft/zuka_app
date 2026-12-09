// Clase con tutor de icf-sc-constitucion-2 (derechos y mecanismos: petición, tutela, acción popular, cumplimiento, habeas corpus).
// Antes de cada explicación va una predicción con casos cotidianos (una EPS, un humedal, un cupo escolar).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-constitucion-2'] = {
    saludo: 'Hoy vas a aprender qué hacer cuando te pasan por encima un derecho: a quién reclamar y con qué herramienta. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('Una tienda no te quiere devolver la plata de un producto dañado. ¿La tienda es una autoridad del Estado?', [
        no('Sí, porque te puede negar algo', 'Poder negarte algo no la vuelve oficina del Estado. ¿Alguien la nombró en un cargo público?'),
        si('No, es un particular'),
        no('Sí, si es grande', 'El tamaño no cambia lo que es. Una empresa enorme sigue sin ser parte del Estado.'),
      ], 'Mira a quién se le reclama.'),
      2: q('Te llegan mensajes anunciando que te van a sacar del colegio, pero aún no ha pasado. ¿Tu derecho está…?', [
        no('Vulnerado: ya te dañaron', 'Todavía estás en el colegio. ¿El daño ya ocurrió o está por ocurrir?'),
        si('Amenazado: está en peligro'),
        no('Bien: no ha pasado nada', 'Que no haya pasado no quiere decir que estés tranquilo. ¿Hay un peligro anunciado?'),
      ], 'Veamos los derechos más básicos.'),
      4: q('El colegio público te da cupo. ¿Es un favor del rector?', [
        no('Sí, si te lo dio él', 'Un favor depende del gusto de quien lo da. ¿Te lo podría negar solo porque le caes mal?'),
        si('No, es un derecho que te deben'),
        no('Sí, porque no pagas', 'No pagar no lo vuelve regalo. Lo pagan los impuestos de todos para garantizarlo.'),
      ], 'Un derecho tiene su herramienta para reclamarlo.'),
      6: q('Una fábrica ensucia el aire de toda una ciudad. ¿De quién es ese derecho?', [
        no('Solo de quien vive al lado', 'El humo no se queda en una casa. Si se arregla, ¿gana una persona o ganan todos?'),
        si('De todos a la vez'),
        no('De la fábrica, que paga impuestos', 'Pagar impuestos no compra el aire. ¿El aire es de alguien en particular?'),
      ], 'Mira la diferencia entre lo de uno y lo de todos.'),
      8: {
        antes: [{ elige: 'Solo quieres que la alcaldía te diga cuándo arreglan tu calle. ¿Qué herramienta usas?', opciones: [
          no('Una tutela', 'La tutela protege derechos fundamentales en peligro. Aquí solo buscas que te contesten.'),
          si('Un derecho de petición'),
          no('Un habeas corpus', 'Ese es para alguien encerrado ilegalmente. ¿Alguien está preso aquí?'),
        ], bien: 'Cada problema tiene su herramienta. Mira las cinco.' }],
        despues: [{ vamos: 8, otra: 'Piensa en una caja de herramientas: no clavas con un destornillador. Primero miras qué está dañado y después escoges.' }],
      },
      10: q('Tres alumnos son golpeados por un profesor. Como son varios, ¿el camino es la acción popular?', [
        no('Sí, porque son varios', 'Contar personas no basta. ¿El golpe a cada uno es un bien que todos comparten?'),
        si('No: cada uno tiene su derecho propio'),
        no('Sí, porque pasó en un colegio', 'El lugar no decide. Pregunta sobre quién cae el daño.'),
      ], 'Una pregunta decide entre tutela y acción popular.'),
      12: q('Mandas un derecho de petición y te responden: «Gracias por escribirnos». ¿Te respondieron de fondo?', [
        no('Sí, porque contestaron', 'Contestar algo no es contestar lo que preguntaste. ¿Ya sabes lo que querías saber?'),
        si('No: no contestaron lo pedido'),
        no('Sí, si fue rápido', 'La rapidez no reemplaza el contenido. ¿Qué te dijeron sobre tu pregunta?'),
      ], 'Mira las piezas de la petición.'),
      13: { pistas: ['Lee cada respuesta y pregúntate: ¿la persona ya sabe lo que quería saber?', 'Una negativa también puede contestar, si explica el porqué.'] },
      14: q('Un amigo está detenido sin orden de nadie y sin razón legal. ¿Qué herramienta lo protege?', [
        no('Un derecho de petición', 'La petición pide información o algo a una entidad. Aquí lo urgente es la libertad.'),
        si('El habeas corpus'),
        no('La acción popular', 'Ella defiende bienes de todos. Aquí el daño cae sobre una persona encerrada.'),
      ], 'Quedan tres herramientas que van ante un juez.'),
      16: {
        antes: [{ elige: 'Ya existe una resolución que ordena poner un semáforo, y la alcaldía la ignora. ¿Qué herramienta encaja?', opciones: [
          no('Tutela, porque es peligroso', 'Puede ser peligroso, pero la pista clave es otra: ¿ya existe una norma que ordena algo?'),
          si('Acción de cumplimiento'),
          no('Derecho de petición', 'Con la petición pides algo. Aquí lo que pides ya está ordenado; solo falta que lo hagan.'),
        ], bien: 'Ahora todo junto.' }],
        despues: [{ vamos: 16, otra: 'Es como pedir algo en un restaurante: preguntar el menú es petición; exigir lo que ya pagaste es cumplimiento; si te sacan a la fuerza, defiendes tu libertad.' }],
      },
      17: { antes: [{ solo: 'cero', di: 'Truco: en cada caso, busca la pista. ¿Hay una norma ignorada? ¿Solo se pide algo? ¿Se ataca un derecho fundamental de alguien?' }] },
      18: q('Un vecino te debe plata y no te paga. ¿Pones una tutela?', [
        no('Sí, la tutela sirve para todo', 'La tutela es rápida, pero tiene condición. ¿Una deuda tiene otro camino ante un juez?'),
        si('No: hay otro camino para cobrar'),
        no('Sí, si es mucha plata', 'El monto no la vuelve derecho fundamental. Piensa si hay otro camino eficaz.'),
      ], 'La tutela no sirve para todo. Mira por qué.'),
      20: q('Presentas una tutela. ¿Cuánto tiempo tiene el juez para decidir, como máximo?', [
        no('Quince días hábiles', 'Ese plazo suena a la petición. La tutela es más rápida.'),
        si('Diez días'),
        no('Treinta y seis horas', 'Ese plazo tan corto es del habeas corpus, por la libertad.'),
      ], 'Sigamos una tutela de principio a fin.'),
      22: q('Alguien dice: «Cualquier documento de la alcaldía se puede pedir». El texto agrega: «Pero la ley guarda algunos en secreto». ¿Qué hace esa frase?', [
        no('Le da la razón', 'Si hay secretos, ¿se pueden pedir todos? Fíjate en la palabra que abre la frase.'),
        si('Lo desmiente'),
        no('No tiene que ver', 'Habla de los mismos documentos. ¿Pone o no un límite a «cualquier»?'),
      ], 'Hay palabras que ponen límites.'),
      24: q('Una señora pidió su cita por petición, pasó el plazo sin respuesta y su salud empeora. ¿Qué puede hacer?', [
        no('Esperar: la petición sigue en curso', 'El plazo ya pasó y su salud está en riesgo. ¿Esperar la protege?'),
        si('Poner una tutela'),
        no('Mandar otra petición igual', 'Repetir lo mismo no cambia nada. ¿Qué herramienta protege un derecho fundamental ya?'),
      ], 'A veces una herramienta lleva a otra.'),
      25: { pistas: ['Separa los dos problemas: el ruido del barrio y el bebé enfermo.', 'Una opción da un camino para lo de todos y otro para lo de una persona.'] },
      26: q('En un habeas corpus, ¿qué va antes de que el juez estudie el caso?', [
        no('Que el juez decida', 'El juez no decide algo que no ha estudiado. ¿Qué necesita tener en la mano primero?'),
        si('Que alguien pida ayuda'),
        no('Que el detenido salga', 'Salir sería el final, si el juez lo ordena. ¿Qué arranca todo?'),
      ], 'Ordenar es preguntar qué tuvo que pasar antes.'),
      28: {
        antes: [{ elige: 'Un juez ordena a una empresa limpiar una quebrada. ¿Cuál dato sostiene esa decisión?', opciones: [
          no('Que la quebrada cruza una finca', 'Si la quebrada pasara por otro lado, ¿cambiaría la orden? Eso es parte del cuento.'),
          si('Que hay pruebas de que el agua está dañada'),
          no('El día en que pusieron la queja', 'Cambia la fecha y la decisión sigue igual. ¿Eso la sostiene?'),
        ], bien: 'Mira las columnas del techo.' }],
        despues: [{ vamos: 28, otra: 'Piensa en una mesa: las patas la sostienen; el mantel la adorna. Quita el mantel y la mesa sigue en pie.' }],
      },
      29: { antes: [{ solo: 'cero', di: 'Prueba de la columna: quita un dato. Si sin él el juez ya no podría ordenar lo mismo, ese dato sostiene el fallo.' }] },
      30: q('«El abogado llamó al alcalde. Este contestó.» ¿Quién contestó?', [
        no('El abogado', 'Él fue nombrado primero, más lejos. ¿A cuál apunta «este», al cercano o al lejano?'),
        si('El alcalde'),
        no('No se puede saber', 'Sí se puede: «este» y «aquel» apuntan según qué tan cerca se nombró a cada uno.'),
      ], 'Veamos cómo apuntan estas palabras.'),
      32: q('¿Para qué sirve el habeas corpus?', [
        no('Para pedir documentos', 'Para pedir papeles hay otra herramienta. Este protege algo muy urgente.'),
        si('Para proteger la libertad'),
        no('Para cobrar una deuda', 'Las deudas tienen su propio camino. Piensa en alguien encerrado sin razón.'),
      ], 'Mira cuatro errores comunes.'),
      34: q('A Pedro le niegan un cupo escolar por ser extranjero. ¿Procede la tutela?', [
        no('No: los extranjeros no tienen derechos aquí', 'Los derechos fundamentales protegen a las personas en Colombia. ¿Pedro es persona?'),
        si('Sí: se afecta un derecho fundamental y no hay otro camino eficaz'),
        no('Sí, porque la tutela sirve para todo', 'La conclusión puede ser buena con una razón falsa. ¿La tutela sirve para cobrar deudas?'),
      ], 'En el Sí/No revisa la conclusión y también la razón.'),
      35: { pistas: ['Pregunta de quién es el humedal: ¿de una persona o de todos?', 'Pedir información no obliga a nadie a frenar una obra.'] },
    },
    final: { elige: 'Para cerrar: un hospital público no entrega la medicina urgente a una niña y no hay otro camino rápido. ¿Qué mecanismo y por qué?', opciones: [
      no('Acción popular, porque es un hospital público', 'Que el hospital sea de todos no decide. ¿Sobre quién cae el daño aquí?'),
      no('Derecho de petición, porque se pide algo', 'La petición obliga a responder, no a proteger ya. Piensa en lo urgente.'),
      si('Tutela: su salud y su vida están en riesgo'),
    ], bien: 'Mira de quién es el derecho, si hay otro camino y escoge la herramienta.' },
    nota: 'Se simplificó: la petición tiene plazos distintos según lo que se pida (documentos, consultas) y la tutela tiene más detalles de procedencia.',
  };
})();
