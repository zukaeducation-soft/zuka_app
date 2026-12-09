// Clase con tutor de icf-lc-comparar-1 (leer dos textos a la vez: tema común, propósito y tono, y si uno ejemplifica,
// amplía, matiza o contradice al otro). Antes de cada explicación, una predicción sobre cómo se relacionan.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-comparar-1'] = {
    saludo: 'Hoy vas a leer dos textos a la vez, como quien compara dos fotos del mismo lugar. Yo pregunto primero y tú buscas qué se repite y qué cambia.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('T1: «La plaza de mercado abre a las cinco y vende frutas de la región». T2: «Desde niña voy a la plaza con mi abuela; huele a guayaba». ¿Qué tienen en común?', [
        no('Los dos cuentan un recuerdo', 'T1 da horarios y productos. ¿Eso es un recuerdo de alguien?'),
        si('Los dos hablan de la plaza de mercado'),
        no('Los dos hablan de la abuela', 'La abuela solo aparece en uno. Busca algo que puedas señalar en los dos.'),
      ], 'Mira qué hace distinto cada uno.'),
      2: q('T1: «Las bicicletas reducen el ruido y el humo». T2: «Mi bicicleta cruje, pero me lleva». ¿Qué se puede decir de los dos?', [
        no('Los dos hablan del humo', 'Busca la palabra humo en T2. ¿Aparece?'),
        si('Los dos hablan de bicicletas'),
        no('Los dos informan un efecto', 'T2 cuenta algo de su propia bicicleta. ¿Eso es informar un efecto?'),
      ], 'Para decir «los dos», tiene que estar en los dos. Mira.'),
      4: q('Tres textos sobre el agua: «Hierva el agua cinco minutos», una broma de una tía y «El 30 % de los pozos no es potable». ¿Qué cambia entre ellos?', [
        no('El tema', 'Los tres hablan del agua. Busca lo que cambia en lo que cada uno quiere de ti.'),
        si('Lo que cada uno busca en el lector'),
        no('Nada: los tres dicen lo mismo', 'Uno da una orden, otro hace reír y otro da un número. ¿Eso es decir lo mismo?'),
      ], 'Mismo tema, otro propósito y otro tono. Mira.'),
      5: { antes: [{ solo: 'cero', di: 'Para cada texto pregúntate: ¿me da datos?, ¿me hace sentir algo?, ¿me avisa para que actúe? Esa respuesta es su propósito.' }] },
      6: {
        antes: [{ elige: 'T1: «Caminar hace bien». Otro texto: «Caminar hace bien, salvo con calor extremo». ¿Qué hace el segundo con T1?', opciones: [
          no('Lo contradice', 'Contradecir sería decir que caminar no hace bien. ¿El segundo niega eso?'),
          si('Lo acepta, pero le pone un límite'),
          no('Lo repite igual', 'Lee el final: «salvo con calor extremo». Eso no estaba en T1.'),
        ], bien: 'Hay cuatro relaciones posibles. Mira.' }],
        despues: [{ vamos: 6, otra: 'Es como «puedes salir a jugar». Si tu mamá agrega «pero vuelve antes de las seis», no te prohibió salir: le puso una condición.' }],
      },
      7: { pistas: ['¿T2 dice que las redes NO informan rápido?', 'Si acepta lo de T1 y le agrega un cuidado, ¿cómo se llama esa relación?'] },
      8: {
        antes: [{ elige: 'T1: «Caminar media hora protege el corazón». Otro: «Mi tío camina cada mañana y su médico lo felicitó». ¿Qué hace con T1?', opciones: [
          no('Lo amplía: agrega un beneficio nuevo', 'El tío no trae un beneficio distinto. ¿Es una idea nueva o una persona que vive lo mismo?'),
          si('Lo ejemplifica: muestra un caso'),
          no('Lo contradice', 'El tío y su médico están del mismo lado que T1. ¿Dónde hay una negación?'),
        ], bien: 'Mira la diferencia entre un caso, algo nuevo y lo mismo.' }],
        despues: [{ vamos: 8, otra: 'Piensa en una receta de arepas: ejemplificar es mostrar una arepa hecha; ampliar es decir «además se pueden rellenar»; repetir es leer la receta otra vez.' }],
      },
      9: { pistas: ['Para cada texto pregunta: ¿es una persona concreta, una idea nueva o lo mismo con otras palabras?', 'Fíjate cuál trae una palabra como «además».'] },
      10: q('T1: «Las vacunas protegen a los niños». T2: «Las vacunas protegen, pero hay que ponerlas a tiempo». ¿Qué relación hay?', [
        no('T2 contradice a T1', 'T2 empieza diciendo «las vacunas protegen». ¿Eso niega a T1?'),
        si('T2 matiza a T1: le agrega una condición'),
        no('T2 repite a T1', 'Mira lo que viene después del «pero». ¿Eso estaba en T1?'),
      ], 'Mira cómo se descartan las trampas.'),
      11: { pistas: ['¿T2 niega el reciclaje, le pone un límite o cuenta algo que pasó?', 'El conjunto de T2 es un lugar concreto donde se vio lo que dice T1.'] },
    },
    final: { elige: 'Para cerrar: T1: «Leer antes de dormir relaja». T2: «Leer antes de dormir relaja, aunque en pantalla puede quitar el sueño». ¿Qué hace T2?', opciones: [
      no('Contradice a T1', 'T2 empieza diciendo lo mismo que T1. ¿Dónde está la negación?'),
      no('Muestra un caso de T1', 'Un caso sería una persona concreta. ¿T2 habla de alguien?'),
      si('Matiza a T1: acepta la idea y le pone un límite'),
    ], bien: 'Tema común, propósito de cada uno y cómo se relacionan: ya comparas dos textos.' },
    nota: 'En textos reales las relaciones se mezclan: un texto puede ejemplificar y matizar a la vez. Aquí se pide la que domina.',
  };
})();
