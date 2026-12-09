// Clase con tutor de icf-ma-azar-4 (probabilidad en tablas de doble entrada, «entre quiénes», sin devolver, árboles,
// independencia y «al menos uno»). Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-azar-4'] = {
    saludo: 'Hoy vas a leer probabilidades en tablas y a sacar dos cosas seguidas sin enredarte. La pregunta clave será siempre: ¿entre quiénes se escoge?',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('¿Cuánto es la mitad de $\\tfrac34$?', [
        no('$\\tfrac32$', 'La mitad tiene que ser más pequeña que lo que tenías. ¿$\\tfrac32$ es menos que $\\tfrac34$?'),
        si('$\\tfrac38$'),
        no('$\\tfrac14$', 'Partir en dos no es quitar una parte de cuatro. Imagina pintar solo la fila de arriba de lo pintado.'),
      ], 'Mira cómo se multiplica una parte de una parte.'),
      1: q('De 40 estudiantes, 15 son de la tarde y 10 de ellos usan bus. Si escoges entre los de la tarde, ¿probabilidad de bus?', [
        no('$\\tfrac{10}{40}$', 'Ya no escoges entre los 40: los de la mañana quedaron fuera. ¿Cuántos hay en tu grupo?'),
        si('$\\tfrac{10}{15}$'),
        no('$\\tfrac{15}{40}$', 'Esa es la probabilidad de ser de la tarde. Te preguntan otra cosa: usar bus.'),
      ], 'El total de abajo cambia según la pregunta. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Para multiplicar: arriba con arriba y abajo con abajo. Para restar de 1, piensa el 1 como tantas partes como diga el número de abajo.' }] },
      3: q('En una tabla con totales, ¿dónde está el número de todos los estudiantes?', [
        no('En la primera casilla de arriba', 'Esa casilla cruza dos cosas a la vez: una fila y una columna. Busca la que junta todo.'),
        no('Hay que sumar todas las casillas a mano', 'Se puede, pero la tabla ya te lo regala. ¿Qué suman las filas y columnas de los bordes?'),
        si('En la esquina de abajo a la derecha'),
      ], 'Mira cómo se lee.'),
      5: {
        antes: [{ elige: 'Grupo de 20: 10 mujeres y 6 con gafas; 4 mujeres usan gafas. Entre las mujeres, ¿probabilidad de gafas?', opciones: [
          no('$\\tfrac{4}{20}$', 'Escoges solo entre mujeres. ¿Los hombres siguen en el total de abajo?'),
          no('$\\tfrac46$', 'Ese 6 son los de gafas. Aquí el grupo del que escoges son las mujeres.'),
          si('$\\tfrac{4}{10}$'),
        ], bien: 'El mismo 4 cambia de valor según el total. Mira.' }],
        despues: [{ vamos: 5, otra: 'Es como un concurso: no es lo mismo ganar entre 10 que entre 20. El grupo con el que compites va abajo.' }],
      },
      6: { pistas: ['Los 18 del día no cuentan: abajo van solo los de la noche.', 'Un cuarto de los 12 de la noche, ¿cuántos son?'] },
      7: q('Hay 28 niñas y 20 niños; 12 niñas usan gorra. Se escoge **entre todos**. ¿Probabilidad de niña sin gorra?', [
        no('$\\tfrac{16}{28}$', 'Así escoges solo entre niñas. La frase dice «entre todos»: ¿cuántas personas hay?'),
        si('$\\tfrac{16}{48}$, o sea $\\tfrac13$'),
        no('$\\tfrac{12}{48}$', 'Esas 12 son las niñas que sí usan gorra. ¿Cuántas quedan sin ella?'),
      ], 'Mira cómo se arma cada cuenta.'),
      8: { pistas: ['Abajo van las 40 personas. ¿Cuántos ciclistas hacen falta para $\\tfrac{3}{10}$?', 'Si en total deben ir 12 en bici y 5 son mujeres, ¿cuántos hombres faltan?'] },
      9: q('Bolsa con 3 naranjas de 5. Sacas una naranja y **no** la devuelves. ¿Probabilidad de naranja la segunda vez?', [
        no('$\\tfrac35$, igual que antes', 'La que sacaste ya no está en la bolsa. ¿Cambió algo adentro?'),
        no('$\\tfrac25$', 'Ya quitaste una naranja de arriba, bien. ¿Y el total de bolas sigue siendo 5?'),
        si('$\\tfrac24$'),
      ], 'Cambian los dos números. Mira.'),
      10: { antes: [{ solo: 'cero', di: 'Tras sacar una roja quedan 3 rojas. Busca cuántas bolas debe haber en total para que 3 sea un tercio; las blancas son el resto.' }] },
      11: {
        antes: [{ elige: 'Bolsa con 6 azules y 3 doradas. Sale azul y no se devuelve. ¿Probabilidad de dorada en la segunda?', opciones: [
          no('$\\tfrac39$', 'La azul que salió ya no está. ¿Cuántas bolas quedan?'),
          si('$\\tfrac38$'),
          no('$\\tfrac28$', 'Salió una azul, no una dorada. ¿Cuántas doradas siguen adentro?'),
        ], bien: 'Mira el árbol completo.' }],
        despues: [{ vamos: 11, otra: 'Piensa en una fila de concierto: cada persona que entra deja la fila con una menos, y lo que pasa después depende de quién ya entró.' }],
      },
      12: { pistas: ['Multiplica a lo largo de la rama: la primera dorada y luego la segunda, con una bola menos.', 'Prueba con 7 azules: ¿cuántas bolas hay y qué da la rama?'] },
      13: q('Bolsa con 3 doradas de 8. Sacas dos **devolviendo** la primera. ¿Probabilidad de dos doradas?', [
        no('$\\tfrac68$', 'Sumar haría que dos doradas fuera más fácil que una. ¿Es más fácil lograr dos cosas que una?'),
        si('$\\tfrac{9}{64}$'),
        no('$\\tfrac{3}{28}$', 'Esa cuenta sería sin devolver. Aquí la dorada regresa a la bolsa.'),
      ], 'Y mira qué cambia si no se devuelve.'),
      14: { pistas: ['Con devolución la caja está igual en el segundo turno; sin devolución falta una roja.', 'Sin devolver, la blanca de la segunda vez es 4 de 6: multiplícala por la primera.'] },
      15: q('Eliges dos monitores de un curso de 30, uno tras otro. ¿El primero cambia las opciones del segundo?', [
        no('No, cada elección es nueva', 'El primero ya fue escogido: ¿puede volver a salir de monitor?'),
        si('Sí: para el segundo queda uno menos'),
        no('Solo si son amigos', 'No es cuestión de amistad. Fíjate en cuántos quedan para escoger.'),
      ], 'Eso es depender. Mira otros casos.'),
      16: { pistas: ['Pregúntate en cada caso: lo que salió, ¿vuelve a estar disponible?'] },
      17: q('Uno acierta con $\\tfrac12$ y otro, por su lado, con $\\tfrac14$. ¿Probabilidad de que acierte alguno?', [
        no('$\\tfrac34$: se suman', 'Al sumar, las veces que aciertan los dos se cuentan doble. ¿Cuándo no acierta ninguno?'),
        si('$\\tfrac58$'),
        no('$\\tfrac18$: se multiplican', 'Multiplicar los aciertos da que acierten los dos. Te preguntan por «alguno», que es más fácil.'),
      ], 'El truco es mirar lo contrario. Mira.'),
      18: { pistas: ['Primero piensa: ¿con qué probabilidad deben fallar los dos?', 'Fallan los dos con $\\tfrac16$. ¿Por cuánto hay que multiplicar $\\tfrac12$ para llegar ahí?'] },
      19: {
        antes: [{ elige: 'Ana encesta con $\\tfrac14$ y Beto con $\\tfrac25$. ¿Qué conviene calcular primero para saber si alguno encesta?', opciones: [
          no('Sumar $\\tfrac14$ y $\\tfrac25$', 'Esa suma cuenta doble las veces que encestan ambos. ¿Qué es lo único que no es «alguno encesta»?'),
          si('Que fallen los dos'),
          no('Que encesten los dos', 'Eso es solo un caso de «alguno». Faltarían los casos en que encesta uno solo.'),
        ], bien: 'Mira la rejilla.' }],
        despues: [{ vamos: 19, otra: 'Es como preguntar si alguien del salón trajo paraguas: más fácil contar cuándo nadie trajo y restar eso del todo.' }],
      },
      20: { antes: [{ solo: 'cero', di: 'Cosas que no se afectan entre sí se multiplican. Busca qué fracción, por $\\tfrac25$, da $\\tfrac{6}{25}$.' }] },
      21: q('Club de 30: juegan ajedrez 6 mujeres y 4 hombres. Escoges **entre quienes no juegan**. ¿Cuál es el total de abajo?', [
        no('30, todo el club', 'La frase deja por fuera a los que juegan. ¿Cuántos quedan?'),
        no('10', 'Ese número son los que sí juegan. Te piden el grupo contrario.'),
        si('20'),
      ], 'Mira los tres renglones.'),
      22: { pistas: ['Escoges solo entre varones: las niñas no entran ni arriba ni abajo.'] },
      23: q('Tabla de 40: con gafas hay 15 y de ellos 9 son niñas. ¿Cuántos niños usan gafas?', [
        no('9', 'Ese número ya son las niñas. ¿Qué falta para completar a los 15?'),
        si('6'),
        no('24', 'Sumar te aleja: los niños con gafas son parte de los 15, no más que ellos.'),
      ], 'Así se llenan los huecos. Mira.'),
      24: { pistas: ['Las 18 son de ropa y tarjeta; abajo va el total de la fila de ropa.', '¿18 son tres cuartos de qué número?'] },
      25: q('Lanzas una moneda y un dado. ¿Probabilidad de cara y un 6?', [
        no('$\\tfrac46$', 'Esa suma da más que solo la cara. ¿Puede ser más fácil lograr dos cosas que una de ellas?'),
        si('$\\tfrac{1}{12}$'),
        no('$\\tfrac18$', 'El dado tiene 6 caras, no 4. Multiplica los totales con cuidado.'),
      ], 'Ese es uno de los cuatro errores. Mira los otros.'),
      26: { pistas: ['La primera es azul sobre el total; la segunda, dorada sobre una bola menos.', 'Prueba con 4 azules: ¿cuánto vale cada rama?'] },
      27: q('De 80 personas, 30 viven en el campo y 12 de ellas tienen moto. Escoges a alguien **del campo**. ¿Probabilidad de moto?', [
        no('$\\tfrac{12}{80}$', 'La frase «del campo» saca a los de la ciudad. ¿Siguen siendo 80?'),
        si('$\\tfrac{12}{30}$'),
        no('$\\tfrac{30}{80}$', 'Esa es la probabilidad de vivir en el campo. Te preguntan por la moto.'),
      ], 'Mira cómo se descartan las demás.'),
      28: { pistas: ['Multiplica la primera de mora por la segunda, con un jugo menos y una mora menos.'] },
      30: q('Alguien dice: «usar bus en la tarde es $\\tfrac{10}{40}$». ¿Qué opinas?', [
        no('Está bien: son 40 estudiantes', 'Se escogía entre los de la tarde. ¿Los de la mañana deberían estar abajo?'),
        si('Está mal: dividió entre todos y no entre los de la tarde'),
        no('Está mal: debía ser $\\tfrac{40}{10}$', 'Una probabilidad nunca pasa de 1. El problema está en el total que usó.'),
      ], 'Saber por qué está mal es lo que sigue.'),
    },
    final: { elige: 'Para cerrar: en un colegio, 50 de 200 estudiantes juegan fútbol; de ellos, 20 son de once. Escoges a uno de los futbolistas. ¿Probabilidad de que sea de once?', opciones: [
      no('$\\tfrac{20}{200}$', 'Escoges entre los futbolistas, no entre todos. ¿Quiénes van abajo?'),
      si('$\\tfrac{20}{50}$, o sea $\\tfrac25$'),
      no('$\\tfrac{50}{200}$', 'Esa es la parte del colegio que juega fútbol. Te preguntan otra cosa.'),
    ], bien: 'Entre quiénes, qué queda y qué se multiplica: ya lees cualquier tabla.' },
    nota: 'Se supone que cada persona o bola tiene la misma oportunidad de salir y que «por su lado» quiere decir que una cosa no afecta a la otra.',
  };
})();
