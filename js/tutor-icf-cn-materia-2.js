// Clase con tutor de icf-cn-materia-2 (sustancias puras, mezclas, métodos de separación, orden de los pasos y porcentaje).
// Las preguntas parten de ideas previas reales: «lo parejo es puro», «todo metal se pega al imán», «el filtro atrapa lo disuelto».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-materia-2'] = {
    saludo: 'Hoy vas a pensar como alguien que separa cosas revueltas: arena, sal, aceite y agua. La clave siempre es una sola pregunta: ¿en qué se diferencian?',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Acercas un imán a una puntilla y a un palito de madera. ¿Qué crees que pasa?', [
        no('Atrae a los dos', 'Si atrajera todo, un imán de nevera recogería papeles. ¿Qué tiene la puntilla que la madera no?'),
        si('Atrae la puntilla y no la madera'),
        no('No atrae a ninguno', 'Has visto imanes recoger clavos y alfileres. Algo de aquí sí responde.'),
      ], 'Esa es una seña para separar. Hay más.'),
      1: { antes: [{ solo: 'cero', di: 'Al mezclar, nada se crea ni se pierde. La balanza marca lo que pesaba cada cosa por separado, junto.' }] },
      2: { pistas: ['Imagina cada cosa cerca de un imán y dentro de un vaso con agua.'] },
      3: q('El agua con sal se ve igual que el agua sola. ¿Crees que es una sustancia pura?', [
        no('Sí: si se ve parejo, es puro', 'Pruébala: sabe salada. ¿Cuántas sustancias hay ahí?'),
        si('No: es una mezcla que se ve pareja'),
        no('Sí, porque la sal desapareció', 'La sal no desaparece: si dejas secar el agua, vuelve a aparecer.'),
      ]),
      4: { pistas: ['Busca la que tiene un solo tipo de partícula, aunque las demás se vean parejas.'] },
      5: q('Mezclas arena con agua y la pasas por un papel filtro. ¿Qué crees que queda en el papel?', [
        no('El agua', 'El papel deja pasar el líquido: por eso se moja y gotea. ¿Qué no cabe por sus poros?'),
        si('La arena'),
        no('Nada: todo pasa', 'Si todo pasara, el filtro no serviría para nada. Piensa en un colador de pasta.'),
      ], 'Mira los aparatos.'),
      6: { pistas: ['Son dos líquidos que forman capas. ¿Qué aparato saca una capa sin la otra?'] },
      7: {
        antes: [{ elige: 'El agua está hecha de hidrógeno y oxígeno. ¿Crees que puedes separarlos con un colador?', opciones: [
          no('Sí, si el colador es muy fino', 'El hidrógeno y el oxígeno del agua no están revueltos como granos: están unidos. ¿Un colador desune?'),
          si('No: están unidos en algo nuevo'),
          no('Sí, hirviendo el agua', 'Al hervir sale vapor de agua, no hidrógeno y oxígeno por separado.'),
        ], bien: 'Mezcla no es lo mismo que compuesto.' }],
        despues: [{ vamos: 7, otra: 'Una ensalada de frutas es una mezcla: sacas cada fruta con un tenedor. Un pastel es como un compuesto: no le puedes sacar el huevo.' }],
      },
      8: { pistas: ['Pregunta de cada una: ¿pareja, con partes visibles o unida en algo nuevo?'] },
      9: q('El bronce es cobre y estaño fundidos juntos. ¿Qué clase de mezcla crees que es?', [
        no('Heterogénea, porque tiene dos metales', 'Tener dos sustancias no la hace heterogénea. Lo que importa es si se distinguen al mirar.'),
        si('Homogénea: se ve pareja'),
        no('No es mezcla: es puro', 'Lleva dos metales. Pareja no quiere decir pura.'),
      ]),
      10: { pistas: ['Pregunta en cuáles podrías señalar una parte distinta de otra.'] },
      11: q('Tienes agua con sal disuelta y quieres recuperar la sal. ¿Qué crees que sirve?', [
        no('Pasarla por un colador', 'La sal está disuelta: sus partículas son tan pequeñas como las del agua. ¿Las atrapa un colador?'),
        si('Hervir el agua hasta que se vaya'),
        no('Acercarle un imán', 'La sal de cocina no es hierro. El imán no la nota.'),
      ]),
      12: { pistas: ['Para cada mezcla busca la diferencia: granos, hervor distinto o hierro.'] },
      13: {
        antes: [{ elige: 'Vinagre y aceite quedan en capas. ¿Qué diferencia crees que usas para separarlos?', opciones: [
          no('El color', 'El color ayuda a verlos, pero no los separa solo. ¿Por qué uno queda arriba?'),
          si('La densidad'),
          no('Que uno se pega al imán', 'Ninguno de los dos es hierro. Mira por qué se acomodan en capas.'),
        ], bien: 'Cada método usa una diferencia. Mira.' }],
        despues: [{ vamos: 13, otra: 'Es como un portero que deja entrar según una sola regla: por estatura, por carné o por edad. Escoge la regla que de verdad separa a los dos grupos.' }],
      },
      14: { pistas: ['Imagina cómo sacarías una cosa sin la otra.'] },
      15: q('Juntas 200 g de agua y 50 g de sal. ¿Cuánto crees que pesa la mezcla?', [
        no('200 g: la sal se disolvió', 'Que no la veas no quiere decir que no pese. ¿Se perdió materia?'),
        si('250 g'),
        no('Menos de 200 g', 'Al juntar no se pierde nada. ¿De dónde saldría esa pérdida?'),
      ], 'Y el porcentaje se saca sobre ese total.'),
      16: { pistas: ['El total incluye el azúcar: 90 más 30.'] },
      17: q('Hay agua con aceite, arena y sal disuelta. ¿Qué crees que conviene dejar para el final?', [
        no('Sacar la arena', 'La arena no se disuelve: un filtro la atrapa en cualquier momento. ¿Qué es más difícil de sacar?'),
        no('Sacar el aceite', 'El aceite forma su capa aparte desde el principio. ¿Qué está escondido en el agua?'),
        si('Evaporar para sacar la sal'),
      ], 'El orden decide. Mira.'),
      18: {
        antes: [{ solo: 'cero', di: 'Piensa qué queda en el recipiente al evaporar: todo lo que no se evapora, junto.' }],
        pistas: ['Si evaporas primero, ¿con qué queda revuelta la sal?', 'El filtro no atrapa lo disuelto. ¿Qué atrapa entonces?'],
      },
      19: q('En un relato: «Luego se pasa el agua clara a otro balde». ¿Qué crees que tuvo que pasar antes?', [
        no('Hervir el agua', 'Hervir viene después, para los microbios. ¿Cómo se vuelve clara el agua del balde?'),
        si('Dejar que el barro baje al fondo'),
        no('Nada: puede ir primero', 'Si la pasas antes, ¿saldría clara o con barro?'),
      ]),
      20: { pistas: ['Pregunta qué necesitas tener antes de hacer cada cosa.'] },
      21: q('Texto: había 100 g de mezcla y el imán sacó 30 g de hierro. «Quedaron 70 g». ¿Qué crees que es esa frase?', [
        no('Lo dice el texto', 'Búscala escrita: ¿aparece «70» en el texto?'),
        si('Se deduce del texto'),
        no('No se puede saber', 'Con los dos datos del texto alcanza: haz la resta.'),
      ]),
      22: { pistas: ['Una se puede señalar en el texto, otra sale de comparar 9 con 10 y otra no aparece.'] },
      23: q('Afirmación: «el aceite siempre queda debajo del agua». Dato: el aceite de cocina quedó arriba. ¿Qué crees que hace?', [
        no('La apoya', 'Si la afirmación dice «debajo» y quedó arriba, ¿gana o pierde?'),
        si('La debilita'),
        no('No pesa', 'Habla justo de dónde quedó el aceite. Sí toca la afirmación.'),
      ]),
      24: { pistas: ['Pregunta si cada dato habla de pegarse o de no pegarse al imán.'] },
      25: q('Disuelves 15 g de azúcar en 285 g de agua. ¿Qué porcentaje de azúcar crees que hay?', [
        no('Un poco más de 5 %, dividiendo entre el agua', 'El porcentaje es sobre toda la mezcla. ¿Cuánto pesa la mezcla completa?'),
        si('5 %'),
        no('15 %', 'Serían 15 g de cada 100. Aquí hay 15 g en mucho más de 100. Suma primero.'),
      ]),
      26: {
        antes: [{ solo: 'cero', di: 'El 10 % de 60 g es 6 g. El 30 % son tres veces eso.' }],
        pistas: ['Halla el 10 % de 60 y repítelo tres veces.'],
      },
      27: q('Un compañero dice: «cualquier metal se pega al imán». ¿Qué le dirías?', [
        no('Tiene razón: todos los metales son magnéticos', 'Acerca un imán a una lata de aluminio o a un cable de cobre. ¿Se pegan?'),
        si('No: el aluminio y el cobre no se pegan'),
        no('Tiene razón, si el imán es fuerte', 'Hay metales que no responden a ningún imán de cocina. No es cuestión de fuerza.'),
      ], 'Ese es uno de cuatro errores. Mira los demás.'),
      28: { pistas: ['Para el porcentaje suma primero las dos masas.'] },
      29: q('Filtras agua con arena y azúcar disuelta. ¿Qué crees que queda en el papel?', [
        no('El azúcar', 'El azúcar disuelta está en trocitos tan pequeños como el agua. ¿Los detiene el papel?'),
        si('Solo la arena'),
        no('La arena y el azúcar', 'Lo disuelto pasa con el agua. Prueba el líquido que cae: ¿sabe dulce?'),
      ]),
      30: { pistas: ['La sal está disuelta. ¿Qué método se queda con el agua y deja la sal atrás?'] },
      31: { pistas: ['El azúcar disuelta pasa por el filtro. Piensa qué separa el agua del azúcar.'] },
      32: { pistas: ['Divide 15 entre 150.'] },
    },
    final: { elige: 'Para cerrar: tienes limaduras de hierro, sal y arena revueltas. ¿Cuál es un buen primer paso?', opciones: [
      no('Echar todo al agua y evaporar', 'Al evaporar, todo lo que no se va queda junto: hierro, arena y sal otra vez revueltos.'),
      si('Pasar un imán para sacar el hierro'),
      no('Filtrar en seco', 'Sin agua, la sal y la arena son granos parecidos: el filtro no las distingue.'),
    ], bien: 'Diferencia, método, orden y parte sobre el total: así se separa cualquier mezcla.' },
    nota: 'El azúcar refinada se trata como pura aunque trae trazas de otras cosas. La destilación real no separa del todo líquidos de hervor parecido.',
  };
})();
