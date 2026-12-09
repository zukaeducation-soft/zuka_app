// Clase con tutor de icf-lc-discontinuo-1 (textos discontinuos: infografías, tamaño y color, números con su total y lo
// que una tabla no dice). Antes de cada explicación, una predicción sobre cómo se lee la pieza.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-discontinuo-1'] = {
    saludo: 'Hoy vas a leer textos que no van en fila: carteles, tablas, etiquetas. Yo pregunto, tú miras cada pieza y descubrimos juntos qué dice y qué no.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Una noticia y un cartel de precios de la tienda. ¿Cómo lees el cartel?', [
        no('Renglón por renglón, de principio a fin, como la noticia', 'Piensa en la última vez que miraste un menú. ¿Leíste todo en orden o fuiste directo al plato?'),
        si('Saltando al dato que buscas'),
        no('Solo miro los dibujos', 'En un cartel los números importan mucho. ¿Cómo encuentras el precio que te interesa?'),
      ], 'Esa forma de leer tiene nombre. Mira.'),
      2: q('Una infografía sobre el sueño de los perros trae al final, en letra chica: «Datos de 60 perros de ciudad». ¿Para qué sirve esa nota?', [
        no('Para rellenar el espacio', 'Si sobrara, no la pondrían. ¿Valdrían igual los datos para un perro de finca?'),
        si('Para decir de dónde salen los datos'),
        no('Para dar la idea principal', 'La idea principal suele estar arriba y en grande. La nota hace un oficio más chiquito, pero importante.'),
      ], 'Cada parte tiene su oficio. Mira las demás.'),
      4: q('Un aviso dice «¡Gratis!» en letra enorme y, abajo, en letra diminuta: «Aplican condiciones». ¿Por qué crees que lo diseñaron así?', [
        no('Porque no cabía más grande', 'Había espacio de sobra para la palabra gratis. ¿Qué querían que vieras primero y qué de último?'),
        si('Para que veas lo que conviene y casi no leas lo demás'),
        no('Porque lo pequeño no importa', 'Las condiciones pueden cambiarlo todo. ¿Será que no importa, o que no conviene que lo mires?'),
      ], 'La forma también habla. Mira.'),
      6: {
        antes: [{ elige: 'Barrio A: 30 robos. Barrio B: 20. ¿En cuál es más peligroso vivir?', opciones: [
          no('En el A, porque tiene más robos', 'Te falta un dato: ¿cuánta gente vive en cada barrio? Treinta entre muchísimos no es lo mismo que treinta entre pocos.'),
          no('Son iguales: la diferencia es pequeña', 'No se puede decir sin saber de cuántas personas hablamos. ¿Qué número te hace falta?'),
          si('No se sabe todavía: falta saber cuánta gente vive en cada uno'),
        ], bien: 'Mira qué pasa cuando aparece ese dato.' }],
        despues: [{ vamos: 6, otra: 'Es como dos ollas de sopa: 3 cucharadas de sal en una olla gigante saben suave; 2 en una ollita quedan saladísimas.' }],
      },
      7: { pistas: ['No compares 6 con 5: compara qué parte del curso es cada número.', 'Saca la fracción de cada curso y simplifícala: ¿cuál parte es mayor?'] },
      8: {
        antes: [{ elige: 'En abril se vendió el triple de sombrillas y hubo el triple de gripas que en enero. ¿Qué puedes afirmar con solo esa tabla?', opciones: [
          no('Que las sombrillas causan gripa', 'Que dos cosas suban juntas no dice que una cause la otra. ¿La tabla habla de causas?'),
          no('Que en abril llovió más', 'Puede ser cierto, pero mira bien: ¿la tabla dice algo de lluvia?'),
          si('Que en abril se vendió el triple de sombrillas'),
        ], bien: 'Mira cuál se queda en los números.' }],
        despues: [{ vamos: 8, otra: 'En verano se vende más helado y hay más quemaduras de sol. Nadie se quema por comer helado: las dos cosas suben por otra razón.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Un truco: lee cada opción y pregúntate «¿esto lo veo en los números o lo estoy suponiendo yo?». Quédate con lo que ves.' }] },
      10: q('Grado 6 (40 estudiantes): 20 van a pie. Grado 11 (100 estudiantes): 30 van a pie. ¿Qué es correcto?', [
        no('En grado 11 caminan más, porque son 30', 'Treinta es más que veinte, sí. Pero ¿de cuántos estudiantes sale cada número?'),
        si('En grado 6 camina la mitad; en grado 11, menos de un tercio'),
        no('Nadie en grado 11 llega en bus', 'La tabla solo cuenta a los que caminan. ¿Dice algo del bus?'),
      ], 'Mira cómo se descartan las trampas.'),
      11: { pistas: ['No te quedes con el número más grande: busca cuántos hay en cada barrio.', 'Pasa cada cantidad a «tantos de cada 10» y compara.'] },
    },
    final: { elige: 'Para cerrar: un cartel dice en grande «¡El 90 % lo recomienda!» y en letra chica: «Encuesta a 10 empleados de la marca». ¿Qué se concluye?', opciones: [
      no('Que el producto es excelente para todos', 'El número grande impresiona. ¿A cuántas personas y a quiénes les preguntaron?'),
      si('Que el dato vale poco: son pocos y trabajan para la marca'),
      no('Que la letra chica no importa', 'Ahí está justo de dónde salen los datos. ¿Qué oficio cumple una nota así?'),
    ], bien: 'Mira cada pieza, compara con el total y no leas lo que no está: ya lees un texto discontinuo.' },
    nota: 'Las tablas y carteles de la lección son inventados y muy simples, para que se vea la idea; uno real trae más datos y notas.',
  };
})();
