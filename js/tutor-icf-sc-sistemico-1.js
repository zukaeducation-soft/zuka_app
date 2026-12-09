// Clase con tutor de icf-sc-sistemico-1 (causa y consecuencia, detonante y fondo, cadenas y círculos, juntas no es por).
// Antes de cada explicación va una predicción con casos del barrio (un río, un bombillo, una panadería, el precio del agua).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-sistemico-1'] = {
    saludo: 'Hoy vas a seguir las flechas de un problema: qué lo dispara, qué lo venía preparando y qué trae después. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Una fábrica bota residuos al río y, meses después, desaparecen los peces. ¿Qué es cada cosa?', [
        no('Los peces son la causa y los residuos la consecuencia', 'Mira el orden: ¿qué pasó primero y qué resultó de eso?'),
        si('Los residuos son la causa y la falta de peces, la consecuencia'),
        no('Las dos son causas', 'Una de las dos es lo que resultó. ¿Los peces desaparecieron solos o por algo?'),
      ], 'Como fichas de dominó: una tumba a la siguiente.'),
      2: q('Se fundió un bombillo de la cuadra y los vecinos protestaron. Llevaban un año sin alumbrado. ¿Por qué protestaron?', [
        no('Solo por el bombillo de ese día', 'Un bombillo se cambia en minutos. ¿Protestarías tanto si fuera la primera vez?'),
        si('Por algo que se venía acumulando; el bombillo fue la gota que rebosó'),
        no('Por gusto de protestar', 'Juzgar a los vecinos no explica nada. ¿Qué venía pasando en esa cuadra?'),
      ], 'Mira las capas del problema.'),
      4: {
        antes: [{ elige: 'Baja la venta de una panadería y despide a dos personas. ¿Qué puede pasar después?', opciones: [
          no('Nada más: ahí termina', 'Esas dos personas también compran en el barrio. ¿Qué cambia si se quedan sin sueldo?'),
          si('Ellas compran menos y las ventas bajan otra vez'),
          no('La panadería vende más porque gasta menos', 'Ahorrar en sueldos no trae clientes. ¿De dónde salen los clientes del barrio?'),
        ], bien: 'Sigue las flechas.' }],
        despues: [{ vamos: 4, otra: 'Es como un perro que se persigue la cola: cada vuelta lo lleva al mismo punto. Para frenarlo, basta con cambiar un punto del círculo.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Para ordenar una cadena, pregúntale a cada hecho: ¿qué tuvo que pasar antes para que esto ocurriera?' }] },
      6: q('En enero llegó una familia nueva al barrio y en enero subió el precio del agua. Alguien dice: «El agua subió por ellos». ¿Qué opinas?', [
        no('Tiene razón: pasó el mismo mes', 'Pasar juntas no prueba que una cause la otra. ¿Qué más pudo cambiar en enero?'),
        si('Falta revisar si subió también en otros lugares'),
        no('Tiene razón: los recién llegados gastan mucho', 'Eso es juzgar sin un dato. ¿Tiene la familia algo que ver con la tarifa?'),
      ], 'Mira el dato que lo resuelve.'),
      8: {
        antes: [{ elige: 'Cierran la única fábrica de un pueblo. ¿Cuál es la consecuencia más directa?', opciones: [
          no('Baja la matrícula del colegio', 'Puede pasar, pero mucho después. ¿Cuántos pasos hay entre el cierre y el colegio?'),
          si('Cien personas quedan sin empleo'),
          no('Las tiendas venden menos', 'Eso pasa porque antes pasó otra cosa. ¿Qué ocurre el mismo día del cierre?'),
        ], bien: 'Mira los eslabones.' }],
        despues: [{ vamos: 8, otra: 'Piensa en una piedra que cae al lago: la primera onda es pequeña y cercana; las lejanas llegan después y se mezclan con el viento. Cuanto más lejos, más cosas las mueven.' }],
      },
      9: { pistas: ['Busca lo que pasa el primer día, sin esperar a nada más.', 'Las otras consecuencias necesitan que antes ocurra algo en el medio.'] },
      10: q('Las inundaciones de una ciudad aumentaron tras diez años de tapar humedales y quebradas con cemento. Llueve igual que antes. ¿Cuál es la causa de fondo?', [
        no('La lluvia', 'La lluvia dispara cada inundación, pero llueve igual que antes. ¿Qué cambió?'),
        si('Ya no hay dónde guardar el agua'),
        no('Que la gente bota basura', 'El caso no da ningún dato sobre la basura. Busca lo que sí cambió en diez años.'),
      ], 'Mira cómo se descartan las otras.'),
    },
    final: { elige: 'Para cerrar: en un colegio, tras años sin arreglar los baños, un estudiante se resbala y los padres protestan. ¿Qué cambia de fondo el problema?', opciones: [
      no('Secar el piso ese día', 'Eso apaga el detonante, pero el problema sigue ahí. ¿Qué venía de años atrás?'),
      si('Arreglar los baños, que llevan años dañados'),
      no('Castigar al estudiante que se resbaló', 'Él no causó el daño. ¿Qué lo venía preparando?'),
    ], bien: 'Detonante, fondo y cadena: ya sabes seguir las flechas de un problema.' },
    nota: 'Los casos son inventados. En la vida real una consecuencia casi siempre tiene varias causas a la vez.',
  };
})();
