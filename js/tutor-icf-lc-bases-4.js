// Clase con tutor de icf-lc-bases-4 (textos largos: un párrafo a la vez, el mapa, leer primero la pregunta, resumir, la palabra
// clave, ordenar un proceso y sellar cada opción en las preguntas EXCEPTO).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-bases-4'] = {
    saludo: 'Hoy vas a ver que un texto largo no es un muro: con un mapa de sus párrafos y leyendo bien la pregunta, vas derecho a la respuesta. Yo pregunto y tú lo pruebas en la hoja.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Una pregunta dice: «**Según el párrafo 2**, ¿dónde hacen nido los pájaros?». ¿Por dónde empiezas a buscar?', [
        no('Releo todo el texto desde el principio', 'La pregunta ya te dio una dirección. ¿Para qué recorrer todo el texto?'),
        si('Voy derecho al párrafo 2'),
        no('Respondo con lo que sé de pájaros', '«Según» pide lo que dice esa parte del texto, no lo que tú sabes. ¿Qué parte te señala?'),
      ], 'Así van juntos el texto y sus preguntas. Mira.'),
      2: q('Te toca un texto de cinco párrafos. ¿Cuál es la mejor forma de leerlo?', [
        no('De un tirón, sin parar', 'Al final de un tirón se te mezclan las partes. ¿Y si te detienes un momento en cada una?'),
        si('Párrafo a párrafo, poniéndole a cada uno una etiqueta'),
        no('Solo el primero y el último', 'En los del medio puede estar justo el dato que te piden. ¿Cómo los tienes presentes sin releer?'),
      ], 'Mira cómo se etiqueta cada párrafo.'),
      4: q('El párrafo 3 de un texto sobre el agua dice cómo la limpian antes de llegar a las casas. ¿Qué etiqueta le pones?', [
        no('Presenta el tema', 'Presentar es lo que hace el que abre el texto. Este ya está en la mitad: ¿qué cuenta?'),
        si('Explica cómo se limpia el agua'),
        no('Cierra con una invitación', 'Un cierre suele ir al final y pedirte algo. ¿Este te pide algo?'),
      ], 'Cinco etiquetas cortas forman el mapa. Mira.'),
      6: q('Ante un texto largo con preguntas, ¿qué lees primero?', [
        no('Las opciones de respuesta', 'Sin saber qué te piden, las opciones solo confunden. ¿Qué te dice dónde y qué buscar?'),
        si('La pregunta'),
        no('Solo el título', 'El título dice el tema, pero no qué te van a preguntar. ¿Qué te guía hacia un párrafo?'),
      ], 'La pregunta tiene partes que guían. Mira.'),
      8: {
        antes: [{ elige: '«En el párrafo 4 están todos los animales de la finca, **EXCEPTO**…» ¿Qué te piden de verdad?', opciones: [
          no('Todos los animales del párrafo 4', '«Están todos» anuncia una lista, pero ¿qué pide la palabra en mayúsculas?'),
          si('El animal que no se nombra en el párrafo 4'),
          no('El animal más importante de la finca', 'Nadie habla de importancia. «Excepto» significa «menos»: ¿menos cuál?'),
        ], bien: 'Dónde, de qué y cuál: las tres partes de la orden. Mira.' }],
        despues: [{ vamos: 8, otra: 'Es como una dirección: «calle 4» es dónde, «la casa azul» es de qué, y «la que NO tiene perro» es cuál. Si te saltas el NO, tocas la puerta equivocada.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Busca tres cosas en la pregunta: un número de párrafo (dónde), el asunto (de qué) y una palabra como NO o EXCEPTO (cuál).' }] },
      10: q('Tienes el mapa de un texto: empezó pequeña, creció, hoy es grande, quiere ir a los barrios. ¿Qué es un buen resumen?', [
        no('Copiar el párrafo más largo', 'Un párrafo es una sola parte. ¿Cubre lo de los otros?'),
        si('Juntar las etiquetas en orden'),
        no('Contar todos los detalles', 'Un resumen con todos los detalles ya no es corto. ¿Qué dejas por fuera?'),
      ], 'Las etiquetas juntas son el resumen. Mira.'),
      12: q('Un párrafo habla del cuidado al transportar banano. Un resumen dice «**ningún** banano se daña nunca». ¿Qué tal?', [
        no('Justo: cubre todo', '¿El párrafo promete que ninguno se daña? Busca esa promesa.'),
        no('Corto: un detalle', 'Un detalle se queda en una parte. Este, ¿se queda corto o promete de más?'),
        si('Exagera'),
      ], 'Corto, justo o exagerado. Mira.'),
      14: q('Resumes cómo se hace la sal: entra el agua, se seca y se vende. Una oración dice que el trabajador usa botas negras. ¿Va?', [
        no('Sí: todo lo del texto va', 'Si todo fuera, el resumen sería igual de largo que el texto. ¿Las botas cambian el viaje de la sal?'),
        si('No: no es un paso del proceso'),
        no('Sí: da color a la historia', 'Dar color no es lo que busca un resumen. ¿Qué pasa si la quitas?'),
      ], 'Una idea por cada parte, lo demás se tacha. Mira.'),
      15: { pistas: ['Tapa cada oración con el dedo: si el camino de la lana se entiende igual, esa sobra.', 'Una tienda y un perro, ¿cambian lo que le pasa a la lana?'] },
      16: q('Preguntan «¿qué **quieren hacer** los organizadores?» y tu mapa dice: 1 inicio, 2 crecimiento, 3 hoy, 4 planes. ¿A cuál vas?', [
        no('Al 1: ahí empieza todo', 'El comienzo cuenta cómo nació. ¿«Quieren hacer» habla del pasado o del futuro?'),
        no('Al 3: lo que pasa hoy', 'Hoy es lo que ya es. Lo que quieren hacer todavía no pasa: ¿qué etiqueta habla de eso?'),
        si('Al 4'),
      ], 'El mapa te lleva directo. Mira.'),
      18: q('Pregunta: «¿Qué **dificultad** tiene el museo?». Ningún comienzo de párrafo dice «dificultad». ¿Qué buscas?', [
        no('Me rindo: no está', 'El texto puede decir lo mismo con otra palabra. ¿Cómo más se le dice a una dificultad?'),
        si('Un comienzo con una palabra parecida, como «problema»'),
        no('El primer párrafo, por si acaso', 'Ir por si acaso es adivinar. Busca la palabra que signifique casi lo mismo.'),
      ], 'La palabra clave puede venir disfrazada. Mira.'),
      20: q('Para hacer queso: echar cuajo, calentar la leche, llenar el molde, sacar el suero. ¿Qué va primero?', [
        no('Llenar el molde', '¿Qué echarías en el molde si la leche todavía no ha cambiado?'),
        no('Sacar el suero', 'El suero es lo que queda después de que la leche espesa. ¿Ya espesó al empezar?'),
        si('Calentar la leche'),
      ], 'Las palabras de tiempo y la lógica ordenan. Mira.'),
      21: { pistas: ['Fíjate en la palabra de tiempo con que empieza cada paso.', 'No se fríe algo antes de lavarlo y salarlo. ¿Qué paso tiene que ir antes de la sartén?'] },
      22: q('«El mercado vende frutas, verduras y queso.» Pregunta: vende todo esto, **EXCEPTO**: frutas, verduras, queso, pescado. ¿Cómo la resuelves?', [
        no('Elijo lo que un mercado no suele vender', 'Lo que suele o no suele no importa. ¿Qué dice este texto?'),
        si('Busco cada opción en el texto: la que no está es la respuesta'),
        no('Elijo la primera que encuentre en el texto', 'La que encuentras está, y te piden la que no. Lee otra vez «excepto».'),
      ], 'Así se resuelve un EXCEPTO. Mira.'),
      24: {
        antes: [{ elige: 'Un taller presta herramientas y enseña a arreglar frenos. Opción: «vende bicicletas nuevas». Un taller podría venderlas. ¿La sellas?', opciones: [
          no('Sí: es lógico que un taller venda', 'Lo lógico no es un párrafo. ¿Puedes ponerle al lado el número donde lo dice?'),
          si('No: ningún párrafo la dice'),
          no('Sí, en el párrafo 1, con las herramientas', 'El párrafo 1 habla de prestar, no de vender. ¿Prestar y vender son lo mismo?'),
        ], bien: 'Sellar es ponerle a cada opción su párrafo. Mira.' }],
        despues: [{ vamos: 24, otra: 'Es como revisar el equipaje en el aeropuerto: cada maleta lleva su etiqueta con el número del vuelo. La que llega sin etiqueta no viajó en ese avión.' }],
      },
      26: q('Te preguntan por el párrafo 1 y recuerdas un dato muy claro del párrafo 2. ¿Lo usas?', [
        no('Sí: un dato claro es un buen dato', 'Claro, pero ¿de qué párrafo te preguntaron? Un dato de otro lado responde otra pregunta.'),
        si('No: vuelvo al párrafo 1'),
        no('Sí, si suena a respuesta', 'Sonar bien no basta. ¿De dónde tiene que salir la respuesta?'),
      ], 'Ese es uno de cuatro errores por afán. Mira.'),
      28: q('Mapa: 1 cómo nació el club, 2 quiénes van, 3 qué leen, 4 qué les falta. ¿Dónde buscas qué libros leen?', [
        no('En el 2: ahí están los lectores', 'El 2 habla de las personas. ¿Habla de los libros?'),
        si('En el 3'),
        no('En el 4: ahí piden libros', 'El 4 habla de lo que les falta. Te preguntan lo que ya leen.'),
      ], 'El mapa responde. Mira cómo caen las opciones.'),
    },
    final: { elige: 'Para cerrar: texto de 5 párrafos y la pregunta «En el párrafo 3, el colegio hace todo esto, EXCEPTO…». ¿Qué haces?', opciones: [
      no('Leo las opciones y elijo la más rara', 'La más rara para ti no es la que falta en el texto. ¿Dónde tienes que buscar?'),
      no('Releo los cinco párrafos con calma', 'La pregunta ya te dijo dónde. ¿Para qué gastar tiempo en los otros cuatro?'),
      si('Voy al párrafo 3 y sello cada opción: la que no tiene sitio es la respuesta'),
    ], bien: 'Dónde, de qué y cuál; mapa, resumen y sellos: un texto largo ya no te asusta.' },
    nota: 'En la lección los textos son cortos y los mapas ya vienen hechos para ver el método. Con un texto real, el mapa lo armas tú en una pasada.',
  };
})();
