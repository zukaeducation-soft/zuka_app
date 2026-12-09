// Clase con tutor de icf-cn-movimiento-2 (fuerza neta, roce, F = m·a, peso y masa, acción y reacción). Las preguntas parten
// de ideas previas reales: «si se mueve, hay una fuerza a favor», «neta cero es estar quieto», «el peso va en kilos».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-movimiento-2'] = {
    saludo: 'Hoy vas a entender por qué un carrito lleno cuesta más arrancarlo y por qué un ascensor que sube parejo no necesita más jalón que su peso.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Dibujas una fuerza con una flecha. ¿Qué crees que te dice lo largo de la flecha?', [
        no('Qué tan lejos va el objeto', 'La flecha es del empujón, no del camino. ¿Qué cambia si empujas más fuerte?'),
        si('Qué tan grande es la fuerza'),
        no('Cuánto pesa el objeto', 'Puedes dibujar fuerzas de cualquier tamaño sobre la misma caja. ¿Qué representa entonces?'),
      ]),
      1: { antes: [{ solo: 'cero', di: 'Primero halla cuánto gana cada segundo: resta las velocidades y reparte en 4 s.' }] },
      2: { pistas: ['Decide primero el lado; luego cuenta tres marcas desde la caja.'] },
      3: q('Una bolsa de un kilo cuelga de un resorte. ¿Qué crees que mide el resorte?', [
        no('La masa, en kilogramos', 'El resorte se estira porque algo lo hala. Lo que mide es un jalón. ¿En qué unidad van los jalones?'),
        si('Una fuerza, en newtons'),
        no('La velocidad de la bolsa', 'La bolsa está quieta. Y sin embargo el resorte está estirado: algo lo hala.'),
      ]),
      4: { pistas: ['Busca un empujón o un jalón con dirección, no una rapidez ni una cantidad de materia.'] },
      5: {
        antes: [{ elige: 'Empujas una caja con 60 N a la derecha y el piso frena con 60 N. ¿Qué crees que pasa con su movimiento?', opciones: [
          no('Va hacia la derecha, porque empujas', 'Tu empujón está, sí, pero hay otra fuerza igual en contra. ¿Qué queda al juntarlas?'),
          si('No cambia'),
          no('No hay fuerzas actuando', 'Hay dos fuerzas, ninguna desapareció. Lo que vale cero es otra cosa.'),
        ], bien: 'Mira cómo se juntan.' }],
        despues: [{ vamos: 5, otra: 'Piensa en una cuerda de tira y afloja: los dos equipos halan duro, pero si halan igual, la cinta del medio no se mueve.' }],
      },
      6: { pistas: ['¿Cuánto le tienes que restar a 80 para que queden 30?'] },
      7: { pistas: ['El carrito queda en equilibrio cuando las dos flechas son del mismo tamaño.'] },
      8: q('Un carro va en línea recta a 80 km/h, siempre igual. ¿Crees que la fuerza neta sobre él es cero?', [
        no('No: si se mueve, algo lo empuja de más', 'Esa es la intuición de todos los días. Pregúntate: ¿su movimiento está cambiando?'),
        si('Sí: su movimiento no cambia'),
        no('No se puede saber sin pesarlo', 'La masa no hace falta. Basta mirar si cambia la rapidez o la dirección.'),
      ], 'La pregunta no es si se mueve. Mira.'),
      9: { pistas: ['Busca dónde cambia la rapidez o la dirección.'] },
      10: q('«Sara arrastró un cajón de 15 kg». ¿Qué crees que es esa oración?', [
        no('Una regla de la física', 'Una regla vale para cualquiera. ¿Esta habla de cualquiera?'),
        si('Un caso: habla de Sara y su cajón'),
        no('Una opinión', 'No dice qué le gusta a nadie: cuenta un hecho de alguien en particular.'),
      ]),
      11: { pistas: ['Busca la que no nombra a nadie ni a un día en particular.'] },
      12: q('Una canica sale con igual empujón en baldosa y en tapete. ¿Dónde crees que llega más lejos?', [
        no('Igual en los dos: el empujón fue igual', 'El empujón fue igual al principio. Después, ¿el piso no hace nada?'),
        si('En la baldosa'),
        no('En el tapete, porque es blando', 'Blando no es resbaloso. Piensa en patinar sobre una alfombra.'),
      ]),
      13: { pistas: ['Supón cierto cada dato y pregúntate si la idea sale ganando, perdiendo o igual.'] },
      14: {
        antes: [{ elige: 'Empujas con la misma fuerza un carrito vacío y uno lleno. ¿Cuál crees que acelera más?', opciones: [
          no('Los dos igual: la fuerza es la misma', 'Recuerda arrancar un carrito de mercado lleno. ¿Cuesta igual?'),
          si('El vacío'),
          no('El lleno, porque pesa más', 'Más masa hace más difícil cambiar su movimiento, no más fácil.'),
        ], bien: 'Mira la cuenta.' }],
        despues: [{ vamos: 14, otra: 'Es como repartir una pizza: la fuerza es la pizza y la masa los invitados. Con más invitados, a cada uno le toca menos aceleración.' }],
      },
      15: { pistas: ['Divide la fuerza entre la masa. Con el doble de masa, ¿qué pasa?'] },
      16: { antes: [{ solo: 'cero', di: 'La fuerza no cambia; solo cambia la masa. Antes de mover, piensa: con el doble de masa, ¿la aceleración sube o baja?' }] },
      17: q('Una piedra de 6 kg viaja a la Luna. ¿Qué crees que cambia?', [
        no('Su masa', 'La piedra no pierde pedazos en el viaje. ¿Tiene menos materia?'),
        si('Su peso'),
        no('Nada: sigue igual en todo', 'Allá un resorte se estiraría menos con ella. Algo cambió: el jalón de la Luna es menor.'),
      ]),
      18: {
        antes: [{ solo: 'cero', di: 'Tres cuentas distintas: neta (resta las contrarias), peso (10 N por kilo) y la masa en otro lugar.' }],
        pistas: ['El peso en la Tierra: 18 por 10.', 'La masa es cuánta materia tiene: ¿cambia al viajar?'],
      },
      19: q('Remas empujando el agua hacia atrás. ¿Qué crees que mueve el bote hacia adelante?', [
        no('Tu fuerza, que pasa al bote', 'Tú empujas el agua, no el bote. ¿Quién empuja entonces al bote?'),
        si('El agua, que te empuja de vuelta'),
        no('El viento', 'En un lago sin viento también se rema. Busca quién responde a tu empujón.'),
      ], 'Toda fuerza viene en pareja.'),
      20: { pistas: ['La pareja tiene que ser entre los mismos dos: pie y balón.'] },
      21: q('Al saltar de una patineta, la patineta sale hacia atrás. ¿Qué idea crees que lo explica?', [
        no('El roce del piso', 'El roce frena lo que resbala. Aquí algo arranca. Piensa en quién empuja a quién.'),
        si('Fuerzas en pares'),
        no('El peso de la patineta', 'Su peso es hacia abajo, no hacia atrás. Mira la interacción entre tú y ella.'),
      ]),
      22: { pistas: ['Pregunta si cambia la carga, si dos cuerpos se empujan o si algo se opone al deslizar.'] },
      23: {
        antes: [{ elige: 'Un libro quieto sobre una mesa: la mesa lo empuja arriba y su peso lo hala abajo. ¿Crees que son una pareja de acción y reacción?', opciones: [
          no('Sí: son iguales y contrarias', 'Iguales y contrarias no basta. ¿Sobre cuántos cuerpos actúan estas dos?'),
          si('No: las dos actúan sobre el libro'),
          no('Sí: por eso el libro no se mueve', 'Que no se mueva se llama equilibrio. Una pareja de acción y reacción actúa en dos cuerpos distintos.'),
        ], bien: 'Esta confusión la aprovecha el examen. Mira.' }],
        despues: [{ vamos: 23, otra: 'Piensa en un saludo de mano: tú aprietas su mano y él la tuya. Cada apretón cae sobre una mano distinta: eso es un par.' }],
      },
      24: { pistas: ['El peso es entre la Tierra y la lámpara. Su pareja debe ser entre esos dos.'] },
      25: q('Un carro de 50 kg recibe 260 N hacia adelante y 60 N hacia atrás. ¿Cuál crees que es su aceleración?', [
        no('5.2 m/s²', 'Dividiste solo la fuerza de adelante. ¿Y la de atrás no cuenta?'),
        si('4 m/s²'),
        no('6.4 m/s²', 'Sumaste fuerzas que van al revés. Las contrarias se restan.'),
      ]),
      26: {
        antes: [{ solo: 'cero', di: 'Trabaja al revés: con la masa y la aceleración sale la neta que necesita. Lo que sobra de los 150 N es el roce.' }],
        pistas: ['Neta necesaria: 40 por 2.', 'El roce es lo que le falta a esa neta para llegar a 150.'],
      },
      27: q('Una amiga dice: «una caja de 5 kg pesa 5 kilos». ¿Qué le dirías?', [
        no('Tiene razón: peso y masa son lo mismo', 'En la Luna la masa sigue igual y el peso no. ¿Pueden ser lo mismo?'),
        si('El peso es una fuerza y va en newtons'),
        no('Tiene razón en la Tierra', 'Aun en la Tierra, el peso es un jalón y se mide en otra unidad.'),
      ], 'Ese es uno de cuatro errores. Mira los demás.'),
      28: { pistas: ['Revisa sentido de las fuerzas, orden de la división y unidades.'] },
      29: q('Un ascensor sube con velocidad constante. ¿Qué crees que pasa con el jalón del cable comparado con su peso?', [
        no('Es mayor: si no, no subiría', 'Así se siente, pero mira su movimiento: ¿está cambiando?'),
        si('Es igual'),
        no('Es menor: va subiendo despacio', 'Si el jalón fuera menor, la neta iría hacia abajo y el ascensor frenaría.'),
      ], 'Ahora solo queda revisar el porqué de cada opción.'),
      30: { pistas: ['Primero la neta; después reparte entre los 20 kg.'] },
      32: { antes: [{ solo: 'cero', di: 'Cada kilo pesa unos 10 N. Multiplica.' }] },
    },
    final: { elige: 'Para cerrar: un disco de hockey se desliza sobre hielo casi sin roce, recto y parejo. ¿Qué fuerza neta tiene?', opciones: [
      no('Una hacia adelante, que lo mantiene', 'Si hubiera neta hacia adelante, iría cada vez más rápido. ¿Lo hace?'),
      si('Cero'),
      no('Una hacia atrás, porque al final frena', 'Si casi no hay roce, ¿quién lo frenaría? Mira su movimiento ahora.'),
    ], bien: 'Neta cero no cambia el movimiento; la neta entre la masa da la aceleración; los pares van en cuerpos distintos.' },
    nota: 'Se usa g ≈ 10 N por kilogramo en vez de 9.8. El roce se toma como una sola fuerza fija, aunque en la realidad depende de varias cosas.',
  };
})();
