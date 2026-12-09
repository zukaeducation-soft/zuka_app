// Clase con tutor de icf-cn-medir-2 (materia; masa con balanza, volumen con probeta y peso con dinamómetro).
// Antes de cada explicación va una predicción cotidiana; los errores son la confusión real entre masa, peso y volumen.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-medir-2'] = {
    saludo: 'Hoy vas a separar tres preguntas que casi todos mezclan: cuánta materia tiene algo, cuánto espacio ocupa y con qué fuerza lo jala la Tierra.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('¿El aire dentro de un balón es materia?', [
        no('No, porque no se ve', 'Tampoco ves bien el vidrio limpio y es materia. ¿Qué le pasa al balón cuando le metes aire?'),
        si('Sí: ocupa el espacio del balón'),
        no('Solo si está frío', 'La temperatura no decide si algo es materia. Piensa si ocupa lugar.'),
      ], 'Materia es lo que ocupa espacio y tiene masa. Mira.'),
      3: q('Juntas diez pesas de 100 gramos. ¿Qué masa tienes?', [
        no('110 gramos', 'Sumaste 100 y 10. Pero son diez pesas, cada una de 100: ¿cuánto pesan juntas?'),
        si('1 kilogramo'),
        no('10 kilogramos', 'Mil gramos ya forman un kilo. ¿Cuántos gramos juntaste?'),
      ], 'Mira cómo se juntan las masas.'),
      5: q('¿Con qué instrumento sabes cuánto espacio ocupa un jugo?', [
        no('Con la balanza', 'La balanza compara materia, no espacio. Un vaso de aceite y uno de miel ocupan igual, pero no pesan igual.'),
        si('Con la probeta'),
        no('Con el dinamómetro', 'El dinamómetro es un resorte que mide jalones. El espacio se lee con rayas en un tubo.'),
      ], 'Cada pregunta tiene su instrumento.'),
      7: q('Pesas un bloque en la balanza y luego lo llevas a otra ciudad. ¿Qué pasa con su masa?', [
        no('Cambia según la altura de la ciudad', 'El bloque no ganó ni perdió pedazos en el viaje. ¿Tiene más o menos materia?'),
        si('Sigue igual'),
        no('Baja un poquito con el viaje', 'Viajar no le quita materia a una piedra. La masa es cuánta materia hay.'),
      ], 'La masa es cuánta materia hay. Mira la balanza.'),
      9: {
        antes: [{ elige: 'Una bolsa queda en equilibrio con tres pesas de 200 g y una de 100 g. ¿Cuál es su masa?', opciones: [
          no('200 g, lo que dice cada pesa', 'Las pesas trabajan juntas en el plato. ¿Cuánto suman todas?'),
          si('700 g'),
          no('No se sabe sin una balanza digital', 'Si la barra queda derecha, las dos masas son iguales. Ya tienes el número.'),
        ], bien: 'Mira cómo se endereza la barra.' }],
        despues: [{ vamos: 9, otra: 'Es como un balancín del parque: queda derecho cuando los dos lados tienen lo mismo. Si conoces un lado, conoces el otro.' }],
      },
      10: { pistas: ['Suma una por una todas las pesas del otro plato.'] },
      11: q('Un dado de 1 cm por cada lado se llena de agua. ¿Cuánto líquido le cabe?', [
        no('1 litro', 'Un litro es una caja de leche. ¿Le cabe eso a un dado chiquito?'),
        si('1 mililitro'),
        no('3 mililitros, por sus tres medidas', 'Las tres medidas se multiplican, no se suman: 1 por 1 por 1.'),
      ], 'El mismo espacio tiene dos nombres. Mira.'),
      12: { antes: [{ solo: 'cero', di: 'Regla de oro: 1 cm³ es lo mismo que 1 mL. Y un litro trae 1 000 de esos.' }] },
      13: q('Entre el 20 y el 30 de una probeta hay 5 espacios iguales. ¿Cuánto vale cada raya?', [
        no('1 mL', 'Si cada raya fuera 1 mL, harían falta 10 espacios para llegar de 20 a 30.'),
        si('2 mL'),
        no('5 mL', 'Cinco es el número de espacios, no lo que vale cada uno. Reparte los 10 mL.'),
      ], 'Primero averigua cuánto vale cada raya.'),
      14: { pistas: ['Cada raya vale 2 mL. ¿Cuántas necesitas para pasar de 30 a 38?'] },
      15: q('Una probeta tiene 50 mL de agua. Metes una piedra y el agua sube. ¿Qué te dice lo que subió?', [
        no('Cuánto pesa la piedra', 'El agua sube por el espacio que ocupa la piedra, no por su masa. Una piedra pómez casi no pesa y también sube el agua.'),
        si('Cuánto espacio ocupa la piedra'),
        no('Nada, el agua sube sola', 'El agua no aparece de la nada. Algo la empujó hacia arriba.'),
      ], 'Mira cuánto sube.'),
      17: {
        antes: [{ elige: 'El agua marca 24 mL. Hundes un candado y llega a 39 mL. ¿Cuál es el volumen del candado?', opciones: [
          no('39 mL', 'Ese es el nivel del agua más el candado. ¿Cuánta agua ya había antes?'),
          no('63 mL', 'Sumar haría el candado más grande que todo lo que hay en la probeta.'),
          si('15 mL'),
        ], bien: 'Míralo paso a paso.' }],
        despues: [{ vamos: 17, otra: 'Es como meterte en una tina llena: el agua sube por el espacio que ocupa tu cuerpo. Lo que sube es tu volumen, no toda el agua.' }],
      },
      18: { antes: [{ solo: 'cero', di: 'Siempre son dos lecturas: el agua sola y el agua con el objeto. El volumen del objeto es la diferencia.' }] },
      19: q('En el piso de una caja caben 4 por 3 cubitos. ¿Cuántas capas hacen falta para 60 cm³?', [
        no('15 capas', 'Dividiste entre 4, pero una capa no tiene 4 cubitos. ¿Cuántos tiene todo el piso?'),
        si('5 capas'),
        no('20 capas', 'Dividiste entre 3. Una capa llena todo el piso: 4 por 3.'),
      ], 'Se cuenta capa por capa.'),
      20: { pistas: ['Primero cuenta cuántos cubitos tiene una capa de 3 por 3.', 'Luego pregunta cuántas de esas capas caben en 36.'] },
      21: q('Sueltas un mango del árbol y nadie lo empuja. ¿Por qué cae?', [
        no('Porque es pesado y lo pesado cae solo', 'Algo tiene que jalarlo. Una pluma también cae, solo que despacio.'),
        si('Porque la Tierra lo jala'),
        no('Porque el aire lo empuja hacia abajo', 'El aire más bien frena la caída. ¿Quién jala sin tocar?'),
      ], 'Ese jalón tiene nombre. Mira.'),
      23: q('Cuelgas 1 kg en un resorte en la Tierra y luego en la Luna. ¿Dónde se estira menos?', [
        no('Igual en los dos', 'El kilo es el mismo, pero ¿la Luna jala igual de fuerte que la Tierra?'),
        si('En la Luna'),
        no('En la Tierra', 'Piensa en los astronautas: allá saltan más alto. ¿Dónde jalan menos?'),
      ], 'El peso depende de quién jala.'),
      24: { pistas: ['Cada kilo pesa 10 N aquí. ¿Cuántos kilos tiene la mochila?'] },
      25: q('Quieres saber con qué fuerza jala la Tierra una sandía. ¿Qué usas?', [
        no('La balanza de platos', 'La balanza compara materia. La fuerza se mide con algo que se estire.'),
        no('La probeta', 'La probeta mide espacio de un líquido. ¿Cabe una sandía ahí?'),
        si('El dinamómetro'),
      ], 'Repasemos cada instrumento.'),
      26: { antes: [{ solo: 'cero', di: 'Antes de escoger aparato, di qué buscas: materia es balanza, espacio es probeta y fuerza es dinamómetro.' }] },
      27: {
        antes: [{ elige: 'Una maleta de 20 kg. En la Tierra g = 10 y en la Luna g = 1.6. ¿Cuánto pesa en la Luna?', opciones: [
          no('20 N', 'Tomaste g como 1. Cada kilo pesa un poco más de 1 N allá: 1.6.'),
          si('32 N'),
          no('200 N', 'Ese es su peso en la Tierra. En la Luna cada kilo pesa mucho menos que 10 N.'),
        ], bien: 'Mira cómo se multiplica por 1.6.' }],
        despues: [{ vamos: 27, otra: 'Piensa en g como el precio por kilo en dos tiendas. La maleta es la misma; solo cambia cuánto «cobra» cada lugar por kilo.' }],
      },
      28: { pistas: ['Para 25 por 1.6: haz 25 por 1 y 25 por 0.6, y súmalos.'] },
      29: q('Una persona de 70 kg viaja a la Luna. ¿Qué pasa con su masa?', [
        no('Baja a unos 12 kg', 'Bajó el jalón de la gravedad. ¿Perdió materia su cuerpo en el viaje?'),
        si('Sigue siendo 70 kg'),
        no('Sube, porque allá flota', 'Flotar o saltar más alto no le agrega materia. Fíjate qué cambió allá.'),
      ], 'Al viajar, cambia una sola de las dos. Mira cuál.'),
      31: q('Una joven de 45 kg va a la Luna. ¿Qué cambia?', [
        no('Su masa y su peso', 'Su cuerpo tiene los mismos huesos y músculos. ¿Pierde materia en el viaje?'),
        si('Solo su peso'),
        no('Solo su masa', 'La masa es materia, y la materia viaja completa. ¿Qué depende del lugar?'),
      ], 'Resolvamos las dos cuentas.'),
      32: { pistas: ['Para la masa, pregunta si cambió la materia del niño.', 'Para el peso, 15 por 1 más 15 por 0.6.'] },
      33: q('En ciencias, alguien dice que un ladrillo «pesa 3 kilos». ¿Qué está mezclando?', [
        no('Nada: está bien dicho', 'En la tienda se dice así, pero en ciencias los kilos son de otra magnitud. ¿Cuál?'),
        si('Masa y peso'),
        no('Masa y volumen', 'El volumen sería espacio, en mililitros. Kilos y newtons son las que chocan aquí.'),
      ], 'Tres errores que se repiten mucho. Míralos.'),
      35: q('El agua marca 20 mL y con un bloque hundido marca 35 mL. ¿Qué volumen tiene el bloque?', [
        no('35 mL', 'Ese nivel incluye el agua que ya estaba. ¿La estás contando como bloque?'),
        no('55 mL', 'Sumar haría el bloque más grande que todo lo que hay en la probeta.'),
        si('15 mL'),
      ], 'Así lo pregunta el examen.'),
      36: { antes: [{ solo: 'cero', di: 'Separa las dos palabras: la materia del astronauta viaja completa, pero la Luna lo jala más suave.' }] },
    },
    final: { elige: 'Para cerrar: un astronauta lleva una roca de 2 kg de la Luna a la Tierra. ¿Qué cambia?', opciones: [
      no('Su masa crece porque la Tierra es más grande', 'La roca no gana materia en el viaje. ¿Qué depende del planeta?'),
      si('Su peso aumenta; su masa queda igual'),
      no('Su volumen, porque el aire la comprime', 'Una roca no se encoge al viajar. La que cambia es una fuerza.'),
    ], bien: 'Materia en balanza, espacio en probeta, fuerza en newtons: ya no se mezclan.' },
    nota: 'Usamos g = 10 N por kg en la Tierra; el valor más exacto es cerca de 9.8. La Luna jala unas seis veces menos.',
  };
})();
