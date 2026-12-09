// Clase con tutor de icf-en-base-3 (cosas, familia, casa y calle; a, an y plural; there is y there are; on, under, next to, in).
// Errores de hispanohablante: «library» = librería, «a apple», «there is three…», plural en «a keys».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-base-3'] = {
    saludo: 'Hoy vas a nombrar en inglés tu casa, tu familia y tu calle, y a decir qué hay y dónde está. Tú predices primero; luego lo vemos.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('Ves una silla y quieres decir «esto es una silla». ¿Cuál suena bien?', [
        no('«This is chair»', 'En español dices «una silla», con su «una». ¿Falta algo así antes de «chair»?'),
        si('«This is a chair»'),
        no('«Is a chair this»', 'El sujeto va primero y el verbo después, como en las oraciones que ya viste.'),
      ], 'Mira las cosas de cada día.'),
      1: q('«Umbrella» suena «ambréla». ¿Qué es?', [
        no('Una sombra', 'Va por ahí, pero no es la sombra misma: es algo que llevas y abres cuando llueve.'),
        si('Un paraguas o una sombrilla'),
        no('Un abrigo', 'El abrigo se pone; esto se abre sobre la cabeza.'),
      ]),
      2: { pistas: ['Dos son partes de un cuarto: una para mirar afuera y otra que lo rodea.'] },
      3: q('«My grandfather lives with us.» ¿Quién vive con nosotros?', [
        no('Mi papá', 'Papá es «father». ¿Qué le agrega «grand»?'),
        si('Mi abuelo'),
        no('Mi tío', 'El tío es «uncle». «Grand» marca una generación más arriba.'),
      ]),
      4: { pistas: ['Busca la hermana y la abuela.'] },
      5: q('Para aprender muchas palabras nuevas, ¿qué crees que funciona mejor?', [
        no('Una lista larga en orden alfabético', 'El orden de letras no une las palabras por su sentido. ¿Qué las haría fáciles de recordar?'),
        si('Agruparlas por tema: familia, casa, calle'),
        no('Aprender solo las más largas', 'El tamaño no importa. Mejor que cada palabra tenga vecinas parecidas.'),
      ]),
      6: { pistas: ['Pregúntate: ¿persona, cuarto de la casa o lugar de la ciudad?'] },
      8: {
        antes: [{ elige: '«Bed» es cama y «room» es cuarto. ¿Qué crees que es «bedroom»?', opciones: [
          no('Una tienda de camas', 'No hay tienda aquí. Junta las dos piezas: cuarto de la cama.'),
          si('La habitación donde duermes'),
          no('La sala', 'La sala es para sentarse a charlar. ¿Dónde está la cama?'),
        ], bien: 'Muchos cuartos se arman así. Mira.' }],
        despues: [{ vamos: 8, otra: 'Es como armar con fichas: «bed» + «room» es el cuarto de la cama, «bath» + «room» el del baño. El nombre te dice para qué sirve.' }],
      },
      9: { pistas: ['La comida se prepara en un cuarto que empieza con «k».'] },
      11: {
        antes: [{ elige: 'Vas a la «library». ¿Qué haces allí?', opciones: [
          no('Compro libros', 'Es un falso amigo: suena a «librería», pero ahí no se vende. ¿Qué haces con los libros allí?'),
          si('Leo o presto libros'),
          no('Compro remedios', 'Los remedios se compran en «drugstore».'),
        ], bien: 'Ojo con esa. Mira la calle.' }],
        despues: [{ vamos: 11, otra: 'Truco para no caer: «library» se parece a «libre», y en la biblioteca los libros son libres, no cuestan. La que vende es «bookshop».' }],
      },
      12: { pistas: ['Una es de remedios, otra de pan, otra de libros y otra dice dónde.'] },
      13: q('¿En qué grupo va «garage»?', [
        no('Calle, porque guarda un carro', 'El carro es de afuera, pero el lugar donde se guarda, ¿de qué es parte?'),
        si('Casa'),
        no('Familia', 'Familia es para personas. ¿Es una persona?'),
      ]),
      14: { pistas: ['Primero piensa qué quiere decir cada una.'] },
      15: q('«My aunt is a nurse. ___ works at night.» ¿Qué pronombre va?', [
        no('«He»', 'Esa es para un hombre. ¿La tía es hombre?'),
        si('«She»'),
        no('«They»', 'Esa es para varios. ¿Cuántas tías hay?'),
      ]),
      16: { pistas: ['Uno pide varios, otro un hombre y otro una mujer.'] },
      17: q('¿Cuál crees que está bien: «a apple» o «an apple»?', [
        no('«a apple»', 'Dilo en voz alta: dos vocales seguidas chocan. El inglés pone algo para separarlas.'),
        si('«an apple»'),
        no('Las dos están bien', 'El inglés escoge según el sonido que viene. ¿Con qué sonido empieza «apple»?'),
      ]),
      18: { antes: [{ solo: 'cero', di: 'Lee cada palabra en voz alta: si empieza con sonido de vocal, a, e, i, o, u, va «an».' }] },
      19: q('Tienes tres cajas. «Box» termina en «x». ¿Cómo crees que se dice?', [
        no('«three box»', 'Con varias, la palabra cambia en inglés. ¿Qué le falta?'),
        no('«three boxs»', 'Casi. Intenta decir «boxs» en voz alta: se traba. Esa terminación necesita una letra más.'),
        si('«three boxes»'),
      ]),
      20: { pistas: ['«Orange» empieza con vocal.'] },
      21: q('En español «hay» sirve para uno o para varios. ¿Y en inglés?', [
        no('Una sola forma para todo', 'En inglés el verbo cambia con la cantidad, como «is» y «are».'),
        si('«There is» para uno y «there are» para varios'),
        no('Se dice «have», que es tener', '«Have» es tener, no haber. Es un error muy común al traducir palabra a palabra.'),
      ]),
      22: { pistas: ['Cuenta las cosas y mira si aparece «any».'] },
      23: {
        antes: [{ elige: '«___ four chairs in the kitchen.» ¿Qué va?', opciones: [
          no('«There is»', 'Esa forma va con una sola cosa. ¿Cuántas sillas hay?'),
          si('«There are»'),
          no('«It has»', 'Traducir «hay» como «tiene» suena a español. El inglés tiene una expresión fija para «hay».'),
        ], bien: 'Mira cómo se cuenta.' }],
        despues: [{ vamos: 23, otra: 'Piensa en un inventario: cuentas lo que hay. Si anotas un 1, «there is»; si anotas 2 o más, «there are»; si anotas 0, lleva «n\'t».' }],
      },
      24: { pistas: ['La última dice que no hay: lleva «n\'t».'] },
      25: q('El gato está metido en la caja. ¿Qué palabra usas?', [
        no('«on the box»', 'Esa es encima de la caja, sobre la tapa. ¿El gato está afuera o adentro?'),
        si('«in the box»'),
        no('«under the box»', 'Esa es debajo de la caja.'),
      ]),
      26: { antes: [{ solo: 'cero', di: '«Next to» son dos palabras que juntas quieren decir **al lado de**. Pon al gato junto a la silla, no encima.' }] },
      27: q('«The ball is under the car.» ¿Dónde está el balón?', [
        no('Encima del carro', 'Encima es «on». «Under» es lo contrario.'),
        si('Debajo del carro'),
        no('Dentro del carro', 'Dentro es «in». Piensa en «underground», bajo tierra.'),
      ]),
      28: { pistas: ['Mira las primeras palabras de cada línea.'] },
      29: q('«There ___ a small window in the bathroom.» ¿Qué va?', [
        no('«are»', 'Esa forma es para varias. ¿Cuántas ventanas hay?'),
        si('«is»'),
        no('«have»', '«There have» no existe para decir «hay».'),
      ]),
      30: { pistas: ['Cuenta las cosas y en la última busca dónde está.'] },
      31: q('El texto dice «The ball is under the piano». Alguien afirma «The ball is on the piano». ¿Es verdad?', [
        no('Sí: habla del mismo balón y del mismo piano', 'Que coincidan las cosas no basta. Compara la palabra que dice el lugar.'),
        si('No: cambia la palabra de lugar'),
        no('No se puede saber', 'El texto sí habla del balón. Compara palabra por palabra.'),
      ]),
      32: { pistas: ['Busca la oración del libro y mira su palabra de lugar.'] },
      33: q('«Nurse» es enfermera. ¿Dónde crees que suele trabajar?', [
        no('En un colegio', 'Puede haber enfermeras en un colegio, pero el lugar típico es otro. ¿Dónde están los enfermos?'),
        si('En un hospital'),
        no('En un restaurante', 'Allí trabaja el «cook». ¿Quién cuida a los enfermos?'),
      ]),
      34: { pistas: ['La palabra del oficio se parece a su lugar o a lo que hace.'] },
      35: {
        antes: [{ elige: 'El texto dice que tu tía es profesora en un colegio. ¿Qué pasa con «She works with students»?', opciones: [
          no('Está escrita', 'Busca esas palabras: ¿aparece «students»?'),
          si('Se deduce'),
          no('No aparece', 'Piensa: una profesora en un colegio, ¿con quién trabaja?'),
        ], bien: 'Mira las tres clases.' }],
        despues: [{ vamos: 35, otra: 'Como cuando ves a alguien con paraguas mojado: no te dijo que llueve, pero lo deduces. Si nada lo insinúa, simplemente no aparece.' }],
      },
      36: { antes: [{ solo: 'cero', di: 'Si algo está «opposite» tu casa, está justo enfrente. Pregúntate: ¿eso queda cerca o lejos?' }] },
      37: q('Te preguntan qué trabajo tiene el tío. Un párrafo empieza «My uncle\'s job…». ¿Dónde buscas?', [
        no('En el primer párrafo, siempre', 'El primero suele presentar a quien escribe. ¿Qué palabra de la pregunta ves en otro comienzo?'),
        si('En el párrafo que empieza con «job»'),
        no('Hay que leer todo palabra por palabra', 'No hace falta. Los comienzos anuncian el tema: busca el que promete la respuesta.'),
      ]),
      38: { pistas: ['Un comienzo habla de la casa, otro de afuera y otro de quien escribe.'] },
      39: q('¿Cuál está bien escrita?', [
        no('«There is two beds»', 'Dos camas son varias. ¿Qué forma va con varias?'),
        no('«a keys»', 'La «a» es solo para una. ¿Cuántas llaves hay?'),
        si('«an apple»'),
      ]),
      40: { pistas: ['Revisa si es uno o son varios, y con qué letra empieza.'] },
      41: q('Definición: «a room where you cook». ¿Cuál es?', [
        no('bedroom', 'Ese es el cuarto de la cama. ¿Allí cocinas?'),
        no('garden', 'El jardín no es un cuarto: está afuera.'),
        si('kitchen'),
      ]),
      42: { pistas: ['«Ill» es enfermo.'] },
      43: { pistas: ['«In» es dentro.'] },
    },
    final: { elige: 'Para cerrar: en tu sala hay una lámpara al lado del sofá y dos gatos debajo. ¿Cuál lo dice bien?', opciones: [
      no('«There is a lamp next to the sofa and there is two cats on it»', 'Dos errores: los gatos son varios, y «on» sería encima. ¿Dónde están?'),
      si('«There is a lamp next to the sofa and there are two cats under it»'),
      no('«It has a lamp next to the sofa and two cat under it»', '«It has» traduce «tiene», no «hay», y dos gatos llevan plural.'),
    ], bien: 'Contar, la palabra de lugar justa y «a» o «an»: ya describes tu casa.' },
    nota: '«Drugstore» es más de Estados Unidos; en Inglaterra se dice «chemist». Las pronunciaciones con letras del español son aproximadas.',
  };
})();
