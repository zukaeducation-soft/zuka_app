// Clase con tutor de icf-lc-literario-3 (poesía: verso, estrofa, voz poética, repetición, tema y tono, el tono que choca).
// Antes de cada explicación, el estudiante predice quién habla y con qué sentimiento.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-literario-3'] = {
    saludo: 'Hoy vas a leer poemas sin miedo: quién habla, qué se repite y con qué sentimiento. Un poema es corto, pero cada palabra pesa. Yo pregunto y tú escuchas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Un poema dice: «Soy el árbol de la esquina, / me cuelgan cometas y nidos». ¿Quién habla?', [
        no('El poeta, que se llama Árbol', 'El poeta escribe, pero aquí le presta la voz a alguien. ¿Quién dice «soy»?'),
        si('Un árbol al que el poeta le dio voz'),
        no('Nadie: es una descripción', '«Soy» y «me cuelgan» están en primera persona. Alguien habla de sí mismo.'),
      ], 'Ese que habla tiene nombre. Mira.'),
      1: { antes: [{ solo: 'cero', di: 'Busca la palabra «soy» o «yo»: quien la dice es la voz poética, aunque sea un objeto.' }] },
      2: q('«Soy la silla del patio, / guardo el peso de los que se fueron». ¿Es la voz del poeta?', [
        no('Sí: el poeta siempre habla de sí', 'Fíjate en «soy la silla». ¿El poeta es una silla?'),
        si('No: es una silla que el poeta inventó para decir algo'),
        no('Sí, porque el poeta la firma', 'Firmar es escribir, no hablar dentro del poema. Pregunta quién dice «soy».'),
      ], 'La voz y el poeta no son la misma persona.'),
      4: {
        antes: [{ elige: '«Vuelvo a la casa, / vuelvo a la puerta, / vuelvo a tu nombre. / Y no estás». ¿Dónde crees que está el golpe del poema?', opciones: [
          no('En el primer verso', 'El primero abre la serie. ¿Pasa algo distinto ahí o se repite?'),
          no('En la palabra «puerta»', 'Una palabra suelta no basta. Mira cuál verso no sigue el «vuelvo».'),
          si('En el verso que rompe la repetición'),
        ], bien: 'Repetir hace que algo pese. Mira.' }],
        despues: [{ vamos: 4, otra: 'Como un tambor que golpea igual tres veces y a la cuarta se calla: ese silencio se oye más que los golpes. El verso que rompe el patrón es ese silencio.' }],
      },
      5: { pistas: ['Tres versos empiezan con la misma palabra. Cuéntalos.', 'Busca el verso que ya no empieza con «nadie».'] },
      6: q('«Cosía mi abuela botones, / cosía la tarde al mantel, / y una noche, sin hilo, / se nos descosió». ¿De qué habla en el fondo?', [
        no('De costura y botones', 'Eso está en la superficie. ¿Qué querrá decir que la abuela «se descosió» sin hilo?'),
        si('De perder a quien une a la familia'),
        no('De que la abuela se cansó de coser', 'Mira el último verso: no habla de la tela, habla de «nos». ¿Qué se rompió?'),
      ], 'Ahí se ven tema y tono.'),
      7: { antes: [{ solo: 'cero', di: 'El **tono** es el sentimiento con que habla la voz. Fíjate si cambia después de una palabra como «aun así».' }] },
      8: {
        antes: [{ elige: '«Qué bonita la fiesta, / todos bailan en la sala; / yo cuido tu silla vacía / por si vuelves a la casa». ¿Cuál es el tono?', opciones: [
          no('Alegre, porque hay fiesta', 'La fiesta es de los demás. ¿Qué hace la voz mientras todos bailan?'),
          si('Triste: la voz espera a alguien que no está'),
          no('Enojado con los que bailan', 'La voz no les reclama nada. Mira qué cuida y para qué.'),
        ], bien: 'Mira cómo choca lo de afuera con lo que siente la voz.' }],
        despues: [{ vamos: 8, otra: 'Es como estar en un cumpleaños con música a todo volumen mientras esperas un mensaje que no llega. La fiesta suena, pero tú no estás en ella.' }],
      },
      9: { pistas: ['Un regalo bonito no garantiza un tono alegre.', 'Mira la última palabra: ¿cómo mira la voz el mar?'] },
      10: q('«Soy la quebrada del pueblo: / me tiraron llantas y botellas, / y aun así les doy agua cada mañana». ¿Qué expresa la voz?', [
        no('Que el poeta vive junto a una quebrada', 'Ojo: aquí no habla el poeta. ¿Quién dice «soy»?'),
        si('Que reprocha el daño, pero sigue dando'),
        no('Que está feliz con la basura', 'Nadie está feliz con llantas encima. ¿Qué cambia con el «aun así»?'),
        no('Que enseña a reciclar', 'El poema no da instrucciones. Escucha la queja y lo que hace después.'),
      ], 'Así se resuelve en el examen.'),
      11: { pistas: ['Mira con qué sueña cada noche.', 'Tiene luz, ruido y prisa. ¿Y qué no tiene?'] },
      12: { pistas: ['Compara por qué canta el mar.', 'La voz sí tiene memoria. ¿Qué hace en vez de cantar?'] },
    },
    final: { elige: 'Para cerrar: «Soy la cancha del barrio, / me llenaron de huecos, / y aun así cada tarde / me llueven goles». ¿Qué expresa la voz?', opciones: [
      no('El poeta cuenta que juega fútbol', 'Aquí habla otro. ¿Quién dice «soy»?'),
      no('Solo una queja por los huecos', 'La queja está, pero después llega un «aun así». ¿Qué agrega?'),
      si('Una cancha maltratada que igual sigue dando alegría'),
    ], bien: 'Quién habla, qué se repite y con qué tono: ya lees un poema.' },
    nota: 'En los poemas de la lección la voz casi siempre se presenta con «soy»; en otros poemas hay que deducirla de pistas más sutiles.',
  };
})();
