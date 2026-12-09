// Clase con tutor de icf-cn-particulas-1 (átomos, símbolos, moléculas, fórmulas y cómo contar átomos).
// Antes de cada explicación va una predicción; los errores son los típicos al leer fórmulas (numerito, número grande, Co y CO).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-particulas-1'] = {
    saludo: 'Hoy vas a mirar la materia por dentro: átomos que se juntan en moléculas y fórmulas que dicen cuántos hay. Yo pregunto y tú predices.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Cortas un cuadro de papel de aluminio por la mitad, y otra vez, y otra. ¿Qué son los pedacitos?', [
        no('Ya no son aluminio: se volvieron polvo', 'El polvo de aluminio sigue brillando y sigue siendo metal. ¿Qué cambió, el material o el tamaño?'),
        si('Siguen siendo aluminio, solo más pequeños'),
        no('Se vuelven otra sustancia, como papel', 'Las tijeras no cambian el material, solo lo parten. Fíjate en qué se conserva.'),
      ], 'Mira hasta dónde se puede seguir cortando.'),
      3: q('¿El aire que respiras está hecho de átomos?', [
        no('No: el aire no es nada', 'El aire infla un balón y mueve las hojas. Algo tiene que haber ahí.'),
        si('Sí, como el agua y tu piel'),
        no('Solo cuando está frío', 'La temperatura no decide de qué está hecho algo. Piensa en el aire caliente de un secador.'),
      ], 'Todo está hecho de átomos. Mira sus símbolos.'),
      5: q('En la escritura «Cl», ¿cuántas clases de átomo hay?', [
        no('Dos: C y l', 'La letra pequeña nunca va sola. ¿A quién acompaña?'),
        si('Una sola: cloro'),
        no('Ninguna: es una abreviatura cualquiera', 'Es un símbolo químico de verdad. Lo encuentras en la sal de cocina.'),
      ], 'Hay una regla para leer los símbolos.'),
      6: { antes: [{ solo: 'cero', di: 'Cuenta solo las **mayúsculas**: cada una abre un símbolo. La minúscula que sigue es parte del mismo símbolo.' }] },
      7: q('Dos átomos de hidrógeno se unen. ¿Qué forman?', [
        no('Dos moléculas', 'Van unidos, así que se mueven como una sola pieza. ¿Cuántas piezas hay?'),
        si('Una molécula'),
        no('Un átomo más grande', 'Los dos siguen siendo átomos de hidrógeno, solo que ahora unidos.'),
      ], 'Mira cómo se juntan.'),
      9: q('La fórmula CO₂ trae un 2 pequeño después de la O. ¿De quién es ese 2?', [
        no('Del carbono y del oxígeno', 'El numerito no se reparte. Mira a qué letra está pegado.'),
        si('Solo del oxígeno'),
        no('Del carbono', 'El 2 va justo después de la O. ¿A cuál de las dos le toca?'),
      ], 'El numerito cuenta los átomos del símbolo de antes.'),
      11: q('En SO₂, la S no lleva numerito. ¿Cuántos átomos de azufre hay?', [
        no('Cero', 'Si no hubiera azufre, ¿por qué escribirían la S?'),
        si('Uno'),
        no('Dos, como el oxígeno', 'El 2 está pegado a la O, no a la S. Cada letra tiene su propio número.'),
      ], 'Vamos a armar la molécula.'),
      12: { antes: [{ solo: 'cero', di: 'Lee la fórmula letra por letra: cada símbolo con el número que tiene justo después. Si no hay número, cuenta uno.' }] },
      13: {
        antes: [{ elige: 'El alcohol antiséptico es C₂H₆O. ¿Cuántos átomos tiene una molécula?', opciones: [
          no('8 átomos', 'Sumaste el 2 y el 6. ¿Y la O del final, que no tiene numerito?'),
          si('9 átomos'),
          no('3 átomos', 'Contaste los símbolos, no los átomos. Los numeritos dicen cuántos hay de cada uno.'),
        ], bien: 'Míralo sumando símbolo por símbolo.' }],
        despues: [{ vamos: 13, otra: 'Es como la lista del mercado: «2 panes, 6 huevos, leche». Si no dice cuánta leche, llevas una. Y el total es la suma de todo.' }],
      },
      14: { pistas: ['Anota cuántos átomos hay de cada símbolo; donde no hay número, escribe 1.', 'Luego suma todo lo que anotaste.'] },
      15: q('¿Qué dice el 2 grande en «2 H₂O»?', [
        no('Que hay dos hidrógenos', 'Los dos hidrógenos los cuenta el numerito pequeño. El de adelante dice otra cosa.'),
        si('Que hay dos moléculas de agua'),
        no('Que hay dos oxígenos en una molécula', 'Una molécula de agua tiene un solo oxígeno. El número grande va con toda la fórmula.'),
      ], 'El número grande cuenta moléculas.'),
      17: {
        antes: [{ elige: '¿Cuántos átomos de oxígeno hay en 4 SO₂?', opciones: [
          no('6 oxígenos', 'Sumaste 4 y 2. Pero son cuatro moléculas y cada una trae dos.'),
          no('2 oxígenos', 'Así es en una sola molécula. ¿Cuántas moléculas hay?'),
          si('8 oxígenos'),
        ], bien: 'Mira por qué se multiplica.' }],
        despues: [{ vamos: 17, otra: 'Piensa en 4 cajas de huevos con 2 huevos cada una: no cuentas huevo por huevo, haces 4 por 2.' }],
      },
      18: { pistas: ['Una molécula de NO₂ trae 1 nitrógeno y 2 oxígenos.', 'Repite eso cinco veces: multiplica cada uno por 5.'] },
      19: q('El oxígeno del aire va en parejas, O₂. ¿Qué es cada pareja?', [
        no('Un átomo', 'Un átomo es una sola bolita. Aquí van dos unidas.'),
        si('Una molécula'),
        no('Una mezcla de dos sustancias', 'Los dos átomos son de oxígeno y están unidos. No hay dos sustancias.'),
      ], 'Átomo o molécula: cuenta cuántas bolitas van unidas.'),
      21: q('Alguien dice: «Cl₂ son dos moléculas de cloro». ¿Es cierto?', [
        no('Sí, por el 2', 'El 2 pequeño cuenta átomos dentro de una pieza. ¿Hay número grande adelante?'),
        si('No: es una molécula con dos átomos'),
        no('No: son dos átomos sueltos', 'El 2 va dentro de la fórmula: esos átomos están unidos, no sueltos.'),
      ], 'Hay cuatro preguntas para juzgar una frase. Mira.'),
      22: { antes: [{ solo: 'cero', di: 'Separa tres cosas: el número grande cuenta moléculas, el pequeño cuenta átomos de un símbolo, y dos letras como Co son un solo símbolo.' }] },
      23: q('Tienes 4 átomos de H y 1 de O sueltos. Cada agua gasta 2 H y 1 O. ¿Cuántas moléculas de agua armas?', [
        no('2 moléculas: el hidrógeno alcanza para dos', 'El hidrógeno alcanza, sí. ¿Y el oxígeno, alcanza para la segunda?'),
        si('1 molécula'),
        no('5 moléculas, una por átomo', 'Cada molécula necesita tres átomos juntos, no uno.'),
      ], 'Manda el que se acaba primero.'),
      25: q('El propano es C₃H₈. ¿Cuántos átomos hay en 4 moléculas?', [
        no('11 átomos', 'Eso tiene una sola molécula. ¿Cuántas hay?'),
        no('15 átomos', 'Sumaste 4 a los 11. Cada molécula trae sus 11 átomos completos.'),
        si('44 átomos'),
      ], 'Se hace en dos pasos.'),
      26: { pistas: ['Primero cuenta los átomos de una molécula de C₂H₆.', 'Después repite ese número tres veces.'] },
      27: q('¿Qué diferencia hay entre Co y CO?', [
        no('Ninguna: se escriben casi igual', 'Mira las mayúsculas. ¿Cuántos símbolos abre cada una?'),
        si('Co es un átomo de cobalto; CO une carbono y oxígeno'),
        no('CO es solo la forma en mayúsculas de Co', 'En química las mayúsculas cambian el sentido. Cada una abre un símbolo nuevo.'),
      ], 'Ese es uno de cuatro errores frecuentes.'),
      28: { pistas: ['Para cada cuenta, multiplica el número grande por el pequeño del símbolo que te piden.'] },
      29: q('¿Cuántos átomos hay en total en 2 SO₃?', [
        no('4 átomos', 'Así es en una sola molécula. El 2 de adelante pide otra igual.'),
        no('5 átomos', 'Sumaste el 2 y el 3. Los números no se suman entre sí: cuentan cosas distintas.'),
        si('8 átomos'),
        no('6 átomos', 'Contaste solo los oxígenos. ¿Y el azufre de cada molécula?'),
      ], 'Así lo pregunta el examen.'),
    },
    final: { elige: 'Para cerrar: en 3 NH₃, ¿cuántos átomos de hidrógeno hay?', opciones: [
      no('3', 'Así es en una sola molécula. El 3 grande pide tres moléculas.'),
      no('6', 'Sumaste 3 y 3. Cada molécula trae sus tres hidrógenos completos.'),
      si('9'),
    ], bien: 'Numerito para los átomos, número grande para las moléculas, y se multiplican: ya lees cualquier fórmula.' },
    nota: 'Dibujamos los átomos como bolitas de colores para pensar con ellos. De verdad no tienen color ni bordes duros, y son muchísimo más pequeños.',
  };
})();
