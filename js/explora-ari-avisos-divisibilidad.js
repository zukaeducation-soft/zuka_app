// Aritmética · lo que se dice al fallar en las explicaciones del mundo «divisibilidad» (xpAvisa, js/explora-molde.js; spec 2026-12-30-aritmetica-mover-y-comprobar).
xpAvisa('ari-divisibilidad-1', [
  ['Cuenta los cántaros de una fila completa: tienen que ser ocho. Los que no llenan fila quedan sueltos.', [
    'Esas son las filas completas que salieron, el cociente. La pregunta es por los que quedaron por fuera.',
    null,
    'Si quedaran ocho sueltos, con ellos se arma otra fila. Mira los que no alcanzan a llenarla.']],
  ['Mira la última fila: si está incompleta, todavía sobran. Si ya no sobra ninguno, revisa que no hayas quitado de más.', [
    'Con esos cántaros todavía quedan algunos sueltos al final. Arma filas de 6 y míralo.',
    'Ahí quitaste tantos cántaros como filas hay. Lo que se quita son los sueltos de la última fila.',
    null]],
  ['Cuenta los pedazos que caben en la hora: tienen que ser cinco, todos iguales y sin que sobre nada.', [
    'Ese es el número de momentos. Si cada uno durara 5 minutos, saldrían muchos más de cinco pedazos.',
    'Con pedazos de ese largo salen seis, uno más de los que se piden. ¿El pedazo debe ser más largo o más corto?',
    null]],
  ['Todavía puede haber parejas sin mirar. Sigue agregando filas mientras el primer número sea menor que el segundo.', [
    'Esas son las parejas. En cada una hay dos números que dividen a 24: cuéntalos por separado.',
    null,
    'En esa cuenta faltan divisores. Prueba con 1, 2, 3 y sigue, sin saltarte ningún número de filas.']],
  ['Mira si la caravana ya pasó el km 50. Si pasó, revisa que el campamento anterior quedara antes de la ciudad.', [
    'Ese campamento queda antes de la ciudad: todavía no la pasan. ¿Dónde duermen la noche siguiente?',
    null,
    'Ahí sumaste 14 desde la ciudad. Los campamentos se cuentan desde la salida, de 14 en 14.']],
  ['Lee cada frase con 360 = 6 · 60 al lado. El número que cabe justo en el otro es el divisor. El que lo contiene, el múltiplo.'],
  ['Tu tira debe ser más larga que la de 20 y quedar cubierta con copias enteras de 20, sin que sobre un pedazo.', [
    'El 5 cabe justo en 20, así que es divisor. Un múltiplo se arma al revés: repitiendo el 20.',
    'Mide el 30 con tiras de 20: cabe una y sobra un pedazo de 10. Tiene que quedar cubierto justo.',
    null]],
  ['Sigue agregando filas hasta que las filas y las columnas sean iguales: después, las parejas se repiten volteadas.', [
    'Que 100 sea más grande que 60 no le da más divisores. Cuenta los que aparecen en las parejas que encontraste.',
    'Esa es la cuenta de 60. Con 100 fallan varios: prueba 3 y 6 filas y mira si queda exacto.',
    null]],
]);
xpAvisa('ari-divisibilidad-2', [
  ['Lee el total: seis cajas son 60 libros. Los sueltos deben completar lo que le falta a 67.', [
    'Esa cifra cuenta las cajas completas de diez. Mira los libros que están fuera de las cajas.',
    null,
    'Cada cifra cuenta algo distinto: una, las cajas, y la otra, lo que no cabe en ellas. Búscalas en el dibujo.']],
  ['Lee entre cuáles números es divisible ahora: deben aparecer el 2 y el 5 a la vez, no uno solo.', [null,
    'Con esa cifra se parte entre 2, pero al repartir entre 5 sobran dos libros. Tiene que servir para ambos.',
    'Con esa cifra se reparte entre 5, pero el número queda impar y entre 2 sobra un libro.']],
  ['Mira la suma de las tres cifras: tiene que llegar justo a un múltiplo de 9. Ahora mira cuánto le falta o le sobra.', [
    'Con esa cifra la suma da 15, que es múltiplo de 3 pero no de 9. Compárala con la tabla del 9.',
    null,
    'Que la cifra sea 9 no basta: la suma quedaría en 21. Lo que debe ser múltiplo de 9 es la suma completa.']],
  ['Mira la cola: los libros deben quedar en columnas completas de 4. Quita solo los sueltos, ninguno más.', [
    'Ese número es par, pero la cola tiene 50 libros. Arma columnas de 4 con ellos y mira si sobran.',
    null,
    'Ese número es impar: ni siquiera se parte en dos partes iguales. Mira cuántos sueltos había en la cola.']],
  ['Pasa las dos puertas: el número tiene que ser par y la suma de sus cifras, múltiplo de 3. Mira cuál falla y avanza.', [
    'Sus cifras suman 9, así que pasa la puerta del 3. Mira la otra: ¿termina en cifra par?',
    'Es par, así que pasa la primera puerta. Pero sus cifras suman 10: revisa la puerta del 3.',
    null]],
  ['Mira la balanza: de un lado van las cifras 7 y 4, y del otro, la que falta y el 3. La diferencia debe quedar en 0.', [
    'Con esa cifra un lado suma 7 y el otro, 11. La balanza sigue inclinada: ¿a qué lado le falta peso?',
    'Esa cifra no pesa nada: ese lado se queda solo con el 3, contra 11 del otro.',
    null]],
  ['Mira la suma de las dos cifras: tiene que ser múltiplo de 3. Cambia la decena y sigue la suma, no el final.', [
    'Suma sus cifras: 2 + 3 = 5. Al armar grupos de 3 quedan sueltos, aunque el número termine en 3.',
    'Suma sus cifras: 4 + 3 = 7. Terminar en 3 no alcanza: mira si 7 está en la tabla del 3.',
    null]],
  ['Lee cuánto sobra al dividir la suma entre 11. Mueve el vigilante hasta que no sobre nada.', [
    'Con esa cifra la suma se queda en 130, que termina en 0 pero no está en la tabla del 11: mira cuánto sobra.',
    null,
    'Eso es lo que sobra al dividir 130 entre 11. La cifra debe ser lo que falta para llegar al siguiente múltiplo.']],
]);
xpAvisa('ari-divisibilidad-3', [
  ['Todavía puede haber parejas sin mirar. Agrega filas mientras el primer número sea menor que el segundo.', [null,
    'Esos son los divisores uno por uno. Aquí se cuentan las parejas: cada rectángulo trae dos divisores.',
    'El 9 es uno de los divisores de 18. Cuenta cuántos rectángulos distintos armaste, no sus medidas.']],
  ['Mira si las baldosas se arman en más de una fila sin que sobre. Si se puede, es compuesto: sube al siguiente.', [
    'Es impar, pero pon 25 baldosas: salen cinco filas iguales. Un primo solo deja armar la fila única.',
    'Es impar, pero está en la tabla del 3: pon 27 baldosas y mira en cuántas filas se acomodan.',
    null]],
  ['Mira si el múltiplo donde caíste ya estaba tachado por el 2, el 3 o el 5. Si lo estaba, salta otra vez.', [
    'Ese es par: el 2 ya lo había tachado. Busca uno donde todos los factores sean 7 o más.',
    'Ese termina en 5: el 5 ya lo había tachado. Busca uno que no esté en las tablas del 2, 3 ni 5.',
    null]],
  ['Compara el cuadrado con 113: mientras quepa, hay que probar ese primo. Busca el último que todavía cabe.', [null,
    'Lleva el lado hasta ahí: 11 por 11 da 121. Compara ese cuadrado con 113.',
    'Esa es casi la mitad de 113, y además es par, no primo. No hace falta ir tan lejos: mira hasta dónde cabe el cuadrado.']],
  ['La escalera no ha llegado a 1. Sigue dividiendo entre el primo más pequeño que divida justo.', [
    'Esos son los primos distintos. Mira la columna de la derecha: hay uno que salió más de una vez.',
    null,
    'La escalera llega a 1 antes de dar tantos pasos. Cuenta los números que quedaron en la columna de la derecha.']],
  ['Lee el producto de las torres: tiene que dar 300. Si se pasa, quita ladrillos. Si falta, mira por cuánto.', [
    'Con ese solo ladrillo quedaría por armar 300 ÷ 5 = 60, y 60 todavía se divide entre 5.',
    null,
    'Con tantos, solo los cincos ya darían 125. Mide 300 con pedazos de 125: ¿cabe justo?']],
  ['Lee cuántos ladrillos sobran. Sigue agregando filas hasta que no sobre ninguno.', [
    'En esas filas caben 90 ladrillos y sobra 1. Prueba con primos más grandes.',
    null,
    'En esas filas caben 90 ladrillos y sobra 1. Además, si el 3 no sirve, el 9 tampoco: prueba primos.']],
  ['Lee cuánto sobra con esa llave: el candado abre cuando 221 se divide sin que sobre nada.', [
    'Con esa llave sobran 4: 7 por 31 es 217. Prueba con el siguiente primo.',
    'Con esa llave sobra 1: 11 por 20 es 220. Muy cerca, pero el candado pide que quede justo.',
    null]],
]);
xpAvisa('ari-divisibilidad-4', [
  ['Mira si la vara cubre los 35 pasos sin que sobre. Si cubre justo, prueba si hay otra más larga, sin llegar al 35.', [
    'Esa vara sí mide justo, pero hay una más larga que también lo hace. Pruébala en la figura.',
    null,
    'Esa vara cabe dos veces, que son 30, y sobran 5 pasos. Tiene que cubrir los 35 justos.']],
  ['Mira las dos cuerdas a la vez: la vara debe cubrir las dos sin que sobre, y ser más larga que 4.', [
    'Esa vara deja un pedazo de 2 en las dos cuerdas: 6 por 5 es 30 y 6 por 9 es 54.',
    'Esa vara mide justo la de 56, pero en la de 32 cabe cuatro veces y sobra un pedazo.',
    null]],
  ['Mira los dos bordes del patio: las baldosas deben terminar justas en los dos. Después prueba si hay otra más grande.', [
    'Esa baldosa cubre todo, pero es la del comienzo. Agrándala y mira si otra también cubre los dos bordes.',
    null,
    'Esa baldosa termina justa en el borde de 30, pero en el de 50 sobra una franja de 5.']],
  ['Revisa si sobran higos o panes. Si no sobra nada, prueba si todavía alcanza para más canastas iguales.', [null,
    'Los panes se reparten bien, pero los higos no: 32 entre 5 deja 2 sueltos.',
    'Los higos se reparten bien, pero los panes no: 20 entre 8 deja sueltos. Tienen que salir justos los dos.']],
  ['Compara las dos listas primo por primo. Los que están en ambas van al centro. A cada lado, lo que quedó sin pareja.'],
  ['Todavía queda rectángulo sin cubrir. Recorta otra vez el cuadrado más grande que quepa en lo que queda.', [
    'Esa medida cubre todo, pero no es la más grande que lo logra. Mira el tamaño del cuadrado que llena la última tira.',
    null,
    'Ese cuadrado sale en el camino, pero deja una tira sin cubrir. Sigue recortando en esa tira.']],
  ['Busca la vara más larga que mide las dos cuerdas. Si es mayor que 1, comparten algo: estira un poco más.', [
    'Ese largo es par y 20 también: la vara de 2 mide justo las dos cuerdas.',
    null,
    'La vara de 4 mide justo las dos: 28 es 7 · 4 y 20 es 5 · 4. Todavía comparten algo.']],
  ['Mira si la vara mide las dos cuerdas sin que sobre. Si lo hace, sigue: puede haber otra más larga.', [
    'Esa vara mide las dos, pero no es la más larga. Con ella salen 6 y 10 pedazos: ¿esos números comparten algo?',
    null,
    'Esa vara es más larga que las dos cuerdas: no cabe en ninguna. Ese número es un múltiplo de los dos, no un divisor.']],
  ['Todavía queda pantalla sin cubrir. Sigue recortando el cuadrado más grande que quepa en lo que queda.', [
    'Esa medida divide a los dos lados, pero hay otra más grande que también. Mira el cuadrado que llena la última tira.',
    null,
    'Ese cuadrado sale en el camino, pero en el lado de 1 080 cabe cuatro veces y deja una tira. Sigue recortando.']],
]);
xpAvisa('ari-divisibilidad-5', [
  ['Cuenta cuántas veces ha pasado el planeta por la salida: tienen que ser tres vueltas, sin pedazos de más.', [
    'En ese año completa apenas la segunda vuelta. Súmale el tiempo de otra.',
    null,
    'En ese año ya pasó por la salida y va más adelante. Cuenta de 14 en 14 desde cero.']],
  ['Mira a los dos planetas: tienen que estar en la salida al mismo tiempo, y es la primera vez después del año 0.', [
    'Ahí sumaste 8 + 10. En ese año ninguno de los dos está en la salida: lleva el tiempo hasta ahí y míralo.',
    null,
    'En ese año sí coinciden, pero ya se habían encontrado antes. Devuelve el tiempo y busca la primera cita.']],
  ['Mira dónde terminan los dos trenes. Añade vagones de 21 hasta que el final también caiga en un vagón entero de 14.', [
    'Ahí sumaste 14 + 21. Un tren de ese largo no se arma solo con vagones de 14, ni solo con los de 21.',
    null,
    'Ese es 14 por 21. Sirve a los dos, pero antes hay otro largo donde ya terminan juntos: el 14 y el 21 comparten el 7.']],
  ['Mira las dos marcas: deben estar arriba a la vez. Fíjate si pasaron dientes para vueltas enteras de las dos ruedas.', [
    'Esas son las vueltas de la rueda grande. La pequeña tiene menos dientes: ¿da más vueltas o menos?',
    null,
    'Esos son los dientes que pasan, no las vueltas. Cada vuelta de la pequeña gasta 10 dientes.']],
  ['Compara tu número con las torres de 18 y de 60: debe contener las dos y no llevar ladrillos de más.', [
    'Con ese solo ladrillo alcanza para el 60, pero no para el 18. Mira la torre de 3 del 18.',
    null,
    'Ahí juntaste los ladrillos de 3 de los dos números. Basta con la torre más alta: la otra ya cabe en ella.']],
  ['Mira qué plato pesa más. El producto 21 · 6 debe igualar a 3 por tu número: súbelo si el derecho está liviano.', [
    'Ahí sumaste 21 + 6. Haz la prueba: 3 por 27 da 81, y en el otro plato hay 126.',
    null,
    'Ahí multiplicaste 21 por 3. Con ese número el plato derecho pesa 189, contra 126 del otro.']],
  ['Pregunta en cada caso: ¿se reparte algo que ya hay, o se espera a que dos cosas coincidan? Repartir usa divisores.'],
  ['Mira los minutos que han pasado: deben ser un salto entero de cada bus, y la primera vez que los dos están en la parada.', [
    'Ahí sumaste 8 + 20 minutos. A esa hora no llega ninguno de los dos: mueve el tiempo y míralo.',
    null,
    'Ahí multiplicaste 8 por 20 minutos. A esa hora coinciden, pero ya se habían encontrado antes.']],
  ['Mira dónde terminan los dos trenes. Añade vagones de 15 hasta que el final también caiga en un vagón entero de 12.', [
    'Ahí sumaste 12 + 15. Un tren de ese largo no se arma solo con vagones de 12, ni solo con los de 15.',
    null,
    'Ese es 12 por 15, el que el problema puso en duda. El 12 y el 15 comparten un 3: busca un final común más corto.']],
  ['Mira a Júpiter y a Saturno: tienen que estar los dos en la salida, por primera vez después del año 0.', [
    'Ahí sumaste 12 + 30. En ese año Júpiter va por la mitad de una vuelta y Saturno tampoco está en la salida.',
    null,
    'Ese es 12 por 30. En ese año coinciden, pero no es la primera vez: devuelve el tiempo y busca una cita anterior.']],
]);
