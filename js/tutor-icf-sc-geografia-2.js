// Clase con tutor de icf-sc-geografia-2 (recursos naturales, sostenibilidad, quién gana y quién paga en un territorio).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-geografia-2'] = {
    saludo: 'Hoy vas a entender cómo usar la naturaleza sin acabarla y por qué una decisión en la montaña le llega a la ciudad. Yo pregunto; tú apuestas primero.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Un bosque y un pozo de petróleo. Si los usas durante muchos años, ¿cuál crees que puede volver a crecer?', [
        no('El petróleo, si se espera un poco', 'El petróleo tardó millones de años en formarse. ¿Tu vida alcanza para esperarlo?'),
        si('El bosque, si no se tala demasiado rápido'),
        no('Ninguno de los dos', 'Los árboles sí vuelven a crecer con el tiempo. La pregunta es a qué ritmo se cortan.'),
      ], 'A eso se le llama renovable y no renovable.'),
      1: { pistas: ['Pregúntate cuál tardó millones de años en formarse bajo tierra.', 'Si lo sacas y lo quemas, ¿vuelve a crecer en tu vida?'] },
      2: q('Los peces de un río se reproducen cada año. Si se pescan más de los que nacen, ¿qué crees que pasa?', [
        no('Nada: los peces son renovables', 'Renovable quiere decir que se repone, pero a su ritmo. ¿Qué pasa si sacas más rápido?'),
        si('Se acaban igual'),
        no('Nacen más para compensar', 'Los peces no saben que los están pescando. Nacen a su ritmo, no al tuyo.'),
      ], 'Renovable no es infinito. Mira.'),
      3: { antes: [{ solo: 'cero', di: 'Piensa en una cuenta de ahorros: entra un poco cada mes y sacas más. ¿Qué le pasa al saldo con el tiempo?' }] },
      4: q('Una mina da mucho empleo, pero envenena el río del pueblo. ¿Es sostenible?', [
        no('Sí, porque da empleo', 'El empleo es una sola pata. ¿Qué pasa con la gente que toma agua de ese río?'),
        no('Sí, si gana mucha plata', 'Ganar plata no arregla el río envenenado. ¿Cuántas cosas debe cuidar lo sostenible?'),
        si('No: le falla la pata del ambiente'),
      ], 'Lo sostenible se para en tres patas.'),
      5: { pistas: ['Revisa en cada proyecto si da ingreso, si incluye a la gente y si cuida el lugar.', 'Descarta los que fallan en alguna de las tres.'] },
      6: q('Se construye una carretera nueva. ¿Crees que todos ganan con ella?', [
        no('Sí: las carreteras siempre benefician a todos', 'Piensa en quien vivía justo donde pasa la vía. ¿Ganó o perdió?'),
        si('No: unos ganan y otros pierden'),
        no('No: nadie gana con una carretera', 'Alguien gana tiempo, ventas o un servicio. Pero no todos ganan lo mismo.'),
      ], 'Pregunta quién gana, quién pierde y quién decide.'),
      8: {
        antes: [{ elige: 'Arriba en la montaña alguien tala el bosque para poner ganado. ¿Dónde crees que se siente el costo?', opciones: [
          no('Solo en la finca de quien taló', 'El agua que cae allí no se queda en la finca. ¿Hacia dónde corre?'),
          si('Río abajo, en otros pueblos'),
          no('En ninguna parte: talar no tiene costo', 'Sin bosque, el agua baja de golpe o se acaba. Alguien lo nota.'),
        ], bien: 'Mira cómo el costo viaja con el agua.' }],
        despues: [{ vamos: 8, otra: 'Es como el vecino del piso de arriba que deja la llave abierta: él se ahorra el trabajo de cerrarla, pero el agua le cae al de abajo.' }],
      },
      9: {
        antes: [{ elige: 'El agua de los grifos de Bogotá, ¿de dónde crees que sale en su mayor parte?', opciones: [
          no('De pozos debajo de la ciudad', 'La mayor parte viene de lejos, por túneles y tubos. Piensa en una montaña con mucha agua.'),
          si('De un páramo lejos de la ciudad'),
          no('Del mar, después de quitarle la sal', 'Bogotá está a más de 2 500 metros y lejos del mar. Sería carísimo subirla.'),
        ], bien: 'Mira el caso real.' }],
        despues: [{ vamos: 9, otra: 'Piensa en una huerta que te da comida y que cuida un vecino: si quieres seguir comiendo de ella, tiene sentido ayudarle con el abono.' }],
      },
      10: { pistas: ['Recuerda el caso de Bogotá: ¿dónde nace el agua y quién la usa?', 'Busca la razón que conecta el páramo con lo que sale por los grifos del pueblo.'] },
      11: q('Van a sembrar palma en unos humedales para dar empleo. ¿Qué pregunta ayuda más a saber si es sostenible?', [
        no('¿Cuánta plata dará el primer año?', 'Eso mira una sola pata y por poco tiempo. ¿Qué pasa con el humedal y la gente?'),
        no('¿Al alcalde le gusta el proyecto?', 'Que a alguien le guste no mide nada del lugar. Busca una pregunta con datos.'),
        si('¿Qué pasa con la gente, la economía y el humedal a la vez?'),
      ], 'Mira cómo se descartan las demás.'),
      13: { pistas: ['Busca primero cuál es la mayor fuente de gases en ese país.', 'Una buena medida ataca esa fuente sin dejar sin sustento a la gente.'] },
    },
    final: { elige: 'Para cerrar: un pueblo de río abajo paga para que una vereda de arriba cuide su bosque. ¿Qué idea de la lección explica ese acuerdo?', opciones: [
      no('Que el bosque es no renovable', 'Un bosque sí se repone si se cuida. El acuerdo responde a otra cosa.'),
      si('Que quien usa el recurso y quien lo cuida viven en lugares distintos'),
      no('Que solo importa la pata económica', 'El acuerdo cuida el agua y a la gente de arriba. No es solo plata.'),
    ], bien: 'Usar con medida, tres patas y mirar la cuenca entera.' },
    nota: 'Los ejemplos se simplificaron. Un páramo, una represa o un cultivo tienen más efectos de los que caben aquí.',
  };
})();
