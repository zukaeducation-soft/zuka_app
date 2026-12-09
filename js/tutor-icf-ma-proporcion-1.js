// Clase con tutor de icf-ma-proporcion-1 (razones, mezclas iguales, repartos proporcionales, escalas de mapas y área).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-proporcion-1'] = {
    saludo: 'Hoy vas a entender las razones: cuándo dos mezclas saben igual, cómo se reparte algo en partes y cómo se lee un mapa a escala. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
    pasos: {
      0: q('Hay 12 empanadas para 3 platos, y a cada plato le debe tocar lo mismo. ¿Cuántas van en cada plato?', [
        no('9', 'Eso es restar los platos a las empanadas. Repartir es dar de a una a cada plato hasta acabar.'),
        si('4'),
        no('36', 'Multiplicar haría que hubiera más empanadas que al principio. ¿Repartir aumenta o reparte lo que hay?'),
      ], 'Eso es dividir. Mira.'),
      2: q('Tienes 12 fichas azules y 18 doradas. Si armas grupos iguales lo más pequeños posible, ¿qué lleva cada grupo?', [
        no('1 azul y 1 dorada', 'Así las doradas no alcanzarían a repartirse igual que las azules: sobrarían. ¿Hay más doradas o azules?'),
        si('2 azules y 3 doradas'),
        no('6 azules y 9 doradas', 'Esos grupos sirven, pero todavía se pueden partir otra vez en partes iguales.'),
      ], 'Eso es simplificar. Mira cómo se para.'),
      4: q('Juan tiene 6 canicas y Leo 2. Si comparas dividiendo, ¿qué dices?', [
        no('Juan tiene 4 más', 'Esa es la comparación restando. Dividiendo se pregunta cuántas veces cabe una en otra.'),
        si('Juan tiene 3 veces las de Leo'),
        no('Leo tiene 3 veces las de Juan', 'Leo tiene menos. ¿Quién cabe en quién?'),
      ], 'Esa comparación es una razón.'),
      6: q('¿Cuánto es 4.2 multiplicado por 100?', [
        no('4.200', 'Poner dos ceros después del punto no cambia el valor: 4.200 sigue siendo 4.2. ¿Hacia dónde debe moverse el punto?'),
        si('420'),
        no('42', 'Eso es por 10: el punto se movió un solo lugar. ¿Cuántos ceros tiene 100?'),
      ], 'Cada cero mueve el punto un lugar.'),
      8: q('¿Cuántos centímetros tiene un kilómetro?', [
        no('1 000', 'Esos son los metros de un kilómetro. Y cada metro todavía tiene sus centímetros.'),
        no('100', 'Esos son los centímetros de un metro. Un kilómetro es mucho más largo.'),
        si('100 000'),
      ], 'Ese número lo vas a usar en los mapas.'),
      10: q('Un jugo lleva 2 de jugo por 3 de agua. Si le pones 3 de jugo y 4 de agua, ¿sabe igual?', [
        no('Sí: sumé uno a cada lado', 'Sumar lo mismo no mantiene cuántas veces cabe uno en otro. Prueba con 1 y 2 más 10: ¿11 y 12 se parecen a 1 y 2?'),
        si('No: la razón cambió'),
        no('Sí: hay más de los dos', 'Más cantidad no garantiza el mismo sabor. Lo que importa es la proporción entre ellos.'),
      ], 'La razón se conserva de otra forma. Mira.'),
      11: { antes: [{ solo: 'cero', di: 'El agua pasó de 2 a 8: ¿cuántas veces creció? El jugo tiene que crecer las mismas veces.' }] },
      12: q('El modelo es 6 de amarillo por 8 de azul. ¿Qué tarro da el mismo color?', [
        no('7 : 9', 'Ese es el modelo con 1 más en cada uno. Sumar no conserva la razón.'),
        si('15 : 20'),
        no('8 : 6', 'Son los mismos números, pero al revés: más amarillo que azul. ¿Sale el mismo color?'),
      ], 'Se simplifica y se compara.'),
      13: { pistas: ['Simplifica primero 10 : 4.', 'Simplifica cada opción y compárala, sin cambiar el orden.'] },
      14: {
        antes: [{ elige: 'Se reparten 56 en razón 3 : 5. ¿Entre cuántas partes iguales se divide el 56?', opciones: [
          no('Entre 3', 'El 3 son solo las partes de uno. Al otro también le tocan partes.'),
          no('Entre 5', 'El 5 son las partes del segundo. ¿Y las del primero?'),
          si('Entre 8'),
        ], bien: 'Con eso sale cuánto vale una parte.' }],
        despues: [{ vamos: 14, otra: 'Piensa en una sociedad: uno puso 3 tarros de pintura y otro 5. Al vender, la ganancia se parte en 8 porciones iguales y cada uno se lleva tantas como tarros puso.' }],
      },
      16: q('Masa: 7 de harina por 2 de azúcar, y se necesitan 45 tazas en total. ¿Cuánto vale una parte?', [
        no('45 entre 7', 'Así solo cuentas la harina. Las 45 tazas son harina y azúcar juntas.'),
        si('5 tazas'),
        no('45 entre 2', 'Así solo cuentas el azúcar. ¿Cuántas partes hay en un grupo completo?'),
      ], 'Mira cómo se arma todo.'),
      17: { antes: [{ solo: 'cero', di: 'Primero cuenta las partes de un grupo: agua más jugo. Después reparte los 55 entre esas partes.' }] },
      18: {
        antes: [{ elige: '90 minutos en razón 2 : 3 : 4. Los tramos miden 20, 30 y 40. ¿Dónde va el segundo corte?', opciones: [
          no('En 30', 'El 30 es el largo del segundo tramo, pero ese tramo empieza donde terminó el primero.'),
          si('En 50'),
          no('En 40', 'Ese es el largo del último tramo. El corte se mide desde el comienzo de la barra.'),
        ], bien: 'Los cortes se cuentan desde el comienzo.' }],
        despues: [{ vamos: 18, otra: 'Es como las paradas de un bus: si de la primera a la segunda hay 20 minutos y de ahí a la tercera 30, la tercera queda a 50 minutos de la salida.' }],
      },
      19: { pistas: ['Suma 2 + 3 + 5 y reparte 70 entre esas partes.', 'El primer corte son 2 partes; el segundo, 2 más 3.'] },
      20: q('Tres hermanas ahorran en razón 5 : 2 : 3 y Bea, la del 2, puso 14 mil. ¿Cuánto vale una parte?', [
        no('14 entre 10 mil', 'Dividir entre 10 sirve cuando conoces el total. Los 14 mil son solo lo de Bea.'),
        si('7 mil'),
        no('14 mil', 'Bea no tiene una parte: tiene dos. ¿Cuánto vale cada una?'),
      ], 'Con una parte salen todas.'),
      21: { pistas: ['¿Cuántas veces cabe el 2 de la receta en tus 10 tazas?', 'La leche crece las mismas veces que la harina.'] },
      22: q('Un mapa dice que 1 cm son 30 000 cm de verdad. ¿Cuántos metros son 4 cm del mapa?', [
        no('120 000 metros', 'Ese número está en centímetros, no en metros. ¿Cuántos centímetros tiene un metro?'),
        si('1 200 metros'),
        no('30 004 metros', 'Una escala no se suma: cada centímetro del mapa se convierte en 30 000.'),
      ], 'Del mapa a la realidad se multiplica.'),
      23: { antes: [{ solo: 'cero', di: 'La puerta mide 200 cm de verdad. En escala 1 : 50, el dibujo es 50 veces más pequeño.' }] },
      24: {
        antes: [{ elige: 'Escala 1 : 25 000 y dos pueblos a 8 cm en el mapa. ¿Cuántos kilómetros hay de verdad?', opciones: [
          no('200 km', 'Mira las unidades: 200 000 son centímetros. ¿Cuántos centímetros hay en un kilómetro?'),
          si('2 km'),
          no('20 km', 'Revisa cuántos ceros quitas al pasar de centímetros a kilómetros: son cinco.'),
        ], bien: 'Tres pasos: multiplicar, pasar a metros y pasar a kilómetros.' }],
        despues: [{ vamos: 24, otra: 'Piensa en una foto de tu casa en tamaño pequeño: todo se encoge igual. Para volver al tamaño real, multiplicas; y al final pasas a la unidad que te piden.' }],
      },
      26: q('Una pared pequeña se pinta con 1 tarro. Si la copias con el doble de ancho y el doble de alto, ¿cuántos tarros gastas?', [
        no('2', 'Si solo creciera el ancho, sí. Pero también creció el alto. ¿Cuántas paredes pequeñas caben ahora?'),
        si('4'),
        no('3', 'Dibuja la pared grande y llénala con copias de la pequeña. ¿Cuántas copias entran?'),
      ], 'La pintura cubre el área. Mira.'),
      27: { pistas: ['Prueba un número para el lado y multiplícalo por sí mismo.', 'Busca el número que por sí mismo da 16.'] },
      28: q('Azul y blanco en razón 2 : 3. ¿Qué parte de toda la pintura es azul?', [
        no('2 de 3', 'El 3 es solo el blanco. Toda la pintura es azul más blanco.'),
        si('2 de 5'),
        no('La mitad', 'Para ser la mitad tendría que haber tanto azul como blanco. ¿Hay?'),
      ], 'Parte a parte no es lo mismo que parte del total.'),
      29: { antes: [{ solo: 'cero', di: 'Imagina un grupo pequeño: 3 perros y 1 gato. ¿Cuántas mascotas hay en ese grupo?' }] },
      30: q('Rojo y blanco en razón 4 : 5 para 63 litros. ¿Qué va en el primer renglón?', [
        no('63 entre 4', 'Dividir entre un solo número olvida al blanco. ¿Cuántas partes hay en total?'),
        si('4 + 5 = 9 partes'),
        no('4 por 5', 'Multiplicar los números de la razón no cuenta partes. Las partes se juntan.'),
      ], 'Cada renglón usa el anterior.'),
      31: { pistas: ['Primer renglón: suma 5 y 3.', 'Segundo renglón: reparte 48 entre esa suma.'] },
      32: q('En escala 1 : 200, una pared mide 3 cm en el plano. ¿Cómo se halla su largo real?', [
        no('3 + 200', 'Sumar no respeta la escala: cada centímetro del plano vale 200 de verdad.'),
        si('3 · 200 cm'),
        no('200 ÷ 3', 'Dividir va de la realidad al plano. Aquí vas del plano a la realidad.'),
      ], 'Ese es uno de los cuatro errores.'),
      33: { pistas: ['Cuenta todas las partes: 4 más 5.', 'Reparte 45 entre esa suma y multiplica.'] },
      34: q('Escala 1 : 20 000 y dos parques a 6 cm. ¿Cuánto hay de verdad?', [
        no('12 km', 'Revisa el paso de centímetros a kilómetros: 120 000 cm, ¿cuántos kilómetros son?'),
        si('1.2 km'),
        no('20 006 cm', 'Una escala nunca se suma: es una razón.'),
      ], 'Mira cómo cae cada opción.'),
      35: { pistas: ['Multiplica 4.5 por la escala.', 'El resultado sale en centímetros: pásalo a metros.'] },
    },
    final: { elige: 'Para cerrar: una mezcla de cemento lleva arena y cemento en razón 3 : 1 y se necesitan 20 bultos. ¿Cuántos de cemento?', opciones: [
      no('Unos 6.7', 'Dividiste entre 3, que es solo la arena. ¿Cuántas partes tiene un grupo completo?'),
      no('20', 'Ese es el total de bultos. El cemento es solo una parte.'),
      si('5'),
    ], bien: 'Razones, partes iguales y escalas: ya sabes repartir y leer un mapa.' },
    nota: 'Las escalas reales de mapas tienen bordes y deformaciones por la curvatura de la Tierra. Aquí se tratan como planos.',
  };
})();
