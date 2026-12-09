// Clase con tutor de icf-cn-celula-1 (la célula, la membrana, difusión, ósmosis y transporte activo). Las preguntas parten de
// ideas previas reales: «la sal entra y la infla», «en equilibrio el agua se queda quieta», «la célula chupa el agua gastando».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-celula-1'] = {
    saludo: 'Hoy vas a entender por qué la lechuga con sal se marchita y por qué los dedos se arrugan en la piscina. Todo pasa en una capa finísima: la membrana.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('¿Cuál de estas cosas crees que está hecha de células?', [
        no('Una piedra de río', 'Una piedra no crece, no se alimenta ni se reproduce. ¿Está viva?'),
        si('Una hoja de mata'),
        no('Un vaso de agua', 'El agua es necesaria para la vida, pero ¿el agua sola crece o se reproduce?'),
      ], 'Lo vivo comparte algo. Míralo.'),
      2: { pistas: ['Primero: ¿está viva? Después: ¿se ve a simple vista o hace falta microscopio?'] },
      3: q('La célula tiene una bolsa fina que la envuelve. ¿Qué crees que hace esa bolsa?', [
        no('Deja pasar todo, como una malla rota', 'Si dejara pasar todo, la célula se vaciaría. ¿Cómo guardaría lo suyo?'),
        no('No deja pasar nada', 'Una célula sellada no podría recibir comida ni oxígeno. ¿Cómo viviría?'),
        si('Escoge qué entra y qué sale'),
      ]),
      5: q('Una bacteria no tiene núcleo. ¿Dónde crees que están sus instrucciones, su ADN?', [
        no('No tiene ADN', 'Sin instrucciones no podría hacer copias de sí misma. ¿Las bacterias se reproducen?'),
        si('Sueltas en el interior'),
        no('En la pared de afuera', 'La pared es protección, como una caja. Las instrucciones van adentro.'),
      ], 'Esa diferencia separa dos grandes grupos. Mira.'),
      6: { pistas: ['Mira dos cosas: ¿tiene núcleo? ¿tiene pared?'] },
      7: {
        antes: [{ elige: 'La membrana está hecha de capas de grasa. ¿Qué crees que la cruza más fácil?', opciones: [
          no('La sal, porque se disuelve fácil', 'Disolverse en agua no es lo mismo que cruzar grasa. ¿La sal se mezcla con el aceite?'),
          si('Una molécula pequeñita como el oxígeno'),
          no('Una proteína grande', 'Piensa en un colador: ¿qué pasa primero, un grano de arena o una piedra?'),
        ], bien: 'Mira cómo escoge.' }],
        despues: [{ vamos: 7, otra: 'Es como la portería de un edificio: los visitantes pequeños entran sin anunciarse, los que traen carga pasan por un torniquete, y un camión no entra.' }],
      },
      8: { pistas: ['Fíjate en el tamaño y en si tiene carga eléctrica.'] },
      9: q('Dos vasos con la misma cucharada de sal: uno con un litro de agua y otro con medio litro. ¿Cuál sabe más salado?', [
        no('Los dos igual: tienen la misma sal', 'La sal es igual, pero ¿en cuánta agua se reparte? Piensa en un jugo con más o menos agua.'),
        si('El de medio litro'),
        no('El de un litro: tiene más líquido', 'Más agua diluye. ¿Un jugo con mucha agua sabe más o menos?'),
      ]),
      10: { pistas: ['Compara cuánta sal le toca a cada porción de agua, no el total.'] },
      11: {
        antes: [{ elige: 'Echas una gota de tinta en un vaso de agua quieta. ¿Qué crees que pasa?', opciones: [
          no('Se queda en su sitio si nadie revuelve', 'Las partículas nunca están quietas. ¿El olor de una arepa se queda en la cocina?'),
          si('Se riega sola hasta teñir todo igual'),
          no('Se va al fondo y se queda ahí', 'Algo puede bajar, pero la tinta termina coloreando todo. ¿Por qué se mueve a donde no hay?'),
        ], bien: 'Mira por qué.' }],
        despues: [{ vamos: 11, otra: 'Piensa en un salón lleno y otro vacío con la puerta abierta: la gente camina sin rumbo y, solo por azar, más pasan hacia el vacío.' }],
      },
      12: { pistas: ['Al final, ¿a cada lado le quedan las mismas partículas?'] },
      13: q('Una célula tiene más sal adentro que afuera. La membrana deja pasar el agua, no la sal. ¿Qué crees que hace el agua?', [
        no('Sale, para llevarse la sal', 'La sal casi no cruza. Lo que se mueve es el agua. ¿Hacia dónde?'),
        si('Entra'),
        no('No se mueve', 'Hay una diferencia entre adentro y afuera. ¿Algo tiende a igualarla?'),
      ], 'El agua busca lo salado. Mira.'),
      14: { pistas: ['Busca los casos en que adentro hay más soluto que afuera.'] },
      15: { pistas: ['La célula deja de hincharse cuando afuera y adentro quedan igual de salados.'] },
      16: { antes: [{ solo: 'cero', di: 'Antes de mover: si afuera queda más salado que adentro, ¿hacia dónde irá el agua?' }] },
      17: q('El agua destilada no tiene nada disuelto. ¿Crees que es más o menos concentrada que el interior de una célula?', [
        no('Más concentrada, porque es agua pura', 'Concentración es cuánto soluto hay. ¿Cuánto tiene el agua destilada?'),
        si('Menos concentrada'),
        no('Igual de concentrada', 'Adentro la célula lleva sales. ¿El agua destilada también?'),
      ]),
      18: { pistas: ['Con 0 afuera y 5 adentro, ¿dónde hay más soluto? Hacia allá va el agua.'] },
      19: q('Llevar una sustancia de donde hay poca a donde ya hay mucha. ¿Crees que eso le cuesta a la célula?', [
        no('No, todo movimiento es gratis', 'Subir agua a un tanque en la azotea, ¿es gratis?'),
        si('Sí, gasta energía'),
        no('Solo si la sustancia es grande', 'El tamaño no es lo que cobra aquí. Fíjate en la dirección: ¿a favor o en contra?'),
      ]),
      20: { pistas: ['Busca el caso que va de menos a más.'] },
      21: {
        antes: [{ elige: 'La célula necesita mucho potasio adentro, más que afuera. Si apagas su energía, ¿qué crees que pasa?', opciones: [
          no('Lo conserva igual', 'Sin nada que lo sostenga, ¿qué hace la difusión con las diferencias?'),
          si('El potasio se reparte hasta quedar igual'),
          no('Entra todavía más', 'Meter más donde ya hay mucho va en contra. ¿Puede pasar sin energía?'),
        ], bien: 'Por eso hay una bomba. Mira.' }],
        despues: [{ vamos: 21, otra: 'Es como sacar agua de un bote que tiene un hueco: mientras echas baldes, el bote se sostiene; si paras, el agua vuelve a igualarse.' }],
      },
      22: { antes: [{ solo: 'cero', di: 'Recuerda: acumular donde ya hay más es ir en contra. Necesitas más energía mientras más diferencia quieras.' }] },
      23: q('Un glóbulo rojo y una célula de tomate se meten en agua pura. Entra agua a los dos. ¿Cuál crees que puede reventar?', [
        no('El de tomate, porque es más grande', 'El tamaño no lo decide. ¿Cuál tiene una caja dura por fuera?'),
        si('El glóbulo rojo'),
        no('Ninguno: el agua no rompe nada', 'Infla un globo con agua sin parar. ¿Qué pasa al final?'),
      ]),
      24: { pistas: ['¿Cuál de las dos tiene pared?'] },
      25: q('Una célula está en un líquido igual de concentrado que su interior. ¿Qué crees que hace el agua?', [
        no('Se queda quieta: no cruza', 'Las moléculas de agua nunca paran de moverse. ¿Dejan de chocar con la membrana?'),
        si('Entra tanta como sale'),
        no('Entra, porque la célula la necesita', 'La célula no chupa el agua. Mira si hay diferencia de concentración.'),
      ], 'Esa es una idea que engaña mucho. Mira.'),
      26: { pistas: ['¿Dónde quedó más soluto: dentro de la fresa o en el azúcar de afuera?'] },
      27: q('Una rodaja de pepino pasa de 20 a 23 gramos. ¿Qué crees que es su cambio en porcentaje?', [
        no('3 %', 'Ganó 3 gramos, sí, pero ¿3 de cuántos? Compara con lo que pesaba al comienzo.'),
        si('15 %'),
        no('23 %', 'Eso es lo que pesa ahora, no lo que cambió. Primero resta.'),
      ]),
      28: {
        antes: [{ solo: 'cero', di: 'El truco: resta para saber cuánto cambió y divide entre la masa del comienzo, no la del final.' }],
        pistas: ['Perdió 50 − 44 gramos.', 'Ahora divide eso entre 50 y pásalo a porcentaje.'],
      },
      29: q('Le echas sal a una tajada de berenjena y se ablanda. ¿Qué crees que pasó?', [
        no('La sal entró a las células y las infló', 'Si se inflaran, se pondría firme, no blanda. ¿La sal cruza fácil la membrana?'),
        si('Salió agua de sus células'),
        no('La sal gastó energía de la berenjena', 'La ósmosis no cobra energía. Mira hacia dónde quedó más soluto.'),
      ], 'Es el primer error de la lista. Hay otros dos.'),
      30: { pistas: ['Revisa qué cruza la membrana, si el agua se detiene alguna vez y si la ósmosis cuesta.'] },
      31: q('Alguien dice que una tajada de zanahoria en agua muy salada gana masa. ¿Qué decides tú primero?', [
        no('Gana masa: la sal pesa', 'La sal casi no cruza. ¿Hacia dónde va el agua si afuera está más salado?'),
        si('Pierde masa: el agua sale'),
        no('No cambia: la zanahoria es dura', 'La pared aguanta, pero el agua sí cruza. Mira dónde hay más soluto.'),
      ], 'Decidido eso, solo queda revisar el «porque».'),
      32: { pistas: ['El mango seco está muy concentrado por dentro.', 'Revisa también que la razón no diga algo falso, como que gasta energía.'] },
      34: { antes: [{ solo: 'cero', di: 'Escoge la respuesta que va en contra del cambio: si sube la temperatura, lo que la baje.' }] },
    },
    final: { elige: 'Para cerrar: después de un rato en la piscina, tus dedos se arrugan. Tu piel guarda más sales que el agua de la piscina. ¿Qué crees que pasó?', opciones: [
      no('Salió agua de la piel', 'Afuera hay menos soluto que adentro. ¿Hacia dónde va el agua?'),
      no('Entró cloro y gastó energía', 'La ósmosis es pasiva, sin gasto. Mira solo dónde hay más soluto.'),
      si('Entró agua a la piel'),
    ], bien: 'Membrana que escoge, agua que va a lo más concentrado y energía solo para ir en contra.' },
    nota: 'Lo de los dedos es una forma sencilla de verlo: también influye el sistema nervioso. La membrana real tiene muchas más puertas que las dibujadas.',
  };
})();
