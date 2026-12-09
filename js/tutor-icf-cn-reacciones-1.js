// Clase con tutor de icf-cn-reacciones-1 (fórmulas, cambio físico y químico, señales, coeficiente y subíndice, balanceo,
// conservación de la masa, clases de reacción). Errores previos reales: «al quemar se pierde masa», «toda burbuja es reacción».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-reacciones-1'] = {
    saludo: 'Hoy vas a entender qué pasa de verdad cuando algo se quema, se oxida o burbujea, y por qué la masa nunca desaparece. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('El dióxido de carbono se escribe CO₂. ¿Cuántos átomos de oxígeno tiene cada molécula?', [
        no('Uno, porque solo hay una O', 'La letra dice qué clase de átomo es. Mira el número pequeño que va pegado a ella.'),
        si('Dos'),
        no('Tres, sumando todo', 'El número pequeño cuenta solo los átomos de la letra que tiene antes, no el total.'),
      ], 'Mira cómo se lee una fórmula.'),
      2: { antes: [{ solo: 'cero', di: 'Una letra sin número pequeño es un solo átomo. El número pequeño cuenta los de la letra que va justo antes.' }] },
      3: q('Echas una pastilla efervescente al agua y salen burbujas. ¿De dónde sale ese gas?', [
        no('Del aire que estaba dentro de la pastilla', 'La pastilla es compacta. Además, el gas sigue saliendo mientras se deshace. ¿Se fabrica algo nuevo?'),
        si('Se forma de las sustancias de la pastilla'),
        no('Del agua que hierve', 'El agua está fría. Las burbujas salen solo donde está la pastilla.'),
      ], 'Eso es una reacción.'),
      5: q('Se rompe un vaso de vidrio. ¿Es un cambio químico?', [
        no('Sí, porque el vaso cambió mucho', 'Cambió la forma, pero ¿los pedazos dejaron de ser vidrio?'),
        si('No, sigue siendo vidrio'),
        no('Sí, porque no se puede volver atrás', 'Que no se pueda arreglar no lo vuelve químico. Pregúntate si apareció una sustancia nueva.'),
      ], 'La clave es si aparece algo nuevo.'),
      7: q('Hierves agua y salen burbujas. ¿Hubo una reacción química?', [
        no('Sí, las burbujas siempre son reacción', 'Esas burbujas son vapor de agua. ¿El vapor es otra sustancia o la misma?'),
        si('No: sigue siendo agua'),
        no('Sí, porque hubo calor', 'El calor puede ayudar a una reacción, pero aquí ¿qué sustancia nueva salió?'),
      ], 'Las señales son pistas, no pruebas.'),
      8: { pistas: ['Pregunta en cada caso si al final hay algo que antes no estaba.', 'Si el gas ya estaba disuelto, no es nuevo.'] },
      9: q('Una molécula de CO y una de O₂ se juntan para formar CO₂. Si sale una sola molécula de CO₂, ¿qué pasa?', [
        no('Todo cuadra perfecto', 'Cuenta oxígenos: uno del CO y dos del O₂, contra los que tiene un CO₂.'),
        si('Sobra un oxígeno'),
        no('Falta un carbono', 'Cuenta los carbonos: hay uno antes y uno después.'),
      ], 'Los átomos no se crean ni se destruyen.'),
      10: { pistas: ['Cada Cl₂ trae dos cloros.', 'Cada NaCl lleva un sodio y un cloro.'] },
      11: q('En 3H₂O₂, ¿cuántos átomos de hidrógeno hay en total?', [
        no('2', 'Eso tiene una sola molécula. El número grande dice cuántas hay.'),
        no('5, sumando 3 y 2', 'El número grande dice cuántas moléculas; el pequeño, cuántos hidrógenos tiene cada una. ¿Se suman o se repiten?'),
        si('6'),
      ], 'Mira qué hace cada número.'),
      12: { pistas: ['Cada molécula de NH₃ trae 3 hidrógenos.'] },
      13: {
        antes: [{ elige: 'Fe + Cl₂ → FeCl₃ no cuadra: hay 2 cloros antes y 3 después. ¿Qué se puede cambiar para arreglarlo?', opciones: [
          no('El 2 del Cl₂ por un 3', 'Ese número pequeño es parte de la sustancia. Si lo cambias, ya no es cloro gas.'),
          si('Los números grandes de adelante'),
          no('Quitar un cloro del FeCl₃', 'Eso cambia la sustancia que se forma. ¿Qué números dicen cuántas moléculas hay?'),
        ], bien: 'Mira cómo se hace.' }],
        despues: [{ vamos: 13, otra: 'Es como armar combos: no puedes cambiar lo que trae cada combo, pero sí cuántos combos pides hasta que te alcance justo.' }],
      },
      14: { antes: [{ solo: 'cero', di: 'Empieza por el oxígeno: busca un número donde quepan tanto el 2 del O₂ como el 3 del Al₂O₃.' }], pistas: ['Seis oxígenos caben en 3 O₂ y en 2 Al₂O₃.', 'Después cuenta los aluminios del lado derecho.'] },
      15: q('Calientas 50 g de un mineral y quedan 28 g de sólido. ¿Qué pasó con los 22 g?', [
        no('Se destruyeron con el calor', 'La materia no se destruye. ¿Pudo salir algo que no se ve?'),
        si('Se fueron como gas'),
        no('Se quedaron en el mechero', 'El mechero no se lleva la materia del mineral. Algo salió hacia el aire.'),
      ], 'Mira qué pasa con tapa.'),
      16: { pistas: ['Lo que entra pesa lo mismo que lo que sale.'] },
      17: q('Una pastilla efervescente en un frasco con tapón sobre la balanza. ¿Qué marca al final?', [
        no('Menos, porque salió gas', 'El gas salió de la pastilla, sí. Pero con el tapón, ¿a dónde se fue?'),
        si('Lo mismo que al comienzo'),
        no('Más, porque se formó algo nuevo', 'Se formó algo nuevo, pero con los mismos átomos. ¿Entró algo de afuera?'),
      ], 'Compara abierto y cerrado.'),
      18: { pistas: ['Cerrado no sale nada.', 'Abierto, resta lo que escapó.'] },
      19: q('El agua se separa en dos gases con electricidad. ¿Qué clase de reacción es?', [
        no('Síntesis', 'Síntesis junta varias en una. Aquí, ¿cuántas entran y cuántas salen?'),
        si('Descomposición'),
        no('Combustión', 'Combustión es arder con oxígeno, con llama. ¿Hay fuego aquí?'),
      ], 'Mira las tres familias.'),
      20: { pistas: ['Cuenta cuántas sustancias entran y cuántas salen.'] },
      21: {
        antes: [{ elige: 'Para balancear la combustión del propano, C₃H₈ + O₂ → CO₂ + H₂O, ¿qué átomo conviene dejar de último?', opciones: [
          no('El carbono', 'El carbono solo está en un producto: es fácil de cuadrar primero.'),
          no('El hidrógeno', 'El hidrógeno también va en un solo producto. Busca el que aparece en dos lugares.'),
          si('El oxígeno'),
        ], bien: 'Síguelo en orden.' }],
        despues: [{ vamos: 21, otra: 'Es como repartir el mercado: primero lo que va en una sola bolsa, y al final lo que va en dos bolsas, cuando ya sabes cuántas bolsas hay.' }],
      },
      22: { pistas: ['Carbono primero, luego hidrógeno.', 'Al final suma los oxígenos de los productos y divídelos entre 2.'] },
      23: q('Quemas una hoja de papel y queda un poquito de ceniza. ¿Qué pasó con casi toda su masa?', [
        no('Se destruyó en el fuego', 'Recuerda la balanza con tapa: la masa no se pierde. ¿Qué sale de una llama?'),
        si('Se fue al aire como gases'),
        no('Se volvió energía', 'La llama suelta energía, pero los átomos del papel siguen existiendo. ¿Dónde quedan?'),
      ], 'Hay tres errores comunes. Mira.'),
      24: { pistas: ['Revisa qué número se puede tocar.', 'Y si algo entra o sale del recipiente.'] },
      25: q('Una vela pesa 30 g encendida y 21 g al apagarse. ¿Por qué pesa menos?', [
        no('Porque la masa se destruye al quemarse', 'Eso contradice la conservación de la masa. Busca a dónde se fue.'),
        no('Porque la cera se derritió', 'La cera derretida sigue en el plato. La que ardió se volvió otra cosa.'),
        si('Porque se formaron gases que se fueron al aire'),
      ], 'Mira cómo caen las demás.'),
      27: { antes: [{ solo: 'cero', di: 'Recuerda: con la vela, la masa bajó porque algo salió. Aquí subió: algo tuvo que entrar.' }] },
      28: { pistas: ['Busca un número donde quepan el 2 del Cl₂ y el 3 del FeCl₃.'] },
    },
    final: { elige: 'Para cerrar: un clavo de hierro se oxida y pesa más. ¿Cómo se explica?', opciones: [
      no('El óxido se fabrica de la nada', 'Los átomos no salen de la nada. ¿Qué hay alrededor del clavo?'),
      si('Se le unió oxígeno del aire'),
      no('La masa del clavo creció sola', 'Algo tuvo que entrar para que pesara más. ¿Qué gas se une al hierro?'),
    ], bien: 'Sustancias nuevas, los mismos átomos y la masa que se conserva: ya lees una reacción.' },
    nota: 'Las ecuaciones de las figuras omiten el estado de cada sustancia. En la vela, la masa que sale es CO₂ y vapor de agua, más algo de hollín.',
  };
})();
