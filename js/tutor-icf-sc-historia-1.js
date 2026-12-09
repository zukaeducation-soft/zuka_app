// Clase con tutor de icf-sc-historia-1 (orden colonial, resistencias, comuneros, independencia, cambios y permanencias).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-historia-1'] = {
    saludo: 'Hoy vas a entender cómo era la vida en la Colonia, quiénes dijeron no y cómo empezó Colombia a separarse de España. Yo pregunto primero y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Colombia celebra el 20 de julio de 1810. ¿Quedó libre de España ese mismo día?', [
        no('Sí: ese día terminó todo', 'Una fiesta nacional no siempre marca el final. ¿Hubo batallas contra el rey después de 1810?'),
        si('No: empezó un camino que se aseguró años después'),
        no('No: Colombia nunca se independizó', 'Hoy Colombia no depende de España. ¿En qué batalla crees que se aseguró eso?'),
      ], 'Mira tres palabras clave.'),
      2: q('En la Colonia, ¿qué decidía casi siempre si podías tener un cargo alto?', [
        no('Tu esfuerzo y tus estudios', 'Muchos criollos tenían estudios y aun así no llegaban arriba. ¿Qué les faltaba?'),
        si('Dónde naciste y de quién eras hijo'),
        no('Cuánta plata tenías', 'Muchos criollos eran ricos y no mandaban. ¿Qué pesaba más que la plata?'),
      ], 'Mira los escalones de ese orden.'),
      4: {
        antes: [{ elige: '¿Por qué crees que el reclamo de los criollos pesó tanto en 1810?', opciones: [
          no('Porque eran pobres y pasaban hambre', 'Los criollos tenían tierras, minas y comercio. Si no era plata, ¿qué les faltaba?'),
          si('Porque tenían riqueza, pero casi no llegaban a mandar'),
          no('Porque querían liberar a los esclavizados', 'Muchos criollos tenían esclavizados en sus minas y haciendas. ¿Qué querían para ellos mismos?'),
        ], bien: 'Mira la pirámide paso a paso.' }],
        despues: [{ vamos: 4, otra: 'Imagina al estudiante con las mejores notas al que nunca dejan ser personero porque «no es de aquí». Con los años, ese reclamo crece. Así se sentían los criollos.' }],
      },
      6: q('En la Colonia, ¿la única forma de resistir era con armas?', [
        no('Sí: sin armas no hay resistencia', 'Piensa en alguien que huye o que va ante un juez. ¿Eso es aceptar las cosas como están?'),
        si('No: también se podía huir, pleitear o guardar la cultura'),
        no('No había resistencia: todos aceptaban', 'El orden colonial era duro con muchos. ¿Crees que todos callaron durante casi tres siglos?'),
      ]),
      7: { antes: [{ solo: 'cero', di: 'Fíjate en dónde pasa cada forma de resistir: en la plaza es protesta, en un tribunal es pleito, y en la lengua o la música es cultura.' }] },
      8: {
        antes: [{ elige: 'Unos esclavizados huyen y fundan un pueblo libre en el monte. ¿Cómo se llamaban esos pueblos?', opciones: [
          no('Resguardos', 'Los resguardos eran tierras de comunidades indígenas. Busca el nombre del pueblo de los cimarrones.'),
          si('Palenques'),
          no('Cabildos', 'El cabildo era una forma de gobierno local, no un pueblo fundado por quienes huían.'),
        ], bien: 'Mira las otras formas de decir no.' }],
        despues: [{ vamos: 8, otra: 'Piensa en las maneras de decir no en un colegio: irse, poner una queja formal, organizar una protesta o seguir hablando como en tu tierra aunque te corrijan. Todas resisten, de modos distintos.' }],
      },
      10: q('En 1781 una vendedora arranca en la plaza el edicto de un impuesto nuevo. ¿Qué crees que pedían los que se sumaron?', [
        no('Separarse de España', 'Faltaban casi treinta años para 1810. ¿Contra qué era el papel que ella arrancó?'),
        si('Que bajaran los impuestos'),
        no('Que se fuera el rey', 'No iban contra el rey. ¿Qué anunciaba el edicto roto?'),
      ], 'Sigamos la marcha en el mapa.'),
      11: { antes: [{ solo: 'cero', di: 'El Socorro queda en el nororiente, en la cordillera, al norte de Boyacá. Es tierra de tejedores.' }] },
      12: q('Después de la independencia, ¿cambió todo?', [
        no('Sí: con el gobierno nuevo cambió todo', 'Mira quiénes seguían sin libertad años después. ¿Cambió todo para ellos?'),
        si('No: cambió quién mandaba, pero algunas cosas siguieron'),
        no('No cambió nada', 'Ya no mandaba el rey y apareció la palabra ciudadano. ¿Eso no es un cambio?'),
      ], 'Mira qué cambió y qué siguió.'),
      14: q('La rebelión comunera fue en 1781 y la junta de Santafé en 1810. ¿Cuántos años pasaron entre las dos?', [
        no('19 años', 'Resta con calma: 1810 menos 1781. ¿Te alcanza con 19?'),
        si('29 años'),
        no('39 años', 'Revisa la resta: de 1781 a 1800 van 19, y de 1800 a 1810, diez más.'),
      ], 'Así se lee una línea de tiempo.'),
      16: {
        antes: [{ elige: '¿Por qué crees que hubo independencia?', opciones: [
          no('Únicamente por las ideas que llegaban de Europa', '«Únicamente» es una palabra peligrosa. ¿Qué sentían los criollos aquí adentro?'),
          si('Se juntaron ideas de afuera y malestar de adentro'),
          no('Únicamente por los impuestos', 'Los impuestos pesaron, pero ¿no circulaban también ideas nuevas en libros prohibidos?'),
        ], bien: 'Mira las piezas que se juntaron.' }],
        despues: [{ vamos: 16, otra: 'Es como una olla a presión: el calor de adentro (el malestar criollo) y la tapa que se suelta (el rey preso en 1808). Sin las dos cosas, no estalla.' }],
      },
      18: { pistas: ['Primero va lo que venía de años atrás; al final, la batalla.', 'Entre la protesta por impuestos y las juntas pasó algo en España que dejó a América sin rey.'] },
      19: q('Una opción de examen dice: «Criollo es quien nació en España y vino a América». ¿Es cierto?', [
        no('Sí: los criollos venían de España', 'Piensa en dónde nacía un criollo. ¿Y cómo se llamaba al que nacía en España?'),
        si('No: criollo es el nacido en América, de familia española'),
        no('Sí, si era rico', 'La plata no cambia el lugar donde naciste. ¿Qué define a un criollo?'),
      ], 'Mira otros errores frecuentes.'),
      21: q('En 1781 gritaban: «Viva el rey y muera el mal gobierno». ¿Qué muestra esa frase?', [
        no('Que ya querían la independencia total', 'Recuerda a quién vivaban. ¿Alguien que quiere echar al rey grita «viva el rey»?'),
        si('Que protestaban contra funcionarios e impuestos, sin rechazar al rey'),
        no('Que en la Nueva Granada todos estaban de acuerdo', 'Una protesta muestra que unos no estaban conformes. ¿Habla por todos?'),
      ], 'Mira cómo se leen las opciones con ojos de la época.'),
      22: { pistas: ['Ubica 1812 entre la junta de 1810 y la reconquista española de 1816.', '¿Qué pasaba entre los propios patriotas en esos años?'] },
    },
    final: { elige: 'Para cerrar: en 1809, un criollo rico lee a escondidas sobre libertad e igualdad y se queja de que nunca lo nombran en un cargo alto. ¿Qué te muestra ese caso?', opciones: [
      no('Que la independencia salió solo de los libros', 'Los libros cuentan, pero él también tiene una queja propia. ¿De dónde viene?'),
      si('Ideas de afuera y malestar de adentro, juntos'),
      no('Que los criollos eran pobres', 'Dice que es rico. ¿Qué le faltaba entonces?'),
    ], bien: 'Orden colonial, resistencia, causas que se juntan y lo que cambió y siguió: ya puedes leer esta época.' },
    nota: 'Se resume mucho: la independencia tuvo más actores, regiones y guerras de las que caben aquí. La esclavitud se abolió por ley en 1851.',
  };
})();
