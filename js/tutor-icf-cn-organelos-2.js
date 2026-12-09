// Clase con tutor de icf-cn-organelos-2 (respiración celular: glucosa y oxígeno, mitocondria, ATP, esfuerzo y fermentación).
// Antes de cada explicación va una predicción cotidiana; los errores son ideas previas reales: respirar es solo inhalar, la planta respira de noche.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-organelos-2'] = {
    saludo: 'Hoy vas a descubrir para qué comes y para qué respiras: las dos cosas terminan en el mismo lugar, dentro de cada célula. Tú predices primero.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Estás dormido, quieto en la cama. ¿Tus células gastan energía?', [
        no('No: solo se gasta al moverse', 'Dormido tu corazón late y respiras. ¿Eso no cuesta nada?'),
        si('Sí: la gastan todo el tiempo'),
        no('Solo el cerebro, porque sueña', 'El cerebro gasta, sí, pero no es el único: el corazón tampoco descansa.'),
      ], 'Mira en qué se va la energía.'),
      3: q('¿De dónde sacan tus células la glucosa?', [
        no('Del aire que respiras', 'Del aire sale otro ingrediente, un gas. La glucosa es un azúcar.'),
        si('De la comida'),
        no('La fabrican con la luz del sol', 'Eso lo hacen las plantas. Tú no haces fotosíntesis.'),
      ], 'Dos ingredientes. Míralos.'),
      5: q('La célula gasta glucosa y oxígeno para sacar energía. ¿Qué crees que sale además de la energía?', [
        no('Oxígeno nuevo', 'El oxígeno es lo que se gasta, no lo que sale. ¿Qué gas botas al exhalar?'),
        si('Dióxido de carbono y agua'),
        no('Nada: todo se vuelve energía', 'Los átomos no desaparecen: se reacomodan en otras moléculas.'),
      ], 'Mira la reacción entera.'),
      6: { antes: [{ solo: 'cero', di: 'Lo que la célula **gasta** entra; lo que **resulta** sale. Piensa qué traes con la comida y el aire, y qué botas al exhalar.' }] },
      7: q('¿La luz participa en la respiración celular?', [
        no('Sí: sin luz no hay energía', 'Tus células respiran también de noche y en un cuarto oscuro. ¿Cómo lo harían?'),
        si('No: solo entran glucosa y oxígeno'),
        no('Solo en las células de la piel', 'La piel no respira distinto por recibir luz. La reacción es la misma en todas.'),
      ], 'Escribámosla con lo que entra y lo que sale.'),
      9: q('La mayor parte de la respiración ocurre dentro de un organelo con pliegues. ¿Cuál?', [
        no('El núcleo', 'El núcleo guarda las instrucciones. Busca uno con pliegues por dentro.'),
        si('La mitocondria'),
        no('El ribosoma', 'El ribosoma arma proteínas y es un puntito, sin pliegues.'),
      ], 'Y allí la energía se guarda en algo pequeño.'),
      11: {
        antes: [{ elige: 'El ATP entrega energía cuando suelta un fosfato. ¿Qué pasa después con él?', opciones: [
          no('Se destruye y hay que comer ATP nuevo', 'El ATP no viene en la comida. Piensa en una pila que se puede usar muchas veces.'),
          si('Se vuelve a cargar con la energía de la respiración'),
          no('Se queda gastado para siempre', 'Si fuera así, la célula se quedaría sin energía en segundos. ¿Qué lo recarga?'),
        ], bien: 'Mira la moneda de energía.' }],
        despues: [{ vamos: 11, otra: 'Es como un vaso que llenas en el botellón, te lo tomas y lo vuelves a llenar. El vaso no se bota: se recarga.' }],
      },
      12: { pistas: ['Antes de trabajar, la molécula tiene tres fosfatos.', 'Después de entregar energía, le queda uno menos hasta que la recargan.'] },
      13: q('¿Por dónde pasa el oxígeno desde la nariz hasta la mitocondria?', [
        no('Nariz y directo a la célula', 'Tus células del pie están lejos de la nariz. ¿Quién les lleva el oxígeno?'),
        si('Pulmones, sangre, membrana de la célula y mitocondria'),
        no('Pulmones y estómago', 'El estómago recibe la comida, no el aire. Busca el camino por la sangre.'),
      ], 'Mira el viaje.'),
      14: { antes: [{ solo: 'cero', di: 'El CO₂ hace el mismo camino del oxígeno, pero al revés: empieza donde el oxígeno termina.' }] },
      15: q('¿Qué célula crees que tiene más mitocondrias: una del músculo de la pierna o una de la piel?', [
        no('La de la piel: siempre está expuesta', 'Estar expuesta no gasta mucha energía. ¿Cuál se contrae una y otra vez?'),
        si('La del músculo'),
        no('Igual: todas las células son iguales', 'Las células se especializan según su trabajo. ¿Cuál trabaja más?'),
      ], 'Quien trabaja más, necesita más.'),
      16: { pistas: ['¿Una célula muerta gasta energía?'] },
      17: q('Subes corriendo unas escaleras. ¿Por qué respiras más rápido?', [
        no('Para botar el cansancio', 'El cansancio no es un gas. ¿Qué necesitan más tus músculos al correr?'),
        si('Porque tus músculos gastan más oxígeno para sacar energía'),
        no('Porque los pulmones se calientan', 'El calor viene después, de la misma reacción. La causa es lo que piden los músculos.'),
      ], 'Más esfuerzo, más respiración.'),
      18: { pistas: ['Piensa en la reacción: si hay más trabajo, hay más reacción.', 'Más reacción gasta más de lo que entra y suelta más de lo que sale.'] },
      19: q('Quieto se gastan 2 porciones de oxígeno por minuto, barriendo 4 y bailando 8. Alguien gastó 40 en 10 minutos. ¿Qué hacía?', [
        no('Bailaba: 40 es mucho', 'Es mucho, pero en 10 minutos. Mira cuánto es en uno solo.'),
        si('Barría'),
        no('Estaba quieto', 'Quieto en 10 minutos serían solo 20. Reparte los 40 entre los minutos.'),
      ], 'Primero se reparte entre los minutos.'),
      21: q('Por cada glucosa entran 6 de oxígeno. Con 5 glucosas, ¿cuántas moléculas de CO₂ salen?', [
        no('6', 'Así es con una sola glucosa. Aquí hay cinco.'),
        no('11', 'Sumaste 5 y 6. La receta se repite completa por cada glucosa.'),
        si('30'),
      ], 'La regla del seis. Mira.'),
      22: { antes: [{ solo: 'cero', di: 'Cada glucosa trae su propia receta de seis. Multiplica el seis por cuántas glucosas hay.' }] },
      23: {
        antes: [{ elige: 'Haces pan con levadura en una masa sin aire. ¿Por qué crees que se infla?', opciones: [
          no('Porque la levadura produce oxígeno', 'Sin aire no hay oxígeno que soltar. ¿Qué gas sale cuando se gasta azúcar?'),
          si('Porque la levadura gasta el azúcar y suelta CO₂'),
          no('Porque el calor del horno estira la harina', 'La masa crece antes del horno, mientras reposa. Algo vivo está trabajando.'),
        ], bien: 'Mira qué pasa cuando falta oxígeno.' }],
        despues: [{ vamos: 23, otra: 'Fermentar es como cocinar con una estufa de leña pequeña cuando no hay gas: sirve, pero rinde mucho menos.' }],
      },
      24: { pistas: ['¿En cuál hay oxígeno disponible?'] },
      25: q('Alguien dice que las plantas solo respiran de noche. ¿Qué opinas?', [
        no('Tiene razón: de día hacen fotosíntesis', 'Hacen fotosíntesis de día, sí. ¿Pero sus células dejan de gastar energía mientras tanto?'),
        si('Se equivoca: respiran todo el día y toda la noche'),
        no('Tiene razón: las plantas no gastan energía de día', 'Una planta crece y mueve agua a toda hora. Eso cuesta energía.'),
      ], 'Es uno de los errores más comunes.'),
      27: q('Un ratón está en un frasco cerrado y el oxígeno del frasco disminuye. ¿Qué lo explica?', [
        no('El ratón fabrica oxígeno', 'Si lo fabricara, el oxígeno subiría. El dato dice lo contrario.'),
        si('Sus células gastan oxígeno al respirar'),
        no('El vidrio absorbe el oxígeno', 'El vidrio no reacciona con el aire. Lo que cambia algo es el ser vivo.'),
      ], 'Así lo pregunta el examen.'),
      28: { antes: [{ solo: 'cero', di: 'La levadura es un hongo: no hace fotosíntesis. Piensa qué gas suelta un ser vivo que gasta azúcar.' }] },
    },
    final: { elige: 'Para cerrar: una planta en un frasco cerrado y a oscuras. ¿Qué pasa con el aire del frasco?', opciones: [
      no('Sube el oxígeno: las plantas siempre lo producen', 'Producir oxígeno pide luz. A oscuras, ¿qué hacen sus células?'),
      no('Nada: a oscuras la planta descansa', 'Sus células siguen vivas y gastando energía, con o sin luz.'),
      si('Baja el oxígeno y sube el CO₂'),
    ], bien: 'Glucosa y oxígeno entran, CO₂ y agua salen, y el ATP lleva la energía: eso es respirar de verdad.' },
    nota: 'La reacción de la lección resume decenas de pasos. Además, una parte de la energía de la glucosa no alcanza a guardarse en ATP y se pierde como calor.',
  };
})();
