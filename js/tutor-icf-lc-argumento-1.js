// Clase con tutor de icf-lc-argumento-1 (tesis, tema, razones, objeción y respuesta, premisas y tesis al final).
// Antes de cada explicación, el estudiante predice qué parte de un argumento es cada oración.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-argumento-1'] = {
    saludo: 'Hoy vas a ver el esqueleto de un argumento: qué se defiende y con qué se sostiene. Es lo mismo que haces cuando pides permiso para salir. Yo pregunto y tú lo armas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Le pides a tu mamá ir al paseo: «Ya hice las tareas y vuelvo antes de las seis». ¿Qué quieres que ella acepte?', [
        no('Que ya hiciste las tareas', 'Eso lo dices para algo, no es lo que buscas. ¿Para qué le cuentas lo de las tareas?'),
        no('Que vuelves a las seis', 'Esa también es una de las cosas que das para convencerla. ¿Qué es lo que pides?'),
        si('Que te deje ir al paseo'),
      ], 'Eso que se quiere lograr tiene nombre. Mira.'),
      2: q('¿Cuál de estas es una tesis?', [
        no('«El reciclaje en el colegio»', 'Eso dice de qué se habla, pero no afirma nada. ¿Alguien podría decir «no estoy de acuerdo» con eso?'),
        no('«El colegio tiene tres canecas»', 'Eso se cuenta y se comprueba contando. ¿Hay algo que discutir?'),
        si('«El colegio debería separar la basura»'),
      ], 'Hay una prueba sencilla para reconocerla.'),
      1: { antes: [{ solo: 'cero', di: 'La tesis es lo que se **pide** o se **defiende**. Las razones responden «¿por qué?». Busca la oración que pide algo.' }] },
      4: {
        antes: [{ elige: 'Tesis: «Hay que cerrar la calle los domingos para jugar». ¿Cuál NO es una razón?', opciones: [
          no('«Los niños no tienen dónde jugar»', 'Prueba: «Hay que cerrarla porque los niños no tienen dónde jugar». ¿Suena bien?'),
          si('«La calle es la número 12»'),
          no('«En otro barrio funcionó»', 'Prueba unirla con «porque». ¿Que haya funcionado en otra parte apoya la idea?'),
        ], bien: 'Una razón responde «¿por qué?».' }],
        despues: [{ vamos: 4, otra: 'Piensa en una mesa: la tesis es el tablero y las razones son las patas. El color del mantel no sostiene nada, aunque esté encima.' }],
      },
      5: { pistas: ['Une cada oración con la tesis usando «porque» y escucha si suena.', 'Las puertas y el calendario no dicen por qué abrir el sábado.'] },
      6: q('Propones una huerta en el colegio. ¿Por qué conviene nombrar lo que diría alguien que no está de acuerdo?', [
        no('Para darle la razón y cambiar de idea', 'Nombrar una objeción no es rendirse. ¿Qué pasa si la contestas bien?'),
        si('Para contestarla y que la propuesta quede más firme'),
        no('No conviene: debilita la propuesta', 'Si nadie la nombra, el que no está de acuerdo igual la piensa. ¿Quién gana si ya tienes la respuesta?'),
      ], 'Mira cómo se hace con tres palabras.'),
      7: { antes: [{ solo: 'cero', di: 'Tres marcas: «conviene» propone, «dirán» trae lo que piensa otro y «sin embargo» le contesta.' }] },
      8: { pistas: ['Empieza por lo que el texto pide: esa es la tesis.', 'Luego busca la voz contraria y la oración que le contesta.'] },
      9: {
        antes: [{ elige: '«El río se desborda cada invierno. Las casas están en la orilla. Por eso, hay que reubicar a las familias». ¿Dónde está la tesis?', opciones: [
          no('En la primera oración, porque la tesis siempre va primero', 'No siempre. ¿La primera pide algo o da un dato?'),
          si('En la última'),
          no('En la segunda', 'Esa dice dónde están las casas. ¿Pide algo que se pueda discutir?'),
        ], bien: 'Mira cómo la anuncia «por eso».' }],
        despues: [{ vamos: 9, otra: 'Es como un detective que reúne pistas y al final dice quién fue. Las pistas son las premisas; el «fue él» es la tesis, aunque llegue de último.' }],
      },
      10: { pistas: ['Busca un verbo que pida: «debería», «hay que», «conviene».', 'Las demás oraciones dan datos que la apoyan.'] },
      11: { pistas: ['Pregúntale a cada oración: ¿a cuál de las otras estás sosteniendo?', 'La tesis es la única a la que todas apuntan.'] },
      12: q('Te preguntan «¿cuál es la tesis?» de un texto sobre los parques. ¿Qué opción es la trampa más común?', [
        no('La que pide algo y se puede discutir', 'Esa es justo lo que buscas. La trampa se le parece, pero no pide nada.'),
        si('La que solo dice el tema: «los parques del barrio»'),
        no('La más larga', 'El largo no es la trampa típica. Piensa qué se confunde con la tesis.'),
      ], 'Así se resuelve en el examen.'),
      14: { pistas: ['Busca la oración que dice «hay que».', '«Aunque sea bonito» le reconoce algo al otro lado: no es la tesis.'] },
    },
    final: { elige: 'Para cerrar: «Muchos estudiantes llegan sin desayunar. Les cuesta concentrarse. El colegio debería dar desayuno». ¿Cuál es la tesis y qué hacen las otras?', opciones: [
      no('La tesis es «llegan sin desayunar»; las otras la explican', 'Esa es un dato. ¿Pide algo que se pueda discutir?'),
      si('La tesis es dar desayuno; las otras dos son las razones'),
      no('La tesis es el desayuno; no hay razones', '«El desayuno» es el tema. Y las otras dos sí responden «¿por qué?».'),
    ], bien: 'Tesis que se defiende y premisas que la sostienen: ya ves el esqueleto.' },
    nota: 'Aquí razones y premisas se tratan como lo mismo; en lógica formal hay diferencias que no hacen falta para leer.',
  };
})();
