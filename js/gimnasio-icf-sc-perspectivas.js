// Gimnasio de Sociales del Preicfes, mundo «Perspectivas e Intereses», con los juegos sc- (spec 2026-12-06-sociales-mapas).
// Cada reto conserva el id, el nivel y las lecciones del viejo (js/gimnasio-icf-3.js) y lo reemplaza.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  const CANCHA = [
    { nombre: 'Equipo femenino', rol: 'entrena a las seis para un torneo', persona: { ropa: 't', pelo: 'largo', piel: 1 } },
    { nombre: 'Escuela de fútbol infantil', rol: 'cobra una cuota y paga a su entrenador', persona: { ropa: 'c', pelo: 'corto' } },
    { nombre: 'Junta de acción comunal', rol: 'administra la cancha del barrio', persona: { ropa: 'a', pelo: 'canas', gafas: true } },
    { nombre: 'Vecinos del frente', rol: 'viven junto a la malla', persona: { ropa: 'l', pelo: 'corto', piel: 2 } },
  ];
  reto('actor-1', ['icf-sc-perspectivas-1'], 2, 'La cancha de las seis', 'Posición, interés y actor',
    'Tres grupos quieren la misma cancha a las seis de la tarde. Reconoce a cada actor, lo que de verdad necesita y cómo se encendió el conflicto.', [
      ['Quién dice qué', 'Cada actor habla desde lo que gana o pierde: ese es su interés.', 'sc-actores', 'Pon cada frase en boca del actor que la diría.',
        { modo: 'intereses', lugar: 'parque', actores: CANCHA,
          frases: [{ t: 'Si no entrenamos a las seis, llegamos al torneo sin práctica.', de: 0 }, { t: 'Si perdemos el horario, los papás dejan de pagar la cuota.', de: 1 },
            { t: 'Necesitamos que la cancha se use sin peleas y que alguien la cuide.', de: 2 }, { t: 'Los balonazos contra la malla no nos dejan descansar.', de: 3 }] },
        'Cada grupo pide la cancha por una razón distinta: el torneo, la cuota, el orden y el descanso. Conocer el interés abre más salidas que repetir la posición.',
        ['Lee el rol de cada actor antes de leer las frases.', 'Quien cobra una cuota piensa en los papás; quien vive junto a la malla, en el ruido.'], 'El interés es el para qué de cada posición.'],
      ['Mismo grupo, distinta postura', 'Un grupo no piensa en bloque: una cifra lo muestra.', 'sc-grafica', 'La junta hizo una encuesta. Pon cada afirmación en su bandeja.',
        { tipo: 'barras', titulo: 'Quieren que el equipo femenino entrene a las seis (%)', unidad: '%', etiquetas: ['Jugadoras', 'Padres de la escuela', 'Vecinos', 'Junta'],
          series: [{ nombre: 'Sí', valores: [95, 30, 50, 60] }], fuente: 'encuesta de práctica',
          afirmaciones: [{ t: 'Los vecinos están divididos sobre el horario.', v: 'apoya' }, { t: 'Todos los padres de la escuela rechazan ese horario.', v: 'contradice' },
            { t: 'La junta prefiere al equipo femenino porque gana torneos.', v: 'nodice' }] },
        'La mitad de los vecinos dice sí y la otra no; un 30 % de los padres también lo acepta. Las razones no están en la gráfica.',
        ['Un 50 % significa que el grupo está partido.', 'Un 30 % no es «nadie»; y ninguna barra dice por qué.'], 'Dentro de un grupo hay posturas distintas.'],
      ['Cómo estalló', 'Separa lo que causó la pelea de lo que pasó al mismo tiempo.', 'sc-causa', 'Un sábado hubo empujones en la cancha. Pon cada ficha en su rama. Sobra una.',
        { modo: 'ramas', hecho: 'Empujones en la cancha el sábado a las seis', causas: ['Los dos equipos creían tener la cancha reservada', 'La junta anotó las reservas en hojas sueltas que se perdieron'],
          consecuencias: ['La junta cierra la cancha una semana', 'Se crea un tablero público de turnos'], trampas: ['Ese sábado jugaba la selección en la televisión'] },
        'La doble reserva y las hojas perdidas explican la pelea; el cierre y el tablero son sus consecuencias. El partido de la selección solo coincidió.',
        ['Pregúntate qué hizo que dos equipos llegaran a la misma hora.', 'Lo que pasó por la televisión no hizo que nadie se empujara.'], 'Coincidir en el tiempo no es causar.'],
    ],
    'Cada actor quiere la cancha por un interés distinto, los grupos no piensan en bloque y la pelea nació de una doble reserva.', 'Primero los actores y sus intereses; después las cifras y las causas.');

  reto('actor-2', ['icf-sc-perspectivas-2', 'icf-sc-perspectivas-3'], 3, 'Turnos y prejuicios', 'Hecho contra etiqueta',
    'En la misma cancha llega un equipo de jóvenes venezolanos y aparece un rumor. Separa el prejuicio del dato y evalúa la propuesta de la junta.', [
      ['El rumor', 'Una fuente prueba lo que dice, no lo que se supone.', 'sc-fuente', 'Lee el mensaje que circuló en el chat del barrio. ¿Prueba cada afirmación o no?',
        { modo: 'prueba', fuente: { tipo: 'carta', titulo: 'Mensaje en el chat del barrio', ficha: { autor: 'Un vecino', fecha: 'Julio de 2026', lugar: 'Chat de la cuadra' },
          texto: ['Desde que llegó ese equipo se perdieron dos balones de la escuela.', 'No vi quién se los llevó, pero ya sabemos cómo son.', 'Propongo que no los dejen jugar.'] },
          afirmaciones: [{ t: 'Quien escribe no vio quién se llevó los balones.', prueba: true }, { t: 'Quien escribe propone no dejar jugar al equipo.', prueba: true },
            { t: 'Los jóvenes del equipo nuevo se llevaron los balones.', prueba: false }] },
        'El mensaje prueba lo que el vecino dijo y propuso; no prueba quién se llevó los balones. «Ya sabemos cómo son» juzga a todo un grupo sin un hecho.',
        ['Distingue lo que el autor dice de lo que de verdad pasó.', 'Busca la frase en que el propio autor reconoce que no vio nada.'], 'Un prejuicio no trae el hecho que lo sostenga.'],
      ['La cadena', 'El prejuicio produce efectos que parecen confirmarlo.', 'sc-causa', 'Arma la cadena: cada eslabón provoca el siguiente. El primero ya está y sobra una ficha.',
        { modo: 'cadena', fija: [0], cadena: ['Circula el rumor de los balones', 'La junta le niega al equipo nuevo un turno', 'Los jóvenes juegan en la calle', 'Un vecino se queja del ruido en la calle'],
          trampas: ['Ese mes se cambiaron las luces de la cancha'] },
        'El rumor quita el turno, sin turno juegan en la calle y eso trae una queja nueva, que alguien usará como «prueba». Las luces nuevas no tienen que ver.',
        ['Pregúntate qué tuvo que pasar para que los jóvenes jugaran en la calle.', 'Lo que solo pasó ese mes no hace parte de la cadena.'], 'El prejuicio fabrica sus propias pruebas.'],
      ['La propuesta', 'Se acepta lo que atiende el interés de cada actor.', 'sc-actores', 'La junta propone turnos para todos. Marca si cada grupo acepta, acepta con condiciones o rechaza.',
        { modo: 'acepta', lugar: 'parque', propuesta: 'Cuatro turnos rotativos: cada equipo tiene la cancha dos tardes por semana y un tablero público muestra quién la tiene.',
          actores: [{ nombre: 'Equipo nuevo', rol: 'solo pide un turno fijo para entrenar', persona: { ropa: 't', pelo: 'corto', piel: 2 } },
            { nombre: 'Equipo femenino', rol: 'acepta si conserva las tardes antes del torneo', persona: { ropa: 't', pelo: 'largo', piel: 1 } },
            { nombre: 'Escuela de fútbol', rol: 'necesita dos tardes por semana para su curso', persona: { ropa: 'c', pelo: 'corto' } },
            { nombre: 'Vecino del chat', rol: 'no quiere que el equipo nuevo juegue', persona: { ropa: 'a', pelo: 'canas' } }],
          acepta: ['si', 'condicion', 'si', 'no'] },
        'El equipo nuevo y la escuela reciben lo que piden; el femenino pone una condición que la propuesta no resuelve; quien parte del prejuicio la rechaza.',
        ['Compara lo que pide cada grupo con los dos turnos que da la propuesta.', 'Una condición aparece cuando la propuesta no dice algo que ese grupo necesita.'], 'Una salida justa no deja contentos a todos, pero sí atiende los intereses.'],
    ],
    'El rumor no tenía un hecho detrás, alimentó una cadena de exclusión y los turnos rotativos atienden los intereses de casi todos.', 'Pide el hecho; luego compara la propuesta con lo que cada uno necesita.');
}
