// Clase con tutor de icf-en-gramatica-3 (comparar: adjetivos, -er y more, as… as, the -est, voltear la comparación, quién lo dijo).
// Antes de cada explicación va una predicción con el error típico de un hispanohablante: «more big», «a house big», «that» por «than».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-gramatica-3'] = {
    saludo: 'Hoy vas a comparar en inglés: más que, tan como, el más de todos. Son reglas cortas, y el examen vive de ellas. Yo pregunto y tú apuestas.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('«My sister lives in a small town near the sea.» ¿Qué es «town»?', [
        no('Torre', 'Se parecen en las letras, pero «tower» es la torre. Aquí alguien vive ahí: ¿en una torre o en un lugar?'),
        si('Un pueblo'),
        no('Una ciudad grande, como la capital', 'Para eso está «city». Fíjate en «small» justo antes.'),
      ], 'Vamos con las cosas que se van a comparar.'),
      2: q('«The room is tiny: only a bed fits.» ¿Cómo es el cuarto?', [
        no('Muy grande', 'Si solo cabe una cama, ¿sobra espacio?'),
        si('Diminuto'),
        no('Muy ruidoso', 'El ruido sería «loud». Aquí se habla de lo que cabe: el tamaño.'),
      ], 'Los adjetivos que vas a comparar.'),
      4: q('«My sisters argue every day about the TV.» ¿Qué hacen?', [
        no('Están de acuerdo', 'Si estuvieran de acuerdo, no habría nada que contar. ¿Qué pasa cuando dos quieren ver canales distintos?'),
        si('Discuten'),
        no('Argumentan en un debate del colegio', 'Se parece a «argumentar», pero aquí es en casa y por la tele. ¿Suena a debate o a pelea?'),
      ], 'Los verbos de la historia de las dos hermanas.'),
      6: q('¿Cómo se dice «una casa grande» en inglés?', [
        no('«a house big»', 'Es el orden del español, pero en inglés el que describe va en otro lugar. ¿Antes o después de la cosa?'),
        si('«a big house»'),
        no('«a bigs house»', 'En inglés ese tipo de palabra nunca cambia, ni con varias casas.'),
      ], 'Antes de comparar, el adjetivo. Mira.'),
      7: { antes: [{ solo: 'cero', di: 'Dos reglas: el adjetivo va **antes** de la cosa y **nunca** lleva s, aunque sean muchas.' }] },
      8: {
        antes: [{ elige: '¿Cómo dices «Bogotá es más fría que Cali»?', opciones: [
          no('«Bogotá is more cold than Cali»', 'Es traducir «más fría» palabra por palabra. «Cold» es corta: las cortas cambian su final.'),
          si('«Bogotá is colder than Cali»'),
          no('«Bogotá is more colder that Cali»', 'Aquí hay dos marcas a la vez y una palabra equivocada después. «That» no es «que» al comparar.'),
        ], bien: 'Cortas por un lado, largas por otro. Mira.' }],
        despues: [{ vamos: 8, otra: 'Piensa en una maleta: si la palabra es corta, le cabe un -er pegado; si es larga, ya no le cabe y el «more» va en otra maleta adelante. Nunca las dos.' }],
      },
      9: { pistas: ['La palabra termina en -y.', 'Si termina en -y, cambia esa letra antes de agregar el final.'] },
      10: q('«Juan is not as tall as Pedro.» ¿Quién es más alto?', [
        no('Juan', '«Not» le quita algo a Juan. ¿Llega a la altura del otro?'),
        no('Son iguales', 'Serían iguales sin el «not». Esa palabrita cambia todo.'),
        si('El otro, Pedro'),
      ], 'Tan como, y no tan como. Mira.'),
      11: { antes: [{ solo: 'cero', di: 'Traduce despacio: «no es tan rápido como». Luego pregúntate quién gana.' }] },
      12: q('«My bag is not as heavy as yours.» ¿Qué dice lo mismo?', [
        no('«My bag is heavier than yours»', 'Esa voltea quién gana. ¿El mío alcanza el peso del tuyo?'),
        si('«Your bag is heavier than mine»'),
        no('«Our bags are the same»', 'Eso sería sin el «not». Aquí uno de los dos pesa más.'),
      ], 'Dos frases distintas, la misma idea.'),
      13: { pistas: ['Primero di en español quién tiene menos años.', 'Si Pablo tiene menos, ¿cómo es Rita a su lado?'] },
      14: q('¿Cómo dices «la mejor película del año»?', [
        no('«the most good film»', '«Good» es de las rebeldes: no sigue la regla. Cambia entera.'),
        no('«the goodest film»', 'Suena lógico, pero esa palabra no existe. «Good» tiene su propia forma.'),
        si('«the best film»'),
      ], 'El primero de todos. Mira.'),
      15: { pistas: ['«Of the year» compara con todas las películas.', 'Recuerda la forma especial de «good».'] },
      16: {
        antes: [{ elige: '«Lima is warmer than Tunja.» ¿Qué hace la frase?', opciones: [
          no('Escoge la más cálida de todas las ciudades', 'Nombra solo dos ciudades. ¿Hay alguna palabra como «of all» o «in the world»?'),
          si('Compara dos ciudades'),
          no('Dice que las dos son igual de cálidas', 'Para iguales se usa «as… as». Aquí una gana.'),
        ], bien: 'Comparar dos o escoger el primero: dos tareas. Mira.' }],
        despues: [{ vamos: 16, otra: 'Es como un partido y un campeonato: «than» es un partido entre dos equipos; «the -est» es la copa, el ganador de todo el torneo.' }],
      },
      17: { pistas: ['Busca «than», «of» o «in the».', '¿Cuántos entran en juego: dos o un grupo entero?'] },
      18: q('«The tower is taller than the church.» ¿Cómo lo dices empezando por la iglesia?', [
        no('«The church is taller than the tower»', 'Cambiaste quién va primero, pero no la palabra. ¿La iglesia es la más alta?'),
        si('«The church is shorter than the tower»'),
        no('«The church is as tall as the tower»', 'Eso dice que son iguales. Pero la torre le gana.'),
      ], 'Al voltear la frase, la palabra se voltea.'),
      20: { antes: [{ solo: 'cero', di: 'Con cantidades, **higher** es una cifra mayor y **lower**, menor. Compara B con A, línea por línea.' }] },
      21: q('«I live in Neiva and my cousin lives in Tunja. My city is hotter.» ¿De qué ciudad habla «my city»?', [
        no('De Tunja', 'Tunja es la del primo. ¿De quién es «my»?'),
        si('De Neiva'),
        no('De las dos', 'Para las dos se diría «both» o «each city». «My» es de uno solo.'),
      ], 'Cada dato es de uno, del otro o de los dos.'),
      22: { pistas: ['Vuelve a cada oración: ¿de qué ciudad habla?', '«Both» es las dos.'] },
      23: {
        antes: [{ elige: '«Luis never eats meat. Today he ate only rice.» ¿Comió pollo hoy?', opciones: [
          no('No se sabe: el texto no habla de pollo', 'La palabra no está, pero hay pistas. ¿El pollo es carne?'),
          si('No, se deduce de las pistas'),
          no('Sí, el arroz suele ir con pollo', 'Eso lo traes tú de la vida, no del texto. Además, «only rice».'),
        ], bien: 'Escrito, deducido o ausente. Mira.' }],
        despues: [{ vamos: 23, otra: 'Es como mirar por la ventana: si ves calles mojadas, no lo dice nadie, pero deduces que llovió. Si nadie habla de perros, de perros no sabes nada.' }],
      },
      25: q('«Sol says that I talk a lot.» ¿De quién es la idea de que hablo mucho?', [
        no('De quien escribe, porque dice «I»', '«I» es quien escribe, sí, pero mira el verbo de decir: ¿quién dice esa idea?'),
        si('De Sol'),
        no('No se sabe de quién', 'Busca el sujeto de «says». Ahí está.'),
      ], 'Busca el verbo de decir. Mira.'),
      27: q('El texto dice «The library is the quietest place in town». Te dicen que «The library is very loud». ¿Qué lo desmiente?', [
        no('La palabra «library»', 'Esa está en las dos: dice que hablan de lo mismo, no que se contradicen.'),
        no('La palabra «town»', 'Eso solo ubica el lugar. ¿Cuál palabra dice cómo suena?'),
        si('«the quietest»'),
      ], 'La prueba habla de lo mismo y no puede ser cierta a la vez.'),
      29: q('¿Cuál de estas está bien escrita?', [
        no('«This shop is more cheap than that one»', '«Cheap» es corta. ¿Qué le pasa a una palabra corta al comparar?'),
        no('«This shop is cheaper that the other»', 'El final está bien, pero después va otra palabra. «That» no compara.'),
        si('«This shop is cheaper than the other»'),
      ], 'Los tropiezos más comunes. Mira.'),
      30: { pistas: ['Cuenta las sílabas de cada adjetivo.', 'Corta con final pegado, larga con palabra adelante.'] },
      31: q('Un jugo cuesta 2 000 pesos y otro 4 000. ¿Cómo es el de 4 000?', [
        no('«half as expensive»', '«Half» es la mitad. ¿El de 4 000 cuesta la mitad del otro?'),
        si('«twice as expensive»'),
        no('«as expensive as» el otro', 'Eso sería si costaran igual. 4 000 y 2 000 no son lo mismo.'),
      ], 'Comparar con números. Mira.'),
      33: {
        antes: [{ elige: '«Tunja is ___ than Cali.» Opciones: cold, more cold, the coldest, colder. ¿Cuál?', opciones: [
          no('cold', 'Sola no compara nada, y el «than» pide comparar.'),
          no('the coldest', 'Esa escoge el primero de un grupo. ¿Cuántas ciudades hay aquí?'),
          si('colder'),
          no('more cold', '«Cold» es corta: esa forma mezcla la regla de las largas.'),
        ], bien: 'Mira cómo se descarta cada una.' }],
        despues: [{ vamos: 33, otra: 'Es como un candado de dos números: «than» te da el primero (comparar dos) y el largo del adjetivo te da el segundo (final pegado o «more»). Con los dos, abre.' }],
      },
      35: { pistas: ['Si Leo y Sam miden lo mismo, lo que vale para uno vale para el otro.', '¿Quién es más alto que Leo?'] },
    },
    final: { elige: 'Para cerrar: «Medellín is not as big as Bogotá, but it is the most beautiful city of all.» ¿Qué dice quien escribe?', opciones: [
      no('Que Medellín es más grande que Bogotá', 'Mira el «not» antes de «as big as». ¿Quién gana en tamaño?'),
      si('Que Bogotá es más grande, pero Medellín es la más bonita'),
      no('Que Medellín y Bogotá son iguales de grandes', 'Serían iguales sin el «not». Esa palabrita cambia la comparación.'),
      no('Que Bogotá es la más bonita de todas', 'La frase con «the most… of all» habla de otra ciudad. Busca su sujeto.'),
    ], bien: 'Dos se comparan con than o as… as; el primero lleva the. Mira siempre quién tiene más.' },
    nota: 'La regla de corta y larga tiene casos dudosos (como «clever»); aquí van los adjetivos que más salen.',
  };
})();
