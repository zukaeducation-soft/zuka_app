// Clase con tutor de icf-sc-mundo-3 (descolonización, fronteras heredadas y movimientos sociales).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-mundo-3'] = {
    saludo: 'Hoy vas a ver cómo muchos pueblos dejaron de ser colonias y cómo la gente organizada cambió leyes injustas. Yo pregunto y tú apuestas primero.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Un salón entero se pone de acuerdo, durante semanas, para pedir que cambien una regla injusta. ¿Cómo se llama algo así en grande?', [
        no('Un partido político', 'Un partido busca ganar elecciones para gobernar. Este salón no quiere gobernar: quiere cambiar una regla.'),
        si('Un movimiento social'),
        no('Una revolución armada', 'Nadie tomó armas. Fíjate en lo que hacen: organizarse y pedir juntos.'),
      ], 'Dos ideas para la segunda mitad del siglo XX.'),
      2: q('Después de 1945 casi todas las colonias se volvieron países. ¿Qué crees que pesó más?', [
        no('Que los europeos decidieron regalar la libertad', 'Pocas potencias soltaron sus colonias por gusto. ¿Qué hicieron los pueblos colonizados?'),
        si('Que la gente de las colonias se organizó'),
        no('Que las colonias ya no tenían riquezas', 'Muchas tenían oro, petróleo o algodón. No fue por falta de riqueza.'),
      ], 'Dos causas y dos caminos. Mira.'),
      4: {
        antes: [{ elige: 'Gandhi quería vencer al Imperio británico sin disparar. ¿Qué crees que hizo con la sal, que pagaba impuesto?', opciones: [
          no('Atacó los depósitos de sal del imperio', 'Atacar sería violencia, y ese no era su método. Piensa en una ley que se incumple en paz.'),
          si('Caminó hasta el mar y tomó sal sin pagar'),
          no('Pidió que bajaran el impuesto por carta', 'Pedir por carta no presiona mucho. Su idea era desobedecer en público, con miles de personas.'),
        ], bien: 'Mira el camino de la India paso a paso.' }],
        despues: [{ vamos: 4, otra: 'Es como si todo un barrio dejara de pagar un peaje injusto a la vez y en calma: no hay pelea, pero el dueño del peaje no puede encarcelarlos a todos sin quedar mal.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Fíjate en lo que tienen en común: en ninguna de las dos hubo armas ni golpes, pero las dos le quitaban algo al imperio.' }] },
      6: q('En 1950 casi toda África era colonia. ¿Cuánto crees que tardó en llenarse el mapa de países nuevos?', [
        no('Más de cien años', 'Fue mucho más rápido. Solo en 1960 se independizaron diecisiete países.'),
        si('Unos treinta años'),
        no('Un solo año, todos a la vez', 'Hubo un año muy fuerte, pero Ghana fue en 1957 y las colonias portuguesas en 1975.'),
      ], 'Míralo en el mapa.'),
      7: { antes: [{ solo: 'cero', di: 'Este país está en el norte de África, frente a España y Francia, cruzando el mar Mediterráneo.' }] },
      8: q('Un país se independiza y estrena bandera. ¿Crees que eso borra las fronteras y leyes que dejó la colonia?', [
        no('Sí, con la bandera empieza todo de cero', 'Las fronteras siguieron donde estaban. ¿Quién las había trazado?'),
        si('No, muchas fronteras y leyes heredadas siguieron'),
        no('No, porque el país vuelve a ser colonia', 'Ya es independiente. El problema es lo que heredó, no que vuelva atrás.'),
      ], 'Mira las rayas y las leyes que quedaron.'),
      10: {
        antes: [{ elige: 'Muchas fronteras de África son rayas rectas. ¿Quiénes crees que las trazaron?', opciones: [
          no('Los pueblos africanos, según sus territorios', 'Un pueblo que vive allí sigue ríos, montañas y su propia gente, no reglas rectas. ¿Quién no conocía el terreno?'),
          si('Países europeos, reunidos en una mesa'),
          no('Nadie: son los límites naturales de los desiertos', 'La naturaleza casi nunca hace líneas rectas. Alguien usó una regla.'),
        ], bien: 'Mira dónde y cómo se repartió un continente.' }],
        despues: [{ vamos: 10, otra: 'Imagina que un desconocido divide tu barrio con una regla sobre el mapa: tu casa queda en una ciudad y la de tu abuela, en otra. Así quedaron muchos pueblos.' }],
      },
      12: q('¿En qué crees que se diferencia un movimiento social de un partido político?', [
        no('El movimiento usa armas y el partido no', 'Un movimiento social no usa armas. La diferencia está en lo que busca.'),
        si('El movimiento no busca llegar a gobernar'),
        no('No hay diferencia: son lo mismo', 'Un partido quiere ganar elecciones. Un movimiento, ¿quiere eso?'),
      ], 'Mira sus herramientas.'),
      14: q('En Montgomery, miles de personas negras dejaron de subirse a los buses. ¿Por qué crees que eso presionaba?', [
        no('Porque los buses se dañaban sin uso', 'Un bus vacío no se daña. Piensa en la caja de la empresa al final del día.'),
        si('Porque la empresa perdía su plata'),
        no('Porque así el alcalde los oía mejor', 'Nadie habló con el alcalde al principio. Fue la empresa la que sintió el golpe primero.'),
      ], 'Mira cómo cayó una ley injusta.'),
      16: q('El voto femenino llegó a Colombia en 1954. ¿Crees que ese mismo año ya votaron las mujeres?', [
        no('Sí, apenas salió la ley', 'Una ley no siempre se aplica el mismo día. Hubo que esperar a unas elecciones.'),
        si('No, se usó por primera vez tres años después'),
        no('No, nunca se usó', 'Sí se usó: hoy las mujeres votan. Lo que tardó fue la primera vez.'),
      ], 'La ley llega antes que la práctica.'),
      17: { pistas: ['Separa lo que la ley ordena de lo que la gente ya hace.', 'Busca la frase que dé por hecho algo que la ley sola no prueba.'] },
      18: q('Un país africano se independiza y luego lo gobierna un dictador. ¿Es eso posible?', [
        no('No: al independizarse se vuelve democracia', 'Ser libre de afuera no dice cómo se gobierna adentro. ¿Un país libre no puede tener dictador?'),
        si('Sí: independencia y democracia son cosas distintas'),
        no('No: los dictadores solo existen en colonias', 'Hubo dictadores en países libres en todo el mundo. Separa las dos ideas.'),
      ], 'Ese y otros errores que quitan puntos.'),
      19: { pistas: ['Recuerda el país que se independizó y luego tuvo dictador.', 'Fíjate en la palabra «todos»: ¿qué la desmiente?'] },
      20: q('Argelia se independizó de Francia en 1962 tras una guerra. Una opción dice «todas las independencias fueron por guerra». ¿Qué tiene de malo?', [
        no('Nada: Argelia lo demuestra', 'Un caso no habla por todos. Recuerda a Ghana y a la India.'),
        si('Generaliza: hubo independencias sin guerra'),
        no('Que Argelia se independizó de España', 'La metrópoli de Argelia fue Francia. El problema de la frase está en otra palabra.'),
      ], 'Mira cómo se descartan las que exageran.'),
    },
    final: { elige: 'Para cerrar: un pueblo logra una ley que prohíbe discriminarlo, pero años después la discriminación sigue. ¿Qué te enseña esta lección?', opciones: [
      no('Que la ley no sirvió de nada', 'La ley abre una puerta y da con qué reclamar. ¿Eso es nada?'),
      si('Que la ley llega antes que el cambio en la vida diaria'),
      no('Que mejor debieron hacer un partido', 'Un partido busca gobernar. El reto aquí es otro: que la práctica alcance a la ley.'),
    ], bien: 'Caminos para dejar de ser colonia, gente organizada y leyes que se demoran en cumplirse.' },
    nota: 'Se cuentan pocos casos de descolonización y de movimientos; cada uno tuvo muchos más actores y matices.',
  };
})();
