// Clase con tutor de icf-ma-dispersion-3 (diagrama de dispersión, correlación y por qué no es causa).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-dispersion-3'] = {
    saludo: 'Hoy vas a mirar dos medidas a la vez: horas de estudio y puntaje, paraguas y choques. Vas a saber si van juntas, qué tan fuerte, y por qué eso no prueba una causa.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Ana estudió 2 horas y sacó 40 puntos. En un plano con horas abajo y puntaje arriba, ¿dónde va su punto?', [
        no('En (40, 2)', 'El primer número va en el eje de abajo. ¿Qué pusimos abajo: horas o puntaje?'),
        si('En (2, 40)'),
        no('En 42, sumando', 'Sumar horas con puntos mezcla cosas distintas. Cada dato va en su propio eje.'),
      ], 'Mira cómo aparece la nube.'),
      1: q('Una recta que baja de izquierda a derecha, ¿qué pendiente tiene?', [
        no('Positiva', 'Positiva es cuando al avanzar a la derecha se sube. ¿Esta sube?'),
        si('Negativa'),
        no('Cero', 'Pendiente cero es una recta plana, sin subir ni bajar. Esta sí cambia.'),
      ], 'Ahora piensa en una nube con esa forma.'),
      3: q('En una nube, los puntos bajan de izquierda a derecha. ¿Qué tipo de relación hay?', [
        no('Positiva', 'Positiva sería que al crecer una, crece la otra. Aquí, al crecer una, ¿qué hace la otra?'),
        no('Ninguna', 'Si no hubiera relación, la nube no tendría rumbo. Esta sí lo tiene.'),
        si('Negativa'),
      ], 'Mira la línea de tendencia.'),
      4: { pistas: ['r negativo: más minutos jugados, menos energía.', 'Para acercarte a −1, la nube debe pegarse a una recta que baja.'] },
      5: {
        antes: [{ elige: '¿Cuál relación es más fuerte: r = −0.9 o r = 0.5?', opciones: [
          no('r = 0.5, porque es positivo', 'El signo dice hacia dónde va la nube, no qué tan apretada está. Mira la distancia a los extremos.'),
          si('r = −0.9'),
          no('Ninguna: los signos no se pueden comparar', 'Sí se puede: la fuerza es qué tan cerca está de 1 o de −1, sin importar el lado.'),
        ], bien: 'Mira nubes de distinta fuerza.' }],
        despues: [{ vamos: 5, otra: 'Piensa en una fila de hormigas: si van en línea perfecta, la relación es fuerte; si caminan desordenadas pero en el mismo sentido, es débil.' }],
      },
      6: { pistas: ['r = 1 pide todos los puntos sobre la recta y subiendo.', 'Sigue apretando la nube hasta que no quede ningún punto suelto.'] },
      7: {
        antes: [{ elige: 'Los días con más paraguas en la calle hay más choques. ¿Los paraguas causan choques?', opciones: [
          no('Sí: los datos lo muestran', 'Los datos muestran que van juntos. ¿Un paraguas puede chocar un carro?'),
          si('No: la lluvia aumenta las dos cosas'),
          no('Sí: los paraguas tapan la vista', 'Puede sonar posible, pero ¿qué otra cosa hay esos días que también aumenta los choques?'),
        ], bien: 'Mira cómo se descubre.' }],
        despues: [{ vamos: 7, otra: 'Es como notar que quien lleva bufanda tose más: la bufanda no da tos, el frío trae las dos.' }],
      },
      8: { antes: [{ solo: 'cero', di: 'Cuando dos cosas suben juntas, busca una **tercera** que las empuje a las dos.' }] },
      9: q('En una nube que sube aparece un punto raro: mucho estudio y poco puntaje. ¿Qué le pasa a la correlación?', [
        no('Se vuelve negativa', 'Un solo punto no voltea toda la nube. Los demás siguen subiendo.'),
        si('Se debilita, pero sigue positiva'),
        no('No cambia nada', 'Ese punto queda lejos de la tendencia. ¿La nube sigue igual de apretada?'),
      ], 'Mira la otra trampa.'),
      10: { pistas: ['Estira la recta mes a mes y mira qué tiempo predice.', 'Un tiempo de 0 segundos es imposible: ¿por qué la recta lo predice?'] },
      11: q('En 30 ciudades, con más bibliotecas hay menos delitos (r = −0.7). ¿Qué puedes asegurar?', [
        no('Que construir bibliotecas baja los delitos', 'Eso es una causa, y para afirmarla haría falta un experimento. ¿Qué dicen solo los datos?'),
        no('Que no hay relación, porque r es negativo', 'Negativo no es «nada»: dice que una baja cuando la otra sube.'),
        si('Que suelen ir en sentidos opuestos'),
      ], 'Ahora revisa las opciones.'),
      12: { pistas: ['r = 0.6 es positivo y moderado.', 'Descarta las que dicen «siempre», «causa» o «ninguna relación».'] },
      13: { pistas: ['Para x = 10, reemplaza en 2x + 15.', 'Para y = 25, resta 15 y parte entre 2.'] },
      14: q('Ocho puntos sin ninguna dirección. ¿Cómo queda r?', [
        no('Cerca de 1', 'Cerca de 1 sería una nube apretada que sube. Aquí no hay rumbo.'),
        si('Cerca de cero'),
        no('Cerca de −1', 'Cerca de −1 sería una nube apretada que baja. ¿Estos puntos bajan?'),
      ], 'Mira qué queda entonces.'),
    },
    final: { elige: 'Para cerrar: en un colegio, quienes duermen más horas sacan mejores notas (r = 0.4). ¿Qué conclusión es válida?', opciones: [
      no('Dormir más sube las notas de cualquiera', 'Eso es una causa para todos. Los datos solo dicen cómo suelen ir juntas.'),
      no('No hay relación: 0.4 está lejos de 1', 'Lejos de 1 no es cero. ¿Hacia dónde va la nube?'),
      si('Suelen ir juntas, con una relación positiva moderada'),
    ], bien: 'Sentido, fuerza y nunca causa sin experimento: ya lees cualquier nube de puntos.' },
  };
})();
