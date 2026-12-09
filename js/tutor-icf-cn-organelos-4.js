// Clase con tutor de icf-cn-organelos-4 (nutrientes, digestión y enzimas). Las preguntas parten de ideas previas reales:
// «la enzima se gasta», «cualquier enzima corta todo», «al enfriar se arregla», «la comida pasa entera a la sangre».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-organelos-4'] = {
    saludo: 'Hoy vas a seguir tu almuerzo desde el plato hasta tus células, y a conocer a los obreros que lo cortan. Yo pregunto y tú predices.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('En un almuerzo hay arroz, fríjol, aguacate y ensalada. ¿Qué crees que trae cada alimento?', [
        no('Un solo nutriente cada uno', 'El fríjol llena y también construye músculo. ¿Puede traer una sola cosa?'),
        si('Una mezcla, con uno que destaca'),
        no('Todos traen lo mismo', 'Si fuera así, daría igual comer solo arroz todos los días. ¿Por qué se pide un plato variado?'),
      ], 'Míralo plato por plato.'),
      1: { antes: [{ solo: 'cero', di: 'Las partículas se esparcen solas de donde hay muchas a donde hay pocas, como el olor del café que llena la cocina.' }] },
      2: { pistas: ['Pregúntate: ¿cuál es harina, cuál es aceitoso y cuál sirve para construir?'] },
      3: q('El almidón del arroz es una molécula grande. ¿Cómo crees que está hecha?', [
        no('Es una sola pieza que no se puede partir', 'Si no se pudiera partir, tu cuerpo no la podría usar. ¿Qué tiene un collar que se puede desarmar?'),
        si('Es una cadena de piezas iguales, como un collar'),
        no('Es una mezcla de todo tipo de piezas', 'Cada tipo de molécula grande tiene sus propias piezas. No es una bolsa revuelta.'),
      ]),
      4: { pistas: ['Fíjate en el nombre: aminoácidos lleva «amino».'] },
      5: q('Un atleta necesita energía rápida para correr ya. ¿Qué grupo crees que le sirve más rápido?', [
        no('Las proteínas', 'Las proteínas sirven sobre todo para construir y reparar. ¿Usarías ladrillos como combustible?'),
        si('Los carbohidratos'),
        no('Las grasas', 'Las grasas guardan mucha energía, pero de reserva. Piensa en una alcancía frente a la billetera.'),
      ], 'Cada grupo tiene su oficio. Mira.'),
      7: q('Cortas del todo una grasa. ¿Qué piezas crees que salen?', [
        no('Aminoácidos', 'Los aminoácidos son piezas de otra clase de molécula. ¿Una grasa construye músculo?'),
        no('Glucosas', 'Las glucosas forman el almidón. Cada molécula grande tiene sus piezas propias.'),
        si('Glicerol y ácidos grasos'),
      ]),
      9: q('Una porción de yuca da 5 de carbohidratos. ¿Cuántos crees que dan dos porciones?', [
        no('5, porque es la misma yuca', 'Dos platos llenan más que uno. ¿Se suma o se queda igual?'),
        si('10'),
        no('7, porque se suma 2', 'Lo que se repite es la porción entera, no el número de porciones. ¿Cuánto trae cada una?'),
      ]),
      10: {
        antes: [{ solo: 'cero', di: 'Haz una columna por nutriente. Multiplica lo que trae una porción por cuántas porciones hay, y luego suma.' }],
        pistas: ['Proteína: el atún trae 6 por porción y el maní 2.', 'La grasa solo viene del maní: 4 por porción.'],
      },
      11: {
        antes: [{ elige: '¿Crees que un pedazo de pollo pasa entero del intestino a la sangre?', opciones: [
          no('Sí, la sangre lo lleva a los músculos', 'Los vasos sanguíneos son finísimos. ¿Cabe un trozo de pollo por un tubo más delgado que un pelo?'),
          si('No, primero se corta en piezas pequeñas'),
          no('Sí, si se mastica muy bien', 'Masticar parte en trocitos, pero las moléculas siguen enteras. Hace falta un corte más fino.'),
        ], bien: 'Eso es digerir. Mira el recorrido.' }],
        despues: [{ vamos: 11, otra: 'Es como mudarse: el sofá no pasa por la puerta, así que lo desarmas en piezas, las pasas y lo vuelves a armar adentro.' }],
      },
      12: { pistas: ['Uno empieza mientras masticas; el otro, donde hay ácido.'] },
      13: q('Comes carne. ¿Qué crees que pasa con su proteína al llegar a tu músculo?', [
        no('Se pega tal cual al músculo', 'Nunca llega entera: se cortó en el camino. ¿Qué viaja realmente por la sangre?'),
        si('Llega en aminoácidos y la célula arma proteínas tuyas'),
        no('Se convierte en grasa siempre', 'Las piezas de una proteína son aminoácidos. ¿Para qué las querría la célula?'),
      ]),
      14: q('Una cadena tiene 8 piezas. ¿Cuántos cortes crees que necesitas para dejarlas todas sueltas?', [
        no('8', 'Corta una cadena de 2 piezas: ¿cuántos cortes usaste?'),
        si('7'),
        no('4', 'Con 4 cortes quedan trozos de varias piezas. ¿Todas quedan solas?'),
      ]),
      15: { pistas: ['Prueba con una cadena corta: 3 trozos, ¿cuántos cortes?'] },
      16: {
        antes: [{ elige: 'Una enzima corta una molécula de almidón. ¿Qué crees que le pasa a la enzima después?', opciones: [
          no('Se gasta y desaparece', 'Si se gastara, necesitarías tanta enzima como comida. Piensa en unas tijeras después de cortar papel.'),
          si('Queda igual, lista para otra'),
          no('Se convierte en almidón', 'La enzima no es ingrediente: solo ayuda a cortar. ¿Las tijeras se vuelven papel?'),
        ], bien: 'Mira cómo trabaja.' }],
        despues: [{ vamos: 16, otra: 'Piensa en un abrelatas: solo sirve para latas de su forma, las abre rapidísimo y queda listo para la siguiente.' }],
      },
      17: { pistas: ['Piensa en una llave: ¿abre cualquier puerta?'] },
      18: q('Una enzima se llama «lactasa». ¿Qué crees que corta?', [
        no('Cualquier azúcar', 'Cada enzima encaja con su molécula. Fíjate en el comienzo del nombre.'),
        si('La lactosa de la leche'),
        no('Las proteínas de la leche', 'Las proteínas tienen sus propias enzimas. Compara «lact-asa» con el nombre de un azúcar.'),
      ]),
      20: q('Calientas poco a poco una enzima de tu cuerpo. ¿Qué crees que pasa con su trabajo?', [
        no('Sube sin parar con el calor', 'Fríe un huevo: la clara cambia para siempre. ¿Una proteína aguanta cualquier calor?'),
        si('Sube hasta cerca de 37 °C y luego cae'),
        no('No cambia', 'Las moléculas se mueven distinto con la temperatura. ¿Puede dar igual?'),
      ]),
      21: { pistas: ['Hay una temperatura ideal en el medio; mira qué pasa en los dos extremos.'] },
      22: {
        antes: [{ elige: 'Una enzima se hierve y luego se enfría a 37 °C. ¿Crees que vuelve a trabajar?', opciones: [
          no('Sí, como la que sale de la nevera', 'El frío solo la frena. ¿El hervor le hace lo mismo a su forma?'),
          si('Casi nunca: perdió su forma'),
          no('Sí, y trabaja más rápido', 'Recuerda la clara del huevo cocida. ¿Vuelve a ser líquida al enfriarse?'),
        ], bien: 'Frenar no es dañar. Mira.' }],
        despues: [{ vamos: 22, otra: 'Una llave congelada abre igual cuando se calienta. Una llave derretida y vuelta a enfriar ya no tiene sus dientes: no abre.' }],
      },
      24: q('La amilasa de la saliva llega al estómago, que es muy ácido. ¿Qué crees que le pasa?', [
        no('Trabaja mejor con el ácido', 'Cada enzima tiene su medio preferido. ¿La saliva es ácida como el limón?'),
        si('Se frena'),
        no('Nada: la acidez no importa', 'La forma de una enzima es delicada. Si el calor la cambia, ¿la acidez no podría?'),
      ]),
      25: { pistas: ['La saliva es casi neutra. ¿El estómago también?'] },
      26: q('Dos tubos con almidón y saliva a 37 °C; una saliva fue hervida. Después de unos minutos, ¿cuál crees que sigue oscuro con yodo?', [
        no('El de saliva fresca', 'La saliva fresca tiene la enzima viva. ¿Qué le hace al almidón?'),
        si('El de saliva hervida'),
        no('Los dos se aclaran igual', 'Recuerda lo que le hace el hervor a una enzima. ¿Las dos están en las mismas condiciones?'),
      ], 'Ahora mira por qué esa es la causa.'),
      27: { antes: [{ solo: 'cero', di: 'Oscuro con yodo quiere decir que todavía hay almidón. Claro, que ya se cortó.' }] },
      28: q('Un compañero dice: «cada enzima corta una sola vez y se acaba». ¿Qué le dirías?', [
        no('Tiene razón: por eso comemos enzimas', 'Si se gastara al primer corte, ¿cuántas necesitarías para un plato de arroz?'),
        si('No: sale igual y vuelve a cortar'),
        no('Tiene razón, salvo en el estómago', 'El lugar no cambia cómo trabaja una enzima. Recuerda las tijeras.'),
      ], 'Es uno de los errores más comunes. Mira los demás.'),
      29: { pistas: ['Revisa con cuidado de qué piezas está hecha una proteína y qué le hace el hervor a una enzima.'] },
      30: q('Una enzima corta mucho a pH 2 y casi nada a pH 8. ¿Qué crees que se puede concluir?', [
        no('Que trabaja mejor en medio básico', 'pH 8 es básico, y ahí casi no cortó. Mira dónde cortó más.'),
        si('Que prefiere un medio ácido'),
        no('Que trabaja igual en cualquier medio', 'Los dos datos son muy distintos. ¿Cuadra eso con «igual»?'),
      ]),
      31: { pistas: ['Concluye solo con lo medido: no supongas qué pasaría a otras temperaturas.'] },
      33: { antes: [{ solo: 'cero', di: 'Cada paso de pH por debajo de 7 hace el medio 10 veces más ácido. Cuenta cuántos ceros tiene 100 000.' }] },
    },
    final: { elige: 'Para cerrar: a alguien le cuesta digerir la leche porque le falta una enzima. ¿Qué tendría sentido?', opciones: [
      no('Tomar cualquier enzima digestiva', 'Cada enzima encaja con su molécula. ¿Una pepsina cortaría el azúcar de la leche?'),
      no('Hervir la leche con sus enzimas', 'El hervor daña las enzimas, no las crea. Piensa en lo que falta.'),
      si('Tomar leche con lactasa o leche ya sin lactosa'),
    ], bien: 'Cortar para absorber, una enzima para cada molécula, y cuidado con el calor y la acidez.' },
    nota: 'Las porciones del plato son números de juego, no tablas de nutrición. Algunas enzimas sí se recuperan tras calentarse; en el cuerpo, casi ninguna.',
  };
})();
