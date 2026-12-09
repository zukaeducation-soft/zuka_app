// Clase con tutor de icf-ma-medida-1 (perímetro y área: rectángulo, triángulo, paralelogramo, trapecio, rombo, unidades de
// área). Antes de cada explicación va una predicción con patios, cercas y cometas; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-medida-1'] = {
    saludo: 'Hoy vas a distinguir rodear de cubrir y a medir figuras sin aprenderte fórmulas de memoria. Yo pregunto, tú predices y la figura lo comprueba.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Un triángulo está apoyado sobre la mesa. ¿Qué es su altura?', [
        no('El lado inclinado más largo', 'Si inclinas una escalera contra la pared, ¿su largo es lo mismo que cuánto sube?'),
        si('Lo que sube derecho desde la base hasta la punta'),
        no('El lado de abajo', 'Ese lado es donde se apoya la figura. La altura dice otra cosa: cuánto se levanta.'),
      ], 'Mira los nombres de cada parte.'),
      1: { antes: [{ solo: 'cero', di: 'Un cuadrado de 3 baldosas por lado tiene 3 filas de 3: 9 baldosas. Busca qué número, por sí mismo, da 81.' }] },
      3: q('Un piso mide 5 m por 3 m. ¿Cuántos cuadritos de 1 m por 1 m lo cubren?', [
        no('8', 'Sumar 5 y 3 cuenta palitos de una esquina, no cuadritos. ¿Cuántas filas hay y cuántos en cada fila?'),
        si('15'),
        no('16', 'Ese sería el borde completo, que se mide en metros. Aquí se cuentan los cuadritos de adentro.'),
      ], 'Palitos para bordes, cuadritos para superficies. Mira.'),
      5: {
        antes: [{ elige: 'Dos rectángulos tienen el mismo borde de 26 m: uno de 8 por 5 y otro de 10 por 3. ¿Cubren lo mismo?', opciones: [
          no('Sí: mismo borde, misma superficie', 'Una cerca de cierto largo puede encerrar un corral ancho o uno flaquito. ¿Caben las mismas vacas?'),
          si('No, el de 8 por 5 cubre más'),
          no('No, el de 10 por 3 cubre más, porque es más largo', 'Ser largo no basta: también importa lo ancho. Multiplica cada pareja.'),
        ], bien: 'Rodear no es cubrir. Mira.' }],
        despues: [{ vamos: 5, otra: 'Piensa en una cuerda de 26 m: con ella puedes encerrar un patio cuadradito o un pasillo angosto. La cuerda es igual, el espacio no.' }],
      },
      6: { antes: [{ solo: 'cero', di: 'Con 30 m de borde, el largo y el ancho suman 15. Prueba parejas que sumen 15 y mira cuál, multiplicada, da 56.' }] },
      7: q('Un rectángulo de 8 por 6 cubre 48 cuadros. Un triángulo con la misma base y la misma altura, ¿cuánto cubre?', [
        no('48, lo mismo', 'Dibuja el triángulo dentro del rectángulo: ¿queda espacio vacío a los lados?'),
        si('24'),
        no('Depende de dónde quede la punta', 'Corre la punta de lado a lado: la base y lo que sube no cambian. Mira si cambia el área.'),
      ], 'Mira por qué es la mitad.'),
      9: q('Una ventana de 7 por 8 y un banderín triangular de base 16 cubren lo mismo. ¿Qué altura tiene el banderín?', [
        no('3.5', 'Te faltó recordar que el triángulo es solo media caja. ¿Cuánto debe valer la caja completa?'),
        si('7'),
        no('8, como la ventana', 'La base del banderín es otra, así que su altura también cambia. Calcula cuánto cubre la ventana primero.'),
      ], 'Mira el paso a paso.'),
      10: { pistas: ['Primero el área del rectángulo; la caja del triángulo vale el doble.', 'Si la caja vale 60 y la base es 20, ¿cuánto sube?'] },
      11: {
        antes: [{ elige: 'Un marco de varillas de 10 y 6 se empuja de lado y queda acostado. ¿Qué pasa con su área?', opciones: [
          no('Queda igual: las varillas no cambiaron', 'Si lo aplastas del todo, ¿cubre algo? Las varillas son iguales, pero algo sí cambia.'),
          si('Baja, porque sube menos'),
          no('Sube, porque se estira de lado', 'El marco no se agranda: se inclina. Mira la altura derecha antes y después.'),
        ], bien: 'Mira el truco de cortar y pegar.' }],
        despues: [{ vamos: 11, otra: 'Piensa en una pila de cuadernos que empujas de lado: se inclina, pero sigue siendo la misma cantidad de papel apilado a la misma altura.' }],
      },
      12: { antes: [{ solo: 'cero', di: 'En un paralelogramo, área = base por altura derecha. Si te dan el área, divide entre la base; si te dan la altura, multiplica.' }] },
      13: q('¿Qué tienen de especial dos líneas paralelas?', [
        no('Se cruzan formando esquina recta', 'Eso son perpendiculares, como las esquinas de una hoja. Piensa en los rieles del tren.'),
        si('Van siempre a la misma distancia y nunca se cruzan'),
        no('Miden lo mismo', 'Dos rieles pueden ser de largos distintos. Lo especial es cómo van uno respecto al otro.'),
      ], 'Con eso se arman el trapecio y el rombo. Mira.'),
      15: q('Un trapecio tiene bases 14 y 6 y altura 5. ¿A qué rectángulo de altura 5 equivale?', [
        no('Uno de base 20', 'Sumar las bases es como pegar dos trapecios. Mira a mitad de camino entre 14 y 6.'),
        no('Uno de base 14', 'La base larga se pasa: arriba el trapecio es más angosto. Busca un punto medio.'),
        si('Uno de base 10'),
      ], 'Las puntas llenan los huecos. Mira.'),
      17: {
        antes: [{ elige: 'Jardinera en trapecio de bases 15 y 9 y altura 4. ¿Qué área tiene?', opciones: [
          no('96', 'Usaste las bases sumadas como si fueran una sola base. Te faltó partir en dos.'),
          si('48'),
          no('60', 'Con la base larga sola, el rectángulo se sale del trapecio por arriba.'),
        ], bien: 'Mira cómo se convierte en rectángulo.' }],
        despues: [{ vamos: 17, otra: 'Es como nivelar arena: lo que sobra de la parte ancha se pasa a la angosta y todo queda parejo a mitad de camino.' }],
      },
      18: { pistas: ['Suma las dos bases y parte el resultado en dos.'] },
      19: q('Una cometa en rombo tiene una diagonal de 10 y cubre 45. ¿Cuánto mide la otra diagonal?', [
        no('4.5', 'El rombo es solo la mitad de su caja. ¿Cuánto vale la caja entera?'),
        si('9'),
        no('35', 'Restar mezcla un largo con un área. Piensa en la caja que forman las dos diagonales.'),
      ], 'Mira la caja del rombo.'),
      20: { pistas: ['Duplica 20 para tener la caja.', 'La caja vale 40 y un lado es 8: ¿cuánto mide el otro?'] },
      21: q('La base del triángulo está parada y mide 8. El área debe ser 20. ¿A qué distancia de la base va el vértice?', [
        no('2.5', 'Ese número sale si olvidas que el triángulo es media caja. Duplica el área antes.'),
        si('5'),
        no('Depende de qué tan arriba esté', 'Subir o bajar el vértice no lo acerca ni lo aleja de la base parada. Mira la distancia de lado.'),
      ], 'La altura también puede ir acostada. Mira.'),
      22: { antes: [{ solo: 'cero', di: 'Con la base de pie, la altura se mide de lado: cuántos cuadros hay entre la base y el vértice.' }] },
      23: {
        antes: [{ elige: 'Un metro tiene 100 cm. ¿Cuántos centímetros cuadrados tiene un metro cuadrado?', opciones: [
          no('100', 'Un metro cuadrado es un cuadrado de 100 cm por lado. ¿Cuántos cuadritos caben, y no solo en una fila?'),
          no('200', 'Eso sería sumar dos lados. El área cuenta filas por columnas.'),
          si('10 000'),
        ], bien: 'Mira las filas.' }],
        despues: [{ vamos: 23, otra: 'Piensa en una cuadrícula de 100 filas: si cada fila trae 100 sillas, no tienes 100 sillas sino muchísimas más.' }],
      },
      24: { pistas: ['La baldosa cubre 50 por 50 centímetros cuadrados.', '¿Cuántas veces cabe 2 500 en 10 000?'] },
      25: q('Corral de 12 por 9 con 2 vueltas de alambre, sin la puerta de 2 m. ¿Cuántos metros de alambre?', [
        no('84', 'Duplicaste el borde, pero la puerta no lleva alambre. Réstala en cada vuelta.'),
        si('80'),
        no('216', 'Multiplicar 12 por 9 da la superficie. El alambre va por el borde.'),
      ], 'Mira el orden de las cuentas.'),
      26: { pistas: ['Reparte los 96 m entre las 4 vueltas.', 'Una vuelta mide 24: el frente y el fondo suman la mitad.'] },
      27: q('Un cuadrado de lado 2 cubre 4. Si el lado pasa a 10, ¿cuántas veces más cubre?', [
        no('5 veces, como el lado', 'El área crece en las dos direcciones a la vez: a lo largo y a lo ancho.'),
        si('25 veces'),
        no('10 veces', 'Calcula el área nueva: 10 por 10. ¿Cuántas veces cabe el 4?'),
      ], 'Ese es uno de los cuatro errores. Mira los demás.'),
      28: { pistas: ['Para 16 veces el área, piensa qué número multiplicado por sí mismo da 16.'] },
      29: q('Lote de 20 m por 10 m. Para una vuelta de cerca, Lucía compra 200 m de alambre. ¿Hizo bien la cuenta?', [
        no('Sí, 20 por 10 son 200', 'Esa cuenta mide lo que se cubre, no lo que se rodea. La cerca va por la orilla.'),
        no('No, bastaban 30 m', 'Sumaste solo dos lados: el lote tiene cuatro.'),
        si('No: rodearlo pide 60 m'),
      ], 'Mira cómo se descartan las opciones.'),
      30: { pistas: ['Las baldosas cubren el piso: piensa en filas por columnas.'] },
      32: { antes: [{ solo: 'cero', di: 'Junta los 9 y los 16 cuadritos de los dos cuadrados pequeños. El cuadrado grande debe cubrirlos todos.' }] },
    },
    final: { elige: 'Para cerrar: vas a pintar una pared de 4 m por 3 m y ponerle una cinta de borde. ¿Qué necesitas medir para cada cosa?', opciones: [
      no('Para las dos, sumar los lados', 'La pintura cubre la pared; la cinta solo la rodea. ¿Se miden igual?'),
      si('Pintura: 12 m²; cinta: 14 m'),
      no('Pintura: 14 m²; cinta: 12 m', 'Revisa cuál cuenta cuadros y cuál suma lados. ¿Cuál cubre y cuál rodea?'),
    ], bien: 'Rodear suma, cubrir cuenta cuadros: ya mides cualquier figura.' },
    nota: 'Las figuras se dibujan sobre cuadrícula para contar fácil; en la vida real las medidas no siempre son números enteros.',
  };
})();
