// Clase con tutor de icf-cn-energia-2 (temperatura y calor, equilibrio térmico, conducción, convección y radiación,
// aislantes, calor específico, mezclas). Los errores son ideas previas reales: «el frío entra», «la lana da calor».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-energia-2'] = {
    saludo: 'Hoy vas a entender por qué el tinto se enfría, por qué una reja de metal se siente fría y por qué el termo sirve para frío y para caliente. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Un tinto caliente se deja en la mesa. ¿Por qué se enfría?', [
        no('Porque el frío del aire le entra', 'El frío no es algo que viaje. ¿Qué tiene de más el tinto que el aire no tiene?'),
        si('Porque le entrega calor al aire'),
        no('Porque su calor se destruye solo', 'La energía no se destruye. Si se fue del tinto, ¿a dónde llegó?'),
      ], 'Mira primero las partículas.'),
      3: q('Una taza y una olla con agua están a 60 °C. ¿Cuál guarda más energía?', [
        no('Las dos igual, porque marcan lo mismo', 'Marcan igual porque sus partículas se agitan igual. Pero ¿tienen el mismo número de partículas?'),
        si('La olla'),
        no('La taza, porque se siente más caliente', 'Las dos están a la misma temperatura. Piensa cuál tiene más agua para entregar energía.'),
      ], 'Por eso temperatura y calor no son lo mismo.'),
      5: q('Juntas un bloque a 80 °C con uno igual a 20 °C. ¿Hasta cuándo pasa calor?', [
        no('Hasta que el caliente queda en 20', 'El frío también cambia mientras recibe. ¿Se queda en 20 recibiendo energía?'),
        si('Hasta que los dos marcan lo mismo'),
        no('Para siempre, sin parar', 'El calor pasa por una diferencia. ¿Qué pasa cuando esa diferencia se acaba?'),
      ], 'Mira cómo se igualan.'),
      7: q('Una sopa a 70 °C queda en un cuarto a 22 °C. ¿Hasta qué temperatura baja sola?', [
        no('Hasta 0 °C', 'Para bajar de 22 tendría que entregar calor a algo más frío. ¿Hay algo así en el cuarto?'),
        si('Hasta 22 °C'),
        no('Hasta el punto medio, 46 °C', 'El punto medio sale con dos cosas iguales. El cuarto es enorme frente a la sopa: ¿cambia mucho?'),
      ], 'Eso tiene un nombre.'),
      8: { pistas: ['Con cantidades iguales, la mezcla queda en el punto medio.', 'Pregúntate a qué temperatura está el agua fría y cuántos vasos equilibran los calientes.'] },
      9: q('El Sol calienta la Tierra a través del espacio vacío. ¿Cómo llega ese calor?', [
        no('Por contacto, partícula a partícula', 'En el vacío no hay partículas que se toquen. ¿Cómo pasaría de una a otra?'),
        no('Por el aire, que sube y baja', 'Entre el Sol y la Tierra no hay aire. Algo viaja sin necesitar nada en medio.'),
        si('En ondas, sin nada en medio'),
      ], 'Hay tres caminos. Mira.'),
      11: {
        antes: [{ elige: 'Calientas agua en una olla solo por abajo, pero se calienta toda. ¿Cómo llega el calor arriba?', opciones: [
          no('Pasa de partícula en partícula sin moverse', 'Eso pasa en un sólido. En el agua, el agua misma puede moverse: ¿qué hace la caliente?'),
          si('El agua caliente sube y la fría baja'),
          no('Llega en ondas desde la llama', 'Las ondas calientan un poco, pero mira las burbujitas y los remolinos: el agua da vueltas.'),
        ], bien: 'Cada camino tiene su señal.' }],
        despues: [{ vamos: 11, otra: 'Piensa en pasar un balde: conducción es pasarlo de mano en mano en una fila; convección es que una persona corra con él; radiación es lanzarlo por el aire.' }],
      },
      12: { antes: [{ solo: 'cero', di: 'Tres preguntas: ¿el calor recorre un sólido? ¿Algo caliente sube? ¿Llega sin tocar? Cada respuesta es un camino.' }] },
      13: {
        antes: [{ elige: 'Una varilla de metal y una de madera tienen la punta en la llama. ¿En cuál se quema primero la mano?', opciones: [
          no('En la de madera, porque se prende', 'La punta de madera puede encenderse, pero lejos de la llama, ¿llega el calor a tu mano?'),
          si('En la de metal'),
          no('Igual en las dos: es la misma llama', 'La llama es la misma, pero el material cambia qué tan rápido viaja el calor.'),
        ], bien: 'Mira por qué.' }],
        despues: [{ vamos: 13, otra: 'Un conductor es una autopista para el calor; un aislante es una trocha llena de huecos. El calor llega igual, pero por la trocha tarda muchísimo.' }],
      },
      14: { pistas: ['Busca el material que frena más el calor.', 'El que atrapa aire quieto es el que mejor guarda.'] },
      15: q('Un chocolate a 90 °C se enfría en un cuarto a 20 °C. ¿Cuándo baja más rápido?', [
        no('Al final, cuando ya está tibio', 'Al final se parece mucho al cuarto. ¿Hay mucha diferencia que empuje el calor?'),
        si('Al comienzo'),
        no('Igual todo el tiempo', 'El calor pasa más rápido con más diferencia de temperatura. ¿La diferencia es igual con el chocolate hirviendo y ya tibio?'),
      ], 'Mira cómo se acuesta la curva.'),
      17: q('Una caja negra y una blanca quedan al sol. ¿Cuál se calienta más?', [
        no('La blanca, porque brilla más', 'Brilla porque devuelve la luz. Lo que se devuelve, ¿calienta la caja?'),
        si('La negra'),
        no('Igual, porque reciben el mismo sol', 'Reciben lo mismo, pero no todas se quedan con lo mismo. ¿Cuál absorbe más?'),
      ], 'Mira las dos curvas.'),
      19: q('Al mediodía en la playa, la arena quema y el mar está fresco. ¿Por qué?', [
        no('Porque el mar recibe menos sol', 'El sol les da a los dos por igual. Lo distinto es cuánto cuesta calentar cada uno.'),
        si('Porque al agua le cuesta más subir un grado'),
        no('Porque el agua está fría por dentro', 'Es cierto que es grande, pero aun en un balde al sol el agua tarda más. ¿Qué tiene de especial?'),
      ], 'Eso tiene un nombre.'),
      20: { pistas: ['Divide el calor entre lo que pide cada grado.', 'Con el triple de agua, el mismo calor se reparte entre el triple.'] },
      21: {
        antes: [{ elige: 'Mezclas 1 kg de agua a 70 °C con 3 kg a 10 °C. ¿La mezcla queda más cerca de cuál?', opciones: [
          no('Justo en el medio, 40 °C', 'El medio sale si las cantidades son iguales. ¿Lo son aquí?'),
          si('Más cerca de 10 °C'),
          no('Más cerca de 70 °C, porque el calor manda', 'El caliente entrega calor, pero hay tres kilos fríos para calentar. ¿Quién tira más?'),
        ], bien: 'Mira cómo cuenta cada kilo.' }],
        despues: [{ vamos: 21, otra: 'Es como un promedio de notas donde un examen vale triple: la nota final se acerca a ese examen.' }],
      },
      22: { antes: [{ solo: 'cero', di: 'Cuenta cada kilo como un voto: dos votos para 76 y uno para 16. El resultado se corre hacia los dos votos.' }] },
      23: { pistas: ['35 está mucho más cerca de 20 que de 80.', 'Necesitas más vasos fríos que calientes.'] },
      24: q('Envuelves un hielo en lana. ¿Qué pasa?', [
        no('Se derrite más rápido: la lana da calor', 'La lana te calienta porque guarda tu calor. Ella sola, ¿produce algo?'),
        si('Se derrite más despacio'),
        no('Se derrite igual: la lana no hace nada', 'La lana sí hace algo con el calor que intenta pasar. ¿Lo deja pasar fácil?'),
      ], 'Hay tres ideas equivocadas. Mira.'),
      25: { pistas: ['Piensa en el equilibrio, no en lo que sientes al pisarlas.'] },
      26: q('Una lata fría de la nevera en tu mano. ¿Qué pasa entre la mano y la lata?', [
        no('La lata le pasa frío a la mano', 'El frío no viaja. ¿Qué es lo único que pasa de un cuerpo al otro?'),
        si('La mano le pasa calor a la lata'),
        no('No pasa nada: no hay energía', 'Tu mano se enfría y la lata se calienta. Algo tuvo que pasar.'),
      ], 'Mira cómo se descartan las opciones.'),
    },
    final: { elige: 'Para cerrar: en una noche fría, ¿por qué te cubres con una cobija?', opciones: [
      no('Porque la cobija produce calor', 'Una cobija sola en la cama sigue fría. ¿De dónde sale el calor que sientes?'),
      si('Porque frena el calor que sale de tu cuerpo'),
      no('Porque impide que entre el frío', 'El frío no entra. ¿Qué es lo que en realidad se escapa sin cobija?'),
    ], bien: 'Calor que va de lo caliente a lo frío, equilibrio, caminos y aislantes: ya explicas lo que sientes.' },
    nota: 'Las curvas de enfriamiento de las figuras son modelos. En la vida real también influyen el viento, la tapa del vaso y la evaporación.',
  };
})();
