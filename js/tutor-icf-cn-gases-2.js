// Clase con tutor de icf-cn-gases-2 (disoluciones y concentración: g/L, % en masa, molaridad, ppm, diluir y saturar). Las
// predicciones salen del agua de panela, el tinto y el suero; los errores son las ideas previas típicas: «el azúcar desaparece»,
// «más soluto es más concentrado», «al diluir se pierde soluto» y «las concentraciones se suman».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-gases-2'] = {
    saludo: 'Hoy vas a medir qué tan cargada está una bebida: el agua de panela, un tinto, un suero. Yo pregunto antes y tú compruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Revuelves azúcar en agua y deja de verse. ¿Qué le pasó al azúcar?', [
        no('Desapareció', 'Prueba el agua: sabe dulce. Y si la pesas, pesa más que antes. ¿Algo que desaparece hace eso?'),
        si('Sigue ahí, repartida en partículas'),
        no('Se volvió agua', 'Si fuera agua, no sabría dulce. Deja evaporar el agua y mira qué queda en el fondo.'),
      ]),
      1: { antes: [{ solo: 'cero', di: 'En 100 g de agua caben 36 g de sal. Tienes 250 g, que son dos veces y media 100. La sal que cabe crece igual.' }] },
      3: q('En el agua de panela, ¿cuál es el soluto?', [
        no('El agua', 'El agua es la que hace el trabajo de disolver. Busca lo que se deshace dentro de ella.'),
        si('La panela'),
        no('La mezcla entera', 'La mezcla entera ya tiene nombre propio: es la disolución. El soluto es solo una de sus partes.'),
      ]),
      5: q('Una jarra tiene 21 gramos de panela en 3 litros. ¿Cuántos gramos le tocan a cada litro?', [
        no('63 gramos', 'Multiplicar daría más panela por litro que en toda la jarra. ¿Cabe eso?'),
        si('7 gramos'),
        no('18 gramos', 'Restar no reparte. Imagina servir la jarra en tres botellas de un litro.'),
      ], 'Eso es la concentración.'),
      6: { pistas: ['25 gramos por cada uno de los 2 litros.'] },
      7: {
        antes: [{ elige: 'Disuelves 12 g de sal en 138 g de agua. ¿Entre cuánto divides los 12 g para el porcentaje en masa?', opciones: [
          no('Entre 138 g, el agua', 'El porcentaje compara con toda la disolución, no con una parte. ¿Qué pesa todo junto?'),
          si('Entre 150 g'),
          no('Entre 100 g', 'El 100 aparece después, para volverlo porcentaje. Primero hay que dividir entre lo que pesa la mezcla.'),
        ], bien: 'Mira los tres pasos.' }],
        despues: [{ vamos: 7, otra: 'Es como la nota de un examen: los aciertos se dividen entre todas las preguntas, no entre las que fallaste.' }],
      },
      8: { pistas: ['El 10 % de 200 g es la sal; el resto es agua.'] },
      9: q('Los mismos 16 gramos de panela pasan de 2 litros a 4 litros. ¿Qué le pasa a la concentración?', [
        no('Sube, porque hay más bebida', 'Hay más agua, pero la panela es la misma. ¿A cada litro le toca más o menos?'),
        si('Baja a la mitad'),
        no('No cambia: la panela es la misma', 'La cantidad es la misma, pero repartida en más espacio. ¿Sabe igual de dulce?'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Los dos son divisiones: soluto entre litros para los g/L, y soluto entre la disolución por 100 para el porcentaje.' }] },
      11: {
        antes: [{ elige: 'Tienes 360 g de glucosa, y un mol de glucosa pesa 180 g. ¿Cuántos moles son?', opciones: [
          no('360 moles', 'Los gramos no son moles. ¿Cuántos paquetes de 180 g caben en 360 g?'),
          si('2 moles'),
          no('180 moles', 'Ese número es lo que pesa un solo paquete, no cuántos hay.'),
        ], bien: 'Y después se reparten en litros.' }],
        despues: [{ vamos: 11, otra: 'Molaridad es como contar huevos por canasta en docenas: cuántas docenas le tocan a cada canasta, en vez de cuántos gramos.' }],
      },
      12: { pistas: ['Moles entre litros debe dar 1.5. ¿Entre qué número divides 3 para eso?'] },
      13: q('Hay 12 miligramos de flúor en 8 kilogramos de agua. ¿Cuántas ppm son?', [
        no('96 ppm', 'Multiplicar haría que más agua diera más concentración. ¿Tiene sentido?'),
        si('1.5 ppm'),
        no('0.0015 ppm', 'Pasaste los miligramos a gramos, pero la ppm se cuenta en miligramos por kilogramo.'),
      ]),
      14: { pistas: ['3 miligramos por cada uno de los 5 kilogramos.'] },
      15: q('Un litro de jugo tiene 12 g/L y lo quieres a 4 g/L. ¿Cuánta agua agregas?', [
        no('3 litros', 'Los 12 g quedan bien en 3 litros en total. ¿Cuánto había ya en la jarra?'),
        si('2 litros'),
        no('8 litros', 'No se resta concentración de concentración. Piensa en cuántos litros llenan 12 gramos a 4 por litro.'),
      ]),
      16: { pistas: ['Hay 24 g. ¿En cuántos litros quedan a 2 por litro?'] },
      17: { pistas: ['Para la mitad de concentración, ¿qué le pasa al volumen?'] },
      18: q('Medio litro de jarabe a 40 g/L se lleva a 8 g/L agregando agua. ¿Cuántos gramos de jarabe hay al final?', [
        no('Menos: el agua se lleva parte', 'El agua solo entra; nada sale de la olla. ¿A dónde se iría el jarabe?'),
        si('Los mismos 20 gramos'),
        no('Más: hay más bebida', 'Hay más bebida, sí, pero el agua no trae jarabe. ¿De dónde saldría el extra?'),
      ], 'Con eso sale la cuenta de diluir.'),
      19: { antes: [{ solo: 'cero', di: 'Tres pasos: los gramos que hay, en cuántos litros quedan a 6 por litro, y resta el litro que ya había.' }] },
      20: q('Hierves un caldo y se evapora la mitad del agua. ¿Qué le pasa al sabor?', [
        no('Queda igual: la sal no se fue', 'La sal no se fue, cierto, pero el agua sí. ¿Ahora cada cucharada trae más o menos sal?'),
        si('Queda más salado'),
        no('Queda menos salado', 'Al hervir se va el vapor de agua, no la sal. ¿Qué queda más apretado?'),
      ]),
      21: { pistas: ['6 g en medio litro: ¿cuántos en uno entero?'] },
      22: q('A 20 °C caben 36 g de sal en 100 g de agua. Echas 50 g. ¿Qué pasa?', [
        no('Se disuelven todos, solo hay que revolver más', 'Revolver ayuda a que se disuelva rápido, no a que quepa más. Hay un tope.'),
        si('Se disuelven 36 y el resto queda en el fondo'),
        no('No se disuelve nada', 'Hasta el tope sí se disuelve. El problema es lo que pasa de ahí.'),
      ], 'Diluida, concentrada y saturada.'),
      23: { pistas: ['Con 200 g de agua cabe el doble que con 100 g.'] },
      24: {
        antes: [{ elige: 'Mezclas un litro a 10 g/L con otro litro a 4 g/L. ¿Qué concentración queda?', opciones: [
          no('14 g/L', 'Sumar daría más que la más concentrada. Mezclar con algo más clarito, ¿puede cargar más?'),
          si('7 g/L'),
          no('6 g/L', 'Restar no tiene sentido aquí. Suma los gramos y los litros por separado.'),
        ], bien: 'Las concentraciones no se suman. Mira.' }],
        despues: [{ vamos: 24, otra: 'Es como mezclar café cargado con café clarito: el resultado queda en medio, nunca más cargado que el más fuerte.' }],
      },
      25: { pistas: ['Saca los gramos de cada jarra antes de juntarlas.'] },
      26: q('Una olla de caldo tiene más sal que una taza. ¿Sabe más salada la olla?', [
        no('Sí: tiene más sal', 'Tiene más sal, pero también mucha más agua. ¿Qué compara la lengua en cada cucharada?'),
        si('No necesariamente: depende de la sal por litro'),
        no('No: la olla siempre sabe más suave', 'Una olla también puede quedar salada si le echas mucha. Lo que cuenta es la proporción.'),
      ], 'Esa y otras dos ideas engañan mucho.'),
      28: q('Tres vasos: 10 g en 200 mL, 10 g en 500 mL y 30 g en 1 000 mL. ¿Cuál está más concentrado?', [
        no('El de 30 g', 'Tiene más polvo, pero también mucha más agua. Pasa los tres a gramos por litro.'),
        si('El de 10 g en 200 mL'),
        no('El de 10 g en 500 mL', 'Con más agua y el mismo polvo queda más clarito, no más cargado.'),
      ]),
      29: { pistas: ['Servir una parte no cambia la proporción.'] },
      30: { pistas: ['5 entre 4 da las ppm. Compáralo con el permitido.'] },
    },
    final: { elige: 'Para cerrar: le sirves a un paciente 250 mL de un suero de 9 g/L. ¿Qué concentración tiene lo que recibe?', opciones: [
      no('2.25 g/L: la cuarta parte', 'Eso son los gramos que recibe en total. La concentración es gramos entre litros: ¿cambió la proporción?'),
      si('9 g/L, la misma'),
      no('36 g/L', 'Servir menos no concentra. Sale soluto y agua por igual.'),
    ], bien: 'Soluto entre disolución, y al diluir los gramos no se pierden: ya mides una bebida.' },
    nota: 'En agua, un kilogramo es casi un litro; por eso las ppm se cambian por mg/L. La solubilidad de la sal, 36 g en 100 g de agua, es a 20 °C y cambia con la temperatura.',
  };
})();
