// Clase con tutor de icf-sc-historia-2 (siglo XIX: federalismo y centralismo, partidos, constituciones, guerras y Panamá).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-historia-2'] = {
    saludo: 'Hoy vas a ver cómo Colombia, recién independiente, se armó y se desarmó varias veces en el siglo XIX. Yo pregunto primero y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Se ganó la independencia. ¿Ya estaba listo el país?', [
        no('Sí: solo faltaba celebrar', 'Ganar una guerra no dice quién va a mandar ni cómo. ¿Quién hacía las leyes ahora?'),
        si('No: faltaba decidir quién manda, cómo y desde dónde'),
        no('Sí: se siguió con el gobierno de España', 'Precisamente se querían reglas propias. ¿Quién iba a decidirlas ahora?'),
      ], 'Mira las dos maneras de repartir el poder.'),
      1: { antes: [{ solo: 'cero', di: 'Una pista para siempre: si el poder se reparte entre las regiones, es federalismo; si se concentra en la capital, es centralismo.' }] },
      2: q('Si te tocara escribir la constitución de un país nuevo en el siglo XIX, ¿qué preguntas causarían más pelea?', [
        no('El himno y la bandera', 'Eso se decide, pero rara vez lleva a una guerra. ¿Qué toca el poder de verdad?'),
        si('Centro o regiones, el lugar de la Iglesia y quién vota'),
        no('Solo cuánto cobrar de impuestos', 'Los impuestos importaban, pero había peleas más hondas sobre el poder y las creencias.'),
      ], 'Mira las tres preguntas del siglo.'),
      4: {
        antes: [{ elige: 'En un país federal, ¿quién tiene mucho poder?', opciones: [
          no('Solo el presidente en la capital', 'Eso describe lo contrario. ¿Qué pasa cuando cada región hace sus propias leyes?'),
          si('Cada estado, con su gobierno y sus leyes'),
          no('Nadie: no hay gobierno', 'Sí hay gobierno, solo que repartido. ¿Entre quiénes?'),
        ], bien: 'Mira cómo osciló Colombia.' }],
        despues: [{ vamos: 4, otra: 'Piensa en dos edificios: en uno, la administración decide todo; en el otro, cada piso pone sus reglas y hasta su vigilante. Colombia pasó del segundo al primero en 1886.' }],
      },
      6: q('A mediados del siglo XIX nacen dos partidos. ¿En qué crees que se diferenciaban más?', [
        no('En el color de su bandera, nada más', 'Había ideas de fondo, no solo colores. ¿Qué pensaba cada uno sobre el poder?'),
        si('En el poder del centro y el lugar de la Iglesia'),
        no('En que uno quería volver a depender de España', 'Ninguno pedía volver a la Colonia. ¿Qué discutían sobre las regiones y la religión?'),
      ], 'Mira lo que defendía cada uno, en general.'),
      8: {
        antes: [{ elige: 'Un zapatero de Bogotá, hacia 1850, ve llegar zapatos baratos de Europa. ¿Qué idea liberal lo molestaba?', opciones: [
          no('Separar la Iglesia del Estado', 'Eso no le quita ventas a un zapatero. ¿Qué idea abría la puerta a lo importado?'),
          si('El comercio libre, con pocos impuestos a lo importado'),
          no('El federalismo', 'Que las regiones manden no trae zapatos de Europa. ¿Qué regla hacía más baratos los importados?'),
        ], bien: 'Compáralos punto por punto.' }],
        despues: [{ vamos: 8, otra: 'Piensa en dos grupos del consejo estudiantil: uno quiere que el rector decida todo; el otro, que cada curso decida. Y dentro de cada grupo hay quien piensa distinto. Así eran los partidos.' }],
      },
      10: q('Entre 1863 y 1886, ¿cómo crees que cambió el poder en Colombia?', [
        no('Siguió igual de repartido', 'Mira qué pasó con los nueve estados en 1886. ¿Siguieron con ejército propio?'),
        si('Pasó de las regiones al centro'),
        no('Pasó del centro a las regiones', 'Revisa el orden: ¿cuál fue federal, la de 1863 o la de 1886?'),
      ], 'Mira el péndulo.'),
      12: q('En el siglo XIX, ¿quién escribía casi siempre una constitución nueva?', [
        no('Todo el pueblo, votando', 'Aún no votaban todos. ¿Qué pasaba justo antes de cada constitución nueva?'),
        si('El bando que ganaba la guerra'),
        no('Un tribunal de otro país', 'Las constituciones se hacían aquí. ¿Quién quedaba con el poder después de cada guerra?'),
      ], 'Mira el caso de 1886.'),
      14: q('¿Por qué crees que Panamá pudo separarse en 1903?', [
        no('Solo porque Estados Unidos lo quiso', '«Solo» es trampa. ¿Cómo estaba Colombia justo después de 1902?'),
        si('Por el interés de Estados Unidos y un país debilitado por la guerra'),
        no('Porque Colombia se la vendió', 'No hubo una venta. ¿Qué había pasado en Colombia entre 1899 y 1902?'),
      ], 'Mira la cadena de hechos.'),
      16: { pistas: ['Primero los estados con mucho poder; luego el poder vuelve a la capital.', 'Después del giro al centro vienen la guerra más larga y, al final, la pérdida de territorio.'] },
      17: {
        antes: [{ elige: 'En 1821 la Gran Colombia incluía lo que hoy son cuatro países. ¿Cuándo se separaron Venezuela y Ecuador?', opciones: [
          no('En 1903, junto con Panamá', 'Son dos momentos distintos, separados por más de setenta años. ¿Cuál fue antes?'),
          si('En 1830'),
          no('En 1819, con la batalla de Boyacá', 'En Boyacá se aseguró la independencia, y la Gran Colombia se organizó después. ¿Se iban a ir antes de que existiera?'),
        ], bien: 'Míralo sobre el mapa real.' }],
        despues: [{ vamos: 17, otra: 'Piensa en amigos que alquilan juntos una casa grande: a los años, dos se van porque no se entienden; mucho después, otro se va cuando la casa está en ruinas y un vecino poderoso le ofrece ayuda.' }],
      },
      18: { antes: [{ solo: 'cero', di: 'Busca el territorio angosto que une a Suramérica con Centroamérica, donde hoy pasa un canal entre dos océanos.' }] },
      19: q('Una opción dice: «Panamá se separó en 1830, junto con Venezuela y Ecuador». ¿Qué falla?', [
        no('Nada: los tres se fueron juntos', 'Venezuela y Ecuador se fueron en un momento; Panamá, en otro muy posterior. ¿Lo recuerdas?'),
        si('Junta dos momentos: Panamá se fue en 1903'),
        no('Que Panamá nunca fue parte de Colombia', 'Panamá sí formaba parte de la Nueva Granada. La pregunta es cuándo se separó.'),
      ], 'Mira otros errores que quitan puntos.'),
      21: q('Un acuerdo de 1887 le da a la Iglesia católica un papel central en la educación. ¿Con qué proceso lo relacionas?', [
        no('Con el Olimpo Radical', 'Los radicales querían alejar a la Iglesia del Estado. ¿Les habría gustado ese acuerdo?'),
        no('Con la Constitución de 1991', 'Revisa la fecha: falta más de un siglo. ¿Qué gobierno había justo en 1887?'),
        si('Con la Regeneración'),
      ], 'Mira cómo se descartan las otras.'),
      22: { pistas: ['Nueve estados con poder propio: ¿centro o regiones?', 'Revisa también que la fecha de cada opción cuadre con 1863.'] },
    },
    final: { elige: 'Para cerrar: un periódico de 1890 cuenta que el presidente nombra a los gobernadores de los departamentos. ¿Qué te dice eso?', opciones: [
      no('Que el país era federal', 'En un país federal cada región elige y manda. ¿Quién nombra aquí?'),
      si('Que el poder estaba en el centro, como lo dejó la Constitución de 1886'),
      no('Que ya regía la Constitución de 1991', 'Revisa la fecha: ¿qué constitución regía en 1890?'),
    ], bien: 'Centro o regiones, Iglesia, partidos, guerras y un mapa que se encoge: ya lees el siglo XIX.' },
    nota: 'Liberales y conservadores se resumen en ideas generales; dentro de cada partido había alas moderadas y radicales que a veces pactaban entre sí.',
  };
})();
