// Clase con tutor de icf-lc-inferir-3 (hechos y opiniones: lo que se comprueba y lo que se juzga, palabras que avisan, opiniones
// citadas, opiniones con apoyo y opiniones disfrazadas de hecho).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-inferir-3'] = {
    saludo: 'Hoy vas a separar lo que **se puede comprobar** de lo que alguien **juzga**. Parece fácil, pero hay opiniones muy bien disfrazadas. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('«La cancha mide 40 metros» y «la cancha es la más bonita del barrio». ¿Cuál se puede comprobar?', [
        no('La segunda: todos lo dicen', 'Que muchos lo digan no la vuelve medible. ¿Con qué instrumento comprobarías que es bonita?'),
        si('La primera: se revisa con un metro'),
        no('Las dos por igual', 'Para una tienes un metro. ¿Qué tienes para la otra, además del gusto de cada quien?'),
      ], 'Mira la diferencia.'),
      2: { antes: [{ solo: 'cero', di: 'Pregúntate de cada oración: ¿se podría revisar con un reloj, un recibo o contando? Si no, es un juicio y se tacha.' }] },
      3: q('«**Para mí**, esta es la mejor arepa.» ¿Qué te avisa «para mí»?', [
        no('Que viene un dato medido', 'Un dato no depende de quién lo diga. ¿«Para mí» habla de una medida o de una persona?'),
        si('Que viene un juicio personal'),
        no('Que viene una orden', 'Una orden te pide hacer algo, como «compra». ¿Aquí te piden algo?'),
      ], 'Hay palabras que avisan. Mira.'),
      5: {
        antes: [{ elige: '«El lunes, la alcaldesa dijo: "Nuestras calles son las mejores del país".» ¿Qué parte es hecho?', opciones: [
          no('Que las calles son las mejores', 'Eso lo juzga ella. ¿Se puede medir que unas calles sean «las mejores»?'),
          si('Que la alcaldesa habló el lunes'),
          no('Todo: lo dijo una autoridad', 'Que lo diga una autoridad no cambia lo que es. ¿Qué se puede revisar en una grabación?'),
        ], bien: 'Que alguien opine es un hecho; lo que opina, no. Mira.' }],
        despues: [{ vamos: 5, otra: 'Es como una foto de alguien diciendo «hace calor»: la foto prueba que lo dijo, pero no mide la temperatura. Para eso hace falta un termómetro.' }],
      },
      7: q('«Conviene un semáforo en la esquina. Este año hubo seis choques ahí.» ¿Qué hace la segunda oración?', [
        no('Es otra opinión igual de suelta', '¿Los seis choques se pueden contar en un registro? Entonces, ¿es un juicio?'),
        si('Es un hecho que apoya la opinión'),
        no('Convierte la primera en un hecho', 'Con apoyo la opinión pesa más, pero ¿«conviene» se puede medir?'),
      ], 'Los hechos dan peso a una opinión. Mira.'),
      8: { pistas: ['Busca algo que se pueda contar y que muestre el daño de la gotera.', 'Una oración con un número de cosas mojadas se revisa yendo al salón.'] },
      9: {
        antes: [{ elige: '«**Es un hecho** que el reguetón es la peor música.» ¿Qué es?', opciones: [
          no('Un hecho: lo dice la frase', 'Escribir «es un hecho» no mide nada. ¿Qué cuenta o registro probaría que es la peor?'),
          si('Una opinión disfrazada de hecho'),
          no('Un dato científico', '¿Qué experimento mediría «peor»? Mira si hay algo que se pueda contar.'),
        ], bien: 'Hay opiniones con disfraz. Mira cómo se descubren.' }],
        despues: [{ vamos: 9, otra: 'Es como un billete falso: tiene el dibujo, los colores y hasta el número, pero al ponerlo a la luz no tiene marca de agua. La prueba es si algo lo puede revisar.' }],
      },
      10: { antes: [{ solo: 'cero', di: 'No te fíes de lo seguro que suene. «Sin duda» o «cualquiera sabe» no son pruebas: busca lo que se mide con un reloj o se cuenta.' }] },
      11: q('En el examen: «¿Cuál enunciado es una opinión?». Tres hablan de fechas, cantidades y horarios; uno dice «más agradable». ¿Cómo eliges?', [
        no('El que suene más seguro', 'Sonar seguro no lo hace hecho ni opinión. ¿Qué pregunta le haces a cada uno?'),
        si('Descarto lo que se puede contar o revisar'),
        no('El que tenga un número', 'Un número suele ir con lo que se mide. ¿Eso lo hace opinión?'),
      ], 'Lo que queda juzgando es la opinión. Mira.'),
    },
    final: { elige: 'Para cerrar: «El concierto duró tres horas y vendió 2 000 boletas; sin duda fue el mejor del año». ¿Qué es lo correcto?', opciones: [
      no('Todo es hecho: tiene números', 'Los números van con una parte. ¿«El mejor del año» se puede contar?'),
      si('Duración y boletas son hechos; «el mejor del año» es opinión'),
      no('Todo es opinión: lo dice un fan', 'Las horas y las boletas se revisan aunque las diga un fan. ¿Cuál parte juzga?'),
    ], bien: 'Hecho es lo que se comprueba; opinión, lo que se juzga, aunque venga citada o disfrazada.' },
    nota: 'Un hecho se puede comprobar, pero eso no lo hace verdadero: una cifra puede estar mal y por eso se revisa. Aquí «hecho» quiere decir comprobable.',
  };
})();
