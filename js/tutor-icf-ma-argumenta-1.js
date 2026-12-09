// Clase con tutor de icf-ma-argumenta-1 (validar afirmaciones: razón, «si… entonces», basta o hace falta, pasos justificados
// y razones que suenan bien pero fallan). Las preguntas se responden antes de ver cada explicación.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-argumenta-1'] = {
    saludo: 'Hoy vas a aprender a no creerle a una frase solo porque suena bien: a revisarla con una razón o con un caso. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Alguien dice: «todo número que termina en 4 es múltiplo de 4». ¿Cómo lo revisas?', [
        no('Le creo: suena razonable', 'Sonar bien no es una razón. ¿Qué número que termina en 4 podrías probar?'),
        si('Pruebo con un caso, como el 14'),
        no('Pregunto a cuántas personas les parece cierto', 'En matemáticas no se vota. ¿Qué puedes hacer tú con un número concreto?'),
      ], 'Mira cómo se revisa.'),
      1: q('Un precio de 100 baja el 20 % y después sube el 20 %. ¿En cuánto queda?', [
        no('En 100: bajó y subió lo mismo', 'El segundo 20 % no se saca de 100. ¿De cuánto se saca si el precio ya bajó?'),
        si('En 96'),
        no('En 104', 'Después de bajar, el precio es más pequeño. ¿El 20 % de algo más pequeño es más o es menos?'),
      ], 'Ese error suena muy lógico. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Darle la vuelta a una frase es otra frase. Busca un número par cualquiera y mira en qué termina.' }] },
      3: q('«Si un número es múltiplo de 6, es par.» ¿Vale también al revés: «si es par, es múltiplo de 6»?', [
        no('Sí, es la misma frase', 'Cambiar el orden cambia lo que se afirma. ¿El 8 es par? ¿Es múltiplo de 6?'),
        si('No: hay pares que no son de 6'),
        no('Sí, porque 6 es par', 'Que el 6 sea par no hace que todo par sea de 6. Busca un par pequeño que no esté en la tabla del 6.'),
      ], 'Mira los conjuntos.'),
      4: {
        antes: [{ solo: 'cero', di: 'Piensa en círculos: «llueve» está dentro de «piso mojado». Si estás fuera del grande, ¿puedes estar en el chico?' }],
        pistas: ['El piso seco está fuera del círculo grande.', 'Si estás fuera del grande, ¿puedes estar dentro del pequeño?'],
      },
      5: {
        antes: [{ elige: 'Para que un número sea múltiplo de 10, ¿ser par basta o solo hace falta?', opciones: [
          no('Basta: todo par es de 10', 'Prueba con el 6. ¿Es par? ¿Es múltiplo de 10?'),
          si('Solo hace falta'),
          no('Ni basta ni hace falta', 'Busca un múltiplo de 10 que sea impar. ¿Lo encuentras?'),
        ], bien: 'Mira la diferencia.' }],
        despues: [{ vamos: 5, otra: 'Tener cédula hace falta para votar, pero no basta: además hay que estar inscrito. Hacer falta es una puerta; bastar es entrar.' }],
      },
      6: { pistas: ['Un equilátero tiene sus tres lados iguales.', 'Deja dos lados iguales y haz el tercero distinto.'] },
      7: q('Para hallar el 12 % de 500, alguien saca el 10 % y el 2 % y los suma. ¿Vale ese camino?', [
        no('No, solo vale multiplicar por 0.12', 'Pregúntate si 10 % más 2 % es 12 %. Si cada paso es cierto, ¿por qué no valdría?'),
        si('Sí, si cada paso es cierto'),
        no('No, porque los porcentajes no se suman', 'Porcentajes de la misma cantidad sí se suman: la mitad más la mitad es el todo.'),
      ], 'Mira los pasos.'),
      8: { pistas: ['Cada casilla es el 5 %.', '¿Cuántas veces cabe 5 % en 15 %?'] },
      9: {
        antes: [{ elige: 'Camila: «subió el 20 % y luego bajó el 20 %, así que quedó igual». ¿Qué harías antes de creerle?', opciones: [
          no('Nada: más veinte y menos veinte se anulan', 'Eso pasa si se suman y restan cantidades fijas. ¿Aquí los 20 % salen de la misma base?'),
          si('Probar con un precio, como 100'),
          no('Pedirle otra razón que suene mejor', 'Otra frase bonita tampoco prueba nada. ¿Qué cuenta harías tú?'),
        ], bien: 'Mira qué pasa con 100.' }],
        despues: [{ vamos: 9, otra: 'Si un caminante avanza el 20 % del camino que le falta y luego retrocede el 20 % de lo que lleva, no vuelve al punto de partida: las bases son distintas.' }],
      },
      10: {
        antes: [{ solo: 'cero', di: 'El área de un cuadrado es lado por lado. Si los dos lados crecen, el área crece por los dos lados.' }],
        pistas: ['Calcula el área con lado 3 y con lado 6.', 'Compara las dos áreas: ¿una es el doble de la otra?'],
      },
      11: q('3 camisetas de 20 mil por 50 mil: «ahorras más del 15 %». ¿Sobre qué base se saca el ahorro?', [
        no('Sobre 50 mil, lo que pagas', 'El ahorro se compara con lo que habrías pagado sin oferta. ¿Cuánto era eso?'),
        si('Sobre 60 mil, el precio sin oferta'),
        no('Sobre 20 mil, una camiseta', 'Ahorraste en las tres, no en una. ¿Cuánto costaban las tres juntas?'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Saca 2 entre 5 como decimal.', 'Compara ese decimal con 0.5.'] },
      13: { pistas: ['La frase va de «ser de 9» a «ser de 3».', '¿Luis la usó en esa misma dirección?'] },
      14: q('«Todos los primos son impares.» Tres, cinco, siete y once la cumplen. ¿Qué la tumba?', [
        no('Nada: ya hay muchos casos a favor', 'Mil casos a favor no cierran el asunto. ¿Hay algún primo que no sea impar?'),
        si('Un solo primo que sea par'),
        no('Muchos primos pares', 'Para tumbar un «todos» no hace falta una lista. ¿Cuántos casos en contra bastan?'),
      ], 'Ese caso tiene nombre. Mira.'),
    },
    final: { elige: 'Para cerrar: un aviso dice «si compras 2, el segundo va a mitad de precio: ahorras el 50 %». ¿Es cierto?', opciones: [
      no('Sí: la mitad es el 50 %', 'La mitad es solo del segundo. ¿Sobre qué total se saca el ahorro?'),
      si('No: ahorras el 25 % del total'),
      no('No: no ahorras nada', 'Pagas menos que dos precios completos. ¿Cuánto menos?'),
    ], bien: 'Tu propia cuenta, la base correcta y una razón que lo demuestre: así se valida.' },
  };
})();
