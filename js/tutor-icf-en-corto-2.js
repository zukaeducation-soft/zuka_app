// Clase con tutor de icf-en-corto-2 (tema, idea principal y detalle; correct, wrong, doesn't say; palabra por el contexto).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-corto-2'] = {
    saludo: 'Hoy vas a decir de qué trata un texto corto en inglés y a no caer en las opciones que suenan ciertas pero no están. Yo pregunto, tú lees.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Un texto cuenta que los vecinos siembran flores en la calle y que los niños riegan. Si lo dices en una frase, ¿cuál sería?', [
        no('Los niños riegan las flores', 'Eso pasa, sí, pero ¿y los vecinos que siembran? Esa frase deja por fuera parte del texto.'),
        si('Los vecinos cuidan un jardín nuevo'),
        no('Las flores necesitan agua', 'Eso lo sabes de la vida; el texto habla de unas personas y lo que hacen. ¿Quiénes son?'),
      ], 'Hay tres palabras para hablar de un texto. Mira.'),
      2: {
        antes: [{ elige: 'Un texto: Rosa hace juguetes, usa botellas viejas y ya hizo «300 toys». ¿Cuál es la idea principal?', opciones: [
          no('Rosa hizo 300 juguetes', 'Ese número es cierto, pero solo habla del último renglón. ¿Dice algo de las botellas?'),
          no('Las botellas contaminan', 'El texto no habla de contaminar. Quédate con lo que dicen los tres renglones.'),
          si('Una mujer convierte botellas en juguetes'),
        ], bien: 'Mira cómo cada renglón aporta y uno solo no basta.' }],
        despues: [{ vamos: 2, otra: 'Piensa en el título de una película: no cuenta una escena, sino de qué va toda. La idea principal es el título; un detalle, una escena.' }],
      },
      3: { pistas: ['Prueba cada opción con las tres oraciones: ¿sirve para todas?', 'Las pinturas y el mapa pasan dentro de un lugar. ¿Qué lugar y qué es hoy?'] },
      4: q('El texto dice «She has a small dog». Una opción dice «She has a big dog». ¿Qué marcas?', [
        no('Doesn\'t say: no habla de perros grandes', 'Sí habla del perro y de su tamaño. ¿Dice lo mismo o lo contrario?'),
        si('Wrong: el texto dice lo contrario'),
        no('Correct: sí tiene perro', 'Que tenga perro está bien, pero mira el tamaño. «Small» y «big» no son lo mismo.'),
      ], 'Hay una diferencia fina entre las dos marcas falsas.'),
      5: { antes: [{ solo: 'cero', di: 'Un truco: si puedes poner el dedo en la oración que lo dice, es «correct»; si la oración dice lo opuesto, «wrong»; si no hay oración, «doesn\'t say».' }] },
      6: q('«Two men could not lift the bag. It was very heavy.» ¿Qué será «heavy»?', [
        no('Grande', 'Algo grande puede ser liviano, como un globo. ¿Por qué dos hombres no pudieron levantarla?'),
        si('Pesada'),
        no('Cara', 'El precio no impide levantar algo. Fíjate en lo que intentaron hacer con la bolsa.'),
      ], 'Lo que rodea a una palabra la explica.'),
      8: {
        antes: [{ elige: 'Texto: «Coffee grows well in the mountains of Caldas». Opción: «Colombia sells coffee to other countries». ¿Qué haces con ella?', opciones: [
          no('La marco, porque es verdad', 'Puede ser verdad en la vida, pero ¿en qué parte del texto se habla de vender?'),
          si('La descarto: el texto no lo dice'),
          no('La marco: habla de café y de Colombia', 'Compartir el tema no basta. Busca la oración que lo dice: ¿la encuentras?'),
        ], bien: 'Mira la trampa más frecuente del examen.' }],
        despues: [{ vamos: 8, otra: 'Es como un juez: aunque sepa que alguien es culpable, solo decide con las pruebas del expediente. Tu expediente es el texto.' }],
      },
      9: { pistas: ['Dos opciones son ciertas sobre los búhos, pero mira si el texto las nombra.', 'Si cazan de noche, ¿cómo están de noche?'] },
      10: q('En el examen te preguntan de qué trata un texto. ¿Qué tipo de opción buscas?', [
        no('La que trae un número exacto del texto', 'Un número es un detalle: cubre un pedazo. La pregunta es por todo el texto.'),
        no('La que habla de algo más grande, como todo un país', 'Si va más allá del texto, ya no es su idea: es otra. ¿El texto habla de un país entero?'),
        si('La que cubre todo el texto, ni más ni menos'),
      ], 'Mira cómo caen las otras tres.'),
      11: { pistas: ['La historia tiene tres pasos: encontrar, arreglar y regalar.', 'La buena opción menciona los tres, no solo uno.'] },
      12: { antes: [{ solo: 'cero', di: 'Aquí la respuesta no está escrita: se arma uniendo dos datos. Llevaron diez sillas y la gente se sentó en el piso.' }] },
    },
    final: { elige: 'Para cerrar: «Tom planted a tree in 2010. Now birds live in it and children play under it.» ¿Cuál es la idea principal?', opciones: [
      no('Los árboles dan oxígeno', 'Verdad en la vida, pero no lo puedes señalar en el texto.'),
      no('Tom plantó el árbol en 2010', 'Es cierto, pero es un detalle. Te pedí lo que resume todo.'),
      si('Un árbol que sembró Tom hoy da vida al lugar'),
      no('Tom ya no vive cerca', 'Nada en el texto habla de dónde vive Tom. Sin oración que lo diga, no se marca.'),
    ], bien: 'Idea que cubre todo, detalle que es una parte y lo que no se señala no se marca: ya lees como en el examen.' },
    nota: 'En el examen las opciones vienen en inglés; aquí van en español para fijarse en la idea, no en traducir.',
  };
})();
