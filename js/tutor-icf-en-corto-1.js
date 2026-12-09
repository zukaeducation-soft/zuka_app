// Clase con tutor de icf-en-corto-1 (mensajes cortos: quién escribe, para qué, los datos y el dato que cambia).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-corto-1'] = {
    saludo: 'Hoy vas a leer notas, chats y correos cortos en inglés como si fueran tuyos: quién escribe, qué quiere y qué dato manda. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Te llega una nota pegada en la nevera. ¿Dónde buscas primero quién la escribió?', [
        no('En la primera palabra de arriba', 'Arriba suele ir a quién se le habla, como «Hola, mamá». ¿Quién escribe esa nota, la mamá?'),
        si('Abajo, en la firma'),
        no('En la oración más larga', 'La oración larga trae el recado, no el nombre de quien lo manda. ¿Dónde pones tu nombre en una carta?'),
      ], 'Una nota corta tiene tres partes. Mira.'),
      2: {
        antes: [{ elige: 'Un correo dice arriba «Dear Ms Gil» y abajo «Regards, Omar». ¿Quién escribe?', opciones: [
          no('Ms Gil', '«Dear» va antes del nombre de quien recibe, como «Querida» en una carta. ¿A quién le habla entonces?'),
          si('Omar'),
          no('No se puede saber', 'Sí se puede: el correo trae dos nombres, uno en cada punta. ¿Cuál punta es la de quien escribe?'),
        ], bien: 'Mira cómo saludo y firma te dicen quién es «I» y quién es «you».' }],
        despues: [{ vamos: 2, otra: 'Piensa en un sobre: el nombre de adelante es a quién le llega; el remitente, el que lo manda, va en otro lado. Saludo y firma hacen ese trabajo.' }],
      },
      3: { pistas: ['«I» siempre es quien escribe el mensaje.', 'Busca el nombre que va después de «Regards».'] },
      4: q('Alguien escribe «Could you lend me your notes?». ¿Para qué es el mensaje?', [
        no('Para avisar algo', 'Avisar es contar un dato, como «está cerrado». ¿Aquí te cuentan algo o te piden algo?'),
        si('Para pedir un favor'),
        no('Para agradecer', 'Agradecer es por algo que ya pasó, con «thanks». ¿Ya te prestaron algo?'),
      ], 'Casi todo mensaje corto quiere una de cuatro cosas.'),
      5: { antes: [{ solo: 'cero', di: 'Tres señales: «can you» o «could you» piden, «would you like» invita y un dato nuevo, como un cierre o un cambio, avisa.' }] },
      6: q('«Buy a cake at the new bakery, not at Luigi\'s. Remember: she doesn\'t eat sugar.» ¿Qué se entiende si unes los datos?', [
        no('Que en Luigi\'s ya no venden pasteles', 'El mensaje no dice nada de lo que venden allá. ¿Por qué otra razón querrías ir a otra panadería?'),
        no('Que el pastel es para quien escribe', 'Mira el «she»: el pastel es para otra persona. ¿Qué sabes de ella?'),
        si('Que la nueva tiene pastel sin azúcar'),
      ], 'Primero los datos sueltos, luego lo que dicen juntos.'),
      7: { pistas: ['¿Qué deja una noche entera de lluvia en un camino de tierra?', 'Van a pie y les piden botas: ¿qué hay en el camino?'] },
      8: {
        antes: [{ elige: '«The meeting is on Tuesday, not Monday.» Te preguntan el día de la reunión. ¿Qué respondes?', opciones: [
          no('Monday', 'Esa palabra va justo después de «not»: es la que se tacha. ¿Cuál queda en pie?'),
          si('Tuesday'),
          no('Los dos días', 'Una reunión no se hace dos veces. Una de las palabras está tachada por «not».'),
        ], bien: 'Mira las palabras que marcan el dato viejo.' }],
        despues: [{ vamos: 8, otra: 'Es como un tablero con una hora tachada a mano y otra escrita al lado: el bus sale a la que quedó sin tachar. «Not» e «instead of» son la raya.' }],
      },
      9: { antes: [{ solo: 'cero', di: '«Instead of» es «en vez de»: lo que va después es lo que ya **no** va. Lo mismo pasa con «not».' }] },
      10: q('En el examen, una opción usa casi las mismas palabras del mensaje, pero cambia una sola. ¿Cómo la tratas?', [
        no('Es correcta: casi todo coincide', 'Un solo verbo cambia el sentido: traer no es comprar. ¿Pagarías por algo que te pidieron llevar?'),
        si('Es falsa: una palabra cambiada basta'),
        no('Depende de cuántas palabras coincidan', 'No se cuenta cuánto se parece; se mira si dice lo mismo. Una palabra puede voltearlo todo.'),
      ], 'Mira cómo se descartan una a una.'),
      11: { pistas: ['Busca el verbo «drive»: ¿quién lo hace?', '«Don\'t wait for dinner» te dice si Eva come en casa.'] },
    },
    final: { elige: 'Para cerrar: «Hi Sam, the party is at Paula\'s instead of my house. Could you bring ice? Lucy». ¿Qué es cierto?', opciones: [
      no('Lucy le pide a Sam ir a su casa', '«Instead of» tacha un lugar. ¿Cuál de los dos queda en pie?'),
      si('Sam debe llevar hielo a donde Paula'),
      no('Paula escribe para invitar a Sam', 'Mira la firma: ¿qué nombre va abajo?'),
      no('Sam debe comprar la fiesta en casa de Lucy', 'Mezcla el lugar viejo con un pedido que no está. «Bring» es traer, no comprar.'),
    ], bien: 'Firma, propósito, dato nuevo y opciones comparadas palabra por palabra: ya lees un mensaje corto.' },
    nota: 'Los mensajes del ejemplo son inventados y cortos; en la vida real a veces faltan saludo o firma y hay que mirar el contexto.',
  };
})();
