// Clase con tutor de icf-ma-cuentas-1 (valor posicional, el cero, la recta, comparar y redondear). Antes de cada explicación
// va una predicción con huevos, bloques y billetes; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-cuentas-1'] = {
    saludo: 'Hoy vas a entender por qué un mismo 5 a veces vale cinco y a veces quinientos. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3, 12, 13] },
    pasos: {
      0: q('¿Cuántos signos distintos crees que se necesitan para escribir todos los números que existen?', [
        no('Infinitos: uno para cada número', 'Si fuera así, nadie podría aprenderlos todos. ¿Cuántas teclas de números tiene una calculadora?'),
        si('Diez, del 0 al 9'),
        no('Nueve, del 1 al 9', 'Piensa cómo escribirías «no hay ninguno». ¿Qué signo usarías?'),
      ], 'Mira qué pasa cuando se acaban.'),
      2: q('Doña Rosa amarra sus piedritas en grupos. Para escribir números como lo hacemos, ¿de cuántas piedritas crees que es cada grupo?', [
        no('De cinco, como los dedos de una mano', 'Con grupos de cinco, ¿qué cifra pondrías cuando tienes seis sueltas? Mira cuántas cifras tenemos.'),
        si('De diez'),
        no('De cien', 'Antes de llegar a cien hay muchos números de dos cifras. ¿Qué grupo pequeño los arma?'),
      ], 'Y los grupos también se agrupan. Mira.'),
      3: { antes: [{ solo: 'cero', di: 'Cuenta primero lo grande: una caja son 10 cubetas de 10 huevos. Luego suma lo que traen las cubetas sueltas.' }] },
      4: {
        antes: [{ elige: 'En el número 352, ¿cuánto vale el 5?', opciones: [
          no('5', 'Si valiera cinco, 352 y 325 valdrían casi lo mismo. ¿En qué columna está el 5?'),
          si('50'),
          no('500', 'El que vale cientos es el que está más a la izquierda. Cuenta en qué lugar está el 5 desde la derecha.'),
        ], bien: 'El lugar manda. Míralo.' }],
        despues: [{ vamos: 4, otra: 'Piensa en billetes: un 5 en la columna de las decenas son cinco billetes de diez. El mismo papel con otro número de lugar vale distinto.' }],
      },
      6: q('En una mesa hay 1 placa de cien, ninguna barra de diez y 5 cubitos. ¿Qué número es?', [
        no('15', 'Así parecería que la placa es una barra de diez. ¿Cuánto vale la placa sola?'),
        si('105'),
        no('150', 'Los 5 cubitos son sueltos. ¿Deben ir en la columna de las decenas?'),
      ], 'Mira cómo se cuenta por tamaños.'),
      7: { pistas: ['Diez cuentas sueltas se cambian por una cuenta en la varilla de las decenas.', 'Las 15 unidades son una decena y algunas sueltas. ¿Cuántas sueltas quedan?'] },
      8: q('Quieres escribir 4 centenas y 8 unidades, sin decenas. Si no escribes nada en las decenas, ¿qué número queda?', [
        no('408, igual', 'Sin nada en medio, el 4 queda pegado al 8. ¿Cuántas cifras tiene el número entonces?'),
        si('48, otro número muy distinto'),
        no('480', 'Para eso el 8 tendría que irse a las decenas. ¿Se movió el 8 o desapareció una columna?'),
      ], 'Por eso existe el cero en medio.'),
      10: q('Te dictan «dos mil trescientos nueve». ¿Cuál es el número?', [
        no('2 39', 'Nadie nombró las decenas, pero la columna existe. ¿Qué se escribe en una columna vacía?'),
        no('20 309', 'Ese tiene cinco cifras: serían veinte mil. ¿Cuántas cifras necesita «dos mil»?'),
        si('2 309'),
      ], 'Columna por columna. Mira.'),
      11: { antes: [{ solo: 'cero', di: 'Escribe las cuatro columnas: millares, centenas, decenas, unidades. Llena las que se nombran y mira cuál quedó vacía.' }] },
      12: q('En una recta numérica, ¿hacia dónde crecen los números?', [
        no('Hacia la izquierda', 'Piensa en una regla: el 0 está a un lado y el 30 al otro. ¿Hacia qué lado lees los números grandes?'),
        si('Hacia la derecha'),
        no('Da igual: depende de quien la dibuje', 'La recta tiene un acuerdo fijo, como leer de izquierda a derecha. Si cambiara, nadie se entendería.'),
      ]),
      14: {
        antes: [{ elige: 'Entre 0 y 400 hay 10 espacios iguales. ¿Cuánto vale cada espacio?', opciones: [
          no('10', 'Diez espacios de 10 llegarían solo a 100. ¿Alcanzan para 400?'),
          no('400', 'Ese es el total del camino, no un pedazo. ¿Entre cuántos espacios se reparte?'),
          si('40'),
        ], bien: 'Con eso se salta. Mira.' }],
        despues: [{ vamos: 14, otra: 'Es como una escalera de 10 peldaños que sube 400 cm: cada peldaño sube lo mismo, y para llegar a 280 cuentas peldaños.' }],
      },
      15: { pistas: ['Primero averigua cuánto vale un espacio: reparte 600 entre los 12.', 'Ahora cuenta cuántos de esos saltos necesitas para llegar a 450.'] },
      16: q('¿Cuál es mayor: 2 847 o 2 874?', [
        no('2 847: tiene el 8 antes', 'Los dos tienen un 8 en las centenas. Busca la primera columna donde son distintos.'),
        si('2 874'),
        no('Son iguales: tienen las mismas cifras', 'Mismas cifras en otro orden no es lo mismo. ¿352 y 253 valen igual?'),
      ], 'Se compara de izquierda a derecha.'),
      17: { pistas: ['Cuenta cuántas cifras tiene cada número: el de menos cifras es el menor.'] },
      18: q('Un producto cuesta 368 pesos y quieres decir «más o menos» con una centena. ¿Cuál escoges?', [
        no('300: la que tiene el mismo 3', 'Copiar la primera cifra no mira la distancia. ¿Cuánto le falta para cada centena?'),
        si('400'),
        no('350', 'Redondear a la centena es caer en una centena exacta. ¿350 es una centena?'),
      ], 'Mira dónde queda la mitad.'),
      20: {
        antes: [{ elige: 'Redondea 2 683 a la centena. ¿Qué queda?', opciones: [
          no('2 600', 'Cortar las últimas cifras no es redondear. ¿Ya pasó 2 683 la mitad entre las dos centenas?'),
          si('2 700'),
          no('3 000', 'Eso sería redondear a los miles. ¿Cuáles son las dos centenas que lo encierran?'),
        ], bien: 'Mira las dos vecinas.' }],
        despues: [{ vamos: 20, otra: 'Piensa en dos paradas de bus: si ya pasaste la mitad del trayecto, te bajas en la siguiente.' }],
      },
      21: { antes: [{ solo: 'cero', di: 'Primero di cuáles dos centenas encierran 5 218. Luego busca la mitad entre ellas y mira de qué lado queda.' }] },
      22: q('Tienes 5 fichas de diez y 34 sueltas. Si cambias cada diez sueltas por una ficha de diez, ¿la cantidad total…', [
        no('aumenta, porque hay más fichas de diez', 'Entregas diez sueltas y recibes una de diez. ¿Ganaste algo en el cambio?'),
        no('disminuye, porque hay menos fichas', 'Menos fichas no es menos valor: un billete de diez mil vale lo mismo que diez de mil.'),
        si('queda igual, solo se escribe distinto'),
      ], 'Mira los cambios.'),
      24: q('Para leer 4 206 053 sin perderte, ¿cómo conviene partirlo?', [
        no('De a dos cifras desde la izquierda', 'Los nombres «mil» y «millón» aparecen cada tres lugares. ¿Por qué lado se empieza a contar?'),
        si('De a tres cifras desde la derecha'),
        no('De a tres cifras desde la izquierda', 'Desde la izquierda, el primer grupo depende de cuántas cifras haya. El final del número siempre son las unidades.'),
      ], 'Mira los grupos.'),
      26: q('Hay 3 cajas de mil tornillos, 21 bolsas de cien y 4 sueltos. ¿Cuántos tornillos son?', [
        no('3 214', 'Las 21 bolsas no son 21 centenas en una sola columna. ¿Cuánto son veinte bolsas de cien?'),
        si('5 104'),
        no('5 140', 'Los 4 sueltos son unidades. ¿En qué columna van?'),
      ], 'Por partes. Míralo.'),
      27: { pistas: ['Diez bolsas de cien forman un millar: ¿cuántos millares hay en total?'] },
      28: q('¿A cuánto redondearías 4 249 a los miles?', [
        no('5 000: el 2 está cerca del 5', 'Para los miles no importa el 2 solo: importa si el número ya pasó la mitad entre sus dos miles vecinos. ¿Dónde queda esa mitad?'),
        si('4 000'),
        no('4 200', 'Eso es redondear a la centena. A los miles solo quedan dos vecinas.'),
      ], 'Hay más trampas. Míralas.'),
      30: q('Una bodega tiene 7 millares, 5 decenas y 2 unidades. ¿Cuántos tornillos?', [
        no('752', 'Ese número no tiene millares. ¿Cuántas cifras necesita uno que tenga miles?'),
        no('7 520', 'Corriste las cifras: el 5 quedó en las centenas. ¿Qué columna no se nombró?'),
        si('7 052'),
      ], 'Así lo pregunta el examen.'),
    },
    final: { elige: 'Para cerrar: en una alcancía hay 6 billetes de mil, ninguna moneda de cien, 3 de diez y 8 de un peso. ¿Cuánta plata hay?', opciones: [
      no('638', 'Así desaparecieron los miles. ¿Cuántas columnas tiene un número con millares?'),
      si('6 038'),
      no('6 380', 'Las monedas de diez quedaron en las centenas. ¿Qué columna está vacía?'),
    ], bien: 'Lugar, cero que guarda puesto y diez por diez: ya escribes cualquier cantidad.' },
  };
})();
