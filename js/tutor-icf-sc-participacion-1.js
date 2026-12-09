// Clase con tutor de icf-sc-participacion-1 (democracia representativa y participativa, mecanismos de participación, revocatoria y consulta).
// Antes de cada explicación va una predicción con casos del barrio y del municipio.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-participacion-1'] = {
    saludo: 'Hoy vas a ver que participar no es solo votar por alguien: también se puede decidir, proponer y hasta retirar a un alcalde. Yo pregunto y tú apuestas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Los habitantes de un pueblo votan para escoger el nombre nuevo de su plaza. ¿Qué están haciendo?', [
        no('Eligiendo a alguien que decida por ellos', 'Fíjate en lo que marcan en el voto: ¿un nombre de persona o el nombre de la plaza?'),
        si('Decidiendo el asunto directamente'),
        no('Nada: solo el alcalde decide', 'Si la decisión sale de sus votos, ellos sí participan. ¿Quién decide aquí?'),
      ], 'Participar tiene dos caras.'),
      2: q('Votas por un concejal y él decide en el concejo durante cuatro años. ¿Qué clase de democracia es esa?', [
        no('Participativa', 'Votaste, sí, pero ¿quién decide después cada asunto?'),
        si('Representativa'),
        no('Ninguna: votar no es democracia', 'Votar es la forma más conocida de democracia. Falta saber de cuál clase.'),
      ], 'Elegir a quien decide o decidir tú.'),
      4: {
        antes: [{ elige: 'Los ciudadanos votan para aprobar o rechazar una **norma**. ¿Qué mecanismo es?', opciones: [
          no('Plebiscito', 'El plebiscito apoya o rechaza una decisión del presidente. Aquí se vota una norma.'),
          si('Referendo'),
          no('Cabildo abierto', 'En el cabildo se conversa con el concejo. No se vota una norma.'),
        ], bien: 'Cada mecanismo tiene su uso.' }],
        despues: [{ vamos: 4, otra: 'Piensa en una caja de herramientas otra vez: si es una norma, referendo; si es lo que decidió el presidente, plebiscito; si es un tema, consulta; si es para hablar, cabildo; si traes la norma con firmas, iniciativa.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'En cada caso pregúntate qué se pone en manos de la gente: ¿una norma, una decisión del presidente, un asunto o una conversación?' }] },
      6: q('Los ciudadanos están molestos con el presidente. ¿Pueden revocarle el mandato?', [
        no('Sí, como a cualquier elegido', 'La revocatoria tiene condiciones. ¿A qué cargos alcanza?'),
        si('No: la revocatoria es para alcaldes y gobernadores'),
        no('Sí, si lleva más de un año', 'El año es una condición, pero antes está otra: ¿a quién se le puede aplicar?'),
      ], 'Retirar del cargo tiene reglas.'),
      7: { pistas: ['Primero mira el cargo: solo alcaldes y gobernadores pueden ser revocados.', 'Luego revisa el tiempo: ¿ya pasó un año desde que empezó?'] },
      8: {
        antes: [{ elige: 'En una consulta popular el Sí sacó el 90 %, pero votaron muy pocas personas. ¿Obliga?', opciones: [
          no('Sí: ganó con mucha ventaja', 'Ganar es una condición. ¿Hay otra sobre cuánta gente votó?'),
          si('No, si no votó el mínimo de personas'),
          no('Sí, si el alcalde la aceptó', 'Lo que la vuelve obligatoria son los votos, no el gusto del alcalde.'),
        ], bien: 'Ganar no siempre basta.' }],
        despues: [{ vamos: 8, otra: 'Es como una reunión de padres: para que lo decidido valga, no basta que todos los presentes estén de acuerdo; tiene que llegar un mínimo de padres.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Dos cuentas: primero, el tercio de los inscritos (divide entre 3). Segundo, la mitad de los que votaron. Compara cada una.' }], pistas: ['El tercio de 12 000 es el mínimo de votantes. ¿Votaron más o menos?', 'Ahora mira si 3 000 pasa de la mitad de los que votaron.'] },
      10: q('Unos jóvenes quieren que el concejo discuta en público la falta de parques. ¿Qué mecanismo les sirve?', [
        no('Revocatoria del alcalde', 'Ellos quieren discutir, no sacar a nadie. ¿Qué mecanismo es para hablar?'),
        si('Cabildo abierto'),
        no('Plebiscito', 'El plebiscito lo convoca el presidente. Aquí son jóvenes ante el concejo.'),
      ], 'Así lo pregunta el examen.'),
      12: { antes: [{ solo: 'cero', di: 'Fíjate en el verbo: proponen un acuerdo y reúnen firmas. ¿Qué mecanismo es presentar una norma?' }] },
    },
    final: { elige: 'Para cerrar: un municipio tiene 9 000 inscritos; en una consulta votan 2 500 y el Sí saca 2 000. ¿Obliga?', opciones: [
      no('Sí: el Sí sacó más de la mitad', 'Ganó, sí. Pero revisa el mínimo de votantes: ¿cuánto es un tercio de 9 000?'),
      si('No: no votó un tercio de los inscritos'),
      no('Sí, porque votaron más de 2 000', 'El mínimo no es 2 000. Saca el tercio de los inscritos.'),
    ], bien: 'Mecanismo correcto, condiciones cumplidas: así se participa.' },
    nota: 'Se simplificó: cada mecanismo tiene más requisitos (firmas, plazos, quién lo convoca) que dice la ley de participación.',
  };
})();
