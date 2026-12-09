// Clase con tutor de icf-cn-medir-1 (medir, magnitudes y unidades, leer la regla, prefijos y convertir).
// Antes de cada explicación va una predicción cotidiana; los errores son los típicos al medir y al cambiar de unidad.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-medir-1'] = {
    saludo: 'Hoy vas a medir sin enredos: leer una regla, escoger la unidad y pasar de metros a centímetros sin perderte. Yo pregunto y tú predices.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('Tú mides una mesa con tu mano y te da 5. Un niño la mide con la suya y le da 7. ¿Qué pasó?', [
        no('Uno de los dos contó mal', 'Los dos pudieron contar bien. ¿Sus manos son del mismo tamaño?'),
        no('La mesa cambió de tamaño', 'La mesa es la misma. Lo que cambió fue con qué se comparó.'),
        si('Usaron medidas de distinto tamaño'),
      ], 'Por eso existen las unidades. Mira.'),
      2: q('¿Qué se mide en litros?', [
        no('Cuánto pesa un bulto de papa', 'Lo que cuesta levantar tiene que ver con la materia. Eso va en gramos y kilos.'),
        si('Cuánto espacio ocupa un líquido'),
        no('Cuánto dura una canción', 'La duración se mide con reloj, en segundos o minutos.'),
      ], 'Son cuatro magnitudes, cada una con su unidad.'),
      4: q('Una barra va desde el 0 hasta el 5 de la regla. ¿Cuánto mide?', [
        no('6 cm: cuento las rayas del 0 al 5', 'Si cuentas rayas, el 0 te sobra: es el punto de partida. Cuenta los espacios.'),
        si('5 cm'),
        no('No se sabe sin los milímetros', 'Termina justo en una marca grande, sin pedacitos de más. ¿Qué número marca?'),
      ], 'Medir es contar cuántas veces cabe la unidad.'),
      6: q('Una barra pasa del 2 y llega a la cuarta rayita pequeña antes del 3. ¿Cómo se escribe su largo?', [
        no('2.04 cm', 'Cada rayita es una de diez partes, no de cien. ¿Cuántas décimas hay?'),
        si('2.4 cm'),
        no('24 cm', 'La barra ni siquiera llega al 3. ¿Puede medir 24?'),
      ], 'Miremos la regla con lupa.'),
      7: { antes: [{ solo: 'cero', di: 'Primero escribe los centímetros completos, luego el punto y después cuántos milímetros sobran. Si no hay centímetro completo, empieza con 0.' }] },
      8: q('Una barra empieza en el 3 de la regla y termina en el 7. ¿Cuánto mide?', [
        no('7 cm, lo que marca al final', 'El trozo de regla antes del 3 no es barra. ¿Lo estás contando?'),
        si('4 cm'),
        no('10 cm, sumo las dos marcas', 'Sumar haría la barra más larga que la regla misma hasta ahí. Mira lo que hay entre las marcas.'),
      ], 'El largo es lo que hay entre las dos marcas.'),
      10: {
        antes: [{ elige: 'Una barra va de la marca 1.3 a la 5.8. ¿Cuánto mide?', opciones: [
          no('7.1 cm', 'Sumaste las marcas. Una barra no puede medir más que el final de la regla donde termina.'),
          no('5.8 cm', 'Esa es solo la marca donde acaba. ¿Dónde empieza la barra?'),
          si('4.5 cm'),
        ], bien: 'Míralo con el punto debajo del punto.' }],
        despues: [{ vamos: 10, otra: 'Es como el kilometraje de un carro: si arrancas en 1.3 km y llegas a 5.8 km, recorriste lo que va de un número al otro.' }],
      },
      11: { pistas: ['Pon la marca del final arriba y la del comienzo abajo, punto debajo de punto.'] },
      12: q('¿En qué unidad dirías la distancia entre dos ciudades?', [
        no('En centímetros', 'Saldría un número larguísimo, difícil de leer. Para lo enorme hay unidades grandes.'),
        si('En kilómetros'),
        no('En kilogramos', 'El kilogramo mide masa, no distancia. Primero pregunta qué magnitud es.'),
      ], 'Primero la magnitud, después el tamaño de la unidad.'),
      14: q('Un compañero dice que su cuaderno tiene una masa de 30 kg. ¿Te suena razonable?', [
        no('Sí, si tiene muchas hojas', 'Compáralo con una bolsa de azúcar de 1 kg. ¿Tu cuaderno pesa como treinta de esas?'),
        si('No: esa es la masa de un niño'),
        no('No se puede saber sin balanza', 'La balanza da el número exacto, pero con una referencia conocida ya sabes si suena loco.'),
      ], 'Guarda unas referencias para revisar medidas.'),
      15: { pistas: ['Compara cada medida con una bolsa de azúcar, una cucharadita o el ancho de tu uña.', 'Un bus es mucho más largo que tu brazo: ¿12 cm cuadra?'] },
      16: q('Multiplicas 3.5 por 100. ¿Qué número sale?', [
        no('3.500', 'Mira bien: el 100 tiene dos ceros, no tres. ¿Cuántas casillas se corren las cifras?'),
        no('300.5', 'Las cifras no se separan: se corren juntas a la izquierda. Prueba con 3.5 × 10 primero.'),
        si('350'),
      ], 'Mira cómo se mueven las cifras por casillas.'),
      17: { antes: [{ solo: 'cero', di: 'Cuenta los ceros del 10, 100 o 1 000: son las casillas que se corren. Multiplicar agranda el número; dividir lo achica.' }] },
      18: q('¿Cuántos metros hay en un kilómetro?', [
        no('100 metros', 'Cien es lo que dice «centi». «Kilo» es otro prefijo, el de un kilogramo de arroz.'),
        si('1 000 metros'),
        no('10 metros', 'Diez metros es poco más que un salón de clase. Un kilómetro se camina en unos diez minutos.'),
      ], 'Cada prefijo dice cuántas veces.'),
      20: q('Pasas 6 kilómetros a metros. ¿El número sale más grande o más pequeño?', [
        no('Más pequeño, porque el metro es más pequeño', 'Piensa en monedas: si cambias billetes por monedas pequeñas, ¿recibes más o menos piezas?'),
        si('Más grande'),
        no('Igual: es la misma distancia', 'La distancia sí es la misma, pero contada con una unidad más pequeña. ¿Cuántas caben?'),
      ], 'Bajar un escalón multiplica. Mira.'),
      22: {
        antes: [{ elige: 'Pasas 7 km a milímetros. ¿Cuál es el camino seguro?', opciones: [
          no('Multiplicar 7 por 10, porque milímetro es «mili»', 'Del kilómetro al milímetro hay varios escalones, no uno. ¿Cuántos?'),
          si('Bajar de escalón en escalón: a metros, a centímetros y a milímetros'),
          no('Dividir 7 entre 1 000', 'Vas hacia una unidad más pequeña, así que el número debe crecer, no achicarse.'),
        ], bien: 'Mira la escalera completa.' }],
        despues: [{ vamos: 22, otra: 'Es como cambiar un billete grande: primero en billetes medianos, luego en monedas, luego en monedas más pequeñas. Cada cambio parte del anterior.' }],
      },
      23: { pistas: ['De metros a centímetros es un escalón: un metro trae cien centímetros.', 'Usa el resultado en centímetros, no el 8, para bajar a milímetros.'] },
      24: q('¿Cuántos mililitros son 2.36 litros?', [
        no('236 mL', 'Corriste el punto solo dos lugares. ¿Cuántos ceros tiene el mil?'),
        si('2 360 mL'),
        no('0.00236 mL', 'Corriste el punto al revés. Vas a una unidad más pequeña: el número debe crecer.'),
      ], 'Mira el atajo de correr el punto.'),
      26: q('Pasas 380 cm a metros. ¿Qué haces?', [
        no('Multiplico por 100', 'El metro es más grande que el centímetro. ¿Deben salir más metros o menos?'),
        si('Divido entre 100'),
        no('Divido entre 10', 'Un metro no trae diez centímetros. Recuerda cuántos tiene una regla de un metro.'),
      ], 'Antes de calcular, pregunta si la unidad nueva es más grande.'),
      27: { pistas: ['Metro y kilogramo son unidades grandes: hacia ellas se divide.', 'El mililitro es pequeño: hacia él se multiplica.'] },
      28: q('¿Cuántos minutos hay en 2 horas?', [
        no('200 minutos', 'El tiempo no va de cien en cien. ¿Cuántos minutos trae una hora en el reloj?'),
        si('120 minutos'),
        no('20 minutos', 'Veinte minutos es menos de una hora. Dos horas deben dar mucho más.'),
      ], 'El tiempo va de sesenta en sesenta.'),
      30: {
        antes: [{ elige: 'Una cuerda de 3 m se corta en trozos de 50 cm. ¿Cuántos trozos salen?', opciones: [
          no('0.06 trozos', 'Dividiste 3 entre 50 con unidades distintas. Ni siquiera saldría un trozo: ¿tiene sentido?'),
          si('6 trozos'),
          no('150 trozos', 'Multiplicar dejaría trozos diminutos. Pregunta cuántas veces cabe medio metro en tres metros.'),
        ], bien: 'Primero la misma unidad, después se reparte.' }],
        despues: [{ vamos: 30, otra: 'Es como repartir 3 tortas en porciones de un cuarto: no divides 3 entre 1; primero cuentas cuántos cuartos hay en total.' }],
      },
      32: q('Un estudiante pasa 240 cm a metros y escribe 24 000 m. ¿Qué error cometió?', [
        no('Ninguno: está bien', 'Algo de 240 cm cabe en un salón. ¿Puede medir 24 kilómetros? Revisa si tiene sentido.'),
        si('Multiplicó cuando debía dividir'),
        no('Se equivocó solo en los ceros', 'No es cuestión de ceros: el número creció cuando debía achicarse. Fíjate en la operación.'),
      ], 'Mira los cuatro errores más comunes.'),
      34: q('Una jarra de 1.2 L se sirve en vasos de 150 mL. ¿Qué haces primero?', [
        no('Divido 1.2 entre 150', 'Mezclas litros con mililitros. ¿Saldría siquiera un vaso?'),
        si('Paso 1.2 L a mililitros'),
        no('Multiplico 1.2 por 150', 'Multiplicar no dice cuántos vasos caben. Y las unidades siguen mezcladas.'),
      ], 'Así lo pregunta el examen. Mira.'),
      35: { antes: [{ solo: 'cero', di: 'Antes de sumar, pon las dos medidas en la misma unidad. Es más fácil pasar los metros a kilómetros que al revés.' }] },
    },
    final: { elige: 'Para cerrar: una botella de 2 L se reparte en copas de 250 mL y una receta pide 1 500 mL. ¿Qué tienen en común las dos cuentas?', opciones: [
      no('Que se suman los números como vienen', 'Sumar 2 con 250 mezcla litros con mililitros. ¿Qué falta antes?'),
      si('Que primero se ponen en la misma unidad: 2 L son 2 000 mL'),
      no('Que siempre se multiplica por 10', 'Litro y mililitro no van de diez en diez. Recuerda qué quiere decir «mili».'),
    ], bien: 'Misma unidad, dirección correcta y una revisión de sentido: así se mide sin errores.' },
    nota: 'Las referencias (uña, paso, bolsa de azúcar, latido) son aproximadas: sirven para revisar si una medida tiene sentido, no para medir.',
  };
})();
