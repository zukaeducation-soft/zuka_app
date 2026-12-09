// Clase con tutor de icf-cn-materia-1 (partículas, estados, cambios físicos y químicos, tramo plano y densidad). Las preguntas
// parten de ideas previas reales: «al calentar las partículas crecen», «lo evaporado desaparece», «lo pesado se hunde».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-materia-1'] = {
    saludo: 'Hoy vas a entender por qué un tronco enorme flota, por qué el agua que hierve no se calienta más y a dónde se va el charco que se seca.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Un globo grande inflado y una moneda pequeña. ¿Qué crees que tiene más espacio ocupado?', [
        no('La moneda, porque pesa más', 'Pesar más habla de la masa, no del espacio. ¿Cuál ocupa más lugar en la mesa?'),
        si('El globo'),
        no('Ocupan lo mismo si pesan igual', 'Una almohada y un ladrillo pueden pesar igual y ocupar muy distinto.'),
      ], 'Son medidas distintas. Mira.'),
      1: { antes: [{ solo: 'cero', di: 'Un cm³ ocupa lo mismo que un mL. Lo que mete la piedra se suma a lo que ya había.' }] },
      2: { pistas: ['Mira la unidad que acompaña a cada número.'] },
      3: q('Echas una gota de tinta en agua quieta y nadie revuelve. ¿Qué crees que pasa?', [
        no('Se queda donde cayó', 'Si las partículas estuvieran quietas, sí. Pero ¿has visto cómo se riega un olor en la casa?'),
        si('Se riega sola'),
        no('Desaparece', 'La tinta sigue ahí: el agua se tiñe. Solo se repartió.'),
      ], 'Las partículas nunca se quedan quietas.'),
      4: { pistas: ['El aire infla una bomba: ocupa espacio. ¿Cuál de la lista no llena nada ni tiene masa?'] },
      5: {
        antes: [{ elige: 'Calientas un trozo de hielo hasta volverlo vapor. ¿Qué crees que les pasa a sus partículas?', opciones: [
          no('Se hacen más grandes', 'Si crecieran, cada gota de vapor sería una partícula gigante. Lo que cambia es otra cosa.'),
          si('Se separan y se mueven más'),
          no('Desaparecen poco a poco', 'Si enfrías el vapor vuelve a ser agua. ¿De dónde saldría, si hubieran desaparecido?'),
        ], bien: 'Míralo con las doce partículas.' }],
        despues: [{ vamos: 5, otra: 'Piensa en un salón: en clase, todos sentados (sólido); en el recreo, caminando entre puestos (líquido); a la salida, cada uno por su lado (gas). Las personas son las mismas.' }],
      },
      6: { pistas: ['Las partículas siguen siendo las mismas: ¿se juntan o se separan al enfriar?'] },
      7: q('Echas leche de una caja a un vaso. ¿Qué crees que pasa con su forma?', [
        no('Conserva la forma de la caja', 'Eso hace un sólido, como un ladrillo. ¿La leche se queda como un cubo?'),
        si('Toma la forma del vaso'),
        no('Llena todo el cuarto', 'Eso hace un gas. La leche se queda abajo, en el vaso.'),
      ]),
      8: { pistas: ['Pregunta cuál conserva forma, cuál toma la del recipiente y cuál lo llena todo.'] },
      9: q('Rompes un vidrio en mil pedazos. ¿Qué clase de cambio crees que es?', [
        no('Químico: quedó totalmente distinto', 'Se ve distinto, pero cada pedazo ¿sigue siendo vidrio?'),
        si('Físico: sigue siendo vidrio'),
        no('No es un cambio', 'Algo sí cambió: la forma. La pregunta es si cambió la sustancia.'),
      ], 'No basta con que se vea distinto. Mira.'),
      10: { pistas: ['En cada caso pregunta: ¿al final hay una sustancia nueva o solo otra forma?'] },
      11: {
        antes: [{ elige: 'Calientas hielo a 0 °C y se está derritiendo. ¿Qué crees que hace el termómetro mientras quede hielo?', opciones: [
          no('Sigue subiendo parejo', 'La llama da energía, sí. Pero ¿en qué se gasta mientras el hielo se suelta?'),
          si('Se queda en 0 °C'),
          no('Baja, porque el hielo enfría', 'La llama está dando energía todo el tiempo. ¿Bajaría?'),
        ], bien: 'Ese es el tramo plano. Mira.' }],
        despues: [{ vamos: 11, otra: 'Es como pagar una deuda: mientras sigas abonando, tu saldo no sube. Solo cuando terminas de pagar, el dinero empieza a juntarse.' }],
      },
      12: { pistas: ['Todavía hay hielo por derretir. ¿En qué se gasta la energía primero?'] },
      13: { pistas: ['Mira el tramo donde la línea queda plana en 0 °C.'] },
      14: q('«El charco se secó. Para evaporarse, el agua tomó energía del sol.» ¿Cuál oración crees que dice por qué?', [
        no('La primera', 'Esa solo cuenta lo que pasó. Pregúntale «¿por qué?» y mira si responde.'),
        si('La segunda'),
        no('Ninguna, las dos son datos', 'Una de las dos usa «para» y habla de energía: eso suena a causa.'),
      ]),
      15: { pistas: ['Descarta lo que solo cuenta qué se hizo o cómo se veía.'] },
      16: {
        antes: [{ elige: 'Un tronco de 100 kg flota en el río y una moneda se hunde. ¿Qué crees que decide si algo flota?', opciones: [
          no('Lo que pesa: lo liviano flota', 'El tronco pesa mucho más que la moneda y flota. ¿Entonces?'),
          si('Cuánta masa hay en cada pedacito de espacio'),
          no('El tamaño: lo grande flota', 'Un bloque grande de hierro se hunde. El tamaño solo no basta.'),
        ], bien: 'Eso es la densidad.' }],
        despues: [{ vamos: 16, otra: 'Piensa en dos buses del mismo tamaño: uno lleno de gente apretada y otro casi vacío. El apretado es el denso, aunque los dos ocupen lo mismo.' }],
      },
      17: { pistas: ['Divide 120 entre 150 y compara con 1.'] },
      18: { antes: [{ solo: 'cero', di: 'Si queda hundido justo la mitad, su densidad es la mitad de la del agua: 0.5. Busca qué volumen lo logra con 100 g.' }] },
      19: { pistas: ['Con 100 cm³, ¿desde cuántos gramos la densidad pasa de 1?'] },
      20: q('En 10 cm³ la miel tiene 14 g y el agua 10 g. ¿Qué frase crees que se ajusta a los datos?', [
        no('La miel ocupa más espacio', 'Los dos ocupan 10 cm³: el volumen es el mismo. Mira los gramos.'),
        si('La miel es más densa'),
        no('Son igual de densas', 'Mismo volumen y distinta masa. ¿Puede dar la misma densidad?'),
      ]),
      21: { pistas: ['Resta las temperaturas y compara los gramos de los dos líquidos.'] },
      22: q('La ropa se seca al sol sin que el agua llegue a 100 °C. ¿Qué crees que pasó?', [
        no('El agua hirvió en la tela', 'Hervir necesita llegar a 100 °C a nivel del mar. ¿Tu ropa estaba a esa temperatura?'),
        si('El agua se evaporó por la superficie'),
        no('El agua desapareció', 'El agua no se destruye: pasó a algún lado. ¿A dónde?'),
      ], 'Evaporar y hervir no son lo mismo. Mira.'),
      23: { pistas: ['La tarde estaba fresca, lejos de 100 °C, y las partículas no se destruyen.'] },
      24: q('Dos jeringas tapadas, una con aire y otra con agua. Empujas el émbolo. ¿Cuál crees que se deja apretar?', [
        no('La de agua, porque es líquida', 'En el agua las partículas ya están muy juntas. ¿Queda espacio para apretarlas?'),
        si('La de aire'),
        no('Las dos igual', 'Recuerda cuánto espacio hay entre las partículas de un gas y de un líquido.'),
      ]),
      25: { pistas: ['Busca el hecho que no puede ser cierto al mismo tiempo que la frase.'] },
      26: q('Una vela tiene 45 g y ocupa 50 cm³. ¿Crees que flota en el agua?', [
        no('No, porque 45 g es bastante', 'No importa solo la masa. Reparte los gramos entre los cubitos y compara con el agua.'),
        si('Sí, porque su densidad es menor que 1'),
        no('No, porque ocupa más de 1 cm³', 'Casi todo ocupa más de 1 cm³. Lo que cuenta es cuánto le toca a cada cubito.'),
      ]),
      27: { pistas: ['Cada uno de los 40 cubitos debe recibir 2 gramos.'] },
      28: q('Calientas un frasco bien tapado con aire adentro. ¿Qué crees que pasa con su masa?', [
        no('Aumenta: el aire caliente tiene más materia', 'Si nada entra ni sale, ¿de dónde saldría más materia?'),
        si('Se queda igual'),
        no('Disminuye: el aire caliente pesa menos', 'Está tapado. El aire se mueve más, pero no se escapa.'),
      ], 'Ese es uno de cuatro errores. Mira los demás.'),
      29: { pistas: ['Revisa si algo entra o sale y qué les pasa de verdad a las partículas.'] },
      30: q('El agua ya está hirviendo y subes la llama. ¿Qué crees que pasa con su temperatura?', [
        no('Sube, porque hay más fuego', 'Recuerda el tramo plano: mientras cambia de estado, la energía se va en otra cosa.'),
        si('Se queda igual, hierve más rápido'),
        no('Baja, porque sale mucho vapor', 'La llama está dando energía. No tiene por qué enfriarse.'),
      ], 'Ahora solo queda revisar el porqué de cada opción.'),
      31: { pistas: ['Revisa dónde empieza, si tiene los dos tramos planos y si se queda en 100 mientras hierve.'] },
      32: { antes: [{ solo: 'cero', di: 'En un páramo el aire presiona menos. Recuerda qué pasa entonces con la temperatura a la que hierve el agua.' }] },
      33: { pistas: ['Divide 40 entre 50.'] },
    },
    final: { elige: 'Para cerrar: echas aceite en agua y queda flotando encima. ¿Qué te dice eso?', opciones: [
      no('Que el aceite tiene menos masa en total', 'Puedes echar mucho aceite y sigue arriba. No es la masa total.'),
      si('Que el aceite es menos denso que el agua'),
      no('Que el aceite es un gas', 'El aceite se queda en el vaso y toma su forma. ¿Qué estado es ese?'),
    ], bien: 'Partículas que se mueven, cambios físicos y químicos, tramo plano y densidad: ya lees la materia.' },
    nota: 'Las partículas se dibujan como bolitas: es un modelo. El agua es especial porque al congelarse ocupa un poco más, al revés que casi todo.',
  };
})();
