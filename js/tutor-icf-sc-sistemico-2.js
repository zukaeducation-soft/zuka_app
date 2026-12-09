// Clase con tutor de icf-sc-sistemico-2 (dimensiones de un problema, choques entre ellas, ceder y el paso del tiempo).
// Antes de cada explicación va una predicción con casos del día a día (una fábrica, las ventas en la acera, una veda, un páramo).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-sistemico-2'] = {
    saludo: 'Hoy vas a girar un problema como un dado y ver todas sus caras: dinero, naturaleza, costumbres, normas. Y a ver cuáles chocan. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Una fábrica da empleo al pueblo, pero ensucia el río. ¿Es un problema económico o ambiental?', [
        no('Solo económico: lo importante es el empleo', 'Si miras solo el sueldo, ¿qué les pasa a los peces? Hay más de una cara.'),
        no('Solo ambiental: lo importante es el río', 'Si miras solo el agua, ¿qué les pasa a las familias que viven de la fábrica?'),
        si('Las dos cosas a la vez, y quizá más'),
      ], 'Mira las caras del dado.'),
      2: q('Un proyecto da empleo, seca un humedal, tapa un camino sagrado y no tiene un permiso. ¿Cuántas dimensiones toca?', [
        no('Una: la económica', 'El empleo es solo una cara. ¿Qué tienen que ver el humedal y el permiso con la plata?'),
        no('Dos: económica y ambiental', 'Vas bien, pero ¿y el camino sagrado? ¿Y el permiso que falta?'),
        si('Cuatro: económica, ambiental, cultural y legal'),
      ]),
      4: q('Prohíben vender en la acera. ¿Qué crees que pasa?', [
        no('Todos ganan: se camina mejor', 'Se camina mejor, sí. ¿Y las familias que vivían de esos puestos?'),
        si('Mejora el paso, pero muchas familias pierden su ingreso'),
        no('Nadie gana: es una mala medida', 'Algo sí mejora. ¿Quién camina más cómodo ahora?'),
      ], 'Eso es un choque entre dimensiones. Mira.'),
      5: { antes: [{ solo: 'cero', di: 'Nombrar un choque es decir dos cosas: qué gana y qué se pierde. Busca la frase que diga las dos.' }] },
      6: {
        antes: [{ elige: 'Hay tres opciones para los puestos de la acera: prohibir todo, no tocar nada, o puestos por turnos con una franja libre. ¿Cuál dura más?', opciones: [
          no('Prohibir todo', 'Los peatones ganan, pero los vendedores lo pierden todo. ¿Lo van a aceptar?'),
          no('No tocar nada', 'Los vendedores siguen, pero la acera sigue tapada. ¿Qué dicen los peatones?'),
          si('Turnos y una franja libre'),
        ], bien: 'Mira qué cede cada opción.' }],
        despues: [{ vamos: 6, otra: 'Es como repartir la última pizza entre tres: nadie se come la mitad, pero todos comen algo y nadie se va bravo.' }],
      },
      8: {
        antes: [{ elige: 'Se prohíbe pescar en una ciénaga tres meses al año para que los peces se reproduzcan. ¿Los pescadores pierden?', opciones: [
          no('Sí, y pierden para siempre', 'Piensa qué pasa con los peces cuando los dejan crecer. ¿Habrá más o menos para pescar después?'),
          si('Pierden ahora, pero pueden ganar después'),
          no('No pierden nada', 'Esos tres meses no pueden pescar. ¿De qué viven mientras tanto?'),
        ], bien: 'Mira el tiempo como otra dimensión.' }],
        despues: [{ vamos: 8, otra: 'Es como guardar parte de tu mesada: hoy tienes menos para gastar, pero en unos meses te alcanza para algo grande. Y si alguien te ayuda mientras ahorras, mejor.' }],
      },
      10: q('Un municipio quiere hacer un aeropuerto en un páramo para traer turistas. ¿Qué dimensiones chocan?', [
        no('La política: quién decide', 'Quién decide importa, pero no es lo que choca aquí. ¿Qué gana y qué se pierde?'),
        no('Ninguna: todos ganan con turistas', 'El caso muestra algo que se pierde. ¿Qué da un páramo?'),
        si('La económica y la ambiental'),
      ], 'Mira por qué caen las otras.'),
      11: { pistas: ['Pregúntate qué se pierde que no se puede volver a comprar.', 'Las casas viejas guardan la historia del barrio. ¿Qué dimensión cuida eso?'] },
    },
    final: { elige: 'Para cerrar: una ciudad quiere un relleno sanitario cerca de una vereda. Da empleo, pero huele y afecta el agua. ¿Qué propuesta atiende más dimensiones?', opciones: [
      no('Hacerlo igual: el empleo es lo primero', 'Atiende lo económico, pero ¿y el agua y la gente de la vereda?'),
      no('No hacer nada y dejar la basura donde está', 'Eso no resuelve dónde va la basura. ¿Quién gana con eso?'),
      si('Hacerlo con control del agua, empleo para la vereda y revisión cada año'),
    ], bien: 'Caras, choques, tiempo y ceder: así se mira un problema completo.' },
    nota: 'Hay otras formas de nombrar las dimensiones; aquí se usan seis: económica, ambiental, social, cultural, legal y política.',
  };
})();
