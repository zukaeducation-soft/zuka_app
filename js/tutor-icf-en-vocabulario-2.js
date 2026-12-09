// Clase con tutor de icf-en-vocabulario-2 (clases de palabras, familias por el final, prefijos, -ed o -ing y conectores).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-vocabulario-2'] = {
    saludo: 'Hoy vas a ver que el final de una palabra en inglés te dice qué clase es, y que un conector decide si dos ideas chocan o se suman.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En «The music is loud», ¿qué hace la palabra «loud»?', [
        no('Nombra una cosa', 'La cosa ya está nombrada: «music». ¿«Loud» es otra cosa o dice algo de ella?'),
        si('Dice cómo es la música'),
        no('Es una acción', 'La acción de la frase es «is». ¿Se puede «loud» algo, como se puede «play»?'),
      ], 'Hay cuatro clases que se usan todo el tiempo. Mira.'),
      2: {
        antes: [{ elige: '«care» es cuidado. Si alguien maneja «con cuidado», ¿qué palabra usas?', opciones: [
          no('careful', 'Esa dice cómo es una persona: «a careful driver». Aquí preguntas cómo se hace la acción.'),
          si('carefully'),
          no('caretion', 'Ese final forma cosas, no maneras, y esa palabra ni existe. ¿Qué final dice cómo se hace algo?'),
        ], bien: 'Mira qué dice cada final.' }],
        despues: [{ vamos: 2, otra: 'Los finales son como uniformes: por la camiseta sabes de qué equipo es el jugador. «-ly» es el uniforme de los que dicen cómo se hace algo.' }],
      },
      3: { pistas: ['Pregúntate: ¿la palabra dice cómo es él o cómo maneja?', 'Busca el final que viste para «cómo se hace».'] },
      4: q('La película no te gustó: te dio sueño. ¿Qué dices?', [
        no('«I am boring»', 'Así dices que tú aburres a los demás. ¿Eres tú el que causa el aburrimiento?'),
        si('«I am bored» y «The film is boring»'),
        no('«The film is bored»', 'Una película no siente nada. El final que dice «siente» va con personas.'),
      ], 'Mira los prefijos y los finales -ed e -ing.'),
      5: { antes: [{ solo: 'cero', di: 'Regla corta: **-ed** es como se siente alguien; **-ing** es lo que causa ese sentimiento. Una noticia no siente: causa.' }] },
      6: q('«It was raining. ___, we went to the beach.» ¿Qué conector va?', [
        no('Therefore', '¿La lluvia es la razón para ir a la playa? «Therefore» presenta un resultado esperado.'),
        no('Moreover', '«Moreover» suma algo del mismo lado. ¿Ir a la playa va en la misma dirección que la lluvia?'),
        si('However'),
      ], 'Cada conector hace un trabajo distinto.'),
      7: { pistas: ['¿Pequeño y cómodo van en la misma dirección o chocan?', 'Busca el conector de contraste que viste.'] },
      8: {
        antes: [{ elige: '«She studied a lot. ___, she passed the exam.» ¿Qué conector va?', opciones: [
          no('However', 'Suena bien, pero «however» anuncia una sorpresa. ¿Te sorprende que pase quien estudió?'),
          si('Therefore'),
          no('Although', '«Although» une dos ideas que chocan en una sola oración. ¿Estudiar y pasar chocan?'),
        ], bien: 'Mira cómo un conector cambia la lógica.' }],
        despues: [{ vamos: 8, otra: 'Piensa en una carretera: «therefore» sigue derecho, hacia lo que se esperaba; «however» es una curva, un giro que no se esperaba. Antes de escoger, mira si el camino gira.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Pregúntate siempre: ¿lo segundo se esperaba después de lo primero? Si sí, es un resultado; si no, es una sorpresa.' }] },
      10: q('«She is very ___. She always smiles.» Las opciones son friend, friendship, unfriendly y friendly. ¿Cuál?', [
        no('friend', 'Después de «very» va cómo es alguien, no una cosa. ¿Se puede ser «muy amigo» con esa palabra en inglés?'),
        no('unfriendly', 'La clase está bien, pero «un-» voltea el sentido. ¿Alguien que siempre sonríe es antipático?'),
        si('friendly'),
        no('friendship', 'El final «-ship» nombra una cosa, la amistad. Después de «very» no va una cosa.'),
      ], 'Primero la clase, luego el sentido. Mira.'),
      12: { pistas: ['«Although» pide algo que choque con «delicious».', '¿Cómo esperarías que no estuviera una sopa rica?'] },
    },
    final: { elige: 'Para cerrar: «The trip was long. ___, the children were not ___.» ¿Qué pareja completa?', opciones: [
      no('Therefore / bored', 'Si fue un viaje largo, lo esperado sería aburrirse. ¿Decir «por eso no se aburrieron» tiene lógica?'),
      si('However / bored'),
      no('However / boring', 'El conector va bien, pero los niños sienten, no causan. Revisa el final.'),
      no('Moreover / boringly', 'Ese conector suma del mismo lado y después de «were» no va un «cómo se hace».'),
    ], bien: 'Clase de palabra, final y conector: cada pista dice qué va en el hueco.' },
    nota: 'Los finales son una guía: hay palabras como «friendly», que termina en -ly y es adjetivo, no adverbio.',
  };
})();
