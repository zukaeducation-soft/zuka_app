// Clase con tutor de icf-sc-ciudadania-1 (derecho, deber y favor; derechos escritos, deberes, límites de un derecho).
// Antes de cada explicación va una predicción con escenas cotidianas (la tienda, el bus, el vecino que presta la sal).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-ciudadania-1'] = {
    saludo: 'Hoy vas a separar lo que te deben, lo que te toca y lo que te regalan. Con dos preguntas lo vas a resolver. Yo pregunto y tú apuestas.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Pagas en la tienda y no te dan el vuelto. ¿Puedes exigirlo?', [
        no('No, sería como pedir un regalo', 'Un regalo depende de las ganas de otro. ¿El vuelto es de la tienda o es tuyo?'),
        si('Sí: te lo deben'),
        no('Solo si el tendero es amable', 'La amabilidad no cambia lo que te deben. ¿Podrías reclamarlo aunque esté de mal genio?'),
      ], 'Todo depende de si alguien está obligado.'),
      2: q('Una estudiante va al colegio público. ¿Su cupo depende de que la rectora sea amable?', [
        no('Sí, ella decide a quién recibe', 'Si dependiera de su ánimo, podría negarlo por capricho. ¿Hay algo escrito que la obligue?'),
        si('No: una norma le reconoce ese derecho'),
        no('Sí, si no paga matrícula', 'Que sea gratis no lo vuelve un favor. Lo garantiza una norma.'),
      ], 'Eso es un derecho.'),
      4: q('Un amigo te presta su cuaderno para copiar los apuntes. ¿Qué es?', [
        no('Un derecho tuyo', 'Si fuera tu derecho, podrías exigírselo. ¿Puedes obligarlo a prestarlo?'),
        si('Un favor'),
        no('Un deber de él', 'Si fuera su deber, alguien podría reclamarle por no hacerlo. ¿Le pueden reclamar?'),
      ], 'Tres palabras que se confunden.'),
      6: {
        antes: [{ elige: 'Tú pagas el pasaje del bus. Con las dos preguntas, ¿qué es?', opciones: [
          no('Un favor al conductor', 'Si fuera favor, podrías no pagar y nadie te diría nada. ¿Es así?'),
          si('Un deber tuyo'),
          no('Un derecho tuyo', 'El derecho es algo que otro te debe. Aquí, ¿a quién le toca hacer algo?'),
        ], bien: 'Sigue las dos preguntas del dibujo.' }],
        despues: [{ vamos: 6, otra: 'Es como un semáforo de dos luces: la primera dice si hay obligación o no; si la hay, la segunda dice si la deuda va hacia ti o sale de ti.' }],
      },
      7: { antes: [{ solo: 'cero', di: 'Hazlo en voz baja: «¿Alguien está obligado?». Si sí: «¿me lo deben o me toca a mí?». Con eso basta.' }] },
      8: q('En Colombia, ¿puede un juez condenar a alguien a muerte?', [
        no('Sí, por delitos muy graves', 'La Constitución protege la vida con fuerza. Piensa qué dice sobre la pena de muerte.'),
        si('No: el derecho a la vida lo impide'),
        no('Depende del presidente', 'El presidente no está por encima de la Constitución. ¿Qué derecho escrito protege a todos?'),
      ], 'Algunos derechos están escritos.'),
      10: q('Tener derechos, ¿trae también algo que te toca hacer?', [
        no('No: los derechos solo dan', 'Si nadie cumpliera nada, ¿quién haría que tus derechos funcionen?'),
        si('Sí: trae responsabilidades'),
        no('Solo para los adultos', 'Los deberes también tocan a los jóvenes: cuidar el agua, respetar a los demás.'),
      ], 'Mira los deberes de todos.'),
      12: q('En el hospital público le dicen a un señor que vuelva «cuando haya tiempo» por la historia clínica de su hija. ¿Qué hace?', [
        no('Ruega y espera', 'Rogar es para un favor. ¿Le están haciendo un favor o le deben algo?'),
        si('Lo reclama con una petición respetuosa'),
        no('Grita hasta que lo atiendan', 'Gritar no es una herramienta. La petición debe ser respetuosa y obliga a responder.'),
      ], 'Un derecho se reclama.'),
      14: q('A Leo se le pinchó la rueda y un vecino lo ayudó a arreglarla. ¿Qué va de último?', [
        no('Que se pinche la rueda', 'Eso es lo que arranca todo. ¿Puede ir al final?'),
        si('Las gracias'),
        no('La oferta de ayuda', 'Primero hay que ofrecer y después arreglar. ¿Qué cierra la historia?'),
      ], 'Ordenar es preguntar qué tenía que pasar antes.'),
      16: q('Alguien dice: «Andrés está obligado a prestar su cuaderno». Texto: «Andrés decide si presta o no sus cosas». ¿Qué hace esa frase?', [
        no('Le da la razón', 'Si él decide, puede decir que no. ¿Eso es estar obligado?'),
        si('Lo desmiente'),
        no('No dice nada sobre eso', 'Habla justo de prestar. Revisa si deja libertad o no.'),
      ], 'Desmentir una obligación.'),
      18: q('Tienes derecho a estudiar. ¿A quién le toca algo para que se cumpla?', [
        no('A nadie: el derecho se cumple solo', 'Un cupo no aparece solo. ¿Quién tiene que darlo?'),
        si('Al Estado, que debe darte un cupo'),
        no('Solo a tus papás', 'Ellos ayudan, pero hay alguien más obligado a garantizar el colegio. ¿Quién?'),
      ], 'Derechos y deberes van juntos.'),
      20: {
        antes: [{ elige: 'Lucía paga impuestos en un banco. ¿Qué razón sostiene que eso es un deber?', opciones: [
          no('Que paga en un banco', 'Si pagara en otra parte, ¿dejaría de ser deber? Ese dato es del cuento.'),
          si('Que la Constitución lo pone entre los deberes'),
          no('Que le gusta madrugar', 'Sus gustos no cambian sus obligaciones. ¿Qué la obliga?'),
        ], bien: 'Mira las columnas que sostienen el techo.' }],
        despues: [{ vamos: 20, otra: 'Como una carpa: las varas son la norma, la sanción y el gasto de todos. Los adornos de la historia, el banco o madrugar, se pueden quitar y la carpa sigue en pie.' }],
      },
      22: {
        antes: [{ elige: 'Pones música a todo volumen a medianoche porque «tienes derecho». ¿Es cierto?', opciones: [
          no('Sí: la libertad no tiene límite', 'Si tu libertad no tuviera límite, la del vecino tampoco. ¿Qué pasa con su descanso?'),
          si('No: pisas el derecho de los vecinos a descansar'),
          no('Sí, si es tu casa', 'Tu casa es tuya, pero el ruido sale y llega a otros. ¿Afecta a alguien?'),
        ], bien: 'Los derechos tienen límites.' }],
        despues: [{ vamos: 22, otra: 'Piensa en estirar los brazos en el bus: puedes moverlos, pero tu brazo se detiene donde empieza la cara de quien va al lado.' }],
      },
      23: { pistas: ['En cada caso, mira si alguien más sale dañado.', 'Opinar con respeto es distinto de humillar con mentiras.'] },
      24: q('Texto: «En la biblioteca no se come. Pedro comió en la biblioteca». Frase: «Pedro incumplió la regla». ¿Cómo lo sabemos?', [
        no('Está escrito tal cual', 'Busca la palabra «incumplió» en el texto. ¿Aparece?'),
        si('Se deduce de unir la regla y el hecho'),
        no('No está: hay que inventarlo', 'Sí hay de dónde sacarlo: junta la regla con lo que hizo Pedro.'),
      ], 'Leer sin inventar.'),
      26: q('Un aviso tiene dos listas: derechos y deberes. Te preguntan cuál NO es derecho. Una opción aparece en el aviso, pero en la lista de deberes. ¿Es la intrusa?', [
        no('No: aparece en el aviso', 'Estar en el texto no basta. ¿En qué grupo la puso el aviso?'),
        si('Sí: está en la otra lista'),
        no('No se puede saber', 'Sí se puede: mira en qué lista quedó cada opción.'),
      ], 'La intrusa de una lista.'),
      27: { antes: [{ solo: 'cero', di: 'Primero ubica la lista que te preguntan. Luego revisa en cuál grupo puso el texto cada opción.' }] },
      28: q('Pides «por favor, si se puede» que la alcaldía responda tu petición. ¿Qué error hay?', [
        no('Ninguno: así se pide', 'Ser amable está bien. Pero, ¿la respuesta es un regalo o algo que te deben?'),
        si('Pides como limosna lo que puedes reclamar'),
        no('Que la petición debe ser grosera', 'Debe ser respetuosa. El problema no es el tono, es creer que te hacen un favor.'),
      ], 'Cuatro errores que quitan puntos.'),
      30: q('Un ciudadano manda una petición y la alcaldía no contesta. ¿Contestar era…?', [
        no('Un favor de la alcaldía', 'Si fuera favor, nadie podría reclamar. ¿La ley la obliga a responder?'),
        si('Un deber de la alcaldía'),
        no('Un derecho de la alcaldía', 'El derecho es de quien pide. A la alcaldía, ¿qué le toca?'),
      ], 'Así lo pregunta el examen.'),
    },
    final: { elige: 'Para cerrar: el colegio debe darte el boletín, tú debes cuidar los libros prestados y una compañera te regala un lápiz. ¿Qué es cada uno?', opciones: [
      no('Tres favores', 'Haz la primera pregunta en cada caso: ¿alguien está obligado?'),
      si('Derecho, deber y favor'),
      no('Deber, derecho y favor', 'Revisa el primero: el boletín, ¿te lo deben o te toca a ti?'),
    ], bien: 'Se exige, se cumple o se agradece: ya lo distingues.' },
    nota: 'Se simplificó: hay muchos más derechos y deberes en la Constitución. Aquí están los que más se preguntan.',
  };
})();
