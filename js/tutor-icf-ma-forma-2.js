// Clase con tutor de icf-ma-forma-2 (teorema de Pitágoras: cuadrado y raíz, catetos e hipotenusa, sumar o restar, familias
// y triángulos escondidos). Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-forma-2'] = {
    saludo: 'Hoy vas a descubrir por qué dos cuadrados pequeños llenan uno grande. Con eso medirás escaleras, cables y techos sin cinta métrica.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('¿Cuánto es $3^2$?', [
        no('6', 'El 2 pequeño no multiplica por 2: dice que el 3 se multiplica por sí mismo.'),
        si('9'),
        no('32', 'No se pegan los números. El 2 de arriba es una instrucción, no un dígito más.'),
      ], 'Mira por qué se llama «al cuadrado».'),
      3: q('En un triángulo rectángulo, ¿cuál es el lado más largo?', [
        no('Uno de los que forman la esquina recta', 'Pon la esquina recta abajo: el lado que va de punta a punta por encima, ¿no es más largo?'),
        si('El de enfrente del ángulo recto'),
        no('Depende del triángulo', 'En un triángulo con esquina recta, siempre hay un lado que gana. Mira cuál queda enfrente de esa esquina.'),
      ], 'Mira los nombres.'),
      4: { antes: [{ solo: 'cero', di: 'La hipotenusa queda enfrente del cuadradito del ángulo recto, y siempre es la más larga.' }] },
      5: {
        antes: [{ elige: 'Los catetos miden 3 y 4. Sobre cada lado pones un cuadrado de baldosas. ¿Cuántas baldosas tiene el de la hipotenusa?', opciones: [
          no('49, porque $3 + 4 = 7$', 'Sumar los lados y luego elevar no es lo mismo que sumar los cuadrados. Cuenta las baldosas de cada cuadrado pequeño.'),
          si('25'),
          no('12, porque $3 \\cdot 4$', 'Multiplicar los catetos da el área de un rectángulo, no la del cuadrado grande.'),
        ], bien: 'Mira si las baldosas caben.' }],
        despues: [{ vamos: 5, otra: 'Imagina dos tanques de agua cuadrados que vacías en un tercero: si el triángulo tiene esquina recta, el agua de los dos pequeños llena justo el grande.' }],
      },
      6: { pistas: ['Junta las 36 y las 64 casillas.', 'Busca el lado de un cuadrado de 100 casillas.'] },
      7: q('La hipotenusa mide 20 y un cateto, 12. ¿Qué se hace para hallar el otro cateto?', [
        no('Sumar los cuadrados: $400 + 144$', 'Sumar daría un lado más largo que la hipotenusa. ¿Puede un cateto pasar al lado más largo?'),
        si('Restar: $400 - 144$'),
        no('Restar los lados: $20 - 12$', 'Los lados no se restan directo: se trabaja con los cuadrados.'),
      ], 'Mira lo que falta para llenar el grande.'),
      8: { pistas: ['El cable es la hipotenusa: réstale el cuadrado de los 9 m.'] },
      9: q('Si 3, 4 y 5 forman un triángulo rectángulo, ¿qué pasa con 30, 40 y 50?', [
        no('Ya no es rectángulo: los números cambiaron', 'Multiplicar todos los lados por lo mismo es como ampliar una foto: la forma no cambia.'),
        si('También es rectángulo'),
        no('Solo si se suman 10 a cada lado', 'Sumar lo mismo deforma la figura. Lo que conserva la forma es multiplicar.'),
      ], 'Mira las familias.'),
      10: { pistas: ['12 y 9 son múltiplos de 4 y 3.'] },
      11: {
        antes: [{ elige: 'Un techo tiene dos lados de 10 m y base de 12 m. ¿Cómo hallar su altura?', opciones: [
          no('No se puede: no hay ángulo recto', 'No se ve, pero se puede trazar. ¿Qué pasa si bajas una línea derecha desde la punta?'),
          si('Bajar la altura y usar media base'),
          no('Usar Pitágoras con 10, 10 y 12', 'Ese triángulo no tiene esquina recta. Hay que partirlo para que aparezca una.'),
        ], bien: 'Mira dónde se esconde.' }],
        despues: [{ vamos: 11, otra: 'Piensa en una carpa de camping: el palo del centro la parte en dos mitades iguales, y cada mitad es un triángulo con esquina recta en el piso.' }],
      },
      12: { antes: [{ solo: 'cero', di: 'Baja la altura desde la punta: parte la base de 16 en dos mitades de 8. Cada mitad tiene hipotenusa 17.' }] },
      13: q('Una tabla de 25 dm se apoya en un muro con el pie a 7 dm. ¿Puede la altura en el muro ser de 26 dm?', [
        no('Sí, si el muro es alto', 'La tabla misma mide 25. ¿Puede tocar el muro más arriba de lo que mide?'),
        si('No: la tabla es el lado más largo'),
        no('Sí, porque $\\sqrt{674}$ es casi 26', 'La raíz está bien calculada, pero el error está antes. ¿Se debía sumar o restar?'),
      ], 'Mira dónde está el error.'),
      14: { pistas: ['En Pitágoras se suman los cuadrados de los lados, no los lados.'] },
      15: { pistas: ['La parte caída es la hipotenusa; el pedazo en pie, un cateto.'] },
    },
    final: { elige: 'Para cerrar: una escalera de 5 m se apoya en una pared con el pie a 3 m. ¿A qué altura toca la pared?', opciones: [
      no('A unos 5.8 m', 'Eso sale de sumar los cuadrados. Pero la escalera es el lado más largo: nada puede pasarla.'),
      si('A 4 m'),
      no('A 2 m', 'Restaste los lados. Pitágoras trabaja con los cuadrados.'),
    ], bien: 'Busca el ángulo recto, suma para la hipotenusa y resta para un cateto: ya usas Pitágoras.' },
    nota: 'Pitágoras solo vale con un ángulo recto exacto; en la vida real paredes y pisos casi nunca son perfectos.',
  };
})();
