// Clase con tutor de icf-en-palabras-4 (el pueblo, ubicar lugares, direcciones, el bus, tiempo libre y oficios). Errores de
// hispanohablante: «library» = librería, «pan» = pan, confundir leave y arrive o left y right, y «he play».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-palabras-4'] = {
    saludo: 'Hoy recorres un pueblo en inglés: dónde queda cada lugar, cómo llegar, el bus y lo que hace la gente. Antes de cada explicación, predice tú.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Ves un letrero a la entrada de un pueblo: «Welcome». ¿Qué dice?', [
        no('Adiós', 'El adiós va a la salida. Este está a la entrada: ¿qué te dicen al llegar?'),
        si('Bienvenidos'),
        no('Vamos', '«Welcome» no te pide moverte: te recibe.'),
      ]),
      1: q('«The second building on the left.» ¿Cuál edificio es?', [
        no('El primero de la izquierda', 'Primero es «first». «Second» va después.'),
        si('El segundo de la izquierda'),
        no('El segundo de la derecha', 'Derecha es «right». Mira la última palabra.'),
      ]),
      2: { pistas: ['Tiene adentro la palabra «week».'] },
      3: q('«Corner» se parece al «córner» del fútbol. ¿Qué es en una calle?', [
        no('El centro de la calle', 'En el fútbol el córner está en una punta de la cancha, no en el medio.'),
        si('La esquina'),
        no('El andén', 'El andén va a lo largo de la calle. El córner es una punta.'),
      ]),
      4: { pistas: ['Una es por donde pasan los carros y otra donde se cruzan dos.'] },
      5: {
        antes: [{ elige: 'Necesitas comprar un libro para el colegio. ¿A cuál vas: «library» o «bookshop»?', opciones: [
          no('A la «library», que suena a librería', 'Es un falso amigo: suena a «librería» pero ahí no venden. ¿Qué hacen allí con los libros?'),
          si('A la «bookshop»'),
          no('Da igual, son lo mismo', 'Una presta y la otra vende. Para comprar, ¿cuál sirve?'),
        ], bien: 'Ojo con esa. Mira los lugares.' }],
        despues: [{ vamos: 5, otra: '«Bookshop» se arma como «book» + «shop», tienda de libros: ahí pagas. En la «library» te los prestan y los devuelves.' }],
      },
      6: { pistas: ['Una es abierta, otra tiene campanas y otra tiene libros.'] },
      7: q('«The bakery is between the bank and the church.» ¿Dónde queda la panadería?', [
        no('Al frente del banco', 'Al frente sería «opposite». «Between» habla de dos lugares a la vez.'),
        si('En medio del banco y la iglesia'),
        no('Al lado del banco, lejos de la iglesia', 'Si estuviera lejos de la iglesia no estaría «between». Toca a los dos.'),
      ]),
      8: q('Te dicen: el banco es el primero; la iglesia está al lado del banco; el restaurante, al otro lado de la iglesia. ¿Qué hay en medio?', [
        no('El banco', 'El banco es el primero: está en una punta.'),
        si('La iglesia'),
        no('El restaurante', 'El restaurante llegó al final, en la otra punta.'),
      ]),
      9: {
        antes: [{ elige: '«The church is opposite the bank.» ¿Qué lugar sirve de guía?', opciones: [
          no('La iglesia', 'La iglesia es lo que estás ubicando, no la referencia.'),
          si('El banco'),
          no('La palabra «opposite»', 'Esa dice cómo se relacionan, no es un lugar.'),
        ], bien: 'Mira las piezas de la oración.' }],
        despues: [{ vamos: 9, otra: 'Como dar tu dirección a un domicilio: «mi casa queda al frente de la tienda». La tienda es el punto que todos conocen; tu casa, lo que buscan.' }],
      },
      10: q('«The first building on Green Street.» ¿Qué es «Green Street»?', [
        no('Una calle con mucho pasto', 'Aquí no describe la calle: es su nombre propio, con mayúscula.'),
        si('El nombre de una calle: calle Verde'),
        no('Un parque', 'El parque es «park». «Street» es calle.'),
      ]),
      11: { pistas: ['«Between» marca al que queda en medio.'] },
      12: q('«Go straight on.» ¿Qué haces?', [
        no('Giro a la derecha', 'Girar es «turn». Aquí no hay giro.'),
        si('Sigo derecho'),
        no('Me devuelvo', 'Devolverse sería «go back». «Straight» es recto.'),
      ]),
      13: { pistas: ['«Left» es izquierda.'] },
      14: { antes: [{ solo: 'cero', di: 'A «Where is…?» se responde con el camino (go, turn). A «Is it far?», con la distancia o los minutos.' }], pistas: ['Primero el camino; después, qué tan lejos.'] },
      15: q('«Pass the first corner.» ¿Qué haces en esa esquina?', [
        no('Giro ahí', 'Girar es «turn». «Pass» es pasar sin detenerte.'),
        si('Sigo de largo'),
        no('Me detengo', '«Pass» no es parar: es seguir.'),
      ]),
      16: q('«Go straight on, turn right, turn left.» ¿Cuántas veces te mueves?', [
        no('Una sola vez', 'Cada orden es un movimiento. Cuéntalas.'),
        si('Tres veces, una por orden'),
        no('Dos veces: solo cuentan los giros', 'Seguir derecho también te mueve. Cuenta todas.'),
      ]),
      17: {
        antes: [{ elige: 'Caminas hacia arriba en el mapa y te dicen «turn left». ¿Hacia qué lado de la pantalla giras?', opciones: [
          no('Hacia la derecha de la pantalla', 'Si subes por el mapa, miras en la misma dirección que tú frente a la pantalla. ¿Se invierte?'),
          si('Hacia la izquierda de la pantalla'),
          no('Depende de dónde esté el banco', 'Izquierda es izquierda: depende de hacia dónde caminas, no de los edificios.'),
        ], bien: 'Mira cómo se gira.' }],
        despues: [{ vamos: 17, otra: 'Pon el celular sobre la mesa y camina con el dedo hacia arriba: tu mano izquierda queda a la izquierda del dedo. Si caminaras hacia abajo, se invertiría.' }],
      },
      18: q('Le preguntas algo a un desconocido en la calle. ¿Cómo empiezas?', [
        no('«Hello, where the park?»', 'Le falta el verbo: «where is». Y hay una forma más cortés de abrir.'),
        si('«Excuse me, where is the park?»'),
        no('«Sorry, the park?»', 'Muy corto: no es una pregunta completa. Falta «where is».'),
      ]),
      19: { pistas: ['«Pass» es pasar de largo.'] },
      20: {
        antes: [{ elige: '«The bus leaves at two and arrives at six.» ¿A qué hora sale?', opciones: [
          no('A las seis', 'Esa es la otra hora. «Leaves» es el comienzo del viaje.'),
          si('A las dos'),
          no('A las ocho', 'No se suma: son dos horas distintas, una de salida y una de llegada.'),
        ], bien: 'Mira el viaje.' }],
      },
      21: { pistas: ['Dos son verbos del viaje y una es donde te sientas.'] },
      22: q('El tiquete dice «Price: 15 000». ¿Qué dato es?', [
        no('El puesto', 'El puesto es «Seat». «Price» habla de pagar.'),
        si('El precio'),
        no('La hora de salida', 'La hora va en «Leaves».'),
      ]),
      23: q('El bus sale a las «three thirty». ¿Qué hora es?', [
        no('Las 3:13', 'Trece es «thirteen», con -teen. Mira cómo termina la palabra.'),
        si('Las 3:30'),
        no('Las 3:03', 'Tres sería «three». Aquí hay una decena.'),
      ]),
      24: { pistas: ['«Leaves», «costs» y «seat» dan la pista.'] },
      25: q('«She is a farmer.» ¿Qué hace?', [
        no('Trabaja en una farmacia', 'Falso amigo: suena a «farmacia», pero la farmacia es «drugstore». «Farm» es finca.'),
        si('Trabaja la tierra en una finca'),
        no('Atiende mesas', 'Quien atiende mesas es el «waiter». Mira la raíz «farm» de esta palabra.'),
      ]),
      26: { pistas: ['Un oficio es el trabajo de una persona.'] },
      27: q('Cuentas lo que hace tu primo. ¿Cuál está bien?', [
        no('«On Saturday he play football»', 'Con «he» el verbo lleva una letra más.'),
        si('«On Saturday he plays football»'),
        no('«He on Saturday plays football»', 'El momento va al comienzo o al final, no entre la persona y el verbo.'),
      ]),
      28: q('«She plays the drums.» ¿Qué hace?', [
        no('Juega con tambores', '«Play» con un instrumento no es jugar: es otra cosa que haces con música.'),
        si('Toca la batería'),
        no('Juega fútbol', 'El fútbol sería «football». Aquí hay «drums».'),
      ]),
      29: { pistas: ['Mira el momento que va antes de cada verbo.'] },
      30: {
        antes: [{ elige: 'Un cocinero usa un «pan». ¿Qué es?', opciones: [
          no('El pan que se come', 'Es un falso amigo. El pan de comer es «bread». Esto se usa en la estufa.'),
          si('Una olla o sartén'),
          no('Una bandeja', 'La bandeja es «tray», la del mesero.'),
        ], bien: 'Mira las herramientas.' }],
      },
      31: q('«He drives a bus.» ¿Qué oficio tiene?', [
        no('Mecánico', 'El mecánico arregla. «Drive» es lo que haces con el timón.'),
        si('Conductor'),
        no('Pasajero', 'El pasajero va sentado atrás. «Drive» es manejar.'),
      ]),
      32: { pistas: ['Uno sirve mesas, otro cocina y otra trabaja la tierra.'] },
      33: q('«Leave» y «arrive». ¿Cuál es el final del viaje?', [
        no('«leave»', 'Esa es la salida, el comienzo.'),
        si('«arrive»'),
        no('Las dos, según la ciudad', 'Son contrarias: una abre el viaje y otra lo cierra.'),
      ]),
      34: { pistas: ['Con «he» el verbo lleva una letra más.'] },
      35: q('«Here you can borrow books and read in silence.» ¿Qué lugar es?', [
        no('bank', 'En el banco te prestan plata, no libros.'),
        no('bookshop', 'Allí compras libros. Aquí los pides prestados.'),
        si('library'),
      ]),
      36: { pistas: ['«Old things» son cosas antiguas.'] },
      37: { pistas: ['Busca el verbo que quiere decir llegar.'] },
    },
    final: { elige: 'Para cerrar: un turista pregunta por la biblioteca, que está al frente del banco. ¿Qué le dices?', opciones: [
      no('«Go to the bookshop, it is next to the bank»', 'La «bookshop» vende; además, «next to» es al lado, no al frente.'),
      si('«Go straight on. The library is opposite the bank.»'),
      no('«Turn left. The library is between the bank»', '«Between» necesita dos lugares, y aquí solo hay uno.'),
    ], bien: 'Lugares, cómo ubicarlos y cómo llegar: ya te mueves por un pueblo en inglés.' },
    nota: '«Drugstore» es más de Estados Unidos y «bookshop» de Inglaterra (allá también «bookstore»). Las pronunciaciones son aproximadas.',
  };
})();
