// Clase con tutor de icf-cn-materia-3 (disoluciones, solubilidad, saturación, temperatura, gases y curvas). Las preguntas parten
// de ideas previas reales: «lo disuelto desaparece», «revolver hace caber más», «el calor siempre disuelve más, también gases».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-materia-3'] = {
    saludo: 'Hoy vas a entender a dónde se va el azúcar del tinto, por qué una gaseosa caliente se queda sin gas y cuánto cabe en un vaso. Yo pregunto primero.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Quieres comparar cuánta sal y cuánto azúcar caben en agua. ¿Qué crees que debe ser igual en los dos vasos?', [
        no('La cantidad de polvo que echas', 'Justo eso es lo que vas a medir: cuánto cabe de cada uno. ¿Qué debes dejar fijo para que sea justo?'),
        si('El agua y la temperatura'),
        no('El color de los vasos', 'El color del vaso no cambia cuánto se disuelve. Busca lo que sí influye.'),
      ]),
      1: { antes: [{ solo: 'cero', di: 'Si el agua se reduce a la mitad, lo que cabe también se reduce a la mitad.' }] },
      2: { pistas: ['Debe cambiar solo lo que quieres comparar: la sustancia.'] },
      3: {
        antes: [{ elige: 'Echas 14 g de azúcar al agua, revuelves y ya no se ve. ¿Qué crees que pasó con el azúcar?', opciones: [
          no('Desapareció', 'Prueba el agua: sabe dulce. ¿Algo que desapareció podría endulzar?'),
          si('Se repartió entre el agua'),
          no('Se derritió, como el hielo', 'Derretir es pasar de sólido a líquido con calor. Aquí no calentaste: el agua lo rodeó.'),
        ], bien: 'Míralo con la balanza.' }],
        despues: [{ vamos: 3, otra: 'Piensa en un puñado de confeti en una piscina de pelotas: al mezclar ya no lo ves junto, pero cada pedacito sigue ahí, entre las pelotas.' }],
      },
      4: { pistas: ['Uno se disuelve y otro disuelve. ¿Cuál hace cada cosa?'] },
      5: q('Preguntan «¿cómo se fabrica?». ¿Qué parte del texto crees que conviene mirar primero?', [
        no('El último párrafo, porque cierra', 'El cierre resume, pero no siempre explica la fabricación. ¿Dónde se anuncia el tema de cada párrafo?'),
        si('Los comienzos de los párrafos'),
        no('Todo el texto, palabra por palabra', 'Puedes, pero tardas. Hay una forma de ir directo al párrafo que sirve.'),
      ]),
      6: { pistas: ['Mira de qué habla cada comienzo: de personas, de lugares o de peligros.'] },
      7: {
        antes: [{ elige: 'En 100 g de agua caben 24 g de un polvo. Echas 30 g y revuelves. ¿Qué crees que pasa?', opciones: [
          no('Se disuelve todo si revuelves bastante', 'Revolver ayuda a ir rápido, pero el vaso tiene un tope. ¿Cuál es?'),
          si('Se disuelven 24 y quedan 6 en el fondo'),
          no('No se disuelve nada', 'Hasta 24 g sí caben. El problema es solo lo que sobra.'),
        ], bien: 'Eso es la solubilidad. Mira.' }],
        despues: [{ vamos: 7, otra: 'Es como un bus con 24 puestos: suben 24 sentados y los otros 6 se quedan en el paradero. Empujar no crea más puestos.' }],
      },
      8: { pistas: ['Se disuelve hasta 35; lo que pasa de ahí se va al fondo.'] },
      9: q('En 100 g de agua caben 60 g de un polvo y echas exactamente 60 g. No queda nada en el fondo. ¿Cómo crees que se llama?', [
        no('Insaturada, porque no sobra nada', 'Insaturada es cuando todavía cabe más. ¿Cabe un gramo más?'),
        si('Saturada'),
        no('Sobresaturada', 'Sobresaturada es tener disuelto más que el máximo. Aquí tiene justo el máximo.'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Llena primero hasta el tope y luego añade lo que quieres que sobre en el fondo.' }] },
      11: q('Hay polvo en el fondo y agitas fuerte un buen rato. ¿Qué crees que pasa?', [
        no('Se disuelve todo lo que sobra', 'Agitar mueve el agua, pero no cambia el tope. ¿Crees que aparece espacio nuevo?'),
        si('Se disuelve más rápido, pero no más'),
        no('Se disuelve menos', 'Agitar no le quita al agua lo que ya disolvió. Piensa en el tinto que revuelves.'),
      ], 'Rapidez y capacidad son distintas. Mira.'),
      12: { pistas: ['Para cada acción, mira si al final se disuelve más o solo más rápido.'] },
      13: q('Mueles fino el polvo y tarda menos en disolverse, pero sobran los mismos 5 g. ¿Qué crees que logró moler?', [
        no('Que quepa más', 'Si cupiera más, sobraría menos. ¿Cambió lo que sobra?'),
        si('Que fuera más rápido'),
        no('Nada', 'Algo sí cambió: el reloj. Mira qué medida se movió.'),
      ]),
      14: { pistas: ['No te guíes por el reloj: mira cuánto queda sin disolver.'] },
      15: {
        antes: [{ elige: 'Calientas agua con oxígeno disuelto. ¿Qué crees que pasa con el oxígeno?', opciones: [
          no('Cabe más, como con el azúcar', 'Con muchos sólidos sí, pero ¿qué le pasa a una gaseosa caliente cuando la abres?'),
          si('Cabe menos y se escapa'),
          no('No cambia', 'Piensa en las burbujas que salen de una olla antes de hervir. ¿De dónde vienen?'),
        ], bien: 'Con los gases es al revés.' }],
        despues: [{ vamos: 15, otra: 'Piensa en una gaseosa: fría guarda su gas; al sol, al abrirla se riega en espuma porque el gas ya no cabe.' }],
      },
      16: { pistas: ['Con los gases es al revés que con muchos sólidos.'] },
      17: q('Frase: «el agua sola quita la grasa». ¿Qué oración crees que la desmiente?', [
        no('La sal se disuelve bien en agua', 'Es cierto, pero habla de la sal, no de la grasa. La prueba debe tocar lo mismo.'),
        si('Con agua sola, la grasa sigue en el plato'),
        no('La grasa es amarilla', 'El color no dice si el agua la quita o no.'),
      ]),
      18: { pistas: ['Busca el hecho que choca de frente con «no se mezclan».'] },
      19: {
        antes: [{ elige: 'Disuelves 64 g de una sal a 40 °C y enfrías a 20 °C, donde solo caben 32. ¿Qué crees que pasa?', opciones: [
          no('Sigue todo disuelto', 'Al enfriar baja el tope. ¿Dónde se acomodan los gramos que ya no caben?'),
          si('Salen 32 g como cristales'),
          no('Se cristaliza todo', 'A 20 °C todavía caben 32. Solo sale lo que pasa del tope.'),
        ], bien: 'Míralo en la curva.' }],
        despues: [{ vamos: 19, otra: 'Es como un salón que se achica: si caben 64 y de pronto solo 32, la mitad tiene que salir al pasillo.' }],
      },
      20: { pistas: ['A 40 °C caben los de la curva; el resto sale.'] },
      21: q('De un gas caben 12, 8 y 5 mg al subir la temperatura. ¿Qué crees que muestra esa serie?', [
        no('Que al calentar cabe más gas', 'Los números bajan: 12, 8, 5. ¿Eso es caber más?'),
        si('Que al calentar cabe menos gas'),
        no('Que no depende de la temperatura', 'Si no dependiera, los tres números serían iguales.'),
      ]),
      22: { pistas: ['Resta los dos máximos; para lo que sobra, compara 100 con el máximo de 40 °C.'] },
      23: q('En 100 g de agua caben 60 g. Si tienes 300 g de agua, ¿cuánto crees que cabe?', [
        no('60 g, porque es la misma sustancia', 'El tope depende de cuánta agua hay. ¿Tres vasos guardan lo mismo que uno?'),
        si('180 g'),
        no('360 g', 'Multiplicaste por seis. ¿Cuántas veces cabe 100 en 300?'),
      ]),
      24: { pistas: ['¿Qué parte de 100 es 25? Toma esa misma parte de 80.'] },
      25: q('Un compañero dice: «para que esté saturada tiene que quedar algo en el fondo». ¿Qué le dirías?', [
        no('Tiene razón: si no sobra, cabe más', 'Si tiene justo el máximo, no cabe ni un gramo más y aun así no sobra nada.'),
        si('No: basta tener justo el máximo disuelto'),
        no('Tiene razón, solo con la sal', 'La regla es la misma para cualquier sólido. Recuerda el vaso de 60 g justos.'),
      ], 'Ese es uno de cuatro errores. Mira los demás.'),
      26: { pistas: ['Piensa de qué depende el máximo, qué es saturado y a dónde va lo disuelto.'] },
      27: q('Una tabla dice cuánto cabe de sal y azúcar a 20, 40 y 60 °C. ¿Qué pregunta crees que se puede responder con ella?', [
        no('Cuál se disuelve más rápido', 'Nadie tomó tiempos. La tabla habla de cuánto, no de qué tan rápido.'),
        si('Cuál cabe más a cierta temperatura'),
        no('Cuánto cabe en aceite', 'Todo se midió en agua. Del aceite no hay datos.'),
      ]),
      28: { pistas: ['Con los gases pasa al revés que con muchos sólidos. Revisa también el «porque».'] },
      29: { antes: [{ solo: 'cero', di: 'Al enfriar a 20 °C el tope baja a 40. Todo lo que pase de ahí sale como cristal.' }] },
      30: { pistas: ['Gramos por cada litro: divide 12 entre 0.5.'] },
    },
    final: { elige: 'Para cerrar: echas mucho azúcar al jugo frío y queda azúcar en el fondo aunque revuelvas. ¿Qué haría que se disuelva?', opciones: [
      no('Revolver mucho más rato', 'Revolver solo apura. Si ya llegó al tope, sigue sobrando.'),
      si('Agregar más jugo o calentarlo un poco'),
      no('Meterlo a la nevera', 'En frío caben menos sólidos como el azúcar, no más.'),
    ], bien: 'El tope depende del agua y la temperatura; agitar solo apura; con los gases, al revés.' },
    nota: 'Que calentar aumente lo que cabe vale para muchos sólidos, no para todos. Los números de la curva son aproximados.',
  };
})();
