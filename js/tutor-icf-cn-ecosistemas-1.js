// Clase con tutor de icf-cn-ecosistemas-1 (niveles de organización, cadenas y redes tróficas, la regla del 10 %,
// bioacumulación). Cada explicación arranca con una predicción de la vida diaria (la charca, el potrero, el río).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-ecosistemas-1'] = {
    saludo: 'Hoy vas a entender por qué hay muchísimo pasto y muy pocas águilas, y a dónde se va la energía de la comida. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8] },
    pasos: {
      0: q('En una charca hay muchas ranas de la misma clase. ¿Cómo se llama ese grupo de ranas?', [
        no('Un ecosistema', 'Un ecosistema incluye también el agua, la luz y las otras especies. ¿Solo hay ranas en la charca?'),
        si('Una población'),
        no('Una comunidad', 'Comunidad suena a muchos, pero junta a ranas, peces, garzas y matas. Aquí hablamos de una sola clase.'),
      ], 'Mira cómo cada palabra encierra a la anterior.'),
      3: q('En un potrero hay una vaca, el pasto, la lluvia y el sol. ¿Cuáles de esos están vivos?', [
        no('Todos, porque el sol y la lluvia hacen crecer', 'Ayudar a que algo viva no es estar vivo. ¿La lluvia nace, crece y muere?'),
        si('La vaca y el pasto'),
        no('Solo la vaca', 'El pasto no se mueve, pero ¿crece, se reproduce y se seca? Eso también es estar vivo.'),
      ], 'Esa diferencia tiene un nombre técnico. Mira.'),
      5: q('Una mata fabrica azúcar con la luz. Cuando una oruga se la come y se mueve, ¿qué pasa con esa energía al final?', [
        no('Se queda para siempre en la oruga', 'Tu cuerpo se calienta al hacer ejercicio. ¿De dónde sale ese calor?'),
        si('Buena parte sale como calor'),
        no('Vuelve a la planta por el suelo', 'Lo que vuelve al suelo es materia, como el abono. La energía, ¿se puede volver a usar como luz?'),
      ], 'Recuerda cómo entra y cómo sale.'),
      7: q('Las plantas no comen a nadie. ¿De dónde sacan la energía para vivir?', [
        no('Del suelo, por las raíces', 'Del suelo toman agua y minerales, que no traen energía. Una mata en un cuarto oscuro, ¿crece?'),
        si('De la luz del Sol'),
        no('Del agua que absorben', 'El agua es una materia prima, no combustible. ¿Qué le falta a una mata regada pero sin luz?'),
      ], 'Con eso ya sabes quién fabrica la comida. Mira los tres papeles.'),
      9: q('Pasto → saltamontes → sapo. ¿Qué quiere decir la flecha entre el saltamontes y el sapo?', [
        no('Que el saltamontes ataca al sapo', 'Un saltamontes no caza sapos. La flecha no es una lanza: ¿qué viaja del uno al otro?'),
        si('Que el sapo se come al saltamontes'),
        no('Que los dos comen lo mismo', 'Si comieran lo mismo, las flechas saldrían del pasto hacia cada uno. Mira de dónde sale esta.'),
      ], 'La flecha sigue el camino de la comida.'),
      10: { antes: [{ solo: 'cero', di: 'Empieza siempre por quien usa la luz: ese es el productor. Luego cuenta: el que se lo come es primario, y el siguiente, secundario.' }] },
      11: q('Algas → bocachico → bagre. ¿Qué nivel ocupa el bagre?', [
        no('Consumidor primario', 'Primario es quien come productores. ¿El bagre come algas o come peces que comieron algas?'),
        si('Consumidor secundario'),
        no('Productor', 'Productor es quien fabrica su comida con luz. ¿El bagre hace eso?'),
      ], 'Cuenta las flechas desde el productor.'),
      13: {
        antes: [{ elige: 'Las plantas de un potrero guardan 20 000 unidades de energía. ¿Cuánto crees que pasa a los animales que se las comen?', opciones: [
          no('Las 20 000 completas', 'Si pasara todo, arriba habría tanta energía como abajo. ¿Hay tantas águilas como matas de pasto?'),
          no('La mitad, 10 000', 'Es menos de lo que imaginas: los animales gastan muchísimo en vivir. Piensa en una porción mucho más chica.'),
          si('Cerca de 2 000'),
        ], bien: 'Míralo nivel por nivel.' }],
        despues: [{ vamos: 13, otra: 'Es como pasar agua con las manos de persona a persona en una fila: en cada mano se riega casi toda, y al final llegan unas gotas.' }],
      },
      14: { pistas: ['Quitar un cero es dividir entre 10.', 'Hazlo dos veces seguidas: una para cada paso.'] },
      17: {
        antes: [{ elige: 'Un grillo come 100 kJ de pasto. ¿A dónde se va la mayor parte de esa energía?', opciones: [
          no('Se vuelve carne nueva del grillo', 'Si casi todo fuera carne, el grillo crecería como un globo con cada comida. ¿Qué hace todo el día?'),
          si('Sale como calor al vivir y moverse'),
          no('Se la pasa entera a la rana', 'La rana solo se come lo que quedó en el cuerpo del grillo. ¿Qué gastó él antes?'),
        ], bien: 'Sigue los 100 kJ en la figura.' }],
        despues: [{ vamos: 17, otra: 'Piensa en tu sueldo: la mayor parte se va en gastos del mes, otra parte se pierde, y solo un poquito queda ahorrado. Eso ahorrado es lo que hereda el siguiente.' }],
      },
      18: { pistas: ['Lo que comió tiene que repartirse completo entre las tres partes.', 'Resta del total lo que se fue como calor y lo que botó.'] },
      19: q('El carbono de una hoja seca y la energía de su azúcar, ¿se portan igual en la cadena?', [
        no('Sí, los dos se pierden como calor', 'El carbono es materia: no se convierte en calor y desaparece. ¿Qué hacen los hongos con la hoja seca?'),
        no('Sí, los dos dan vueltas sin parar', 'El calor que sale de un animal no vuelve a ser luz para la planta. Una de las dos no regresa.'),
        si('No: la materia vuelve y la energía se va'),
      ], 'Mira el camino de cada una.'),
      21: q('Pasto → saltamontes → sapo → culebra. Una enfermedad acaba con los sapos. ¿Qué pasa con los saltamontes?', [
        no('Bajan, porque la cadena se daña', 'Piensa en quién se los comía. Si ese cazador desaparece, ¿hay más o menos saltamontes?'),
        si('Aumentan'),
        no('No cambian: no les tocaron nada', 'No les tocaron a ellos, pero sí a quien los comía. En una cadena todo está amarrado.'),
      ], 'Mira cómo se mueve toda la fila.'),
      23: q('Un ratón come pasto y también come grillos. ¿Cuántos niveles de la cadena ocupa?', [
        no('Uno solo: cada animal tiene su nivel', 'El nivel depende de lo que come. ¿Comer pasto y comer grillos lo pone en el mismo escalón?'),
        si('Dos'),
        no('Ninguno: rompe la cadena', 'No rompe nada: solo cruza cadenas. Piensa en qué escalón queda con cada comida.'),
      ], 'Cuando se cruzan las cadenas, sale una red.'),
      24: { antes: [{ solo: 'cero', di: 'Mira cada comida por separado: ¿el pasto es productor o consumidor? ¿Y el grillo? El ratón queda un escalón arriba de cada una.' }] },
      25: { pistas: ['Busca quién se come a los grillos.', 'Ese cazador también es comida de la culebra, pero no del gavilán.'] },
      27: {
        antes: [{ elige: 'Un hato pasa de 20 a 30 venados y otro de 60 a 75. ¿Cuál creció más en porcentaje?', opciones: [
          no('El de 60 a 75, porque subió 15', 'Subir 15 es más cantidad, sí. Pero 15 frente a 60, ¿es mucho o poco comparado con 10 frente a 20?'),
          si('El de 20 a 30'),
          no('Crecieron igual: los dos subieron', 'Los dos subieron, pero no lo mismo comparado con lo que tenían. Mira qué fracción de lo inicial subió cada uno.'),
        ], bien: 'Haz la cuenta con la figura.' }],
        despues: [{ vamos: 27, otra: 'Si tienes 2 000 pesos y te regalan 1 000, creciste mucho; si tienes un millón y te regalan 1 000, casi nada. Lo que importa es con cuánto empezaste.' }],
      },
      28: { pistas: ['El 25 % es la cuarta parte.', 'Calcula la cuarta parte de lo que había al empezar y súmasela.'] },
      29: q('Con el mismo terreno, ¿qué alimenta a más personas: sembrar papa o criar cerdos con esa papa?', [
        no('Los cerdos: la carne alimenta más', 'La carne llena, pero el cerdo gastó casi toda la energía de la papa en vivir. ¿Cuánta llega a ti?'),
        si('Comer la papa directamente'),
        no('Da igual: la energía es la misma', 'Recuerda la regla de cada paso. ¿Cuántos pasos hay en cada camino hasta ti?'),
      ], 'Mira cómo cambia de nivel la misma persona.'),
      31: q('El mercurio de la minería llega al río. ¿Dónde crees que habrá más mercurio en cada kilo?', [
        no('En las algas, porque están en el agua', 'Las algas toman un poquito. Pero una sardina come miles de algas: ¿con cuánto se queda?'),
        no('Igual en todos: está en el mismo río', 'Cada uno come a muchos del nivel de abajo. ¿Qué pasa si el mercurio no se bota del cuerpo?'),
        si('En el águila que come peces'),
      ], 'La energía se pierde, pero esta sustancia no. Mira.'),
      32: { antes: [{ solo: 'cero', di: 'Aquí sube al revés que la energía: en cada nivel la sustancia se multiplica en vez de dividirse.' }] },
      34: q('Los productores guardan 4 000 kJ. ¿Cuánto le llega al consumidor terciario?', [
        no('400 kJ', 'Esa es la parte del primero. Al terciario hay que llegar dando más pasos.'),
        no('40 kJ', 'Ese es el secundario. Cuenta otra vez cuántos pasos hay hasta el terciario.'),
        si('4 kJ'),
      ], 'Tres pasos, tres divisiones. Mira.'),
      35: { pistas: ['Cada casilla es la anterior dividida entre 10.'] },
      36: q('¿Por qué casi no hay águilas y en cambio hay muchísimo pasto?', [
        no('Porque las águilas se cazan entre ellas', 'Aun sin cazarse, serían pocas. Piensa en cuánta energía alcanza a llegar hasta arriba.'),
        si('Porque arriba llega muy poca energía'),
        no('Porque el pasto se reproduce más rápido', 'Es cierto que crece rápido, pero eso no explica por qué arriba alcanza para tan pocos. Recuerda la décima parte.'),
      ], 'Es un error muy repetido. Mira.'),
      37: q('En «grillo → rana», ¿hacia dónde va la energía?', [
        no('De la rana al grillo', 'La rana no le da nada al grillo. ¿Quién termina con la comida en la barriga?'),
        si('Del grillo a la rana'),
        no('Va y vuelve entre los dos', 'Al comer, la energía pasa en un solo sentido. ¿El grillo recupera algo?'),
      ], 'Léela como «es comido por».'),
      39: q('Pasto → grillo → rana → garza. Una fumigación mata casi todos los grillos. ¿Qué pasa primero?', [
        no('Las ranas aumentan', 'Los grillos eran la comida de las ranas. Sin comida, ¿una población crece?'),
        no('El pasto se acaba', 'Sin grillos, ¿quién se está comiendo el pasto ahora?'),
        si('Las ranas pierden su comida y bajan'),
        no('La garza aumenta', 'La garza está dos eslabones lejos. Busca primero el efecto directo, junto a los grillos.'),
      ], 'Mira cómo se descartan las demás.'),
      40: { pistas: ['Cuenta los pasos desde el fitoplancton hasta los secundarios.', 'Son dos pasos: divide entre 10 dos veces.'] },
      41: { antes: [{ solo: 'cero', di: 'Aquí vas al revés: de arriba hacia abajo. Si arriba llega la décima parte, abajo había diez veces más.' }] },
    },
    final: { elige: 'Para cerrar: en un lago, los peces grandes tienen mucho mercurio y son pocos. ¿Qué explica las dos cosas?', opciones: [
      no('Que los peces grandes viven más años', 'Vivir más ayuda a juntar, pero no explica por qué son pocos. Piensa en su lugar en la cadena.'),
      si('Que están arriba de la cadena: llega poca energía y el mercurio se concentra'),
      no('Que el mercurio los mata y por eso son pocos', 'Aun sin mercurio serían pocos. ¿Qué pasa con la energía en cada paso?'),
    ], bien: 'Energía que se pierde, materia que circula y lo que no se degrada se acumula: ya lees un ecosistema.' },
    nota: 'El 10 % por nivel es un promedio: en la realidad varía entre más o menos 5 % y 20 %. Las cadenas de las figuras son simplificadas.',
  };
})();
