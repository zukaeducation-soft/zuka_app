// Clase con tutor de icf-lc-literario-2 (lenguaje figurado: literal y figurado, símil y metáfora, personificación,
// hipérbole, ironía, símbolo y contexto). Antes de cada explicación, el estudiante traduce una figura.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-literario-2'] = {
    saludo: 'Hoy vas a traducir frases que no dicen lo que parecen: «me muero de hambre», «un corazón de oro». Las usas todos los días. Yo pregunto y tú las descifras.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Tu amigo dice: «Ese examen fue un hueso». ¿Qué quiere decir?', [
        no('Que el examen tenía un dibujo de un hueso', 'Eso sería leerlo tal cual. ¿Alguna vez un examen ha sido de verdad un hueso?'),
        si('Que el examen fue difícil'),
        no('Que el examen estuvo fácil', 'Piensa en morder un hueso: ¿es algo que se hace sin esfuerzo?'),
      ], 'Hay dos maneras de leer una frase. Mira.'),
      1: { antes: [{ solo: 'cero', di: 'Para cada frase pregúntate: si esto pasara tal cual, ¿sería posible? Si no, tradúcelo a lo que de verdad le pasa a la persona.' }] },
      2: q('«Sus manos eran como la corteza de un árbol» y «Sus manos eran corteza». ¿Qué tienen en común?', [
        no('Nada: una es real y la otra inventada', 'Las dos hablan de las mismas manos. ¿Qué se parece entre una mano y una corteza?'),
        si('Las dos dicen que las manos están ásperas y gastadas'),
        no('Las dos dicen que la persona es un árbol', 'Solo se habla de las manos, y no se vuelven árbol de verdad. ¿Qué rasgo comparten?'),
      ], 'Cambia una sola palabra entre las dos. Mira cuál.'),
      3: { pistas: ['Busca la frase que no usa «como».', 'De las otras, una compara con «como» y otra describe tal cual.'] },
      4: q('«La puerta se quejó al abrirla». ¿Qué pasó de verdad?', [
        no('La puerta habló', 'Una puerta no tiene voz. ¿Qué ruido hace una puerta vieja al abrirse?'),
        si('La puerta chirrió, como si se quejara'),
        no('Alguien se quejó de la puerta', 'La frase dice que la puerta hizo algo. Piensa qué sonido le dieron como si fuera de persona.'),
      ], 'Se puede dar vida a las cosas o exagerar. Mira.'),
      5: { pistas: ['Pregúntale a cada frase: ¿le da vida a algo, exagera o dice lo contrario?', 'Decir «¡qué silencio!» en medio del ruido es decir lo contrario.'] },
      6: {
        antes: [{ elige: 'En una casa siempre ponían un plato de más en la mesa. Nadie lo usaba. ¿Qué crees que representa?', opciones: [
          no('Que la familia tenía platos de sobra', 'Si fuera por sobrar, cualquier día lo quitarían. ¿Por qué nadie lo quita?'),
          si('Que esperan a alguien que falta'),
          no('Que les gusta la mesa bien puesta', 'Eso no explica por qué siempre es uno solo y nadie lo toca. ¿Para quién sería?'),
        ], bien: 'Un objeto puede cargar con algo más.' }],
        despues: [{ vamos: 6, otra: 'Piensa en la camiseta de un hermano que se fue a estudiar lejos: nadie la usa, nadie la bota. Cuando por fin la guardan, algo cambió en la familia.' }],
      },
      7: { antes: [{ solo: 'cero', di: 'Un símbolo cambia junto con el personaje. Mira cómo está la ventana al comienzo y al final, y cómo está ella.' }] },
      8: {
        antes: [{ elige: '«Cuando el hijo se fue, la casa quedó en invierno». ¿De qué habla «invierno»?', opciones: [
          no('Del clima: empezaron las lluvias', 'Fíjate qué pasó justo antes: el hijo se fue. ¿Tiene que ver con el clima?'),
          si('De la tristeza que dejó su partida'),
          no('De que la casa quedó fría porque se dañó algo', 'Nada en la oración habla de daños. ¿Qué cambió en la casa cuando él salió?'),
        ], bien: 'Una figura no tiene un sentido fijo. Mira tres usos de la misma palabra.' }],
        despues: [{ vamos: 8, otra: 'Es como la palabra «brutal»: si un amigo dice que el concierto estuvo brutal, es buenísimo; si es un noticiero hablando de un choque, es terrible. Decide lo que está pasando.' }],
      },
      9: { pistas: ['Pregúntate qué pasa entre dos personas después de pelear.', 'Un muro separa. ¿Hay ladrillos de verdad entre los hermanos?'] },
      10: q('«Desde que cerró la fábrica, el pueblo es un reloj parado». ¿Qué quiere decir?', [
        no('Que el reloj del pueblo se dañó', 'Esa lectura se queda en las palabras. ¿Qué pasó con la fábrica y qué hace un reloj parado?'),
        si('Que en el pueblo la vida se detuvo'),
        no('Que el pueblo llega tarde a todo', 'Usa la idea de tiempo, pero le cambia el sentido. ¿Un reloj parado atrasa o no se mueve?'),
        no('Que el pueblo desapareció', 'Un reloj parado sigue ahí, solo quieto. ¿El pueblo dejó de existir?'),
      ], 'Así se resuelve en el examen.'),
      11: { pistas: ['¿El mundo se le cayó encima de verdad?', 'Piensa cómo se siente alguien que recibe una noticia muy dura.'] },
      12: { pistas: ['Un reloj no muere: ¿a quién se parece aquí?', 'Darle cuerda sería seguir adelante. ¿Por qué nadie quiere?'] },
    },
    final: { elige: 'Para cerrar: «Desde que llegó la nieta, la abuela es una planta recién regada». ¿Qué quiere decir?', opciones: [
      no('Que la abuela cuida plantas', 'Eso sería leerlo tal cual. ¿Qué le pasa a una planta seca cuando la riegan?'),
      si('Que la abuela revivió y está contenta'),
      no('Que la abuela está mojada', 'Nadie le echó agua a la abuela. Traduce lo que le pasa a la planta.'),
      no('Que la abuela está cansada', 'Una planta recién regada se levanta. ¿Eso suena a cansancio?'),
    ], bien: 'Traducir y mirar el contexto: ya lees las figuras.' },
    nota: 'Los nombres de las figuras (metáfora, hipérbole, ironía) ayudan a hablar de ellas, pero lo que se pregunta casi siempre es qué quieren decir.',
  };
})();
