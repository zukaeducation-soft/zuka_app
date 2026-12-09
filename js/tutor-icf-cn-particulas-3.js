// Clase con tutor de icf-cn-particulas-3 (temperatura como agitación de partículas, calor que viaja y equilibrio térmico).
// Antes de cada explicación va una predicción cotidiana; los errores son ideas previas reales: el frío que entra, lo grande que calienta.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-particulas-3'] = {
    saludo: 'Hoy vas a ver por dentro qué es estar caliente y por qué el café se enfría. Un adelanto: el frío no entra a ningún lado. Tú predices primero.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Una pelota rueda rápido y otra despacio. ¿Cuál tiene más energía de movimiento?', [
        no('Las dos igual, si son iguales', 'Son iguales por fuera, pero una va mucho más rápido. ¿Cuál te dolería más si te golpea?'),
        si('La que rueda más rápido'),
        no('La lenta, porque guarda su energía', 'La energía de movimiento crece con la rapidez, no se guarda al ir despacio.'),
      ], 'Grados y energía: mira.'),
      3: q('Un vaso de agua está quieto sobre la mesa. ¿Sus partículas están quietas?', [
        no('Sí: si el vaso no se mueve, ellas tampoco', 'Echa una gota de tinta en agua quieta: se reparte sola. ¿Quién la mueve?'),
        si('No: siempre se están moviendo'),
        no('Solo se mueven si alguien lo revuelve', 'Revolver ayuda, pero sin tocarlo el azúcar también termina repartida. Algo se mueve por dentro.'),
      ], 'Mira lo que pasa al calentar y enfriar.'),
      5: q('Un vaso está a 10 °C y otro a 80 °C. Quieres uno con agitación intermedia. ¿Qué temperatura sirve?', [
        no('5 °C', 'Más frío que el de 10 °C, se agitaría menos que los dos. ¿Eso es intermedio?'),
        si('Cualquiera entre 10 y 80 °C'),
        no('90 °C', 'Más caliente que el de 80 °C, se agitaría más que los dos.'),
      ], 'Intermedio es quedar entre los dos.'),
      7: q('Un termómetro en una olla grande y otro en una taza marcan lo mismo. ¿Qué te dice eso?', [
        no('Que tienen la misma cantidad de partículas', 'El termómetro no cuenta partículas. ¿Qué mide entonces?'),
        si('Que sus partículas se agitan igual en promedio'),
        no('Que tienen la misma energía guardada', 'La olla tiene muchísimas más partículas moviéndose. Eso no lo dice la temperatura.'),
      ], 'Mira qué marca de verdad el termómetro.'),
      8: { antes: [{ solo: 'cero', di: 'Ordena los números: la temperatura más alta es la de partículas más agitadas, y la más baja la de partículas más lentas.' }] },
      9: q('Hay un litro de leche a 8 °C y una taza de chocolate a 68 °C. ¿En cuál se agitan más las partículas?', [
        no('En la leche, porque hay más', 'La cantidad no cambia la agitación promedio. ¿Qué número manda aquí?'),
        si('En el chocolate'),
        no('Igual, porque los dos son bebidas', 'Ser bebida no importa. Fíjate en las temperaturas.'),
      ], 'Basta ordenar las temperaturas.'),
      11: q('Partículas rápidas de un lado y lentas del otro se tocan. ¿Qué pasa al chocar?', [
        no('Las lentas frenan a las rápidas y nadie gana nada', 'En cada choque algo pasa de unas a otras. ¿Las lentas siguen igual de lentas?'),
        si('Las rápidas les pasan energía a las lentas'),
        no('Las lentas les pasan frío a las rápidas', 'El frío no es algo que se entregue. ¿Qué tienen de sobra las rápidas?'),
      ], 'Esa energía que pasa tiene nombre.'),
      12: { pistas: ['Compara 70 y 15. El calor sale de la mayor.'] },
      13: {
        antes: [{ elige: 'Pones una bolsa de hielo a 0 °C sobre tu rodilla a 32 °C. ¿Hacia dónde pasa el calor?', opciones: [
          no('Del hielo a la rodilla: el hielo da frío', 'El frío no viaja. ¿Cuál de los dos tiene más temperatura?'),
          si('De la rodilla al hielo'),
          no('No pasa nada, solo se siente frío', 'Sí pasa algo: el hielo se derrite. ¿De dónde saca la energía?'),
        ], bien: 'Mira por qué sientes frío.' }],
        despues: [{ vamos: 13, otra: 'Es como el agua entre dos tanques conectados: siempre baja del más lleno al más vacío. El calor baja del más caliente al más frío.' }],
      },
      14: { pistas: ['¿Quién está más caliente, tus pies o la baldosa?', 'La flecha sale de ese lado.'] },
      15: q('Un vaso a 80 °C toca otro igual a 20 °C. ¿Hasta cuándo pasa calor?', [
        no('Hasta que el caliente queda frío y el frío caliente', 'No se cruzan: se acercan. ¿Qué pasa cuando llegan al mismo número?'),
        si('Hasta que quedan a la misma temperatura'),
        no('Para siempre', 'Si siguiera para siempre, el vaso frío terminaría hirviendo. ¿Qué lo detiene?'),
      ], 'Mira cómo se encuentran.'),
      17: {
        antes: [{ elige: 'Mezclas dos vasos iguales de agua, a 12 °C y a 48 °C. ¿En cuánto quedan?', opciones: [
          no('60 °C', 'Sumaste las dos temperaturas. ¿Mezclar agua tibia la puede dejar más caliente que la más caliente?'),
          si('30 °C'),
          no('36 °C', 'Restaste 48 menos 12. Eso dice cuánto se separan, no dónde se encuentran.'),
        ], bien: 'Míralo con la cuenta.' }],
        despues: [{ vamos: 17, otra: 'Piensa en dos amigos con distinto dinero que lo juntan y lo reparten igual: cada uno queda con la mitad de la suma.' }],
      },
      18: { antes: [{ solo: 'cero', di: 'Con dos vasos **iguales**, primero suma las dos temperaturas y después saca la mitad.' }] },
      19: q('«El café está a 70 grados». ¿Eso habla de calor o de temperatura?', [
        no('De calor: el café está caliente', 'El calor es energía que viaja de un cuerpo a otro. ¿Aquí algo está viajando?'),
        si('De temperatura'),
        no('De las dos, es lo mismo', 'Una se lee en el termómetro; la otra pasa entre cosas. No son lo mismo.'),
      ], 'Temperatura no es calor.'),
      21: q('En una noche fría dejas la ventana abierta y la casa se enfría. ¿Qué pasó?', [
        no('Entró el frío de afuera', 'Frío es tener poca temperatura, no una cosa que camine. ¿Qué tenía la casa de más?'),
        si('Salió calor de la casa hacia afuera'),
        no('Entró viento, que es frío por naturaleza', 'El viento solo ayuda a llevar energía. Mira quién estaba más caliente.'),
      ], 'El frío no viaja. Mira.'),
      22: { pistas: ['En cada frase pregunta: ¿lo que viaja es frío o calor?', 'Y si las temperaturas son iguales, ¿hay paso de calor?'] },
      23: q('Una piscina y un balde están a 25 °C. ¿Cuál guarda más energía de movimiento?', [
        no('Iguales: tienen la misma temperatura', 'La temperatura es el promedio de agitación. ¿Cuál tiene más partículas agitándose?'),
        si('La piscina'),
        no('El balde: es más pequeño y se calienta más', 'Los dos están a 25 °C. Ninguno está más caliente que el otro.'),
      ], 'Igual temperatura no es igual energía.'),
      25: q('Metes un huevo a 85 °C en agua a 18 °C. ¿Dónde quedan al final?', [
        no('Justo en la mitad, 51.5 °C', 'La mitad sirve con cantidades iguales de lo mismo. ¿Un huevo y una taza de agua lo son?'),
        si('A una misma temperatura, entre 18 y 85 °C'),
        no('El huevo a 18 y el agua a 85', 'No intercambian temperaturas: se acercan hasta encontrarse.'),
      ], 'Tres preguntas para contar el encuentro.'),
      26: { pistas: ['¿Cuál está más caliente, el jugo o el río?', 'El río es muchísimo más grande: casi no cambia su temperatura.'] },
      27: q('Una chispa de soldadura muy caliente cae en un balde de agua tibia. ¿Quién le da calor a quién?', [
        no('El balde a la chispa, porque es más grande', 'El tamaño no decide la dirección. ¿Quién tiene más temperatura?'),
        si('La chispa al balde'),
        no('Nadie, porque la chispa es muy pequeña', 'Pequeña o no, está mucho más caliente. Algo tiene que pasar.'),
      ], 'Mira los cuatro errores más comunes.'),
      29: q('Una barra de metal caliente se mete en agua fría. ¿Qué ocurre?', [
        no('El frío del agua pasa a la barra', 'Nada llamado frío viaja. ¿Qué tiene la barra de más?'),
        si('Pasa calor de la barra al agua'),
        no('Pasa calor del agua a la barra', 'Al revés no va: el calor no sube solo de lo frío a lo caliente.'),
      ], 'Así lo pregunta el examen.'),
      30: { antes: [{ solo: 'cero', di: 'Dos bloques **iguales**: uno entrega justo lo que el otro recibe, así que se encuentran en la mitad.' }] },
    },
    final: { elige: 'Para cerrar: tocas una baranda de metal en la mañana y la sientes helada. ¿Qué está pasando?', opciones: [
      no('El frío del metal entra a tu mano', 'El frío no viaja. ¿Qué tiene tu mano que no tiene el metal?'),
      si('Tu mano, más caliente, le está pasando calor al metal'),
      no('El metal le pasa calor a tu mano', 'Si eso pasara, la sentirías tibia. ¿Quién está a más temperatura?'),
    ], bien: 'Partículas que se agitan, calor que baja de lo caliente a lo frío hasta empatar: ya lo explicas.' },
    nota: 'La regla de la mitad vale con cantidades iguales de la misma sustancia y sin pérdidas. Con sustancias distintas, cada una cambia su temperatura a su propio ritmo.',
  };
})();
