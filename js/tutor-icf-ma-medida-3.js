// Clase con tutor de icf-ma-medida-3 (volumen y capacidad: capas, cilindros, conos y pirámides, piel de una caja y litros).
// Antes de cada explicación va una predicción con cajas, tarros y acuarios; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-medida-3'] = {
    saludo: 'Hoy pasamos de lo plano al espacio: cajas, tarros, conos y cuántos litros caben. Antes de cada idea te pregunto qué crees, y luego la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('¿Cuánto es $5^3$?', [
        no('15', 'El 3 pequeño no multiplica por 3: dice cuántas veces se repite el 5 como factor.'),
        si('125'),
        no('25', 'Ese es 5 por 5, dos veces. El 3 pide una vez más.'),
      ], 'Una caja tiene tres medidas. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Un cubo de arista 2 guarda 2 por 2 por 2 cubitos: 8. Prueba con 3, con 4… hasta llegar a 64.' }] },
      3: q('Una caja de 3 por 2 por 2 se llena con cubitos de 1 cm. ¿Cuántos caben?', [
        no('7', 'Sumar las medidas cuenta palitos de una esquina, no cubitos. Piensa en filas, columnas y pisos.'),
        si('12'),
        no('6', 'Así llenas solo el fondo. Falta apilar el segundo piso.'),
      ], 'Mira cómo se cuenta el espacio.'),
      4: { pistas: ['Cada centímetro de altura agrega una capa de 10 por 10 cubitos.', 'Una capa son 100 cm³. ¿Cuántas capas hacen 2 000?'] },
      5: {
        antes: [{ elige: 'Una capa de 4 por 3 cubos se repite 5 veces hacia arriba. ¿Cuántos cubos hay?', opciones: [
          no('12', 'Esa es una sola capa. ¿Cuántas capas apilaste?'),
          si('60'),
          no('17', 'Sumar la capa y la altura mezcla cubos con pisos. Cada piso trae su propia capa entera.'),
        ], bien: 'Y con un cilindro es igual. Mira.' }],
        despues: [{ vamos: 5, otra: 'Piensa en un paquete de galletas: el volumen es cuántas galletas tiene cada piso por cuántos pisos hay, sea el paquete cuadrado o redondo.' }],
      },
      7: q('El fondo de una caja es de 6 por 4 cubitos y debe llevar 168. ¿Cuántas capas son?', [
        no('14', 'Ese número sale de repartir entre 12, pero el fondo tiene más cubitos. Cuenta la capa primero.'),
        si('7'),
        no('158', 'Restar no cuenta capas. Pregunta cuántas veces cabe una capa en 168.'),
      ], 'Mira el paso a paso.'),
      8: { antes: [{ solo: 'cero', di: 'Primero reparte 120 entre las 4 capas: eso es lo que trae una capa. Luego mira cuántas filas de 5 forman esa capa.' }] },
      9: q('Un tarro de radio 5 debe tener volumen $150\\pi$. ¿Qué altura necesita?', [
        no('15', 'Dividiste entre $10\\pi$, que es el borde. Las capas de un tarro son círculos: usa su área.'),
        si('6'),
        no('30', 'El radio no se usa solo: la base es un círculo. Calcula su área primero.'),
      ], 'Mira cómo se reparte.'),
      10: { pistas: ['Reparte $80\\pi$ entre los 5 de alto: eso mide la base.', 'La base es $16\\pi$. ¿Qué número, por sí mismo, da 16?'] },
      11: q('¿Cuál de estos sólidos termina en punta?', [
        no('El prisma', 'El prisma tiene dos bases iguales y paredes derechas, como una columna. ¿Tiene punta arriba?'),
        no('La esfera', 'La esfera es redonda por todos lados. Piensa en un balón.'),
        si('El cono'),
      ], 'Mira los cuatro nombres.'),
      13: {
        antes: [{ elige: 'Un cono y un cilindro tienen la misma base y la misma altura. ¿Cuántos conos llenos de agua llenan el cilindro?', opciones: [
          no('2', 'Cerca de la punta el cono casi no guarda nada. Le cabe menos que medio cilindro.'),
          si('3'),
          no('1, son del mismo tamaño', 'Misma base y altura, pero el cono se va cerrando. Mira cuánto espacio le falta.'),
        ], bien: 'Mira cómo se vacían.' }],
        despues: [{ vamos: 13, otra: 'Piensa en un barquillo de helado frente a un vaso del mismo ancho y alto: el barquillo se ve grande, pero la punta guarda muy poco.' }],
      },
      14: { pistas: ['El cono es un tercio del cilindro y la esfera justa, dos tercios.'] },
      15: q('Vacías dos conos llenos en un cilindro de igual base y 15 cm de alto. ¿Hasta dónde sube el agua?', [
        no('Hasta arriba: 15 cm', 'Para llenarlo hacen falta tres conos. Con dos, todavía falta.'),
        no('Hasta 7.5 cm, la mitad', 'Cada cono no llena la mitad. Piensa qué parte del cilindro llena uno solo.'),
        si('Hasta 10 cm'),
      ], 'Mira cono por cono.'),
      16: { pistas: ['Un solo cono llena una de tres partes iguales.'] },
      17: q('Una pirámide de base cuadrada de lado 4 debe tener volumen 32. ¿Qué altura necesita?', [
        no('2', 'Te olvidaste del tercio: la pirámide es solo una parte de su caja. ¿Cuánto vale la caja?'),
        si('6'),
        no('8', 'Dividiste entre el lado y no entre el área de la base. La base es un cuadrado de 4 por 4.'),
      ], 'Mira cómo ayuda la caja.'),
      18: { pistas: ['La caja vale el triple de 84.', 'La base mide 36. ¿Cuántas veces cabe en 252?'] },
      19: q('Un cubo de 2 m de arista. ¿Cuántos metros cuadrados mide toda su piel?', [
        no('8', 'Ese es el volumen, en metros cúbicos. La piel suma las caras de afuera.'),
        no('4', 'Esa es una sola cara. ¿Cuántas caras tiene un cubo?'),
        si('24'),
      ], 'Piel y litros. Mira.'),
      20: { pistas: ['Cada cara se repite dos veces: tapa y fondo, frente y atrás, dos costados.'] },
      21: {
        antes: [{ elige: 'Caja de 6 de largo, 3 de fondo y 4 de alto. ¿Cuánto mide su piel?', opciones: [
          no('72', 'Ese es el volumen: multiplicaste las tres medidas. La piel suma caras.'),
          no('54', 'Esas son las tres caras que ves. Cada una tiene una gemela escondida al otro lado.'),
          si('108'),
        ], bien: 'Mira cara por cara.' }],
        despues: [{ vamos: 21, otra: 'Piensa en forrar un regalo: el papel cubre la tapa y la base, el frente y la parte de atrás, y los dos costados.' }],
      },
      22: { antes: [{ solo: 'cero', di: 'Tapa y fondo miden 5 por 4 cada uno: 40 entre los dos. Lo demás, 54, se reparte en la franja de alrededor, que mide 18 de largo.' }] },
      23: q('Un metro tiene 100 cm. ¿Cuántos centímetros cúbicos hay en un metro cúbico?', [
        no('100', 'Eso sería solo una fila de cubitos. El metro cúbico tiene filas, columnas y pisos.'),
        no('10 000', 'Ese número cubre solo el piso. Faltan los 100 pisos hacia arriba.'),
        si('Un millón'),
      ], 'Mira cómo crece.'),
      24: { pistas: ['Cada metro cúbico son 1 000 litros.'] },
      25: q('Un acuario guarda 240 000 cm³ lleno. Tiene agua en dos quintas partes. ¿Cuántos litros tiene?', [
        no('96 000 litros', 'Esos son centímetros cúbicos. Un litro son 1 000 de ellos.'),
        si('96 litros'),
        no('48 litros', 'Eso es solo un quinto. Te piden dos quintos.'),
      ], 'Mira el paso a paso.'),
      26: { pistas: ['30 litros son 30 000 cm³.', 'El fondo mide 1 500 cm². ¿Cuántas veces cabe en 30 000?'] },
      27: q('Un cubo de lado 10 guarda 1 000. Si el lado pasa a 30, ¿cuántas veces más guarda?', [
        no('3 veces', 'El cubo crece a lo largo, a lo ancho y a lo alto a la vez. Calcula el volumen nuevo.'),
        no('9 veces', 'Eso es lo que crece una cara. Falta la tercera medida.'),
        si('27 veces'),
      ], 'Ese es uno de los cuatro errores. Mira los otros.'),
      28: { pistas: ['Calcula los dos volúmenes multiplicando cada lado tres veces.'] },
      29: q('Un tanque cilíndrico de 1 m de radio y 2 m de alto. ¿Cuántos litros le caben, más o menos?', [
        no('Unos 6.28 litros', 'Ese 6.28 está en metros cúbicos. ¿Cuántos litros trae cada metro cúbico?'),
        si('Unos 6 280 litros'),
        no('Unos 2 093 litros', 'Eso sale de tomar un tercio, como si tuviera punta. El tanque tiene paredes derechas.'),
      ], 'Mira cómo se descartan las opciones.'),
      30: { pistas: ['Multiplica las tres medidas y pasa los metros cúbicos a litros.'] },
      31: { pistas: ['Busca un número que, multiplicado tres veces por sí mismo, dé 8.'] },
    },
    final: { elige: 'Para cerrar: una nevera portátil por dentro mide 40 cm por 25 cm por 30 cm. ¿Cuántos litros le caben?', opciones: [
      no('30 000 litros', 'Ese número está en centímetros cúbicos. ¿Cuántos de ellos hacen un litro?'),
      no('95 litros', 'Sumar las medidas no da espacio. Hay que multiplicar las tres.'),
      si('30 litros'),
    ], bien: 'Base por altura, el tercio con punta y las unidades bien revisadas: ya mides el espacio.' },
    nota: 'Las paredes de cajas y tarros se suponen sin grosor; en un recipiente real, por dentro cabe un poco menos que lo que mide por fuera.',
  };
})();
