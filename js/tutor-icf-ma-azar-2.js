// Clase con tutor de icf-ma-azar-2 (permutaciones y combinaciones: llenar puestos, factorial, si importa el orden y grupos sin orden).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-azar-2'] = {
    saludo: 'Hoy vas a contar podios, filas y grupos. La pregunta que lo decide todo es una sola: si cambio a dos de lugar, ¿sale otra cosa? Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Entre 5 voluntarios, uno barre y otro trapea, y nadie hace los dos. ¿Cuántos pueden trapear después de escoger quién barre?', [
        no('5', 'Quien barre ya tiene oficio. ¿Puede hacer los dos a la vez?'),
        si('4'),
        no('1', 'Solo se ocupó una persona. Las demás siguen libres.'),
      ], 'Cada puesto gasta una opción.'),
      1: q('Seis finalistas y tres premios distintos. ¿Cuántos pueden ganar la plata después del oro?', [
        no('6', 'Quien ganó el oro no puede ganar también la plata.'),
        si('5'),
        no('3', 'Tres son los premios, no las personas que quedan.'),
      ], 'Mira cómo se llena el podio.'),
      3: q('Tres libros en un estante. ¿De cuántas maneras se pueden ordenar?', [
        no('3', 'Con 3 maneras cada libro solo podría ir en un orden. Prueba: el primero puede ser cualquiera de los tres, ¿y el segundo?'),
        si('6'),
        no('9', 'Eso es 3 por 3, como si un libro pudiera ir en dos puestos. ¿Cuántos quedan para el segundo?'),
      ], 'Esa cadena tiene nombre.'),
      4: { antes: [{ solo: 'cero', di: 'Multiplica bajando: 1, luego por 2, por 3, por 4… y para cuando llegues a 720. Ahí cuentas cuántos números usaste.' }] },
      5: q('7 cuadernos en 7 puestos. ¿Cuántas opciones tiene el último puesto?', [
        no('7', 'A esa altura ya acomodaste 6 cuadernos. ¿Cuántos te quedan en la mano?'),
        no('0', 'Si quedaran cero, el último puesto quedaría vacío. Hay tantos cuadernos como puestos.'),
        si('1'),
      ], 'Se multiplica hasta llegar a 1.'),
      7: q('Mango y mora en un vaso, o mora y mango. ¿Es otro jugo?', [
        no('Sí: el orden cambió', 'Cambió cómo lo nombras, pero ¿el vaso sabe distinto?'),
        si('No: es el mismo vaso'),
        no('Depende de cuál se echó primero', 'Al revolver da igual cuál cayó primero. ¿Cambia lo que tomas?'),
      ], 'A veces el orden importa y a veces no.'),
      8: { pistas: ['Cambia dos de lugar en cada caso.', 'Si el resultado queda igual, el orden no importa.'] },
      9: {
        antes: [{ elige: 'Ana preside y Luis es vocero. Si los cambias, ¿qué pasa?', opciones: [
          no('Nada: son las mismas personas', 'Son las mismas personas, pero ¿hacen lo mismo? Ahora Luis preside.'),
          si('Es otro resultado'),
          no('Se anula la elección', 'No se anula: solo queda otra asignación. ¿Es la misma o distinta?'),
        ], bien: 'Esa es la prueba del cambio.' }],
        despues: [{ vamos: 9, otra: 'Piensa en las placas de un carro: ABC y CBA son placas distintas. Pero si invitas a Ana y a Luis a una fiesta, la lista es la misma escrita al revés.' }],
      },
      10: { pistas: ['Cambia dos de lugar en cada situación.', 'Si alguien notaría la diferencia, el orden importa.'] },
      11: q('Siete corredoras y tres medallas. ¿Cuántos podios distintos hay?', [
        no('21', 'Eso sería 7 por 3. Pero cada medalla no tiene 7 opciones: cada una gasta a una corredora.'),
        si('210'),
        no('18', 'Sumar 7, 6 y 5 no combina las decisiones. Son decisiones seguidas.'),
      ], 'Con orden, cada puesto gasta una opción.'),
      12: { pistas: ['Multiplica bajando desde 8.', 'Para cuando el producto llegue a 336 y cuenta los factores.'] },
      13: {
        antes: [{ elige: 'Nueve poemas, tres premios distintos. ¿Hasta qué número se multiplica bajando?', opciones: [
          no('Hasta 1', 'Bajar hasta 1 llenaría nueve puestos. ¿Cuántos premios hay?'),
          si('Hasta 7: tres números'),
          no('Hasta 3', 'El 3 es la cantidad de premios, no el último factor. Cuenta tres números desde 9.'),
        ], bien: 'Mira la cuenta.' }],
        despues: [{ vamos: 13, otra: 'Es como repartir tres sillas de un bus entre nueve pasajeros: cuando se llenan las tres sillas se acaba la cuenta, aunque haya más gente de pie.' }],
      },
      14: { antes: [{ solo: 'cero', di: 'Hay 4 premios: cuenta cuatro números bajando desde 6. Si el renglón sigue después del cuarto, ahí hay algo de más.' }], pistas: ['¿Cuántos puestos hay que llenar?', 'Compara cuántos factores usó la cuenta con la cantidad de premios.'] },
      15: q('Monitor y secretario se pueden elegir de 132 maneras. ¿Cuántas personas son?', [
        no('66', 'Dividir entre 2 serviría si no hubiera cargos. Aquí son dos cargos distintos.'),
        no('11', 'Con 11 personas: 11 por 10. ¿Da 132?'),
        si('12'),
      ], 'Se prueba con números seguidos.'),
      16: { pistas: ['Busca dos números seguidos que multiplicados den 182.', 'Prueba con números cerca de 13 y 14.'] },
      17: q('Sol, Luz y Mar forman un grupo. ¿De cuántas maneras se puede nombrar ese mismo grupo?', [
        no('3', 'Hay tres formas de escoger quién va primero, pero después aún se ordenan los otros dos.'),
        si('6'),
        no('1', 'El grupo es uno, sí. Pero la pregunta es de cuántas formas se puede nombrar en orden.'),
      ], 'Eso es lo que se repite al contar con orden.'),
      18: { pistas: ['La primera baja de uno en uno: 5 por 4 por 3…', 'Las otras dos son divisiones: reparte en montones iguales.'] },
      19: {
        antes: [{ elige: 'Con 7 personas hay 210 maneras de escoger 3 con orden. Sin orden, ¿cuántos grupos hay?', opciones: [
          no('70', 'Dividiste entre 3. Pero un grupo de 3 se puede ordenar de más de 3 maneras.'),
          si('35'),
          no('210', 'Así cuentas el mismo grupo varias veces. Ana, Beto y Caro es el mismo grupo que Caro, Ana y Beto.'),
        ], bien: 'Sin orden se divide.' }],
        despues: [{ vamos: 19, otra: 'Es como contar parejas de baile en una lista que anotó «Ana con Beto» y también «Beto con Ana»: cada pareja salió dos veces, así que divides entre 2.' }],
      },
      20: { pistas: ['Cada saludo es una pareja sin orden.', 'Prueba con n personas: n por n − 1, entre 2.'] },
      21: q('De 9 poemas se escogen 3 para publicar, sin premios. Con orden salen 504. ¿Entre cuánto se divide?', [
        no('Entre 3', 'Tres son los poemas, pero un grupo de 3 se puede ordenar de más maneras.'),
        si('Entre 6'),
        no('No se divide', 'Sin premios, P, Q y R publicados en otro orden son el mismo grupo.'),
      ], 'Tres pasos. Mira.'),
      22: { pistas: ['¿De cuántas maneras se ordenan A, B y C?', 'Esas son las veces que aparece el mismo grupo.'] },
      23: q('De 8 cuadros se escogen 4 y se cuelgan en orden en una pared. ¿Se divide al final?', [
        no('Sí, entre 24', 'Dividir sirve cuando el orden no importa. Aquí decides qué va en cada lugar.'),
        si('No, el orden importa'),
        no('Sí, entre 4', 'Si dividieras, juntarías paredes distintas. ¿Cambiar dos cuadros de lugar da otra pared?'),
      ], 'Renglón por renglón.'),
      24: { pistas: ['Portada y contraportada son lugares distintos.', 'La foto de la portada ya no puede ir atrás.'] },
      25: {
        antes: [{ elige: 'Cinco amigos en fila, y Ana debe ir primera. ¿Cuántas fotos hay?', opciones: [
          no('120', 'Eso es si cualquiera puede ir primero. El puesto de Ana ya está decidido.'),
          si('24'),
          no('5', 'Ana fija un puesto, pero los otros cuatro todavía se ordenan entre sí.'),
        ], bien: 'Y si dos deben ir juntos, se amarran.' }],
        despues: [{ vamos: 25, otra: 'Amarrar es como poner a dos amigos dentro de un mismo abrigo grande: el abrigo se mueve como una sola pieza, pero adentro pueden cambiar de lado.' }],
      },
      26: { pistas: ['El libro de arte ya tiene puesto: no cuenta.', 'Los demás se ordenan libres: busca qué factorial da 120.'] },
      27: q('De 18 personas se escogen jefe y ayudante. ¿Cuántas maneras hay?', [
        no('35', 'Sumar las opciones no combina las decisiones: cada jefe va con cada posible ayudante.'),
        si('306'),
        no('153', 'Dividiste entre 2, pero jefe y ayudante son cargos distintos. ¿Cambiarlos da lo mismo?'),
      ], 'Ese es uno de los cuatro errores.'),
      28: { pistas: ['Con capitán y suplente, cambiar los nombres da otro resultado.', 'Si cargan juntos, cada pareja salió dos veces.'] },
      29: q('De 8 estudiantes se escogen 2 con los mismos deberes. Camilo dice 56. ¿Tiene razón?', [
        no('Sí: son 8 por 7', 'Esa cuenta cuenta a Ana y Beto aparte de Beto y Ana. ¿Son distintos si tienen los mismos deberes?'),
        si('No: son 28'),
        no('No: son 15', 'Sumar 8 y 7 no cuenta parejas. Dos decisiones seguidas no se suman.'),
      ], 'Mira cómo caen las razones.'),
      30: { pistas: ['Un grupo de 3 se puede ordenar de varias maneras: ¿cuántas?', 'Divide 120 entre ese número.'] },
      32: q('En una mesa de 6 hay 15 saludos. Si se sortea uno para la foto, ¿cuántos casos hay?', [
        no('6, uno por persona', 'Un saludo es entre dos personas. ¿Cuántas parejas distintas hay?'),
        si('15'),
        no('30', 'Así cuentas cada saludo dos veces: Ana saluda a Beto y Beto saluda a Ana es el mismo saludo.'),
      ], 'Contar todos los casos abre la puerta a la probabilidad.'),
    },
    final: { elige: 'Para cerrar: de 10 estudiantes se arma un comité de 3 con presidente, tesorero y secretario. ¿Se divide al final?', opciones: [
      no('Sí, entre 6', 'Dividir junta los órdenes de un mismo grupo. Aquí cada cargo es distinto: cambiar a dos da otro comité.'),
      no('Sí, entre 3', 'Hay tres personas, pero los cargos hacen que cada orden cuente. Prueba cambiando al presidente con el tesorero.'),
      si('No: son 10 por 9 por 8'),
    ], bien: 'Llenar puestos, la prueba del cambio y dividir lo repetido: ya sabes contar con y sin orden.' },
    nota: 'En la lección se cuentan personas y cosas todas distintas. Cuando hay objetos repetidos, como letras iguales, la cuenta cambia un poco.',
  };
})();
