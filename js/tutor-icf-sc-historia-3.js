// Clase con tutor de icf-sc-historia-3 (Colombia en el siglo XX: huelgas, la Violencia, Frente Nacional, 1991, víctimas y paz).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-historia-3'] = {
    saludo: 'Hoy recorremos el siglo XX colombiano: de una huelga reprimida a un acuerdo de paz. Yo pregunto primero y tú piensas; después lo vemos juntos.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Unos obreros de una fábrica quieren un mejor salario. ¿Qué crees que es una **huelga**?', [
        no('Que cada obrero renuncie por su cuenta', 'Si cada uno se va solo, el dueño contrata a otro y ya. ¿Qué pesa más: uno que se va o todos que se detienen?'),
        si('Que paren el trabajo todos juntos para exigir algo'),
        no('Que los obreros se tomen la fábrica a la fuerza', 'Eso ya sería otra cosa, con armas o violencia. Piensa en algo más sencillo que pueden hacer con los brazos cruzados.'),
      ], 'Esa y otras palabras del siglo te van a servir. Mira.'),
      2: q('El 9 de abril de 1948 asesinaron a Gaitán y la violencia creció. ¿Crees que ese día **empezó** la violencia entre partidos?', [
        no('Sí, antes de ese día había paz', 'En el siglo XIX ya hubo guerras entre los dos partidos. ¿Una rivalidad así desaparece y vuelve de golpe?'),
        si('No, ya venía de antes y ese día la multiplicó'),
        no('No, empezó mucho después, con las guerrillas', 'Las guerrillas llegaron más tarde. Antes de ellas, ¿quiénes se mataban en el campo?'),
      ], 'Un hecho grande puede agravar algo que ya existía.'),
      4: {
        antes: [{ elige: 'En 1928, en Ciénaga, los trabajadores de las bananeras hicieron huelga. ¿Qué crees que pasó?', opciones: [
          no('La empresa les subió el sueldo de inmediato', 'Este capítulo habla de fechas que el país «todavía recuerda». ¿Se recuerda así un aumento de sueldo?'),
          no('Los huelguistas atacaron al ejército', 'Ellos estaban parados, sin trabajar. Piensa quién tenía las armas ese día.'),
          si('El ejército disparó contra los huelguistas'),
        ], bien: 'Esa es la primera de cinco fechas en el mapa.' }],
        despues: [{ vamos: 4, otra: 'Piensa en estas fechas como las cicatrices de un cuerpo: cada una recuerda una herida y el lugar donde ocurrió, y la última es el intento de cerrarlas.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Ciénaga queda en la costa Caribe, cerca de Santa Marta. Busca el departamento que tiene a Santa Marta como capital.' }] },
      6: q('Entre 1946 y 1958 hubo una ola de muertes en el campo colombiano. ¿Quiénes crees que se enfrentaban?', [
        no('Guerrillas y paramilitares', 'Esos grupos aparecieron después. En esos años, la pelea era por el color político de cada vecino.'),
        si('Liberales y conservadores'),
        no('Colombia y un país vecino', 'No fue una guerra con otro país: los muertos eran vecinos de las mismas veredas.'),
      ], 'A ese tiempo se le llama la Violencia, con mayúscula.'),
      8: q('Para acabar la guerra entre dos partidos, ellos pactaron turnarse el poder. ¿Qué problema crees que trajo eso?', [
        no('Ninguno: todos quedaron contentos', 'Turnarse entre dos sirve a esos dos. ¿Y quién no era de ninguno de los dos?'),
        no('Que los dos partidos siguieron en guerra', 'Lo que buscaban sí lo lograron en buena parte. El problema fue con otros, no entre ellos.'),
        si('Que los demás grupos quedaron por fuera'),
      ], 'Una solución para dos puede ser una puerta cerrada para el resto.'),
      9: { pistas: ['Piensa quiénes podían ganar cargos en esos años.', 'Él no era liberal ni conservador. ¿Tenía puerta de entrada?'] },
      10: { pistas: ['Ubica primero la huelga de 1928 y el 9 de abril de 1948.', 'El pacto de dos partidos vino antes que la Constitución que abrió la puerta a todos.'] },
      11: {
        antes: [{ elige: 'Si los cargos del gobierno se reparten por mitades entre dos partidos durante dieciséis años, ¿qué pasa con un tercer partido?', opciones: [
          no('Gana si saca muchos votos', 'Si el pacto ya decía de quién era cada turno, ¿de qué le servían los votos a un tercero?'),
          si('No puede llegar al gobierno por las urnas'),
          no('Se le da un turno también', 'El pacto era entre liberales y conservadores. Nadie más estaba en el reparto.'),
        ], bien: 'Ahí está el costo. Mira las ventajas y lo que vino después.' }],
        despues: [{ vamos: 11, otra: 'Es como dos hermanos que se turnan el control del televisor para no pelear: dejan de pelear entre ellos, pero los primos nunca lo tocan, y se cansan.' }],
      },
      13: q('A finales de los ochenta, ¿quiénes crees que propusieron cambiar la Constitución?', [
        no('Los dos partidos del Frente Nacional', 'Ellos estaban cómodos con las reglas viejas. ¿Quién tenía más ganas de cambiarlas?'),
        si('Unos estudiantes'),
        no('Un gobierno militar', 'En esos años no gobernaban los militares. Busca a gente joven, sin cargos.'),
      ], 'La idea fue una papeleta de más en las elecciones.'),
      15: q('En el conflicto armado colombiano, ¿quiénes crees que pusieron la mayoría de las víctimas?', [
        no('Los soldados y los guerrilleros', 'Ellos tenían armas y sufrieron, sí. Pero piensa en Bojayá: ¿quiénes estaban en la iglesia?'),
        si('La población civil, que no tenía armas'),
        no('Los políticos de Bogotá', 'Hubo políticos asesinados, pero son pocos frente a todo el país. ¿Quién vivía en las zonas de guerra?'),
      ], 'Y la paz se ha intentado varias veces. Mira.'),
      17: {
        antes: [{ elige: 'En 2016 ganó el No en el plebiscito sobre el acuerdo. ¿Qué es lo primero que conviene mirar antes de decir qué piensa el país?', opciones: [
          no('Solo quién ganó', 'Si votó poca gente, ganar no dice lo que piensa todo el país. ¿Qué dato falta?'),
          si('Cuánta gente votó'),
          no('Qué dijeron los noticieros', 'Los noticieros opinan. El resultado se lee con números: ¿cuál primero?'),
        ], bien: 'Mira cómo se lee ese resultado paso a paso.' }],
        despues: [{ vamos: 17, otra: 'Es como una encuesta en tu colegio a la que solo responden tres de cada diez: lo que ganó es lo que piensan esos tres, no el colegio entero.' }],
      },
      18: { antes: [{ solo: 'cero', di: 'Hay dos datos distintos: cuántos votaron y quién ganó entre los que votaron. «La mayoría de los colombianos» habla del país entero.' }] },
      19: q('La tierra mal repartida y el narcotráfico aparecen en el conflicto. ¿Cuál llegó cuando la guerra ya existía y la alargó?', [
        no('La tierra mal repartida', 'La tierra fue un problema desde el principio. Busca lo que llegó después y trajo dinero.'),
        si('El narcotráfico'),
        no('Los dos al mismo tiempo, desde el inicio', 'Uno estaba en el fondo desde antes; el otro creció en los años setenta y ochenta. No son iguales.'),
      ], 'Originar y alimentar son cosas distintas.'),
      20: { pistas: ['Pregúntate qué existía antes de que empezaran las guerrillas.', 'Busca lo que trajo dinero a los grupos armados cuando ya peleaban.'] },
      21: q('Un testimonio dice: «Nos sacaron de la finca en una noche». ¿Qué palabras pesan más para responder?', [
        no('«En una noche»', 'La hora importa poco. Fíjate en quién decide que se vayan.'),
        si('«Nos sacaron»'),
        no('«La finca»', 'La finca dice de dónde venían, pero no cómo salieron. ¿Salieron por gusto?'),
      ], 'Mira cómo esas palabras tumban las opciones malas.'),
    },
    final: { elige: 'Para cerrar: un amigo dice que el conflicto colombiano empezó con el narcotráfico y que la Constitución de 1991 lo terminó. ¿Qué le respondes?', opciones: [
      no('Tiene razón en las dos cosas', 'Recuerda la tierra, el Frente Nacional y todo lo que pasó después de 1991. ¿Cuadra?'),
      no('Solo se equivoca en lo de 1991', 'Lo del narcotráfico también falla: llegó a alimentar algo que ya existía.'),
      si('Se equivoca en las dos: tuvo varias causas y la guerra siguió después de 1991'),
    ], bien: 'Varias causas, varios actores, víctimas civiles e intentos de paz: así se lee el siglo XX.' },
    nota: 'La historia del siglo XX colombiano tiene muchos más hechos y actores. Aquí van los que más se preguntan; las cifras son aproximadas.',
  };
})();
