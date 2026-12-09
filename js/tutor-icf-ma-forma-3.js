// Clase con tutor de icf-ma-forma-3 (semejanza: mismo factor, sombras, teorema de Tales, área por k² y volumen por k³).
// Antes de cada explicación va una predicción en la ciudad de las sombras de Luna; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-forma-3'] = {
    saludo: 'Hoy acompañas a Luna, la fotógrafa: con una sombra medirás un poste sin subirte. La clave es la misma forma en otro tamaño. Yo pregunto, tú predices.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Una foto de 2 por 3 se amplía y el ancho pasa a 4. Para que la cara no se deforme, ¿cuánto debe medir el alto?', [
        no('5, sumando 2 también', 'Sumar lo mismo estira más lo corto que lo largo. ¿Por cuánto se multiplicó el ancho?'),
        si('6'),
        no('3, el alto no cambia', 'Si solo crece el ancho, la cara queda aplastada. Mira qué pasa en el dibujo.'),
      ], 'Mira qué es ser semejante.'),
      2: { antes: [{ solo: 'cero', di: 'Pregúntate por cuánto se multiplicó el ancho: de 2 a 5. Ese mismo número multiplica el alto.' }] },
      3: {
        antes: [{ elige: 'Un palo de 5 da una sombra de 2. Al lado, un poste da una sombra de 6. ¿Cuánto mide el poste?', opciones: [
          no('9, sumando los 4 que creció la sombra', 'En semejanza no se suma: algo creció «tantas veces». ¿Cuántas veces cabe 2 en 6?'),
          si('15'),
          no('12', 'Duplicaste la sombra para sacar el poste, pero el palo no es el doble de su sombra.'),
        ], bien: 'Mira por qué funciona.' }],
        despues: [{ vamos: 3, otra: 'Piensa en una fotocopia ampliada: si la nariz quedó tres veces más grande, los ojos y la boca también, porque la máquina amplía todo igual.' }],
      },
      4: { pistas: ['¿Por cuánto se multiplicó el lado de 5 para llegar a 20?'] },
      5: q('Repisas paralelas cortan dos cuerdas. En una, los trozos miden 4 y 6; en la otra, el primero mide 10. ¿Y el segundo?', [
        no('12, sumando lo mismo que en la primera', 'En la primera, el segundo trozo no es «2 más»: es cierto número de veces el primero.'),
        no('6, igual que en la primera', 'Las cuerdas tienen distinto largo; lo que se conserva es la proporción, no la medida.'),
        si('15'),
      ], 'Ese reparto parejo tiene nombre. Mira.'),
      6: { pistas: ['En la primera recta, ¿cuántas veces cabe 3 en 12?', 'El segundo trozo de la otra recta es ese mismo número de veces 5.'] },
      7: {
        antes: [{ elige: 'Un cuadrado duplica su lado. ¿Cuántas baldosas como la de antes caben ahora?', opciones: [
          no('2', 'El cuadrado creció a lo largo y también a lo ancho. Dibuja el doble de lado y cuenta.'),
          si('4'),
          no('8', 'Ese sería un cubo, que crece en tres direcciones. El cuadrado es plano.'),
        ], bien: 'Mira cómo crecen área y volumen.' }],
        despues: [{ vamos: 7, otra: 'Piensa en una pizza del doble de ancho: no alcanza para el doble de personas, sino para cuatro veces más, porque crece en largo y ancho.' }],
      },
      8: { pistas: ['La pintura cubre superficie y el volumen ocupa espacio en tres direcciones.'] },
      9: q('Una paralela a la base corta un triángulo. El lado grande mide 12 y el pequeño, desde la punta, 4. La base grande mide 15. ¿Y la pequeña?', [
        no('7.5, comparando con el trozo de abajo, 8', 'Ese trozo de abajo no es un lado del triángulo pequeño. Compara lados completos desde la punta.'),
        si('5'),
        no('11, restando lo mismo', 'En semejanza no se resta: se multiplica por el factor. ¿Qué parte de 12 es 4?'),
      ], 'Mira la trampa.'),
      10: { antes: [{ solo: 'cero', di: 'El factor sale de comparar el lado del triángulo pequeño, 5, con el lado completo del grande, 20. Nunca con el trozo de abajo.' }] },
      11: q('Dos terrenos con la misma forma; el lado del grande es el triple. El pequeño mide 40 m². ¿Cuánto mide el grande?', [
        no('120 m²', 'Multiplicaste por 3 una sola vez. El área crece a lo largo y a lo ancho.'),
        si('360 m²'),
        no('1 080 m²', 'Ese factor sirve para volúmenes. Un terreno es plano.'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Los litros son volumen: el factor se multiplica tres veces.'] },
      13: { pistas: ['Cada centímetro del plano es medio metro real.'] },
    },
    final: { elige: 'Para cerrar: una maqueta de un edificio está a escala 1 : 10. Si la maqueta usa 2 litros de pintura por fuera, ¿cuánta usaría el edificio real?', opciones: [
      no('20 litros', 'La pintura cubre superficie, y la superficie no crece igual que el largo.'),
      si('200 litros'),
      no('2 000 litros', 'Ese factor sería para llenarlo por dentro. La pintura solo cubre las paredes.'),
    ], bien: 'Mismo factor para los lados, al cuadrado para áreas y al cubo para volúmenes: ya escalas cualquier figura.' },
    nota: 'Se supone que el Sol está tan lejos que sus rayos llegan paralelos: por eso las sombras forman triángulos semejantes.',
  };
})();
