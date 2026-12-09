// Clase con tutor de icf-lc-discontinuo-2 (cómics y caricaturas: viñetas, globos, planos y color, lo que pasa entre
// viñetas e ironía). Antes de cada explicación, una predicción sobre cómo se lee el dibujo.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-discontinuo-2'] = {
    saludo: 'Hoy vas a leer cómics como un detective: el borde de un globo, un color o un cuadro vacío también dicen cosas. Yo pregunto y tú miras.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Tres cuadros: una niña mira la lluvia, busca sus botas y salta en un charco. ¿En qué orden se leen?', [
        no('En cualquier orden: son dibujos sueltos', 'Si saltara al charco antes de buscar las botas, ¿la historia tendría sentido?'),
        si('De izquierda a derecha, como los renglones'),
        no('Primero el más llamativo', 'Lo llamativo atrae la vista, pero no cuenta la historia. ¿Cómo lees una página de un libro?'),
      ], 'Cada cuadro tiene su nombre. Mira.'),
      2: q('Un personaje dice «Ya voy» en un globo con forma de nube. ¿Qué significa esa nube?', [
        no('Que lo grita', 'Para gritar, los cómics usan otra forma, con puntas. ¿Qué pasa con lo que va dentro de una nube?'),
        no('Que lo dice el narrador', 'El narrador va en un recuadro, no en un globo. Este sale del personaje.'),
        si('Que lo piensa y nadie lo oye'),
      ], 'El borde dice cómo habla cada uno. Mira los cuatro.'),
      4: q('Primero se ve una niña diminuta en un patio enorme, todo en gris. ¿Qué te hace sentir ese dibujo?', [
        no('Que es muy importante', 'Lo importante suele verse grande y de cerca. Aquí es diminuta. ¿Cómo se siente alguien así?'),
        si('Que está sola'),
        no('Nada: el tamaño no dice nada', 'Prueba: ¿se siente igual un patio vacío y enorme que uno lleno de amigos?'),
      ], 'Nadie escribió una emoción. Mira cómo la dice el dibujo.'),
      6: {
        antes: [{ elige: 'Viñeta 1: un jarrón en la mesa y un balón en el aire. Viñeta 2: un niño barre con cara inocente. ¿Qué pasó entre las dos?', opciones: [
          no('Nada: el niño solo barre', 'Si no pasó nada, ¿por qué el balón estaba en el aire y por qué esa cara de inocente?'),
          si('El balón rompió el jarrón'),
          no('No se puede saber nada', 'No se dibujó, pero las pistas están. ¿Qué une el balón volando con alguien que barre?'),
        ], bien: 'No se ve, pero lo completas tú. Mira.' }],
        despues: [{ vamos: 6, otra: 'Es como llegar a la cocina y ver harina en el piso y a tu hermano con la cara blanca: nadie te lo contó, pero lo sabes.' }],
      },
      8: {
        antes: [{ elige: 'Una calle llena de huecos, un carro hundido hasta el techo y el alcalde diciendo: «¡Nuestras vías son un ejemplo!». ¿Qué piensa el caricaturista?', opciones: [
          no('Que las vías están muy bien', 'Eso dice el alcalde. Pero mira el dibujo: ¿el autor nos muestra vías buenas?'),
          si('Que las vías están mal y el alcalde no lo reconoce'),
          no('Que los carros son muy pesados', 'El carro no es el tema. ¿Qué choca entre lo que dice el globo y lo que se ve?'),
        ], bien: 'Ese choque tiene nombre. Mira.' }],
        despues: [{ vamos: 8, otra: 'Es como cuando llueve a cántaros y alguien dice «qué día tan lindo para ir a la playa»: dice lo contrario y todos entienden la burla.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Separa dos voces: la del personaje, que va en el globo, y la del autor, que es todo el dibujo. Si no coinciden, cree al dibujo.' }] },
      10: q('Un señor carga diez bolsas plásticas y dice: «Yo sí cuido el planeta: traje mi termo». ¿Qué critica la caricatura?', [
        no('Nada: el señor cuida el planeta, como dice', 'Esa es la voz del personaje. ¿Qué muestran sus manos cargadas?'),
        no('Que los termos dañan el planeta', 'El termo aparece, pero no es lo criticado. ¿Qué contradice al señor en el dibujo?'),
        si('A quien dice cuidar el planeta y no lo hace'),
      ], 'Mira cómo se descartan las trampas.'),
      11: { pistas: ['Lee el globo del gerente y luego mira qué hay alrededor en el dibujo.', 'Si lo dicho y lo dibujado no coinciden, ¿a quién le cree el autor?'] },
    },
    final: { elige: 'Para cerrar: en una viñeta, un estudiante rodeado de libros cerrados y el celular en la mano dice: «Llevo cinco horas estudiando». ¿Qué expresa?', opciones: [
      no('Que el estudiante es muy juicioso', 'Esa es su voz. ¿Qué muestran los libros cerrados y el celular?'),
      si('Una burla: lo que dice no coincide con lo que hace'),
      no('Que los libros son aburridos', 'El autor no opina de los libros. Compara el globo con lo que se ve.'),
    ], bien: 'Viñetas en orden, globos, lo que falta y la ironía: ya lees un cómic de verdad.' },
    nota: 'En los cómics reales los globos y los planos se usan con más libertad; aquí se muestran las formas más comunes.',
  };
})();
