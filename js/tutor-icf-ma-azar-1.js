// Clase con tutor de icf-ma-azar-1 (contar casos: principio de multiplicación, de suma, casillas con reglas, repetidos y «al menos uno»).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-azar-1'] = {
    saludo: 'Hoy vas a contar de cuántas maneras puede pasar algo sin escribirlas todas: cuándo se multiplica, cuándo se suma y cuándo hay que restar. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Puedes escoger una fruta entre 3. ¿De cuántas maneras puede pasar?', [
        no('1, porque escoges una sola', 'Escoges una, sí, pero ¿cuántas frutas distintas podrías haber escogido?'),
        si('3'),
        no('6', 'Para 6 tendrías que escoger dos cosas. Aquí es una sola fruta.'),
      ], 'Cada manera es un caso. Y hay signos para contarlos.'),
      1: q('Hay 3 sabores y 4 toppings, y cada copa lleva uno de cada uno. ¿Cuántas copas distintas hay?', [
        no('7', 'Sumar sería pedir una sola cosa suelta. Aquí cada copa lleva sabor y además topping.'),
        si('12'),
        no('4', 'Cada sabor puede ir con cada topping. ¿Cuántas veces sale cada sabor en la vitrina?'),
      ], 'Mira cómo crece la vitrina.'),
      3: q('3 camisas y 2 gorras. Si pones las camisas en filas y las gorras en columnas, ¿qué es cada casilla?', [
        no('Una camisa', 'Una camisa es toda una fila. Cada casilla cruza una fila con una columna.'),
        si('Una pinta: una camisa con una gorra'),
        no('Una gorra', 'Una gorra es toda una columna. ¿Qué junta la casilla?'),
      ], 'Contar parejas es contar casillas.'),
      5: q('2 camisas y 3 pantalones. ¿Cuántas pintas distintas hay?', [
        no('5', 'Sumar sería ponerte o una camisa o un pantalón. Te pones los dos a la vez.'),
        si('6'),
        no('3', 'Con cada camisa salen 3 pintas. ¿Y con la otra camisa?'),
      ], 'Cada rama se abre en tres.'),
      6: { antes: [{ solo: 'cero', di: 'Cada sopa va con cada jugo. Busca cuántos jugos hacen que 3 sopas den 15 parejas.' }] },
      7: {
        antes: [{ elige: '4 sabores, 2 tamaños y algunas salsas dan 40 helados. ¿Cuántas salsas hay?', opciones: [
          no('34', 'Restar no deshace un «por». Los helados salen de multiplicar las tres decisiones.'),
          no('10', 'Dividiste solo entre los sabores. ¿Y los tamaños?'),
          si('5'),
        ], bien: 'Mira cómo se halla la decisión que falta.' }],
        despues: [{ vamos: 7, otra: 'Piensa en cajas: cada salsa es una caja con las 8 parejas de sabor y tamaño. Si en total hay 40 helados, cuentas cuántas cajas de 8 caben.' }],
      },
      8: { pistas: ['Multiplica colores por sillas.', 'Divide 45 entre ese resultado.'] },
      9: q('4 buses y 6 trenes. Si vas en bus o en tren, ¿cuántas formas de ir hay?', [
        no('24', 'Multiplicar sería ir en bus y además volver en tren. Aquí escoges uno solo para ir.'),
        si('10'),
        no('6', 'Esos son solo los trenes. Los buses también te llevan.'),
      ], 'Una sola cosa suma; dos decisiones multiplican.'),
      11: q('Pides un solo producto: un buñuelo o un café. Hay 4 buñuelos y 3 cafés. ¿Cuántas opciones?', [
        no('12', 'Doce sería si te llevaras un buñuelo y además un café. ¿Con cuántas cosas te quedas?'),
        si('7'),
        no('4', 'Esos son solo los buñuelos. También podrías pedir un café.'),
      ], 'La clave no está en los números.'),
      12: { pistas: ['Pregúntate con cuántas cosas te quedas al final en cada situación.', 'Si al final tienes dos cosas o haces dos planes, se multiplica.'] },
      13: {
        antes: [{ elige: 'De la casa al parque hay 3 calles y del parque al estadio 5. ¿Cuántos caminos pasan por el parque?', opciones: [
          no('8', 'Sumar sería escoger una sola calle de todas. Pero haces los dos tramos.'),
          si('15'),
          no('5', 'Esos son los del segundo tramo. Cada una de las 3 primeras calles se combina con ellos.'),
        ], bien: 'Y si hay caminos directos, se suman aparte.' }],
        despues: [{ vamos: 13, otra: 'Piensa en un viaje con escala: cada vuelo de ida a la escala se junta con cada vuelo de la escala al destino. Los vuelos directos son otra lista aparte.' }],
      },
      14: { pistas: ['Los 2 directos se suman aparte: quítalos de 14.', 'Lo que queda debe ser 4 por las calles del segundo tramo.'] },
      15: q('Dos letras distintas entre R, S, T, U y V. Si en la primera casilla ya pusiste R, ¿cuántas opciones quedan en la segunda?', [
        no('5', '«Distintas» prohíbe repetir. ¿Puedes volver a usar la R?'),
        si('4'),
        no('3', 'Solo usaste una letra. Quita una, no dos.'),
      ], 'Mira toda la clave.'),
      16: { antes: [{ solo: 'cero', di: 'Prueba un número de letras, por ejemplo 6: la primera casilla tiene 6, la segunda una menos y el número tiene 4.' }], pistas: ['Divide 120 entre los 4 números.', 'Busca dos números seguidos que multiplicados den lo que quedó.'] },
      17: {
        antes: [{ elige: 'Cada luz está prendida o apagada. Con 3 luces, ¿de cuántas maneras puede quedar el grupo?', opciones: [
          no('6', 'Eso es 2 más 2 más 2, o 2 por 3. Pero cada luz nueva combina con todo lo de antes.'),
          si('8'),
          no('3', 'Tres son las luces, no las maneras. Con una sola luz ya hay 2 maneras.'),
        ], bien: 'Cada luz nueva duplica.' }],
        despues: [{ vamos: 17, otra: 'Es como un chisme: cada persona que lo sabe se lo cuenta a otra y los que saben se duplican. Con cada luz pasa lo mismo con las maneras.' }],
      },
      18: { pistas: ['Pon una luz más: ¿las maneras suben en 2 o se duplican?', 'Multiplica doses hasta llegar a 128 y cuenta cuántos usaste.'] },
      19: q('Un candado de 3 ruedas del 1 al 8, y la última solo acepta pares. ¿Qué cambia?', [
        no('Todas las ruedas pierden opciones', 'La regla es solo para la última. ¿Las otras dos ruedas saben de esa regla?'),
        si('Solo la última rueda pierde opciones'),
        no('Nada, la regla no importa', 'Si la última solo acepta pares, no puede tener los 8 números. Algo sí cambia.'),
      ], 'Primero la casilla con regla, después se multiplica.'),
      20: { pistas: ['Si llegan hasta n, la primera rueda tiene n opciones.', 'La segunda solo tiene los impares: prueba números hasta que dé 45.'] },
      21: {
        antes: [{ elige: '16 van a nadar, 12 a correr y 4 hacen las dos cosas. ¿Cuántas personas hacen alguna?', opciones: [
          no('28', 'Sumar cuenta a los 4 del centro dos veces: una en cada grupo.'),
          si('24'),
          no('32', 'Sumar los 4 otra vez los cuenta tres veces. Ellos ya estaban en los dos grupos.'),
        ], bien: 'Lo que está en los dos se cuenta una vez.' }],
        despues: [{ vamos: 21, otra: 'Si 16 compañeros te siguen en una red y 12 en otra, y 4 te siguen en las dos, esas 4 personas no son 8: son las mismas 4.' }],
      },
      22: { pistas: ['Suma los que cantan y los que bailan.', 'Lo que sobra sobre 14 es el cruce, contado dos veces.'] },
      23: q('Dos preguntas de sí o no. ¿Qué es lo contrario de «al menos un sí»?', [
        no('Exactamente un sí', 'Con un sí ya se cumple «al menos uno». Lo contrario no puede tener ninguno.'),
        si('Ningún sí'),
        no('Dos síes', 'Dos síes también cumplen «al menos uno». Busca lo que no lo cumple.'),
      ], 'Juntos completan todos los casos.'),
      24: { pistas: ['Escribe las 8 formas: SSS, SSN…', 'Solo una forma no tiene ninguna S.'] },
      25: {
        antes: [{ elige: 'Claves de 3 dígitos del 0 al 9. Para contar las que tienen al menos un 7, ¿qué es más fácil?', opciones: [
          no('Contar las de un 7, dos 7 y tres 7', 'Se puede, pero hay muchos puestos posibles y es fácil enredarse. ¿Hay un camino más corto?'),
          si('Contar todas y quitar las que no tienen ningún 7'),
          no('Multiplicar 1 por 10 por 10', 'Así fijas el 7 en el primer puesto y olvidas las claves con el 7 en otro lugar.'),
        ], bien: 'Mira la cuenta.' }],
        despues: [{ vamos: 25, otra: 'Es como contar cuántos de tu curso tienen al menos un hermano: es más fácil contar a los hijos únicos y restarlos de todo el curso.' }],
      },
      26: { pistas: ['Con n letras hay n por n placas, y sin ninguna A hay una letra menos en cada puesto.', 'Prueba números hasta que la resta dé 11.'] },
      27: q('Con las cifras 1, 2, 3 y 4, ¿cuántos números de dos cifras distintas hay?', [
        no('16', 'Así contaste el 11, el 22, el 33 y el 44. Las cifras deben ser distintas.'),
        si('12'),
        no('8', 'Sumar 4 y 4 no arma parejas. Cada cifra de adelante va con varias de atrás.'),
      ], 'Ese es uno de cuatro errores. Mira los demás.'),
      28: { antes: [{ solo: 'cero', di: 'Dibuja dos círculos que se cruzan. Pon primero los 9 del cruce y después reparte el resto de cada grupo.' }] },
      29: q('3 sopas, 5 platos y 2 postres. Un almuerzo lleva uno de cada uno. ¿Cuántos almuerzos hay?', [
        no('10', 'Sumar contaría escoger una sola cosa del menú. El almuerzo lleva tres.'),
        no('15', 'Te faltó el postre: cada sopa con plato puede ir con cualquiera de los 2 postres.'),
        si('30'),
      ], 'Mira cómo cae cada opción.'),
      30: { pistas: ['¿Ana camina y además toma el bus, o escoge uno de los dos?', 'Si es una sola elección, los caminos se juntan.'] },
      32: q('Con 7 letras distintas llenas dos puestos sin repetir. ¿Cuántas opciones tiene el segundo?', [
        no('7', 'La letra del primer puesto ya se usó. ¿Puede repetirse?'),
        si('6'),
        no('5', 'Solo llenaste un puesto antes. Se gasta una opción, no dos.'),
      ], 'Esa idea es la puerta a lo que sigue.'),
    },
    final: { elige: 'Para cerrar: un menú tiene 4 jugos y 3 postres. Pides un jugo y un postre, pero uno de los postres no se vende con el jugo de mora. ¿Cuántos pedidos hay?', opciones: [
      no('12', 'Ese es el total sin la regla. Una pareja está prohibida.'),
      no('7', 'Sumar sería pedir una sola cosa. Aquí pides dos.'),
      si('11'),
    ], bien: 'Multiplicar elecciones, sumar caminos aparte y restar lo que no sirve: ya cuentas sin escribir la lista.' },
    nota: 'Todas las cuentas suponen que cada opción es distinta y se puede escoger. En problemas con reglas raras, a veces toca hacer la lista.',
  };
})();
