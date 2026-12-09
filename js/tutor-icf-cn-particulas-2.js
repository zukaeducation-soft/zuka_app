// Clase con tutor de icf-cn-particulas-2 (sustancia pura y mezcla; elemento, compuesto y cómo separar mezclas).
// Antes de cada explicación va una predicción cotidiana; los errores son ideas previas reales (lo transparente es puro, O₃ es compuesto).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-particulas-2'] = {
    saludo: 'Hoy vas a clasificar cualquier cosa en tres cajas: elemento, compuesto o mezcla. Y a separar mezclas sin romper nada. Tú predices primero.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Con una lupa mágica miras un clavo de hierro y un frasco de gas cloro. ¿Sus partículas serán iguales?', [
        no('Sí: todo está hecho de las mismas partículas', 'El hierro es duro y gris; el cloro es un gas que huele fuerte. ¿Podrían tener las mismas partículas?'),
        si('No: cada sustancia tiene su propia clase de partícula'),
        no('No se puede saber: son muy pequeñas', 'Son pequeñas, pero las fórmulas Fe y Cl₂ ya nos dicen cómo son.'),
      ], 'Mira lo que muestra la lupa.'),
      3: q('Un frasco tiene dos clases de partícula revueltas. ¿Qué es?', [
        no('Una sustancia pura', 'Pura quiere decir que todas sus partículas son iguales. ¿Lo son?'),
        si('Una mezcla'),
        no('Un elemento', 'Antes de pensar en elementos, cuenta cuántas sustancias hay en el frasco.'),
      ], 'Primera pregunta ante cualquier muestra.'),
      5: q('El nitrógeno del aire va en moléculas N₂, de dos átomos. ¿Es un elemento?', [
        no('No: tiene dos átomos', 'Se cuentan clases de átomo, no átomos. ¿Cuántas clases hay en N₂?'),
        si('Sí: tiene una sola clase de átomo'),
        no('No: es un compuesto de nitrógeno con nitrógeno', 'Un compuesto une átomos de clases distintas. Aquí los dos son iguales.'),
      ], 'Suelto o en moléculas, mira las clases.'),
      7: {
        antes: [{ elige: 'Un frasco tiene solo amoniaco, NH₃: todas sus moléculas son iguales. ¿Es un elemento?', opciones: [
          no('Sí: todas sus partículas son iguales', 'Esa es la primera revisión, y la pasa. Falta la segunda: ¿qué hay dentro de cada partícula?'),
          si('No: cada molécula une dos clases de átomo'),
          no('No: es una mezcla de nitrógeno e hidrógeno', 'Los átomos están unidos en cada molécula, no revueltos sueltos.'),
        ], bien: 'Dos revisiones. Míralas.' }],
        despues: [{ vamos: 7, otra: 'Es como revisar un curso: primero ves si todos llevan el mismo uniforme, y luego si cada uniforme es de una sola tela.' }],
      },
      8: { pistas: ['Revisa cada molécula: ¿cuántas letras mayúsculas tiene su fórmula?', 'Solo sirve la que tiene una única mayúscula.'] },
      9: q('¿Cl₂ es un elemento?', [
        no('No, porque tiene un 2', 'El numerito cuenta átomos, no clases. ¿Cuántos símbolos distintos ves?'),
        si('Sí: tiene un solo símbolo'),
        no('No se sabe sin ver las bolitas', 'La fórmula basta: cada mayúscula es una clase de átomo.'),
      ], 'La fórmula basta.'),
      11: q('El agua une hidrógeno y oxígeno. ¿Podrías separarlos colándola?', [
        no('Sí, con un colador muy fino', 'El H y el O están unidos dentro de cada molécula. Un colador no rompe uniones.'),
        si('No: habría que romper las moléculas'),
        no('Sí, dejándola quieta un rato', 'Si fuera así, el agua se separaría sola en el vaso. ¿Lo has visto?'),
      ], 'Eso es un compuesto. Mira.'),
      12: { antes: [{ solo: 'cero', di: 'Cuenta las mayúsculas de la fórmula: una sola es elemento; dos o más unidas en la misma partícula es compuesto.' }] },
      13: {
        antes: [{ elige: 'Revuelves limaduras de hierro con azufre en polvo y pasas un imán. ¿Qué pasa?', opciones: [
          no('El imán no saca nada: ya se unieron', 'Solo las revolviste, no las calentaste. ¿Cada polvo sigue siendo el mismo?'),
          si('El imán levanta el hierro y deja el azufre'),
          no('El imán levanta los dos polvos', 'El azufre no es atraído por los imanes. ¿Cuál de los dos es de hierro?'),
        ], bien: 'Y si se calientan, la historia cambia.' }],
        despues: [{ vamos: 13, otra: 'Revueltos son como arroz con lentejas: cada grano sigue igual y se puede sacar. Unidos son como un pan horneado: ya no sacas la harina.' }],
      },
      14: { pistas: ['Pregunta primero si hay una o varias clases de átomo.', 'Si hay varias, mira si van unidas en la misma partícula o solo una al lado de otra.'] },
      15: q('El aire tiene nitrógeno y oxígeno juntos. ¿Siempre están en la misma proporción exacta?', [
        no('Sí, como en un compuesto', 'En el aire de una montaña o de una cocina cambia un poco. ¿Un compuesto cambiaría así?'),
        si('No: en una mezcla la proporción puede cambiar'),
        no('Sí, porque están unidos', 'En el aire las moléculas andan sueltas, revueltas, no unidas entre sí.'),
      ], 'Así se reconoce una mezcla.'),
      16: { antes: [{ solo: 'cero', di: 'Piensa en la cocina: lo que tiene pedazos de distinto tamaño se cuela; lo que está disuelto aparece cuando el agua se va.' }] },
      17: q('El vinagre lleva agua y ácido acético. ¿En qué caja va?', [
        no('Compuesto, porque es líquido parejo', 'Que se vea parejo no dice cuántas sustancias tiene. ¿Cuántas lleva?'),
        si('Mezcla'),
        no('Elemento', 'Un elemento tendría una sola clase de átomo. El vinagre trae dos sustancias.'),
      ], 'Tres cajas y dos preguntas.'),
      18: { pistas: ['Di primero cuántas sustancias lleva cada muestra.'] },
      19: q('Una caja tiene cuatro átomos de helio y dos de neón. ¿Cuántas clases de partícula hay?', [
        no('6 clases', 'Contaste cada partícula. Cuatro helios iguales, ¿son cuatro clases?'),
        si('2 clases'),
        no('1 clase, porque todo es gas', 'Ser gas no hace iguales a las partículas. El helio y el neón son átomos distintos.'),
      ], 'Se pueden contar dos cosas distintas en una caja.'),
      20: { pistas: ['Clases de partícula: cuenta fórmulas distintas, no cuántas hay.', 'Clases de átomo: cuenta letras mayúsculas distintas en toda la caja.'] },
      21: q('Tienes agua con panela disuelta y quieres recuperar la panela. ¿Qué haces?', [
        no('La cuelo', 'La panela disuelta pasa por el colador junto con el agua. ¿Hay pedazos que retener?'),
        si('Caliento hasta que el agua se evapore'),
        no('Le paso un imán', 'El imán atrae el hierro. ¿La panela es de hierro?'),
      ], 'Cada método aprovecha una diferencia.'),
      23: q('Un vaso de agua pura y uno de agua salada se ven igual. ¿Son lo mismo?', [
        no('Sí: si se ven igual, son la misma sustancia', 'Pruébalos: uno sabe a sal. ¿Qué tiene de más?'),
        si('No: el salado es una mezcla'),
        no('Sí: la sal desaparece en el agua', 'La sal no desaparece: se reparte en pedacitos que no ves. Sigue ahí.'),
      ], 'Lo parejo no siempre es puro.'),
      25: q('Pasas un refresco de color por papel de filtro. ¿El color se queda en el papel?', [
        no('Sí, el filtro atrapa todo lo que no es agua', 'El filtro atrapa pedazos. Lo disuelto está en partes tan pequeñas como las del agua.'),
        si('No: lo disuelto pasa junto con el agua'),
        no('Sí, pero solo si el papel es grueso', 'El grosor del papel no detiene partículas disueltas. ¿Qué haría falta para recuperarlas?'),
      ], 'Mira qué atraviesa el filtro.'),
      26: { antes: [{ solo: 'cero', di: 'El papel de filtro solo detiene **pedazos** que no se disolvieron. Lo disuelto lo atraviesa junto con el agua.' }] },
      27: q('El ozono es O₃: tres átomos de oxígeno unidos. ¿Qué es?', [
        no('Un compuesto, porque tiene tres átomos', 'Se cuentan clases, no átomos. ¿Cuántas letras distintas tiene O₃?'),
        si('Un elemento'),
        no('Una mezcla de tres oxígenos', 'Los tres van unidos en una sola molécula. No están revueltos.'),
      ], 'Ese es un error clásico. Hay otros dos.'),
      29: q('Una muestra tiene moléculas todas iguales, y cada una une átomos de dos clases. ¿Qué es?', [
        no('Una mezcla', 'Una mezcla tiene partículas distintas. Aquí todas son iguales.'),
        no('Un elemento', 'Un elemento tiene una sola clase de átomo. Aquí cada molécula une dos.'),
        si('Un compuesto'),
      ], 'Así lo pregunta el examen.'),
    },
    final: { elige: 'Para cerrar: en un frasco hay moléculas de H₂ y de O₂ revueltas, sin unirse. ¿Qué es?', opciones: [
      no('Agua, un compuesto', 'Para ser agua, H y O tendrían que estar unidos en la misma molécula. ¿Lo están?'),
      no('Un elemento', 'Hay dos clases de átomo en el frasco. Un elemento tendría una sola.'),
      si('Una mezcla de dos elementos'),
    ], bien: 'Cuántas sustancias y cuántas clases de átomo: con esas dos preguntas clasificas todo.' },
    nota: 'Muchas cosas de la vida diaria son mezclas aunque parezcan puras; el agua del grifo, por ejemplo, lleva sales disueltas.',
  };
})();
