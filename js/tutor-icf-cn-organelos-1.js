// Clase con tutor de icf-cn-organelos-1 (niveles del ser vivo, partes de la célula, organelos, célula animal, vegetal y bacteria).
// Antes de cada explicación va una predicción; los errores son ideas previas reales: la bacteria con núcleo, plantas sin mitocondrias.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-organelos-1'] = {
    saludo: 'Hoy vas a entrar a una célula y conocer a sus trabajadores: quién guarda los planos, quién da energía y quién arma. Tú predices primero.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Tu corazón está hecho de piezas más pequeñas. ¿Cuál es la pieza más pequeña que sigue viva?', [
        no('El tejido', 'Un tejido es un grupo de algo que trabaja junto. ¿Grupo de qué?'),
        si('La célula'),
        no('El órgano', 'El corazón mismo es un órgano: es lo más grande de esta lista, no lo más pequeño.'),
      ], 'Mira cómo se arma un ser vivo.'),
      2: { antes: [{ solo: 'cero', di: 'Piensa en un edificio: ladrillos forman muros y muros forman cuartos. La célula es el ladrillo, el tejido el muro y el órgano el cuarto.' }] },
      3: q('Miras la piel de tu mejilla a simple vista y se ve lisa. ¿Qué verías al microscopio?', [
        no('Lo mismo, solo que más grande', 'El microscopio agranda, y al agrandar aparecen bordes que no se veían. ¿Qué podrían ser?'),
        si('Muchas unidades separadas: células'),
        no('Átomos sueltos', 'Un microscopio de colegio no alcanza a ver átomos: son muchísimo más pequeños que una célula.'),
      ], 'Mira lo que aparece.'),
      5: q('Toda célula necesita algo que la envuelva y decida qué entra. ¿Cómo crees que es?', [
        no('Una cáscara dura que no deja pasar nada', 'Si no dejara pasar nada, ¿cómo entraría el alimento?'),
        si('Una capa fina que deja pasar unas cosas y frena otras'),
        no('No tiene nada: es un hueco abierto', 'Sin borde, todo lo de adentro se regaría. Algo tiene que contenerlo.'),
      ], 'Mira las tres partes básicas.'),
      7: q('Una célula necesita energía para trabajar. ¿Qué organelo crees que se la entrega lista para usar?', [
        no('El núcleo', 'El núcleo guarda las instrucciones, como un archivo. ¿Un archivo da energía?'),
        si('La mitocondria'),
        no('La membrana', 'La membrana decide qué entra y qué sale, como una portería. No fabrica energía.'),
      ], 'Cada organelo tiene su oficio. Míralos.'),
      8: { antes: [{ solo: 'cero', di: 'Recuerda dos oficios: los **ribosomas** arman proteínas y las **mitocondrias** sacan del alimento la energía que la célula usa.' }] },
      9: q('En un dibujo de célula hay formas alargadas con pliegues por dentro. ¿Qué son?', [
        no('Ribosomas', 'Los ribosomas se dibujan como puntitos negros, muy pequeños. ¿Esto es un puntito?'),
        no('El núcleo', 'El núcleo suele ser la esfera grande. Lo que buscas es alargado y plegado.'),
        si('Mitocondrias'),
      ], 'Mira la forma y el lugar de cada parte.'),
      10: { pistas: ['Una es la línea que encierra todo, otra un punto y otra tiene pliegues.'] },
      11: q('Si la célula fuera un taller, ¿qué parte sería el archivo con los planos?', [
        no('La mitocondria', 'La mitocondria es más bien la planta eléctrica. ¿Dónde se guardan las instrucciones?'),
        si('El núcleo'),
        no('El ribosoma', 'El ribosoma sigue los planos, no los guarda: es el que ensambla.'),
      ], 'Cada tarea con su encargado.'),
      13: q('Un tallo de hierba se sostiene derecho sin tener huesos. ¿Qué crees que tienen sus células que no tienen las tuyas?', [
        no('Huesos muy pequeños', 'Las plantas no tienen huesos, ni grandes ni pequeños. Algo más las mantiene firmes.'),
        si('Una pared firme y una bolsa grande de agua'),
        no('Más mitocondrias', 'Tus células también tienen mitocondrias. Busca algo que tus células no tengan.'),
      ], 'La célula vegetal suma tres cosas propias.'),
      14: { antes: [{ solo: 'cero', di: 'Primero tacha lo que tienen las dos clases de célula. Lo que quede es lo propio de la hoja.' }] },
      15: q('Vas a construir una célula de hoja a partir de una animal. ¿Qué no le hace falta agregar?', [
        no('La pared', 'Sin pared la hoja no tendría forma firme. ¿Esa sí la necesita?'),
        no('Los cloroplastos', 'Está en una hoja que recibe luz. ¿No le servirían para fabricar azúcar?'),
        si('Un flagelo para nadar'),
      ], 'Construyámosla pieza por pieza.'),
      16: { pistas: ['La vacuola es una bolsa de agua que empuja contra la pared.', 'Si esa bolsa se vacía, ¿qué pasa con la firmeza?'] },
      17: q('Una bacteria tiene ADN. ¿Dónde crees que lo guarda?', [
        no('En su núcleo, como todas', 'Ahí está la gran diferencia de la bacteria. ¿Tendrá núcleo?'),
        si('Suelto en una zona del citoplasma'),
        no('En sus mitocondrias', 'La bacteria es tan sencilla que no tiene mitocondrias.'),
      ], 'Mira lo que tiene y lo que le falta.'),
      18: { antes: [{ solo: 'cero', di: 'Dos palabras: **eucariota** es la célula con núcleo; **procariota**, la que no lo tiene. Pro suena a «antes»: las primeras células no tenían núcleo.' }] },
      19: q('Ordena del más grande al más pequeño: virus, bacteria, glóbulo rojo y célula de hoja. ¿Cuál es el más pequeño?', [
        no('La bacteria', 'La bacteria es pequeña, pero hay algo todavía más chiquito que la infecta.'),
        si('El virus'),
        no('El glóbulo rojo', 'Un glóbulo rojo mide unas 7 micras. Hay dos cosas en la lista más pequeñas.'),
      ], 'Mira los tamaños en micrómetros.'),
      20: {
        antes: [{ elige: 'Una célula mide 30 micrómetros y una bacteria, 5. ¿Cuántas bacterias caben en fila a lo ancho de la célula?', opciones: [
          no('150 bacterias', 'Multiplicaste. Con 150 bacterias de 5 la fila sería mucho más ancha que la célula.'),
          no('25 bacterias', 'Restaste. Restar dice cuánto sobra, no cuántas caben.'),
          si('6 bacterias'),
        ], bien: 'Míralas una al lado de la otra.' }],
        despues: [{ vamos: 20, otra: 'Es como cuántos carros de 5 metros caben en una cuadra de 30: no sumas ni multiplicas, preguntas cuántas veces cabe uno en el total.' }],
      },
      21: { pistas: ['Pregunta cuántas veces cabe el número pequeño en el grande.'] },
      22: {
        antes: [{ elige: 'Una célula ya no puede armar proteínas nuevas. ¿Qué parte falló?', opciones: [
          no('Las mitocondrias', 'Si fallaran, faltaría energía. Aquí lo que falta son proteínas. ¿Quién las ensambla?'),
          si('Los ribosomas'),
          no('La membrana', 'La membrana controla lo que entra. Las proteínas se arman adentro, en otro lugar.'),
        ], bien: 'Del efecto se deduce quién falló.' }],
        despues: [{ vamos: 22, otra: 'Es como cuando se va la luz en un barrio: miras qué dejó de funcionar y así sabes si fue el transformador, el cable o el bombillo.' }],
      },
      23: { pistas: ['Una tarea es de portería; la otra, de ensamblar.'] },
      24: q('Una célula de raíz es vegetal. ¿Tendrá cloroplastos?', [
        no('Sí: todas las células vegetales los tienen', 'Los cloroplastos usan la luz. ¿Llega luz bajo tierra?'),
        si('No: bajo tierra no hay luz que usar'),
        no('Sí, pero apagados', 'No es que estén apagados: una célula conserva lo que le sirve para su trabajo.'),
      ], 'Hay células que se salen de la regla.'),
      26: q('Un compañero dice que las plantas no tienen mitocondrias porque ya tienen cloroplastos. ¿Qué opinas?', [
        no('Tiene razón: los cloroplastos las reemplazan', 'Los cloroplastos hacen azúcar con luz. ¿Quién saca la energía de ese azúcar de noche?'),
        si('Se equivoca: las plantas tienen las dos'),
        no('Tiene razón: solo los animales necesitan energía', 'Una planta crece, abre flores y mueve agua. Todo eso gasta energía.'),
      ], 'Es uno de cuatro errores comunes.'),
      28: q('Al microscopio ves células sin núcleo. ¿De qué ser vivo vienen?', [
        no('De un hongo', 'Los hongos tienen células con núcleo. Busca uno que no lo tenga.'),
        no('De una planta', 'La planta tiene pared, pero también núcleo. Esa pista no basta.'),
        si('De una bacteria'),
      ], 'Así lo pregunta el examen.'),
      29: { antes: [{ solo: 'cero', di: 'Usa la pista que descarta más: con núcleo, no es bacteria; sin pared, no es planta ni hongo.' }] },
    },
    final: { elige: 'Para cerrar: encuentras una célula con núcleo, pared y cloroplastos. ¿De dónde viene?', opciones: [
      no('De un animal', 'Las células animales no tienen pared ni cloroplastos.'),
      no('De una bacteria', 'Una bacteria no tiene núcleo. Esta sí.'),
      si('De la parte verde de una planta'),
    ], bien: 'Mira qué partes tiene y para qué sirven: así reconoces cualquier célula.' },
    nota: 'Los dibujos de células son esquemas: en la realidad los organelos están apretados, se mueven y no tienen colores. Los tamaños en micrómetros son valores típicos.',
  };
})();
