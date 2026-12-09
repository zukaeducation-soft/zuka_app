// Clase con tutor de icf-lc-estructura-2 (conectores y relaciones: sumar, oponer, limitar, causa y resultado, pronombres,
// signos y alcance). Antes de cada explicación, el estudiante predice qué relación arma una palabra.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-estructura-2'] = {
    saludo: 'Hoy vas a ver cómo unas palabras pequeñas, los conectores, deciden qué tienen que ver dos ideas. Yo pregunto y tú pruebas en la hoja.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('«No compré pan ___ había arepas». ¿Qué palabra deja la segunda idea como la razón de la primera?', [
        no('«y»', '«Y» pone una idea al lado de la otra, como en una lista. ¿Dice por qué no compraste pan?'),
        si('«porque»'),
        no('«pero»', '«Pero» anuncia un choque. ¿Chocan no comprar pan y tener arepas, o una explica la otra?'),
      ], 'La palabra que junta dos ideas se llama conector. Mira.'),
      2: q('«Hizo sol ___ fuimos a la playa». Si cambias el conector, ¿qué cambia?', [
        no('Nada: los hechos son los mismos', 'Los hechos sí, pero compara «y fuimos» con «pero no fuimos». ¿Te cuentan lo mismo?'),
        si('La relación entre las dos ideas'),
        no('El tema de la oración', 'El sol y la playa siguen ahí con cualquier conector. Lo que se mueve es otra cosa.'),
      ], 'El conector es como una bisagra. Mira tres.'),
      1: { antes: [{ solo: 'cero', di: 'Tapa el conector con el dedo y pregúntate: ¿la segunda idea se **suma**, **choca**, **explica** la primera o **resulta** de ella?' }] },
      4: q('«La película es larga. Ahora bien, no aburre». ¿Qué hace «ahora bien»?', [
        no('Niega que sea larga', 'Fíjate: el texto no retira lo de «larga». ¿Sigue siendo larga al final?'),
        si('Lo acepta y le pone un tope'),
        no('Da la causa de que sea larga', 'Una causa diría por qué es larga. ¿Explica eso «no aburre»?'),
      ], 'Unos conectores chocan; otros solo ponen un tope.'),
      6: {
        antes: [{ elige: '«La ruta nueva es rápida. Ahora bien, pasa poco». Después de eso, ¿la ruta sigue siendo rápida?', opciones: [
          no('No: «ahora bien» borra lo anterior', 'Piensa en «la sopa está rica; ahora bien, un poco salada». ¿Dejó de estar rica?'),
          si('Sí, pero con un límite'),
          no('Ya no se sabe', 'El texto no se contradice: dijo dos cosas que pueden ser ciertas juntas.'),
        ], bien: 'Chocar no siempre es borrar. Mira.' }],
        despues: [{ vamos: 6, otra: 'Es como un semáforo en amarillo: no dice «para», dice «sigue, pero con cuidado». «Ahora bien» deja pasar la idea con una advertencia.' }],
      },
      8: q('«Llegó tarde, ya que perdió el bus». ¿Qué viene después de «ya que»?', [
        no('El resultado de llegar tarde', 'Pregúntate qué pasó primero: ¿perder el bus o llegar tarde?'),
        si('La causa'),
        no('Una idea que se opone', 'Perder el bus y llegar tarde no chocan: van en la misma dirección.'),
      ], 'Hay conectores de causa y conectores de resultado.'),
      10: {
        antes: [{ elige: '«Llevé paraguas; ___, llegué empapado». Antes de elegir el conector, ¿qué conviene decir?', opciones: [
          no('Cuál conector suena más elegante', 'Sonar bonito no dice si encaja. ¿Qué pasa entre llevar paraguas y mojarse?'),
          si('Qué relación hay: aquí las ideas chocan'),
          no('Cuál conector es más corto', 'El largo no importa. Un conector corto puede decir lo contrario de lo que necesitas.'),
        ], bien: 'Primero la relación y luego la ficha.' }],
        despues: [{ vamos: 10, otra: 'Como en la ferretería: primero dices «necesito algo para apretar un tornillo» y después escoges el destornillador. No al revés.' }],
      },
      11: { pistas: ['Tapa el hueco y di qué pasa entre las dos partes.', 'Una parte resulta de la otra, otra da una razón y otra choca con el sueño.'] },
      12: q('«El parque es bonito. ___, es seguro». ¿Qué conector agrega otra idea del mismo lado?', [
        no('«Por ejemplo»', '«Por ejemplo» trae un caso concreto de lo dicho. ¿Ser seguro es un caso de ser bonito?'),
        no('«Es decir»', '«Es decir» repite con otras palabras. ¿Seguro significa lo mismo que bonito?'),
        si('«Además»'),
      ], 'Hay conectores que suman, muestran o resumen.'),
      14: q('«Asimismo» y «además», ¿son de la misma familia?', [
        no('No: «asimismo» opone', 'Prueba: «El barrio es limpio; asimismo, es tranquilo». ¿Chocan las dos cosas?'),
        si('Sí: los dos suman'),
        no('No: «asimismo» trae una causa', 'Pregunta si la segunda idea explica la primera. ¿Ser tranquilo explica ser limpio?'),
      ], 'Mira las tres familias con más palabras.'),
      16: q('Se fue la luz, la nevera no enfrió, la leche se dañó. ¿Cuál va primero en la cadena?', [
        no('La leche se dañó', 'Pregúntale a la leche: ¿por qué te dañaste? Si hay un porqué, algo pasó antes.'),
        no('La nevera no enfrió', 'Pregúntale a la nevera por qué no enfrió. ¿Hay algo en la lista que lo explique?'),
        si('Se fue la luz'),
      ], 'Cada hecho empuja al siguiente. Mira.'),
      18: {
        antes: [{ elige: '«El pescador arregla las redes y las cuelga». ¿Qué cuelga?', opciones: [
          no('Al pescador', '«Las» es femenino y plural. ¿«El pescador» es así?'),
          si('Las redes'),
          no('No se puede saber', 'Sí se puede: busca un nombre femenino y plural antes de «las».'),
        ], bien: 'Las palabras cortas apuntan a algo dicho antes.' }],
        despues: [{ vamos: 18, otra: 'Es como cuando alguien dice «pásamela» en la mesa: miras qué cosa femenina está cerca y tiene sentido pasar. Con «lo», «la», «les» haces lo mismo.' }],
      },
      19: { antes: [{ solo: 'cero', di: 'Primero mira si «lo» es masculino o femenino, y si es uno o varios. Después prueba poner el nombre en su lugar.' }] },
      20: q('Texto: «El pueblo creció porque llegó la carretera». ¿Cuál opción cambia la relación?', [
        no('«La carretera hizo crecer el pueblo»', 'Ahí la carretera sigue siendo la que provoca. Mira quién causa a quién.'),
        si('«Llegó la carretera porque el pueblo creció»'),
        no('«Llegó la carretera; por eso, el pueblo creció»', '«Por eso» trae el resultado, y el resultado sigue siendo que creció. ¿Se volteó algo?'),
      ], 'Las mismas palabras pueden esconder otra flecha.'),
      21: { pistas: ['Busca en cada opción qué pone como causa.', 'Solo una deja el precio como lo que provocó la caída.'] },
      22: q('«Necesito tres cosas: arroz, huevos y sal». ¿Qué hacen los dos puntos?', [
        no('Cierran la oración', 'Después de los dos puntos todavía viene algo. ¿Quién cierra de verdad?'),
        si('Anuncian lo que viene'),
        no('Separan dos ideas opuestas', '¿Chocan «tres cosas» y la lista? La lista cumple lo que se prometió.'),
      ], 'Los signos también relacionan ideas.'),
      24: q('«El salón hoy sirve para danza y reuniones. Antes prestaba bicicletas, pero se suspendió». Hoy sirve para todo, EXCEPTO…', [
        no('Danza', 'Esa aparece y el texto la da como algo de hoy.'),
        no('Reuniones', 'Esa también sigue activa. Busca la que el texto da por terminada.'),
        si('Prestar bicicletas'),
      ], 'Que la palabra aparezca no basta.'),
      26: q('El texto dice «la feria cambia de lugar cada año». ¿Cuál frase dice lo mismo?', [
        no('La feria nunca cambia de lugar', 'Eso dice lo contrario. Compara «cada año» con «nunca».'),
        si('Cada año la feria se hace en otro sitio'),
        no('La feria cambia de lugar cada día', 'Ahí el tiempo se encoge mucho. ¿Cada año o cada día?'),
      ], 'El alcance es hasta dónde llega lo dicho.'),
      28: {
        antes: [{ elige: '«Perdió el bus; ___, llegó tarde». ¿Cuál completa bien?', opciones: [
          no('«por el contrario»', 'Se parece a la buena, pero mira: ¿llegar tarde es lo contrario de perder el bus?'),
          si('«por lo tanto»'),
          no('«es decir»', '«Es decir» repetiría lo mismo con otras palabras. ¿Perder el bus es lo mismo que llegar tarde?'),
        ], bien: 'Mira los tres tropiezos más comunes.' }],
        despues: [{ vamos: 28, otra: 'Es como confundir dos llaves que se parecen: entran, pero no abren. Un conector parecido no sirve si arma otra relación.' }],
      },
      29: { pistas: ['En cada oración, di qué provocó qué.', 'Una dice que abrir ventanas calienta; otra usa un conector que solo repite.'] },
      30: q('«Bajó los precios. ___, vendió menos». ¿Qué relación hay entre las dos ideas?', [
        no('Resultado: bajar precios hizo vender menos', 'Lo esperado al bajar precios es vender más. ¿Pasó lo esperado?'),
        si('Choque: pasó lo contrario de lo esperado'),
        no('Ejemplo: vender menos es un caso de bajar precios', 'Un caso muestra lo dicho. Aquí la segunda idea sorprende, no ilustra.'),
      ], 'Así se resuelve en el examen.'),
      32: { antes: [{ solo: 'cero', di: 'Antes de mirar las fichas, piensa qué se esperaba de una buena cosecha y compáralo con lo que pasó.' }] },
    },
    final: { elige: 'Para cerrar: «Estudió toda la semana. ___, el examen le salió mal». ¿Qué conector va?', opciones: [
      no('«Por eso»', 'Eso diría que estudiar hizo que le fuera mal. ¿Tiene lógica?'),
      si('«Sin embargo»'),
      no('«Además»', '«Además» suma algo del mismo lado. ¿Estudiar y que salga mal van para el mismo lado?'),
      no('«Es decir»', 'Aquí no se repite nada con otras palabras: son dos hechos distintos.'),
    ], bien: 'Primero la relación, luego el conector: así se leen los textos por dentro.' },
    nota: 'Las familias de conectores son una guía: algunos, como «como» o «mientras», cambian de familia según la oración.',
  };
})();
