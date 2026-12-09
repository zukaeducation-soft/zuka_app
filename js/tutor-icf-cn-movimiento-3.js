// Clase con tutor de icf-cn-movimiento-3 (gravedad, caída libre, masa y peso, órbitas, el aire). Las preguntas parten de
// ideas previas reales: «lo pesado cae primero», «en el espacio no hay gravedad», «lo soltado sale ya con velocidad».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-movimiento-3'] = {
    saludo: 'Hoy vas a descubrir por qué un martillo y una pluma caen igual en la Luna y por qué flotan los astronautas aunque sí hay gravedad allá arriba.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Un dato dice «60 kg». ¿Qué crees que está midiendo?', [
        no('Una fuerza', 'Las fuerzas van en newtons. ¿Qué se mide en kilogramos?'),
        si('La masa: cuánta materia tiene'),
        no('Una velocidad', 'Una velocidad dice metros cada segundo. Mira la unidad.'),
      ]),
      1: { antes: [{ solo: 'cero', di: 'Halla primero la neta que pide: masa por aceleración. Lo que sobra de los 9 N es el empuje a la izquierda.' }] },
      2: { pistas: ['Mira la unidad de cada número: kg, m/s o N.'] },
      3: q('Sueltas una piedra en la Antártida, al otro lado del mapa. ¿Hacia dónde crees que cae?', [
        no('Hacia arriba en el mapa, se sale de la Tierra', 'Allá la gente camina normal y nadie se cae al espacio. ¿Hacia dónde los hala la Tierra?'),
        si('Hacia el centro de la Tierra, como aquí'),
        no('Hacia el norte, donde está la mayoría de la tierra', 'La Tierra no hala hacia donde hay más continentes. Piensa en una bola: ¿hacia dónde atrae?'),
      ]),
      4: { pistas: ['El mapa no decide hacia dónde se cae. ¿Hacia dónde hala la Tierra?'] },
      5: q('¿De qué crees que depende que dos cuerpos se atraigan más o menos?', [
        no('Solo de su tamaño', 'Un globo enorme casi no atrae nada. Lo que cuenta es otra cosa que tiene el cuerpo.'),
        si('De sus masas y de la distancia entre ellos'),
        no('De si están en el aire o no', 'La Luna atrae a la Tierra a través del espacio vacío. El aire no es lo que manda.'),
      ]),
      6: { pistas: ['Piensa en las dos cosas de las que depende y en quiénes se atraen.'] },
      7: {
        antes: [{ elige: 'En un tubo sin aire sueltas al tiempo una bola de 1 kg y otra de 5 kg. ¿Cuál crees que llega primero?', opciones: [
          no('La de 5 kg: es más pesada', 'La pesada recibe más jalón, sí, pero también cuesta más moverla. ¿Qué pasa al repartir?'),
          si('Llegan al tiempo'),
          no('La de 1 kg: es más liviana', 'Ser liviana no la hace más rápida. Sin aire, ¿qué podría frenar a la grande?'),
        ], bien: 'Míralo.' }],
        despues: [{ vamos: 7, otra: 'Un equipo grande hala más fuerte, pero también tiene más gente que arrastrar. Al repartir, cada uno avanza igual que en un equipo chico.' }],
      },
      8: { pistas: ['Empieza en cero y gana 10 por cada segundo.'] },
      9: q('Tesis: «en la Luna se tarda más en caer». Dato: la piedra era gris. ¿Qué crees que hace ese dato?', [
        no('La apoya', 'El color no dice nada sobre cuánto tardó. ¿Qué tendría que medir para apoyarla?'),
        no('La debilita', 'Para debilitarla, el dato tendría que hablar de la caída. ¿Habla de eso?'),
        si('No pesa'),
      ]),
      10: { pistas: ['Si el aire frena, piensa qué debería pasar al quitarlo.'] },
      11: {
        antes: [{ elige: 'Un astronauta de 60 kg viaja a la Luna. ¿Qué crees que le pasa?', opciones: [
          no('Pierde masa: allá es más liviano', 'No le quitaron ni un gramo de cuerpo. ¿Qué es lo que se siente más liviano?'),
          si('Su masa sigue, su peso baja'),
          no('Nada cambia', 'Allá salta mucho más alto. Algo tuvo que cambiar.'),
        ], bien: 'Mira los números.' }],
        despues: [{ vamos: 11, otra: 'Una maleta tiene la misma ropa adentro en Bogotá y en la Luna. Lo que cambia es cuánto te hala hacia abajo al cargarla.' }],
      },
      12: { pistas: ['La masa no cambia; el peso es la sexta parte.'] },
      13: q('El resorte marca 250 N con un bulto de arroz. ¿Qué crees que mide ese número?', [
        no('La masa del bulto', 'La masa se mide en kilogramos. Fíjate en la unidad.'),
        si('El peso del bulto'),
        no('La velocidad del bulto', 'El bulto está quieto colgado. Lo que marca el resorte es un jalón.'),
      ]),
      14: {
        antes: [{ solo: 'cero', di: 'Separa las dos preguntas: el peso cambia con el lugar; la masa no.' }],
        pistas: ['En la Tierra: 8 por 10.', 'En la Luna el peso es la sexta parte. ¿Y la masa?'],
      },
      15: {
        antes: [{ elige: 'La Luna gira alrededor de la Tierra. ¿Crees que la gravedad de la Tierra la hala?', opciones: [
          no('No, allá ya no hay gravedad', 'Si no la halara nada, se iría en línea recta lejos de nosotros. ¿Qué la mantiene en su vuelta?'),
          si('Sí: la Luna está cayendo alrededor de la Tierra'),
          no('Sí, pero solo de noche', 'La Luna da la vuelta todo el tiempo, también de día. La gravedad no se apaga.'),
        ], bien: 'Orbitar es caer. Mira.' }],
        despues: [{ vamos: 15, otra: 'Piensa en una pelota amarrada a una cuerda que haces girar: la cuerda la hala hacia ti todo el tiempo, y por eso da vueltas en lugar de salir disparada.' }],
      },
      16: { pistas: ['La gravedad llega hasta allá y la masa no se pierde. ¿Qué hacen ella y la nave juntas?'] },
      17: q('Una manguera echa agua de lado a la misma altura. Si sale más rápido, ¿qué crees que pasa?', [
        no('Cae más despacio', 'La gravedad baja el chorro igual. Lo que cambia es cuánto avanza de lado.'),
        si('Toca el piso más lejos'),
        no('Deja de caer', 'Mientras haya gravedad, el chorro baja. Solo que avanza más antes de tocar.'),
      ]),
      18: { pistas: ['Ordena primero las tres velocidades.'] },
      19: q('Dos hojas iguales: una arrugada en bola y otra plana. Se sueltan juntas en el aire. ¿Qué crees que pasa?', [
        no('Caen juntas: pesan igual', 'En el vacío sí. Pero aquí hay aire. ¿A cuál le choca más aire?'),
        si('La bola llega primero'),
        no('La plana llega primero', 'La plana es como un paracaídas pequeño. ¿El paracaídas acelera o frena?'),
      ], 'No es el peso. Mira.'),
      20: { pistas: ['Su masa y la gravedad siguen iguales. ¿Qué cambió al abrir la tela?'] },
      21: q('Frase: «la gravedad solo actúa sobre lo que va cayendo». ¿Qué hecho crees que la desmiente?', [
        no('El libro es de papel', 'Es cierto, pero no habla de gravedad. Un hecho que desmiente habla de lo mismo.'),
        si('Un libro quieto sobre la mesa tiene peso'),
        no('Las piedras caen rápido', 'Eso habla de algo que sí cae. Busca algo que no cae y aun así sienta gravedad.'),
      ]),
      22: { pistas: ['Busca el hecho que no deja que la frase sea cierta.'] },
      23: q('Una roca se suelta y cae 6 segundos sin aire. ¿Con qué velocidad crees que llega?', [
        no('10 m/s: es lo que gana cada segundo', 'Gana 10 en cada segundo, no 10 en total. ¿Cuántos segundos van?'),
        si('60 m/s'),
        no('70 m/s: empezó con 10', 'Se soltó quieta. ¿Con qué velocidad arranca algo que estaba en tu mano?'),
      ]),
      24: { pistas: ['Arranca en 0 y gana 10 por segundo. La media está a mitad de camino.'] },
      25: q('Un amigo dice: «en la estación espacial no hay gravedad». ¿Qué le dirías?', [
        no('Tiene razón: por eso flotan', 'Si no hubiera gravedad, la estación no daría vueltas: se iría derecho. ¿Qué la curva?'),
        si('Sí hay: caen junto con la estación'),
        no('Tiene razón: el espacio está muy lejos', 'La estación va a unos cientos de kilómetros: muy cerca para la Tierra. Su jalón llega de sobra.'),
      ], 'Ese es uno de cuatro errores. Mira los demás.'),
      26: { pistas: ['Revisa cómo empieza una caída, qué mantiene una órbita y las unidades.'] },
      27: q('Se suelta una llave desde un balcón. ¿Qué crees que debe pasar con su velocidad segundo a segundo?', [
        no('Empieza en 10 y se queda en 10', 'La gravedad no se apaga a mitad de la caída. ¿Sigue ganando?'),
        si('Empieza en 0 y sube de 10 en 10'),
        no('Empieza en 10 y sube de 10 en 10', 'El ritmo va bien, pero ¿qué velocidad tenía en tu mano antes de soltarla?'),
      ]),
      28: { pistas: ['Separa cómo caen y cuánto pesan. Una opción acierta en lo primero con una razón falsa.'] },
      30: { antes: [{ solo: 'cero', di: 'Busca qué altura, multiplicada por 20, da 60.' }] },
    },
    final: { elige: 'Para cerrar: en la Luna, sin aire, sueltas juntos un martillo y una pluma. ¿Qué pasa?', opciones: [
      no('El martillo llega primero: pesa más', 'Sin aire, ¿qué podría frenar a la pluma? Recuerda las dos bolas del tubo.'),
      si('Llegan al tiempo'),
      no('No caen: allá no hay gravedad', 'La Luna tiene gravedad, aunque menor. Por eso los astronautas no salen volando.'),
    ], bien: 'Sin aire todo cae igual, la masa no cambia y el peso sí, y orbitar es caer.' },
    nota: 'Se usan 10 m/s cada segundo en vez de 9.8. En caídas largas el aire sí frena, aunque aquí casi siempre se dejó por fuera.',
  };
})();
