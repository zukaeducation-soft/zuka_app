// Clase con tutor de icf-sc-participacion-2 (control: Contraloría, Procuraduría, Fiscalía, Ministerio Público y veedurías).
// Antes de cada explicación va una predicción con casos cotidianos (la vaca del paseo, una obra a medias, una EPS).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-participacion-2'] = {
    saludo: 'Hoy vas a descubrir quién vigila lo que es de todos: el dinero, la conducta de los funcionarios y los delitos. Y qué puedes hacer tú. Yo pregunto primero.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En un paseo, todos ponen plata para la comida: una «vaca». ¿Qué es lo más natural que quieran saber?', [
        no('Quién cocina mejor', 'Eso es un gusto. La plata es de todos: ¿qué pregunta harías sobre ella?'),
        si('En qué se gastó la plata'),
        no('Nada: el que la guardó decide', 'Si la puso cada uno, ¿no tienen derecho a ver las cuentas?'),
      ], 'Con lo público pasa igual.'),
      2: {
        antes: [{ elige: 'Un funcionario se quedó con plata de una obra. ¿Cuántas preguntas distintas abre esa falta?', opciones: [
          no('Una sola: si se robó la plata', 'Piensa en tres cosas: la plata perdida, cómo se portó como funcionario y si cometió un delito.'),
          si('Tres: el dinero, la conducta y el delito'),
          no('Ninguna, si devuelve la plata', 'Devolver ayuda con el dinero, pero ¿borra cómo se portó o el delito?'),
        ], bien: 'Cada pregunta tiene su entidad.' }],
        despues: [{ vamos: 2, otra: 'Piensa en un jugador que golpea a otro: el árbitro lo expulsa, la liga lo sanciona y, si hubo lesión grave, puede ir a un juez. Tres preguntas, tres respuestas.' }],
      },
      4: q('La Fiscalía investiga delitos. ¿Es un organismo de control?', [
        no('Sí, porque investiga', 'Investigar delitos no es vigilar el gasto ni la conducta. ¿A qué rama pertenece?'),
        si('No: es de la rama judicial'),
        no('Sí, es igual a la Contraloría', 'La Contraloría sigue el dinero. La Fiscalía persigue delitos y está en otra parte del Estado.'),
      ], 'No todos son de control.'),
      5: { antes: [{ solo: 'cero', di: 'Los de control son la Contraloría y el Ministerio Público: Procuraduría, Defensoría y personerías. Lo demás es de una rama.' }] },
      6: q('Unos vecinos forman una veeduría para mirar la obra del parque. ¿Pueden multar al contratista?', [
        no('Sí, si encuentran fallas', 'Encontrar fallas les permite algo, pero no castigar. ¿Quién puede sancionar?'),
        si('No: pueden mirar y denunciar, no castigar'),
        no('Sí, porque son ciudadanos', 'Ser ciudadano da derecho a vigilar, no a poner multas.'),
      ], 'Los ojos de la gente.'),
      8: {
        antes: [{ elige: 'La Procuraduría ya destituyó a un funcionario por un contrato amañado. ¿Puede igual ir a juicio por delito?', opciones: [
          no('No: ya lo castigaron una vez', 'La destitución respondió a su conducta. ¿Respondió también si hubo delito?'),
          si('Sí: cada sanción responde algo distinto'),
          no('Solo si la Procuraduría lo pide', 'La Fiscalía actúa por su cuenta cuando hay un posible delito.'),
        ], bien: 'Una falta, varias sanciones.' }],
        despues: [{ vamos: 8, otra: 'Es como dañar el carro de un vecino: te pueden castigar en casa, el seguro te cobra el arreglo y, si fue a propósito, la ley también actúa. Una cosa no borra la otra.' }],
      },
      9: { pistas: ['La destitución responde a cómo se portó como funcionario.', 'Si además hubo delito, otra entidad hace esa otra pregunta.'] },
      10: q('Un hospital público pagó ambulancias que nunca llegaron. ¿Quién revisa ese gasto?', [
        no('La Defensoría del Pueblo', 'Ella acompaña cuando se tocan derechos. Aquí la pregunta es por el gasto.'),
        si('La Contraloría'),
        no('El Congreso', 'El Congreso hace leyes. ¿Revisa un contrato de un hospital?'),
      ], 'Así lo pregunta el examen.'),
      12: { antes: [{ solo: 'cero', di: 'Lee bien: no se perdió dinero y no hay delito a la vista. Lo que se discute es cómo se porta la funcionaria.' }] },
    },
    final: { elige: 'Para cerrar: una veeduría descubre que un alcalde pagó una calle que no existe. ¿Cómo sigue el caso?', opciones: [
      no('La veeduría lo multa y lo destituye', 'Ella mira y denuncia. ¿Puede castigar?'),
      si('Denuncia y cada entidad investiga su pregunta: dinero, conducta y delito'),
      no('Solo la Contraloría actúa y las demás esperan', 'Una pregunta no reemplaza a las otras. ¿Quién mira la conducta y quién el delito?'),
    ], bien: 'La gente mira, el Estado sanciona: así se cuida lo de todos.' },
    nota: 'Se simplificó: cada entidad tiene más funciones y procedimientos; aquí está la pregunta principal de cada una.',
  };
})();
