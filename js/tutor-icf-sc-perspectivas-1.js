// Clase con tutor de icf-sc-perspectivas-1 (conflicto, actores, posición e interés, el actor ausente).
// Antes de cada explicación va una predicción con casos del barrio (un lote, una discoteca, una mina, una vereda).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-perspectivas-1'] = {
    saludo: 'Hoy vas a aprender a mirar un conflicto como lo mira un buen mediador: quién está, qué pide, para qué lo pide y quién falta. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En el barrio hay un lote vacío. Unos lo quieren como parque y otros como parqueadero. Nadie ha peleado todavía. ¿Ya hay un conflicto?', [
        no('No: un conflicto es cuando hay pelea', 'Los golpes son solo una forma de mostrarlo. ¿Caben el parque y el parqueadero a la vez en el mismo lote?'),
        si('Sí: lo que quieren unos no cabe con lo que quieren otros'),
        no('No: solo cuando la alcaldía se mete', 'La alcaldía puede decidir, pero el choque ya existe antes. ¿Qué pasa si los dos grupos insisten?'),
      ], 'Mira cómo se arma la tabla de un conflicto.'),
      2: q('Unos vecinos gritan: «¡Que cierren la discoteca!». ¿Qué es lo que de verdad buscan?', [
        no('Que el dueño pierda su negocio', 'Eso sería ir contra alguien. Pregúntales para qué la quieren cerrada: ¿qué les quita el ruido de noche?'),
        si('Poder dormir tranquilos'),
        no('Que abran otra discoteca más lejos', 'Eso es otra petición, no la razón de fondo. ¿Qué necesitan ellos cada noche?'),
      ], 'Lo que se pide y para qué se pide son dos cosas distintas.'),
      4: {
        antes: [{ elige: 'Una mina quiere entrar a un pueblo. ¿Cuántos lados crees que tiene ese conflicto?', opciones: [
          no('Dos: la mina y el pueblo', 'El pueblo no es una sola voz. ¿El agricultor y el transportador ganan o pierden lo mismo con la mina?'),
          si('Varios, y algunos ni siquiera están en la mesa'),
          no('Uno: la alcaldía decide y ya', 'Quien decide también es un actor, con su propio interés. ¿Y los que ganan o pierden no cuentan?'),
        ], bien: 'Mira cuántos aparecen.' }],
        despues: [{ vamos: 4, otra: 'Piensa en el paseo del curso: quien organiza, quien paga, el conductor del bus y el profe que da permiso. Todos cuentan, aunque solo dos discutan en voz alta.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Pregúntate de cada actor qué hace en el mercado: ¿compra, vende u ordena el paso de los carros? Lo que hace te dice lo que quiere.' }] },
      6: q('Una bióloga y un hotelero se oponen a talar un bosque. ¿Piensan igual?', [
        no('Sí: están del mismo lado', 'Estar del mismo lado no dice por qué. ¿Qué gana cada uno si el bosque se queda en pie?'),
        si('No: coinciden, pero por razones distintas'),
        no('No: uno de los dos finge', 'Nadie tiene que fingir para coincidir. Pregúntale a cada uno para qué quiere el bosque.'),
      ], 'Y dentro de un mismo grupo también hay diferencias. Mira.'),
      8: {
        antes: [{ elige: 'Una minera quiere sacar material cerca del río donde pescan. La alcaldía organiza la reunión. ¿La alcaldía es neutral?', opciones: [
          no('Sí: solo organiza la reunión', 'Organizar no le quita intereses. ¿Recibe algo la alcaldía si la mina empieza a trabajar?'),
          si('No del todo: también puede ganar con la mina'),
          no('No: está del lado de los pescadores', 'Mira qué le entra a la alcaldía si la mina trabaja. ¿Eso la acerca a quienes necesitan el río limpio?'),
        ], bien: 'Llenemos la tabla con los cuatro actores.' }],
        despues: [{ vamos: 8, otra: 'Es como un árbitro que también apostó al partido: dice ser neutral, pero algo gana con un resultado. Y siempre mira quién se quedó sin silla en la mesa.' }],
      },
      9: {
        antes: [{ solo: 'cero', di: 'Para hallar al ausente, haz la lista de todos a quienes les cambia la vida con la decisión y luego tacha a los que estaban en la reunión.' }],
        pistas: ['Piensa en un día normal con la jornada nueva: ¿a quién le toca reorganizarse además de profesores y directivos?', 'Busca a quien no trabaja en el colegio pero vive cada día las horas del colegio.'],
      },
      10: q('Quieren convertir una vereda cafetera en zona de turismo de aventura. ¿Qué actor tendría más razones para oponerse?', [
        no('Las agencias de turismo', 'Pregúntate qué ganan ellas con el cambio. ¿Alguien se opone a lo que le trae clientes?'),
        no('Todos los habitantes, sin excepción', '«Todos» borra diferencias: dentro de una vereda hay quien gana y quien pierde con el turismo.'),
        si('Quienes cultivan café allí'),
      ], 'Fíjate cómo se descartan las otras opciones.'),
      11: { pistas: ['Arma la tabla: ¿quién pierde con la norma y quién gana con ella?', 'El choque está entre quien se gana la vida en el andén y quien solo quiere pasar por él.'] },
    },
    final: { elige: 'Para cerrar: en un conjunto quieren prohibir las mascotas en las zonas comunes. Una señora dice: «Mi perro es mi única compañía». ¿Qué ayuda más a buscar una salida?', opciones: [
      no('Ver quién grita más en la asamblea', 'El volumen no dice quién gana o pierde. ¿Qué pide cada uno y para qué?'),
      si('Separar lo que pide cada uno de para qué lo pide, y ver a quién falta oír'),
      no('Votar ya, sin hablar', 'Votar sin entender deja intereses por fuera. ¿Qué necesita la señora en el fondo?'),
    ], bien: 'Actor, qué quiere y por qué: con esa tabla ves el conflicto entero.' },
    nota: 'Los casos son inventados y cortos. En la vida real un conflicto tiene más actores y matices de los que caben en una tabla de tres columnas.',
  };
})();
