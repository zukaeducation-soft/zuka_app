// Clase con tutor de icf-ma-base-2 (fracciones: repartir, equivalentes, pedazo común, sumar y restar, parte de una parte).
// Antes de cada explicación va una predicción con arepas, cintas, tanques y sueldos; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-base-2'] = {
    saludo: 'Hoy vas a entender las fracciones partiendo cosas de verdad: arepas, cintas, terrenos. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Repartes 12 arepas entre 3 personas, todas con lo mismo. ¿Cuántas le tocan a cada una?', [
        no('9', 'Restar 3 es darle 3 a una sola persona. ¿Y las otras dos?'),
        si('4'),
        no('36', 'Multiplicar haría aparecer más arepas de las que hay. Al repartir, ¿cada una recibe más o menos que el total?'),
      ], 'Mira el reparto.'),
      2: q('Partes una barra en 5 pedazos y tomas 3. Para que eso sea la fracción tres quintos, ¿qué deben cumplir los pedazos?', [
        no('Nada: basta con que sean 5', 'Si un pedazo es enorme y otros diminutos, ¿«tres de cinco» diría cuánto tomaste?'),
        si('Ser del mismo tamaño'),
        no('Ser pequeños', 'El tamaño depende de la barra. Lo que importa es compararlos entre sí.'),
      ], 'Mira los nombres de cada número.'),
      4: q('Una cinta de 20 cm se parte en 5 partes iguales. ¿Cuántos cortes haces?', [
        no('5', 'Prueba con algo más simple: para partir una cinta en 2, ¿cuántos cortes haces?'),
        si('4'),
        no('6', 'Cada corte separa dos partes vecinas. ¿Puede haber más cortes que partes?'),
      ], 'Mira dónde van.'),
      5: { antes: [{ solo: 'cero', di: 'Primero reparte los 18 cm entre las 3 partes. El primer corte va a esa distancia de la punta.' }] },
      6: {
        antes: [{ elige: 'Tienes dos tercios de una barra. Partes cada tercio en dos pedazos. ¿Qué fracción tienes ahora?', opciones: [
          no('Dos sextos', 'Partiste los pedazos, pero también los que tenías se partieron. ¿Cuántos pedazos tomados hay ahora?'),
          si('Cuatro sextos'),
          no('Cuatro tercios', 'Los pedazos ahora son más pequeños: ya no son tercios. ¿En cuántos quedó la barra?'),
        ], bien: 'Lo pintado no cambia. Mira.' }],
        despues: [{ vamos: 6, otra: 'Es como una pizza: media pizza es lo mismo que dos cuartos o cuatro octavos. Cortar más fino no te da más pizza.' }],
      },
      8: q('Quieres simplificar 6/14. ¿Qué haces?', [
        no('Restar 2 arriba y abajo: 4/12', 'Restar cambia el tamaño de lo pintado. Prueba con 2/3 menos 1: ¿1/2 es lo mismo?'),
        si('Dividir arriba y abajo entre 2'),
        no('Dividir solo el de abajo', 'Si solo cambia el de abajo, los pedazos cambian de tamaño pero no los que tomas.'),
      ], 'Mira los dos sentidos.'),
      9: { pistas: ['Cada quinto se parte en dos décimos. ¿Cuántos décimos son tres quintos?'] },
      10: q('¿Qué es más: 3/4 o 2/3?', [
        no('2/3, porque es más cercano a 1', 'Para saber qué tan cerca están de 1, mira cuánto le falta a cada uno: ¿un cuarto o un tercio?'),
        si('3/4'),
        no('Valen igual: a los dos les falta un pedazo', 'Les falta un pedazo, pero no del mismo tamaño. ¿Un tercio y un cuarto miden igual?'),
      ], 'Con pedazos iguales se compara contando.'),
      11: { antes: [{ solo: 'cero', di: 'Medios y tercios no caben juntos. Busca un corte donde los dos queden exactos: cuenta de a 2 y de a 3.' }] },
      12: q('Para comparar 2/5 y 1/3 buscas pedazos comunes. ¿En cuántas partes conviene cortar?', [
        no('En 8, que es 5 + 3', 'Prueba si los quintos caben exactos en 8 partes. ¿Sale un número entero de pedazos?'),
        si('En 15'),
        no('En 2, el que divide a los dos', 'Partir en 2 no sirve para quintos ni para tercios. Buscas un número que esté en las dos tablas.'),
      ], 'Mira las dos listas.'),
      13: { pistas: ['Cuenta de 4 en 4 y de 6 en 6: el primer número que aparece en las dos listas es donde terminan juntas.'] },
      14: {
        antes: [{ elige: 'En sextos, 1/2 son 3/6 y 2/3 son 4/6. ¿Qué haces para encontrar una fracción en medio?', opciones: [
          no('Decir que no hay ninguna', 'Entre dos números siempre se puede meter otro si cortas más fino. ¿Qué pasa si partes cada sexto?'),
          si('Cortar cada sexto en dos y volver a mirar'),
          no('Sumar arriba y abajo: 7/12', 'Esa cuenta da un número, pero no sabes por qué cae en medio. Busca un camino que se vea en la barra.'),
        ], bien: 'Mira en la recta.' }],
        despues: [{ vamos: 14, otra: 'Piensa en una regla: entre 3 cm y 4 cm parece que no hay nada, pero si miras los milímetros aparecen 3.5 cm y muchos más.' }],
      },
      16: q('Un tanque estaba en 5/6 y quedó en 1/4. ¿Cuánto se usó?', [
        no('4/2', 'Restar arriba y abajo por separado no respeta el tamaño de los pedazos. ¿Sextos y cuartos miden igual?'),
        si('7/12'),
        no('1/6', 'Eso pasaría si quedara en 4/6. ¿Un cuarto es lo mismo que cuatro sextos?'),
      ], 'Primero pedazos iguales.'),
      17: { pistas: ['Pasa las dos fracciones a sextos antes de restar.'] },
      18: q('Hay 30 láminas y quieres dos quintos. ¿Cuántas son?', [
        no('15', 'Eso es la mitad. Dos de cinco partes, ¿es lo mismo que la mitad?'),
        si('12'),
        no('6', 'Ese es un solo quinto. ¿Cuántos quintos pides?'),
      ], 'Mira el reparto en grupos.'),
      19: { antes: [{ solo: 'cero', di: 'Un cuarto es repartir en 4 partes iguales. Después tomas cuantas partes diga el número de arriba.' }] },
      20: {
        antes: [{ elige: 'Las flores ocupan 3/5 de un terreno y un tercio de las flores son rosas. ¿Qué parte del terreno son rosas?', opciones: [
          no('Un tercio del terreno', 'El tercio no se saca del terreno sino de las flores. ¿Las flores ocupan todo el terreno?'),
          si('Un quinto del terreno'),
          no('Tres octavos', 'Sumar arriba y abajo no saca una parte de otra. ¿Cuántas casillas de flores son rosas?'),
        ], bien: 'Mira las casillas.' }],
        despues: [{ vamos: 20, otra: 'Piensa en un salón: 3 de cada 5 estudiantes son mujeres y un tercio de ellas juega fútbol. Las futbolistas son una parte de una parte.' }],
      },
      22: q('Tienes 40 mil, gastas un cuarto y luego un tercio de lo que queda. ¿De cuánto se saca ese tercio?', [
        no('De los 40 mil', 'Después del almuerzo ya no tienes 40 mil. ¿Qué dice «de lo que queda»?'),
        si('De los 30 mil que quedaron'),
        no('De los 10 mil del almuerzo', 'Esos 10 mil ya se gastaron. ¿De qué plata estás sacando el segundo gasto?'),
      ], 'Mira la barra que cambia.'),
      24: q('De un sueldo de 900 mil, un tercio va a transporte y un quinto del sueldo a mercado. ¿De cuánto se saca el quinto?', [
        no('De los 600 mil que quedaron', 'Lee bien: dice «del sueldo», no «de lo que queda». ¿Cuál es el sueldo?'),
        si('De los 900 mil'),
        no('De los 300 mil del transporte', 'Ese es otro gasto. El quinto se refiere a una cantidad que se nombra en la frase.'),
      ], 'Leer bien cambia la cuenta.'),
      25: { pistas: ['Las dos fracciones se sacan de los 800 mil.'] },
      26: q('¿Cuánto es 1/5 + 2/5?', [
        no('3/10', 'Sumar los de abajo cambiaría el tamaño del pedazo. ¿Juntar pedazos los vuelve más pequeños?'),
        si('3/5'),
        no('2/25', 'Multiplicar no es juntar. Cuenta los pedazos: uno y dos.'),
      ], 'Ese es el primer error. Hay más.'),
      28: q('Pedro tiene 36 000. Gasta un cuarto en un libro y un tercio de lo que le queda en comida. ¿Cuánto le queda?', [
        no('12 000', 'El tercio no sale de los 36 000. ¿Cuánto le quedaba después del libro?'),
        no('27 000', 'Esa es la plata después del libro. Falta la comida.'),
        si('18 000'),
      ], 'Así lo pregunta el examen.'),
      29: { pistas: ['El tercio se saca de lo que quedó sin maíz.'] },
    },
    final: { elige: 'Para cerrar: una botella de 2 litros está llena hasta 3/4. Te tomas la mitad de lo que hay. ¿Cuánto tomaste?', opciones: [
      no('1 litro', 'Esa es la mitad de la botella entera. Pero no estaba llena: ¿de qué cantidad sacas la mitad?'),
      si('0.75 litros: tres octavos de la botella'),
      no('1.5 litros', 'Eso es lo que había. Falta tomar solo la mitad.'),
    ], bien: 'Pedazos iguales, equivalentes y leer de qué se saca: ya manejas fracciones.' },
    nota: 'En el cierre se usan los litros con punto (0.75) aunque las fracciones con punto son el tema de la próxima lección.',
  };
})();
