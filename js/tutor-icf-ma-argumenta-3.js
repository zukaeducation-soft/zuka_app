// Clase con tutor de icf-ma-argumenta-3 (suficiencia de datos: una sola respuesta, lo que sobra, datos solos o juntos y el
// dato escondido). Antes de cada explicación, el estudiante decide si la información alcanza.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-argumenta-3'] = {
    saludo: 'Hoy no vas a resolver todo: vas a decidir si con los datos alcanza. Es como saber qué falta en la lista del mercado. Yo pregunto y tú juzgas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Compraste 4 cuadernos iguales. ¿Puedes saber cuánto pagaste?', [
        no('Sí: 4 cuadernos', 'Cuatro cuadernos de qué precio. ¿Pagarías lo mismo si cada uno costara mil o diez mil?'),
        si('No: falta el precio de cada uno'),
        no('Sí: siempre son 12 mil', 'Los cuadernos no tienen un precio fijo. ¿Qué dato te dice cuánto vale uno?'),
      ], 'Mira cuándo alcanza.'),
      1: q('Solo sabes que el promedio de tres compras es 12 mil. ¿Puedes saber cuánto se gastó en total?', [
        no('No: faltan las tres compras', 'El promedio reparte el total en partes iguales. ¿Puedes deshacer ese reparto?'),
        si('Sí: 36 mil'),
        no('Sí: 12 mil', 'Ese es lo de una compra en promedio. ¿Cuántas compras hubo?'),
      ], 'El dato estaba escondido. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'El volumen de una caja es largo por ancho por alto. Si sabes tres de esos cuatro números, el otro sale.' }] },
      3: {
        antes: [{ elige: 'Un rectángulo tiene perímetro 20. ¿Alcanza para saber su área?', opciones: [
          no('Sí: el área es 20', 'El perímetro es el borde y el área lo de adentro: son cosas distintas. Prueba con dos rectángulos de borde 20.'),
          si('No: hay varios rectángulos posibles'),
          no('Sí: el área es 25', 'Eso sería si fuera un cuadrado. ¿Te dijeron que es cuadrado?'),
        ], bien: 'Mira dos casos.' }],
        despues: [{ vamos: 3, otra: 'Con el mismo cordón de 20 m puedes cercar un corral cuadrado o uno largo y angosto. El cordón es igual; lo que cabe adentro, no.' }],
      },
      4: { pistas: ['Cada dato solo permite muchos precios.', 'Busca el punto que está en las dos rectas.'] },
      5: q('Se pregunta cuántos litros le caben a un tanque. Dan sus medidas, su color y su precio. ¿Qué datos sobran?', [
        no('Las medidas', 'Sin medidas, ¿cómo sabrías cuánto cabe? Cambia el largo y mira si cambia la respuesta.'),
        si('El color y el precio'),
        no('Ninguno: todo dato sirve', 'Si el tanque fuera azul en vez de rojo, ¿le cabría distinto?'),
      ], 'Mira cómo se prueba.'),
      6: { pistas: ['Si el promedio de tres es 15, ¿cuánto suman los tres?', 'Quita lo que ya suman los otros dos.'] },
      7: q('Tienes dos datos sobre un número. ¿Cómo sabes si alcanzan?', [
        no('Los uso juntos desde el principio', 'Si los juntas de una vez, no sabrás si uno solo ya bastaba.'),
        si('Pruebo cada uno solo y después los dos'),
        no('Me quedo con el que parezca más útil', 'Parecer útil no es probar. ¿Qué respuestas deja cada dato por su cuenta?'),
      ], 'En ese orden. Mira.'),
      8: {
        antes: [{ solo: 'cero', di: 'Para mostrar que un dato no decide, basta encontrar dos casos que lo cumplan con respuestas distintas.' }],
        pistas: ['Pon y en un número fijo, como 5.', 'Busca un x par que quede por encima de y.'],
      },
      9: {
        antes: [{ elige: 'Ana tiene tres notas (3, 4 y 3) y su promedio de cuatro notas es 3.5. ¿Se puede saber la cuarta?', opciones: [
          no('No: falta la cuarta nota', 'El promedio por la cantidad de notas da el total. ¿Puedes sacar ese total?'),
          si('Sí: sale del promedio'),
          no('Sí: es 3.5, como el promedio', 'Una nota puede ser distinta del promedio. ¿Cuánto deben sumar las cuatro?'),
        ], bien: 'Mira cómo sale.' }],
        despues: [{ vamos: 9, otra: 'Si cuatro amigos pagan una cuenta a partes iguales y cada uno puso 3.5, la cuenta fue 14. Lo que falta sale restando lo que ya pusieron.' }],
      },
      10: { pistas: ['¿Cuánto tiempo pasó entre 8:20 y 10:50?', 'Distancia es velocidad por tiempo.'] },
      11: q('El 30 % de todo el colegio usa bus. ¿Sirve para saber cuántos de once lo usan?', [
        no('Sí: el 30 % de 120', 'Eso supone que en once el porcentaje es igual al del colegio. ¿Te lo dijeron?'),
        si('No: once puede tener otro porcentaje'),
        no('Sí, con el total del colegio', 'Con el total sabrías cuántos usan bus en todo el colegio, pero no cuántos de esos están en once.'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Recuerda la fórmula del área de un triángulo.', 'Ya tienes la base: ¿qué otra medida usa la fórmula?'] },
      13: { pistas: ['Lo que no pongan los dos primeros lo pone el tercero.', '¿Cuánto es lo más que pueden poner los dos primeros juntos?'] },
    },
    final: { elige: 'Para cerrar: se quiere la edad de Marta. Dato 1: tiene 5 años más que su hermano. Dato 2: su hermano tiene 9. ¿Qué alcanza?', opciones: [
      no('El dato 1 solo', 'Con el dato 1, Marta puede tener cualquier edad mayor que 5. ¿Cuántas respuestas deja?'),
      no('El dato 2 solo', 'Saber la edad del hermano no dice nada de Marta sin la relación entre ellos.'),
      si('Los dos datos juntos'),
    ], bien: 'Una sola respuesta: la información alcanza. Ya juzgas datos.' },
  };
})();
