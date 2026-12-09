// Clase con tutor de icf-ma-ecuaciones-2 (expresiones algebraicas: piezas, términos semejantes, producto como rectángulo,
// factor común y reemplazar con negativos). Las preguntas usan las piezas del taller de don Efra.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-ecuaciones-2'] = {
    saludo: 'Hoy las letras se vuelven piezas que se pueden contar, juntar y armar como rectángulos. Yo te pregunto y tú lo ves en la figura.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Un cuadrado de lámina mide x de lado. ¿Cómo se escribe su área?', [
        no('$2x$', 'Eso sería sumar dos lados, como medir un borde. El área es lado por lado, no lado más lado.'),
        si('$x^2$'),
        no('$x$', 'Una barra de x por 1 ya vale x. ¿El cuadrado grande ocupa lo mismo que una barra delgada?'),
      ], 'Mira cómo se nombran las piezas.'),
      1: q('Don Efra tiene dos cuadrados, tres barras y un cuadrito, todos revueltos en la mesa. Si los ordena, ¿cambia la expresión?', [
        no('Sí, el orden cambia el valor', 'Cuando cuentas monedas revueltas o en fila, ¿tienes más plata en un caso que en otro?'),
        si('No, solo importa cuántas hay de cada clase'),
        no('Sí, hay que ponerlas siempre de mayor a menor', 'Ordenar ayuda a leer, pero ¿cambia cuánto suman las piezas?'),
      ], 'Mira el montón revuelto.'),
      3: q('Tienes $3x^2 + 5x + 7 - 3x - 3$. ¿Qué puedes juntar?', [
        no('El $3x^2$ con el $-3x$', 'Los dos tienen un 3, pero uno es un cuadrado grande y el otro una barra. ¿Son la misma pieza?'),
        si('Las equis con las equis y los números con los números'),
        no('Todo en un solo término', 'Un cuadrado, una barra y un cuadrito no forman una sola pieza. ¿Qué se puede sumar con qué?'),
      ], 'Lo semejante se junta. Mira.'),
      4: { antes: [{ solo: 'cero', di: 'Un menos delante de un término lo quita. Si tienes 9 barras y quitas 6, ¿cuántas quedan?' }] },
      5: {
        antes: [{ elige: '$(x + 5)(x + 2)$ es un rectángulo de lados $x + 5$ y $x + 2$. ¿En cuántos pedazos se parte?', opciones: [
          no('Dos: $x \\cdot x$ y $5 \\cdot 2$', 'Cada lado tiene dos tramos. Si cortas una hoja en dos a lo largo y en dos a lo ancho, ¿cuántos trozos salen?'),
          si('Cuatro pedazos'),
          no('Tres pedazos', 'Cuenta otra vez los cruces: cada tramo de un lado se cruza con cada tramo del otro.'),
        ], bien: 'Mira cómo se juntan las franjas.' }],
        despues: [{ vamos: 5, otra: 'Piensa en una baldosa que agrandas 5 cm por un lado y 2 por el otro: aparecen dos franjas nuevas y una esquinita.' }],
      },
      6: {
        antes: [{ solo: 'cero', di: 'Las dos franjas juntas dan el término del medio y la esquina da el número suelto.' }],
        pistas: ['Busca dos números que sumen 11.', 'De esos, ¿cuáles multiplicados dan 24?'],
      },
      7: q('En $10x + 15$, ¿qué número divide exacto a los dos términos?', [
        no('10', 'Diez entra en 10x, pero 15 entre 10 no da exacto. ¿Hay uno más pequeño que entre en los dos?'),
        no('15', 'Quince es más grande que 10: no puede dividir exacto a 10x.'),
        si('5'),
      ], 'Ese es el alto que comparten. Mira.'),
      8: { pistas: ['Busca un número que divida a 14 y también a 35.', 'Con 7 filas, ¿cuánto queda en cada fila?'] },
      9: {
        antes: [{ elige: '¿Cuánto vale $3x^2$ si $x = -2$?', opciones: [
          no('$-12$', 'Ese sale si el menos se queda afuera del cuadrado. ¿Qué pasa al multiplicar un negativo por sí mismo?'),
          no('36', 'Eso pasaría si el 3 también se elevara. ¿El cuadrado está sobre el 3 o solo sobre la x?'),
          si('12'),
        ], bien: 'El paréntesis decide. Mira.' }],
        despues: [{ vamos: 9, otra: 'El paréntesis es como una bolsa: lo que está adentro se eleva junto. Lo que queda afuera, como el 3, espera su turno.' }],
      },
      10: { antes: [{ solo: 'cero', di: 'Primero el cuadrado, después el por 2. Un negativo al cuadrado siempre queda positivo.' }] },
      11: q('Un rectángulo mide x de ancho y $2x + 4$ de largo. ¿Qué es el perímetro?', [
        no('Ancho por largo', 'Multiplicar los lados mide lo que cubre por dentro. El perímetro es el borde: ¿se recorre o se rellena?'),
        no('Un ancho más un largo', 'Eso es solo media vuelta. ¿Cuántos lados tiene un rectángulo?'),
        si('Dos anchos más dos largos'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Escribe primero el largo con la letra.', 'Área: ¿se suman o se multiplican los lados?'] },
      13: { pistas: ['$5a + 5b$ tiene un número común: sácalo.', 'Lo que queda dentro del paréntesis ya lo conoces.'] },
      14: q('Una máquina cobra 2 mil fijos y 3 mil por hora: $3x + 2$. Si dibujas cada pareja hora y cobro como punto, ¿qué ves?', [
        no('Puntos regados sin orden', 'Cada hora suma lo mismo. Si siempre subes igual, ¿los puntos saltan de cualquier forma?'),
        si('Puntos en fila, sobre una recta'),
        no('Una curva que sube cada vez más rápido', 'Eso pasaría si cada hora costara más que la anterior. Aquí cada hora suma lo mismo.'),
      ], 'Ahí empieza la función lineal.'),
    },
    final: { elige: 'Para cerrar: un jardín mide x de ancho y $x + 3$ de largo. ¿Qué expresión da su área?', opciones: [
      no('$4x + 6$', 'Ese es el borde: dos anchos y dos largos. El área es lo que cubre el pasto.'),
      si('$x^2 + 3x$'),
      no('$2x + 3$', 'Sumaste un ancho y un largo. El área multiplica los lados: piensa en el rectángulo con sus pedazos.'),
    ], bien: 'Piezas que se cuentan, rectángulos y paréntesis: ya lees expresiones.' },
    nota: 'Las piezas solo sirven para valores positivos: con números negativos el área de lámina ya no tiene sentido y se usa la regla del signo.',
  };
})();
