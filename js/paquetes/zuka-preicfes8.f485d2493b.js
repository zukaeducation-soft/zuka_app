// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/tutor-icf-ma-ecuaciones-2.js
// Clase con tutor de icf-ma-ecuaciones-2 (expresiones algebraicas: piezas, términos semejantes, producto como rectángulo,
// factor común y reemplazar con negativos). Las preguntas usan las piezas del taller de don Efra.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-ecuaciones-2'] = {
    saludo: 'Hoy las letras se vuelven piezas que se pueden contar, juntar y armar como rectángulos. Yo te pregunto y tú lo ves en la figura.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Un cuadrado de lámina mide x de lado. ¿Cómo se escribe su área?', [
        no('$2x$', 'Eso sería sumar dos lados, como medir un borde. El área es lado por lado, no lado más lado.'),
        si('$x^2$'),
        no('$x$', 'Una barra de x por 1 ya vale x. ¿El cuadrado grande ocupa lo mismo que una barra delgada?'),
      ], 'Mira cómo se nombran las piezas.'),
      1: q('Don Efra tiene dos cuadrados, tres barras y un cuadrito, todos revueltos en la mesa. Si los ordena, ¿cambia la expresión?', [
        no('Sí, el orden cambia el valor', 'Cuando cuentas monedas revueltas o en fila, ¿tienes más plata en un caso que en otro?'),
        si('No, solo importa cuántas hay de cada clase'),
        no('Sí, hay que ponerlas siempre de mayor a menor', 'Ordenar ayuda a leer, pero ¿cambia cuánto suman las piezas?'),
      ], 'Mira el montón revuelto.'),
      3: q('Tienes $3x^2 + 5x + 7 - 3x - 3$. ¿Qué puedes juntar?', [
        no('El $3x^2$ con el $-3x$', 'Los dos tienen un 3, pero uno es un cuadrado grande y el otro una barra. ¿Son la misma pieza?'),
        si('Las equis con las equis y los números con los números'),
        no('Todo en un solo término', 'Un cuadrado, una barra y un cuadrito no forman una sola pieza. ¿Qué se puede sumar con qué?'),
      ], 'Lo semejante se junta. Mira.'),
      4: { antes: [{ solo: 'cero', di: 'Un menos delante de un término lo quita. Si tienes 9 barras y quitas 6, ¿cuántas quedan?' }] },
      5: {
        antes: [{ elige: '$(x + 5)(x + 2)$ es un rectángulo de lados $x + 5$ y $x + 2$. ¿En cuántos pedazos se parte?', opciones: [
          no('Dos: $x \\cdot x$ y $5 \\cdot 2$', 'Cada lado tiene dos tramos. Si cortas una hoja en dos a lo largo y en dos a lo ancho, ¿cuántos trozos salen?'),
          si('Cuatro pedazos'),
          no('Tres pedazos', 'Cuenta otra vez los cruces: cada tramo de un lado se cruza con cada tramo del otro.'),
        ], bien: 'Mira cómo se juntan las franjas.' }],
        despues: [{ vamos: 5, otra: 'Piensa en una baldosa que agrandas 5 cm por un lado y 2 por el otro: aparecen dos franjas nuevas y una esquinita.' }],
      },
      6: {
        antes: [{ solo: 'cero', di: 'Las dos franjas juntas dan el término del medio y la esquina da el número suelto.' }],
        pistas: ['Busca dos números que sumen 11.', 'De esos, ¿cuáles multiplicados dan 24?'],
      },
      7: q('En $10x + 15$, ¿qué número divide exacto a los dos términos?', [
        no('10', 'Diez entra en 10x, pero 15 entre 10 no da exacto. ¿Hay uno más pequeño que entre en los dos?'),
        no('15', 'Quince es más grande que 10: no puede dividir exacto a 10x.'),
        si('5'),
      ], 'Ese es el alto que comparten. Mira.'),
      8: { pistas: ['Busca un número que divida a 14 y también a 35.', 'Con 7 filas, ¿cuánto queda en cada fila?'] },
      9: {
        antes: [{ elige: '¿Cuánto vale $3x^2$ si $x = -2$?', opciones: [
          no('$-12$', 'Ese sale si el menos se queda afuera del cuadrado. ¿Qué pasa al multiplicar un negativo por sí mismo?'),
          no('36', 'Eso pasaría si el 3 también se elevara. ¿El cuadrado está sobre el 3 o solo sobre la x?'),
          si('12'),
        ], bien: 'El paréntesis decide. Mira.' }],
        despues: [{ vamos: 9, otra: 'El paréntesis es como una bolsa: lo que está adentro se eleva junto. Lo que queda afuera, como el 3, espera su turno.' }],
      },
      10: { antes: [{ solo: 'cero', di: 'Primero el cuadrado, después el por 2. Un negativo al cuadrado siempre queda positivo.' }] },
      11: q('Un rectángulo mide x de ancho y $2x + 4$ de largo. ¿Qué es el perímetro?', [
        no('Ancho por largo', 'Multiplicar los lados mide lo que cubre por dentro. El perímetro es el borde: ¿se recorre o se rellena?'),
        no('Un ancho más un largo', 'Eso es solo media vuelta. ¿Cuántos lados tiene un rectángulo?'),
        si('Dos anchos más dos largos'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Escribe primero el largo con la letra.', 'Área: ¿se suman o se multiplican los lados?'] },
      13: { pistas: ['$5a + 5b$ tiene un número común: sácalo.', 'Lo que queda dentro del paréntesis ya lo conoces.'] },
      14: q('Una máquina cobra 2 mil fijos y 3 mil por hora: $3x + 2$. Si dibujas cada pareja hora y cobro como punto, ¿qué ves?', [
        no('Puntos regados sin orden', 'Cada hora suma lo mismo. Si siempre subes igual, ¿los puntos saltan de cualquier forma?'),
        si('Puntos en fila, sobre una recta'),
        no('Una curva que sube cada vez más rápido', 'Eso pasaría si cada hora costara más que la anterior. Aquí cada hora suma lo mismo.'),
      ], 'Ahí empieza la función lineal.'),
    },
    final: { elige: 'Para cerrar: un jardín mide x de ancho y $x + 3$ de largo. ¿Qué expresión da su área?', opciones: [
      no('$4x + 6$', 'Ese es el borde: dos anchos y dos largos. El área es lo que cubre el pasto.'),
      si('$x^2 + 3x$'),
      no('$2x + 3$', 'Sumaste un ancho y un largo. El área multiplica los lados: piensa en el rectángulo con sus pedazos.'),
    ], bien: 'Piezas que se cuentan, rectángulos y paréntesis: ya lees expresiones.' },
    nota: 'Las piezas solo sirven para valores positivos: con números negativos el área de lámina ya no tiene sentido y se usa la regla del signo.',
  };
})();
;
//#archivo js/tutor-icf-ma-ecuaciones-3.js
// Clase con tutor de icf-ma-ecuaciones-3 (sistemas de dos ecuaciones: dos pistas a la vez, restar recibos, suponer que todos
// son iguales, suma y diferencia, contar cosas y contar dinero). Las preguntas parten del puerto de Nidia.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-ecuaciones-3'] = {
    saludo: 'Hoy vas a resolver problemas con dos datos escondidos a la vez, sin adivinar. Yo te pregunto primero y la figura te muestra.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Dos números suman 10. ¿Cuántas parejas cumplen esa pista?', [
        no('Una sola', 'Prueba: 1 y 9, 4 y 6, 7 y 3… ¿se acaban pronto?'),
        si('Muchas'),
        no('Ninguna', 'Busca una pareja cualquiera que sume 10. ¿La encontraste?'),
      ], 'Por eso hace falta otra pista. Mira.'),
      1: q('Faro 1: x y y suman 10. Faro 2: x es 4 más que y. ¿Cuántas lanchas cumplen las dos pistas?', [
        no('Muchas, como cada faro', 'Cada faro solo alumbra muchas, pero aquí la lancha tiene que estar en las dos luces a la vez.'),
        si('Una sola'),
        no('Ninguna: las pistas chocan', 'Prueba con una pareja que se lleve 4 y mira si alguna suma 10.'),
      ], 'Mira dónde se cruzan.'),
      2: { pistas: ['Prueba parejas que sumen 12 y fíjate cuál tiene una el doble de la otra.', 'Si el segundo es y, el primero es 2y: juntos son tres veces y.'] },
      3: {
        antes: [{ elige: 'Tres cuadros y dos círculos valen 19; tres cuadros y cinco círculos, 25. ¿Qué explica los 6 de diferencia?', opciones: [
          no('Los cuadros', 'Los dos recibos tienen tres cuadros. ¿Algo que es igual en los dos puede explicar la diferencia?'),
          si('Los tres círculos de más'),
          no('No se puede saber sin probar números', 'Compara los recibos renglón por renglón: ¿qué cambió de uno al otro?'),
        ], bien: 'Lo igual desaparece. Mira.' }],
        despues: [{ vamos: 3, otra: 'Si dos amigos piden lo mismo en la tienda, pero uno agrega dos panes y paga 2 mil más, cada pan vale mil. Lo igual no cuenta.' }],
      },
      4: { antes: [{ solo: 'cero', di: 'Compara los dos recibos: lo que se repite no explica la diferencia. Lo que cambió, sí.' }] },
      5: {
        antes: [{ elige: 'Hay 12 animales entre gallinas y vacas, con 34 patas. Si supones que todos son gallinas, ¿cuántas patas habría?', opciones: [
          no('34 patas', 'Ese es el total real, con vacas incluidas. Si todos tuvieran 2 patas, ¿cuánto sumaría?'),
          no('48 patas', 'Eso sería si todos fueran vacas, de 4 patas. Aquí supones que todos son gallinas.'),
          si('24 patas'),
        ], bien: 'Y lo que falta dice cuántas vacas hay. Mira.' }],
        despues: [{ vamos: 5, otra: 'Es como cambiar monedas de 200 por monedas de 500: cada cambio sube 300. Cuentas cuántos cambios hacen falta para llegar.' }],
      },
      6: {
        antes: [{ solo: 'cero', di: 'Imagina que las 16 boletas son de 3 mil. Lo que falta para 78 lo da cambiar algunas por boletas de 8.' }],
        pistas: ['¿Cuánto suman 16 boletas de 3 mil?', 'Cada boleta que pasa de 3 a 8 suma 5 más.'],
      },
      7: q('Dos números suman 36 y se llevan 6. Si le quitas la ventaja al mayor, ¿qué queda?', [
        no('Dos números distintos que suman 36', 'Si le quitas 6 al mayor, ya no se llevan nada. ¿Qué pasa con dos números que no se llevan nada?'),
        si('Dos números iguales'),
        no('El mayor solo', 'Quitar la ventaja no borra al menor: los dos siguen ahí. ¿Cómo quedan entre sí?'),
      ], 'Ahí está el truco. Mira.'),
      8: { pistas: ['Quita primero los 8 años que se llevan.', 'Lo que queda son dos edades iguales: repártelo.'] },
      9: q('100 boletas, generales de 20 mil y VIP de 50 mil, por 2 600 mil. ¿Cuántas ecuaciones necesitas?', [
        no('Una sola, con todo junto', 'Hay dos datos escondidos. Con una sola pista, ¿cuántas parejas la cumplen?'),
        si('Dos: una para las boletas y otra para el dinero'),
        no('Tres: una por cada precio y una por el total', 'Solo hay dos totales en el enunciado. ¿Qué cuenta cada uno?'),
      ], 'Mira cómo se arma cada una.'),
      10: { pistas: ['Supón que los 40 son de 4 mil.', 'Cada cuaderno que pasa a 8 mil suma 4 más: ¿cuántos cambios hacen falta?'] },
      11: q('Dos arepas y tres gaseosas valen 13 mil; una arepa y dos gaseosas, 8 mil. ¿Qué debe tener cada ecuación?', [
        no('Las dos compras sumadas', 'Si juntas las compras, pierdes cuál total era de cuál. ¿Qué compra dio 13?'),
        si('Una compra con su propio total'),
        no('Las arepas en una y las gaseosas en otra', 'Ninguna compra fue solo de arepas. Cada recibo tiene de las dos cosas.'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Una ecuación cuenta las cosas: manillas más llaveros.', 'La otra cuenta el dinero: cada cosa con su precio.'] },
      13: { pistas: ['¿Qué parte del total es el 20 %?', 'Si 4 L son una quinta parte, ¿cuánto es todo?'] },
      14: q('La lancha A cobra 10 fijos y 2 por hora; la B, 4 por hora sin fijo. ¿Qué significa el cruce de sus rectas?', [
        no('Que la A siempre es más barata', 'Al principio la A ya cobra 10 y la B nada. ¿Qué pasa después de muchas horas?'),
        si('Las horas en que las dos cobran lo mismo'),
        no('Que ya no se puede alquilar', 'Un cruce en la gráfica no apaga nada. ¿Qué tienen igual los dos planes en ese punto?'),
      ], 'Y a cada lado gana uno.'),
    },
    final: { elige: 'Para cerrar: en una alcancía hay 20 monedas de 500 y de 1 000 que suman 14 000. ¿Qué haces primero?', opciones: [
      no('Divido 14 000 entre 20', 'Eso da un promedio, pero las monedas no valen todas igual. ¿Qué pasa si supones que todas son de una clase?'),
      si('Supongo que todas son de 500 y miro cuánto falta'),
      no('Pruebo números hasta que salga', 'Puede funcionar, pero hay un camino seguro. ¿Qué hiciste con las gallinas y las vacas?'),
    ], bien: 'Una ecuación por cada total y la pareja que cumple las dos: ya resuelves sistemas.' },
    nota: 'Los métodos de restar y suponer son atajos de la eliminación; en el colegio se ven también la sustitución y la igualación.',
  };
})();
;
//#archivo js/tutor-icf-ma-ecuaciones-4.js
// Clase con tutor de icf-ma-ecuaciones-4 (desigualdades: mayor y menor en la recta, muchas respuestas, el signo que se voltea,
// como máximo y al menos, redondear hacia arriba). Las preguntas parten del montacargas de Julián.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-ecuaciones-4'] = {
    saludo: 'Hoy vas a trabajar con límites: «como máximo», «al menos», «menos de». Ya no hay un solo número correcto, sino muchos. Yo pregunto y la figura muestra.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('¿Cuál es menor: $-5$ o $-3$?', [
        no('$-3$, porque 3 es más pequeño que 5', 'Piensa en deudas: ¿quién tiene menos, el que debe 5 o el que debe 3?'),
        si('$-5$'),
        no('Son iguales: los dos son negativos', 'Dos temperaturas bajo cero no son iguales: ¿hace más frío a 5 o a 3 bajo cero?'),
      ], 'En la recta se ve claro. Mira.'),
      1: q('Un montacargas aguanta como máximo 300 kg y cada caja pesa 40. ¿Cuántas cajas puede subir?', [
        no('Solo 7, exactamente', 'Con 3 cajas, ¿se pasa del límite? Piensa si hay una sola respuesta o varias.'),
        si('Cualquier cantidad hasta 7'),
        no('Hasta 8, porque casi llega', 'Calcula cuánto pesan 8 cajas. ¿Pasa o no pasa de 300?'),
      ], 'Mira dónde pita.'),
      2: { pistas: ['Ubica cada pareja en la recta.', 'Con negativos, el que está más lejos del cero es el menor.'] },
      3: q('Pintas los números mayores que 2. ¿El 2 entra?', [
        no('Sí, el 2 está en el borde', 'Pregúntate: ¿2 es mayor que 2? Estar en el borde no basta.'),
        si('No, el círculo queda vacío'),
        no('Depende de si es entero', 'Eso no cambia nada: la pregunta es si 2 cumple «mayor que 2».'),
      ], 'Mira cuándo sí entra.'),
      4: { pistas: ['«Menor o igual» deja entrar al borde.', '¿Hacia qué lado están los números menores que −1?'] },
      5: {
        antes: [{ elige: 'Tres es menor que cinco. Si multiplicas los dos por $-1$, ¿cómo quedan?', opciones: [
          no('$-3 < -5$, sigue igual', 'Ubica $-3$ y $-5$ en la recta. ¿Cuál quedó más a la izquierda?'),
          si('$-3 > -5$: el signo se voltea'),
          no('Quedan iguales', 'Siguen siendo números distintos. ¿Cuál está a la derecha del otro?'),
        ], bien: 'Mira el reflejo en la recta.' }],
        despues: [{ vamos: 5, otra: 'Multiplicar por menos uno es mirar la recta en un espejo puesto en el cero: lo que estaba a la derecha queda a la izquierda.' }],
      },
      6: {
        antes: [{ solo: 'cero', di: 'Para dejar sola la x tienes que dividir. Fíjate bien en el signo del número que divide.' }],
        pistas: ['¿Entre qué número divides para despejar x?', 'Ese número es negativo: prueba un valor de x y mira si la desigualdad se sigue cumpliendo.'],
      },
      7: q('«Como máximo 10 personas» en un ascensor. ¿Pueden subir 10?', [
        no('No, tienen que ser menos', 'Si el aviso dice máximo 10, ¿está prohibido llegar justo a 10?'),
        si('Sí, el 10 entra'),
        no('Sí, y hasta 11 si son delgadas', 'El límite es de personas, no de peso. ¿Se puede pasar del máximo?'),
      ], 'Las palabras dicen qué signo va. Mira.'),
      8: { pistas: ['Quita primero la entrada de los 100 mil.', 'Lo que queda, ¿cuántas veces alcanza para 9?'] },
      9: {
        antes: [{ elige: 'Un vendedor gana 12 mil por venta y quiere al menos 150 mil. $150 \\div 12 = 12.5$. ¿Cuántas ventas necesita?', opciones: [
          no('12 ventas', 'Calcula cuánto gana con 12. ¿Llega a 150?'),
          si('13 ventas'),
          no('12.5 ventas', 'Media venta no existe: o vende o no vende. ¿Con cuál entero sí llega?'),
        ], bien: 'Mira la trampa.' }],
        despues: [{ vamos: 9, otra: 'Si necesitas 12.5 litros y venden botellas de un litro, con 12 te falta. Con «al menos» se sube al siguiente entero.' }],
      },
      10: {
        antes: [{ solo: 'cero', di: 'Aquí nadie se puede quedar: si sobra gente después de llenar los buses, hace falta uno más.' }],
        pistas: ['¿Cuántas personas llevan 4 buses?', 'Si quedan personas por fuera, ¿basta con 4?'],
      },
      11: q('Hay que medir al menos 120 cm y menos de 190 cm. ¿Qué bordes entran?', [
        no('Los dos', '«Menos de 190» le pregunta a quien mide 190: ¿190 es menos que 190?'),
        no('Ninguno', '«Al menos 120»: quien mide 120 justos, ¿tiene al menos 120?'),
        si('Solo el 120'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Lee «más de 12» y pregunta: ¿un niño de 12 cumple?', 'Lee «como máximo 17»: ¿alguien de 17 cumple?'] },
      13: { pistas: ['Resta primero lo que pesan las dos personas.', 'Si te da decimal, ¿la caja incompleta cabe?'] },
    },
    final: { elige: 'Para cerrar: una camioneta carga como máximo 600 kg y cada bulto pesa 70. ¿Cuántos bultos lleva como máximo?', opciones: [
      no('9 bultos', 'Calcula cuánto pesan 9 bultos. ¿Pasa del límite?'),
      si('8 bultos'),
      no('8.5 bultos', 'No se carga medio bulto. Con «como máximo», ¿hacia qué lado se redondea?'),
    ], bien: 'Mayor a la derecha, el negativo voltea y cada palabra decide el borde: ya lees desigualdades.' },
    nota: 'Se usan solo desigualdades lineales; las de grado dos y con valor absoluto se ven más adelante.',
  };
})();
;
//#archivo js/tutor-icf-ma-espacio-1.js
// Clase con tutor de icf-ma-espacio-1 (movimientos en el plano: trasladar, reflejar, rotar y homotecia).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-espacio-1'] = {
    saludo: 'Hoy vas a mover figuras en el plano: correrlas, verlas en un espejo, girarlas y ampliarlas. Todo se reduce a cambiar dos números. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('En el punto (2, 3), ¿qué dice el primer número?', [
        no('Cuánto subir', 'Piensa en el orden de lectura: primero se camina por el piso y después se sube. ¿Cuál va primero?'),
        si('Cuánto ir a la derecha'),
        no('Da igual el orden', 'Prueba: (2, 3) y (3, 2), ¿caen en el mismo sitio? Si no, el orden sí importa.'),
      ], 'Mira cómo se ubica.'),
      2: { antes: [{ solo: 'cero', di: 'Un negativo en el primer número es ir a la **izquierda**. Empieza siempre por el primero y luego sube o baja.' }] },
      3: q('Corres un triángulo 4 a la izquierda y 3 hacia abajo. ¿Qué les pasa a sus lados?', [
        no('Se encogen un poco', 'Mover una foto sobre la mesa no la achica. ¿Qué cambia: el tamaño o el lugar?'),
        si('Quedan iguales: solo cambia el lugar'),
        no('Se tuercen hacia donde se mueve', 'Cada punto se mueve exactamente lo mismo. Si todos se mueven igual, ¿cómo se torcería?'),
      ], 'Mira trasladar y luego reflejar.'),
      4: { pistas: ['El espejo es el eje x: la imagen queda justo arriba o abajo del punto, nunca de lado.', 'A está 1 por debajo del eje. ¿Dónde queda lo que está 1 por encima?'] },
      5: {
        antes: [{ elige: 'Giras el punto (3, 1) media vuelta alrededor del origen. ¿A dónde llega?', opciones: [
          no('A (−3, 1)', 'Eso es un espejo en el eje vertical: solo pasó al otro lado. Media vuelta lo deja también abajo.'),
          no('A (1, 3)', 'Cambiar el orden de los números no es girar media vuelta. Imagina el punto del otro lado del centro.'),
          si('A (−3, −1)'),
        ], bien: 'Mira los giros uno por uno.' }],
        despues: [{ vamos: 5, otra: 'Piensa en una manecilla de reloj clavada en el centro: se mueve, pero su largo nunca cambia.' }],
      },
      6: { antes: [{ solo: 'cero', di: 'El punto (0, 5) está arriba. Contra el reloj, un cuarto de vuelta lo lleva hacia la **izquierda**, a la misma distancia del centro.' }],
        pistas: ['El punto viaja por el círculo: no se acerca ni se aleja del centro.', 'Desde arriba, girando contra el reloj, ¿hacia qué lado bajas primero?'] },
      7: {
        antes: [{ elige: 'Amplías un cuadrado con factor 2 desde un punto. ¿Qué le pasa a su área?', opciones: [
          no('Se duplica', 'Cada lado se duplica, sí. Pero el área usa dos lados. ¿Qué pasa al duplicar los dos?'),
          si('Se multiplica por 4'),
          no('Queda igual', 'Las distancias al centro crecieron. Si los lados crecen, ¿el área puede quedar igual?'),
        ], bien: 'Mira con varios factores.' }],
        despues: [{ vamos: 7, otra: 'Es como una baldosa: si la haces el doble de ancha y el doble de larga, caben cuatro baldosas viejas en la nueva.' }],
      },
      8: { pistas: ['La esquina de la copia debe quedar al doble de distancia del centro.', 'Cuenta cuántos cuadrados como el original caben en la copia: no son dos.'] },
      9: q('El punto (2, 1): primero se refleja en el eje y y luego se corre 3 a la derecha. ¿Dónde termina?', [
        no('En (−5, 1)', 'Ese resultado sale al correr primero y reflejar después. Sigue el orden del enunciado.'),
        si('En (1, 1)'),
        no('En (5, 1)', 'Ahí solo hiciste el corrimiento. ¿Qué pasó con el reflejo?'),
      ], 'Mira qué pasa si se cambia el orden.'),
      10: { pistas: ['Media vuelta cambia los dos signos.', 'Bajar 4 solo le resta a la segunda coordenada.'] },
      11: q('Un triángulo pasa de (1, 1), (4, 1), (1, 3) a (−1, 1), (−4, 1), (−1, 3). ¿Qué cambió en cada vértice?', [
        no('Todos se corrieron 2 a la izquierda', 'Revisa (4, 1): si se corriera 2, ¿llegaría a −4?'),
        no('Cambiaron los dos signos', 'Mira la segunda coordenada: ¿alguna pasó a negativa?'),
        si('Solo el signo de la x'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Compara los lados: ¿cuántas veces cabe 2 en 6?', 'Si el tamaño cambió, no es solo trasladar ni girar.'] },
      13: { pistas: ['Primero gira: (4, 0) está a la derecha y un cuarto de vuelta lo sube.', 'Después corre 2 a la derecha: solo cambia la x.'] },
      14: q('Corres la parábola 2 a la derecha. ¿Qué le pasa a su forma?', [
        no('Se abre más', 'Correr no estira. Cada punto se mueve lo mismo, como el triángulo de antes.'),
        si('Queda igual: solo cambia de lugar'),
        no('Se inclina hacia la derecha', 'Si todos los puntos avanzan 2, ¿alguno queda más torcido que otro?'),
      ], 'Mira cómo se mueve la curva.'),
    },
    final: { elige: 'Para cerrar: una figura queda del mismo tamaño, al otro lado del eje y, a la misma altura. ¿Qué movimiento fue?', opciones: [
      no('Una homotecia', 'La homotecia cambia el tamaño, y aquí el tamaño quedó igual.'),
      no('Una rotación de media vuelta', 'Media vuelta también cambiaría la altura de signo. Aquí la altura se quedó.'),
      si('Un reflejo en el eje y'),
    ], bien: 'Cada movimiento cambia los números de los puntos a su manera: ya sabes leerlos.' },
  };
})();
;
//#archivo js/tutor-icf-ma-espacio-2.js
// Clase con tutor de icf-ma-espacio-2 (sólidos: caras, aristas y vértices, vistas y desarrollos).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-espacio-2'] = {
    saludo: 'Hoy vas a mirar cuerpos sólidos por todos lados: contar sus partes, saber qué se ve de frente y abrir una caja en un molde. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Piensa en un dado. ¿Cuántas aristas, es decir bordes, tiene?', [
        no('6, una por cara', 'Las caras son 6, pero cada cara tiene 4 bordes y cada borde lo comparten dos caras. Cuéntalos en un dado.'),
        no('8, una por esquina', 'Las esquinas son los vértices. Un borde va de una esquina a otra: hay más bordes que esquinas.'),
        si('12'),
      ], 'Mira cómo se cuentan las tres cosas.'),
      2: { antes: [{ solo: 'cero', di: 'Una arista es donde se juntan **dos** caras. Si cuentas todos los lados de las caras, cada arista queda contada dos veces.' }] },
      3: {
        antes: [{ elige: 'Dos torres en fila, una de 1 cubo delante y otra de 3 detrás. De frente, ¿qué altura ves en esa columna?', opciones: [
          no('4: se suman las dos', 'Una torre detrás de otra no se monta encima. Piensa en dos personas en fila: ¿ves dos cabezas apiladas?'),
          si('3: la más alta'),
          no('1: la de adelante', 'La de adelante es bajita. ¿La de atrás queda completamente escondida detrás de ella?'),
        ], bien: 'Mira la pila completa.' }],
        despues: [{ vamos: 3, otra: 'Es como una foto de grupo: de cada fila solo se ve la persona más alta, pero en el grupo están todos.' }],
      },
      4: { pistas: ['Mirar de frente es mirar a lo largo de la fila, con todas las torres alineadas.', 'Desde ahí, las torres más bajas quedan detrás de la más alta.'] },
      5: q('Cuatro caras de un cubo están en fila: 1, 2, 3, 4. Al doblar, ¿cuál queda frente a la 1?', [
        no('La 2', 'La 2 está pegada a la 1: comparten un borde. Las caras opuestas nunca se tocan.'),
        si('La 3'),
        no('La 4', 'Al cerrar la vuelta, la 4 se dobla hasta tocar a la 1 por el otro lado. ¿Se tocan las opuestas?'),
      ], 'Mira la fila que da la vuelta.'),
      6: { pistas: ['Al lado de N están M y O: esas la tocan.', 'Salta la que la toca y mira la siguiente.'] },
      7: q('El molde de una pirámide de base cuadrada, ¿cuántos triángulos lleva?', [
        no('3, como todo triángulo', 'Un triángulo tiene 3 lados, pero aquí se cuentan caras. ¿Cuántos lados tiene la base?'),
        si('4, uno por lado de la base'),
        no('5, contando la base', 'La base es un cuadrado, no un triángulo. Cuenta solo las caras que suben a la punta.'),
      ], 'Mira los moldes de otros cuerpos.'),
      8: { pistas: ['Un hexágono tiene 6 lados.', 'Cada lado de la base aporta un rectángulo al costado.'] },
      9: {
        antes: [{ elige: 'Seis cuadrados pegados en una sola fila larga. ¿Se doblan en un cubo?', opciones: [
          no('Sí: son seis, como las caras', 'Tener seis caras no basta: importa dónde quedan al doblar. Da la vuelta con la fila: ¿dónde cae la quinta?'),
          si('No: al dar la vuelta, una cara cae sobre otra'),
          no('Sí, si se dobla con cuidado', 'No es asunto de cuidado. Cuatro caras ya dan la vuelta completa: ¿qué tapa los dos extremos?'),
        ], bien: 'Compáralo con la cruz.' }],
        despues: [{ vamos: 9, otra: 'Piensa en envolver un regalo: una tira da la vuelta y quedan dos huecos, uno a cada lado. Ahí van las tapas.' }],
      },
      10: { antes: [{ solo: 'cero', di: 'Dos reglas para revisar un molde: nunca más de **cuatro** en fila, y las dos tapas a **lados distintos** de la tira.' }] },
      11: q('Una fila de 3 cubos con 2 más encima del de la izquierda. De frente, ¿qué ves en la columna izquierda?', [
        no('5 cubos: todos juntos', 'De frente se mira cada columna por separado. Los de las otras columnas no se suben a esa.'),
        si('Una torre de 3'),
        no('Un solo cubo', 'Eso se vería desde arriba. De frente sí se nota lo que está apilado.'),
      ], 'Ahora mira cada opción.'),
      12: { pistas: ['Cuenta columna por columna, de izquierda a derecha.', 'Solo una columna tiene algo encima.'] },
      13: { pistas: ['Un cono de frente se ve como triángulo; una esfera, como círculo.', '¿Qué cuerpo redondo tiene los costados rectos?'] },
      14: q('Para ubicar un cubo en una pila, ¿cuántos números necesitas?', [
        no('Dos, como en el plano', 'En el plano no había altura. Aquí los cubos se apilan: ¿qué número falta?'),
        si('Tres: ancho, fondo y altura'),
        no('Uno: su número en la pila', 'Un número de lista no dice dónde queda. Dos cubos distintos pueden estar a la misma distancia de la esquina.'),
      ], 'Mira cómo se leen.'),
    },
    final: { elige: 'Para cerrar: dos torres de 2 y 4 cubos están en fila, una detrás de otra. ¿Qué es cierto?', opciones: [
      no('De frente se ve una torre de 6', 'Una detrás de otra no se suman en la vista. ¿Qué tapa a cuál?'),
      no('Hay 4 cubos en total', 'La torre baja queda escondida, pero sigue ahí. ¿Desaparecen los cubos que no ves?'),
      si('De frente se ve una torre de 4 y en total hay 6 cubos'),
    ], bien: 'La vista muestra la torre más alta y el total cuenta todas: ya lees un sólido desde cualquier lado.' },
  };
})();
;
//#archivo js/tutor-icf-ma-espacio-3.js
// Clase con tutor de icf-ma-espacio-3 (coordenadas: distancia y punto medio, polares y 3D).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-espacio-3'] = {
    saludo: 'Hoy vas a medir distancias entre puntos, ubicar cosas girando y caminando, y salir del papel al espacio. Restas, promedios y Pitágoras hacen casi todo.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: {
        antes: [{ elige: 'Vas de (1, 1) a (3, 5) en escalera. ¿Cuánto caminas hacia la derecha?', opciones: [
          no('3, el número de llegada', 'Ya estabas en 1, no en 0. ¿Cuánto te falta desde donde arrancas?'),
          si('2, la resta de las x'),
          no('4, la resta de las y', 'Esa resta es la subida. A los lados mandan las primeras coordenadas.'),
        ], bien: 'Mira la escalera y la recta.' }],
        despues: [{ vamos: 0, otra: 'Es como cruzar un parque: por los andenes das la vuelta en escalera; por el pasto vas derecho, y ese atajo es la hipotenusa.' }],
      },
      2: { pistas: ['De lado se camina la resta de las x: de 1 a 6.', 'La esquina de la escalera queda a la altura del punto de salida y debajo del de llegada.'] },
      3: q('Entre (1, 2) y (7, 10), ¿cómo hallas el punto del medio?', [
        no('Restando las coordenadas', 'Restar te da cuánto se camina, no dónde queda la mitad. ¿Qué número queda justo entre 1 y 7?'),
        si('Promediando las x y las y'),
        no('Sumando las coordenadas', 'Sumar 1 y 7 da 8, que queda más allá de los dos puntos. Falta algo para quedar en medio.'),
      ], 'Mira las dos cuentas.'),
      4: { pistas: ['La x del medio está entre 2 y 5, a la misma distancia de los dos.', 'Haz lo mismo con las alturas 1 y 5.'] },
      5: q('En polares empiezas mirando a la derecha. Giras un cuarto de vuelta contra el reloj. ¿Hacia dónde miras?', [
        no('Hacia abajo', 'Contra el reloj es al revés de las manecillas. Desde las tres, ¿las manecillas bajan o suben?'),
        si('Hacia arriba'),
        no('Hacia la izquierda', 'Para mirar a la izquierda hay que girar media vuelta. Un cuarto es la mitad de eso.'),
      ], 'Mira los giros.'),
      6: { pistas: ['El punto (0, 7) no está ni a la derecha ni a la izquierda.', 'Desde la derecha, ¿cuánto giras para mirar hacia allá?'] },
      7: q('Un bombillo está 4 m a la derecha, 2 m al fondo y a cierta altura. ¿Qué te falta para ubicarlo?', [
        no('Nada: con dos números basta', 'Con dos números lo ubicas en el piso. Pero el bombillo cuelga del techo.'),
        si('Su altura, un tercer número'),
        no('El ángulo con la pared', 'No hace falta girar. Ya dijiste derecha y fondo: ¿qué dirección falta?'),
      ], 'Mira cómo se mide la distancia en 3D.'),
      8: { antes: [{ solo: 'cero', di: 'Primero mueve la sombra del dron por el piso con los dos primeros números. Después súbelo con el tercero.' }] },
      9: {
        antes: [{ elige: 'Una cometa tiene la cuerda de 10 m a 30° del piso. ¿Qué tan alta está?', opciones: [
          no('A 10 m', 'Eso sería con la cuerda totalmente vertical. A 30° va bastante inclinada.'),
          si('A 5 m'),
          no('A 30 m', 'Los grados no son metros. Y la cometa no puede estar más alta que el largo de su cuerda.'),
        ], bien: 'Mira de dónde sale con el seno.' }],
        despues: [{ vamos: 9, otra: 'Piensa en una escalera recostada a la pared: el seno dice qué tanto de su largo se vuelve altura y el coseno, qué tanto se vuelve piso.' }],
      },
      10: { antes: [{ solo: 'cero', di: '150° es pasar arriba y seguir un poco hacia la izquierda. La altura que alcanzas sale del seno del giro.' }],
        pistas: ['150° queda entre mirar arriba y mirar a la izquierda.', 'El seno de 150° es el mismo de 30°: ¿qué parte de 6 pasos es eso?'] },
      11: q('Una caja está en (3, 4, 12) desde la esquina de una bodega. ¿Cómo hallas su distancia a la esquina?', [
        no('Sumando 3 + 4 + 12', 'Eso es ir por las aristas, dando vueltas. La distancia es en línea recta.'),
        no('Con 3 y 4: la raíz de 25', 'Eso mide solo por el piso. ¿Dónde quedó la altura?'),
        si('Sumando los tres cuadrados y sacando la raíz'),
      ], 'Ahora revisa las opciones.'),
      12: { pistas: ['Eleva al cuadrado 6, 2 y 3.', 'Suma los tres cuadrados: ¿de qué número es cuadrado esa suma?'] },
      13: { pistas: ['270° son tres cuartos de vuelta desde la derecha.', 'Derecha, arriba, izquierda… ¿y después?'] },
      14: q('Un punto da vueltas en el radar. ¿Qué hace su altura mientras gira?', [
        no('Crece sin parar', 'Si el punto vuelve al mismo lugar cada vuelta, ¿puede su altura crecer siempre?'),
        si('Sube y baja, y se repite cada vuelta'),
        no('Se queda igual', 'Arriba del círculo y abajo del círculo no están a la misma altura.'),
      ], 'Mira la onda que dibuja.'),
    },
    final: { elige: 'Para cerrar: un dron sale de (0, 0, 0) y llega a (2, 3, 6). ¿Cuánto mide el viaje en línea recta?', opciones: [
      no('11, sumando los números', 'Sumar es ir por las aristas. El dron vuela derecho.'),
      no('La raíz de 13, con los dos primeros', 'Ese es el recorrido por el piso. Al dron también lo subiste.'),
      si('7'),
    ], bien: 'Restas para los lados, promedios para el medio y Pitágoras con todos los cuadrados: ya mides en el plano y en el espacio.' },
    nota: 'El coseno de 30° es aproximado (0.87); en los problemas se usa así.',
  };
})();
;
//#archivo js/tutor-icf-ma-finanzas-1.js
// Clase con tutor de icf-ma-finanzas-1 (porcentajes de una cantidad, capital, tasa y período, interés simple y compuesto,
// cuándo se duplica la plata y errores comunes). Las preguntas siguen los ahorros de Mateo y de su abuela.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-finanzas-1'] = {
    saludo: 'Hoy vas a entender por qué una deuda crece y por qué ahorrar temprano rinde más. Yo te pregunto antes y la figura te muestra.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Mateo tiene 80 000 pesos. ¿Cuánto es el 10 %?', [
        no('800', 'Ese sería el 1 %: corriste el punto dos lugares. El 10 % es una de diez partes.'),
        si('8 000'),
        no('70 000', 'Eso es lo que queda si le quitas el 10 %. Te preguntan el pedazo, no lo que sobra.'),
      ], 'Con ese pedazo se arman los demás. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Arma el 12 % como 10 % más dos veces el 1 %. Saca primero el 10 % de 350 000.' }] },
      3: q('Se prestan 750 000 al 4 % mensual durante 3 meses. ¿Cuántas veces se cobra el 4 %?', [
        no('Una vez', 'La tasa dice «mensual»: se cobra cada mes. ¿Cuántos meses dura el préstamo?'),
        si('Tres veces'),
        no('Doce veces', 'Doce son los meses de un año, pero el préstamo no dura un año. ¿Cuánto dura?'),
      ], 'Mira cómo se arma el interés.'),
      4: { pistas: ['El 1 % de 900 000 se saca corriendo el punto dos lugares.', 'Ese interés se repite cada mes. Al final, suma el capital.'] },
      5: q('Prestas 200 mil al 10 % por un año. ¿Cuánto te devuelven al final?', [
        no('20 mil', 'Eso es solo lo que se paga por usar tu plata. ¿Y los 200 mil que prestaste?'),
        si('220 mil'),
        no('210 mil', 'Mira cuánto es el 10 % de 200 mil. ¿Es 10 mil?'),
      ], 'Capital más interés. Mira.'),
      7: q('200 mil al 3 % mensual simple. El primer mes se ganan 6 mil. ¿Cuánto se gana el tercer mes?', [
        no('Más de 6 mil, porque ya hay más plata', 'Eso pasa en otra clase de interés. En el simple, ¿de qué cantidad se saca siempre el 3 %?'),
        si('6 mil, igual que el primero'),
        no('18 mil', 'Ese es lo ganado en los tres meses juntos. La pregunta es solo por el tercer mes.'),
      ], 'Simple suma lo mismo. Mira.'),
      8: { pistas: ['Un bloque es el 6 % de 150.', 'Cinco bloques encima del capital.'] },
      9: {
        antes: [{ elige: '360 000 pesos al 3 % mensual simple, 8 meses. ¿Qué calculas primero?', opciones: [
          no('360 000 por 8', 'Multiplicar el capital por los meses no tiene sentido: no te cobran la deuda ocho veces.'),
          si('El interés de un mes'),
          no('El 3 % de 8', 'El porcentaje se saca de la plata, no de los meses. ¿De qué cantidad sale el 3 %?'),
        ], bien: 'Mira cada cuenta.' }],
        despues: [{ vamos: 9, otra: 'Piensa en un arriendo: cada mes pagas lo mismo, así que el total es el pago de un mes por los meses. El interés simple funciona igual.' }],
      },
      10: { antes: [{ solo: 'cero', di: 'Primero el interés de un mes. Después pregúntate cuántas veces cabe ese pedazo en el total cobrado.' }] },
      11: {
        antes: [{ elige: 'Dos ahorros de 200 mil al 50 % anual: uno simple y otro compuesto. Al año 1 tienen 300 mil. ¿Y al año 2?', opciones: [
          no('Los dos tienen 400 mil', 'El compuesto saca el 50 % de lo que hay ahora. ¿Cuánto hay al empezar el año 2?'),
          si('El compuesto tiene más'),
          no('El simple tiene más', 'El simple suma siempre 100 mil. ¿El compuesto suma más o menos que eso en el año 2?'),
        ], bien: 'El interés también gana interés. Mira.' }],
        despues: [{ vamos: 11, otra: 'Es como una bola de nieve que rueda: cada vuelta recoge nieve según lo grande que ya está. La del simple recoge siempre lo mismo.' }],
      },
      12: { pistas: ['Año 1: el 10 % de 1 000 encima.', 'Año 2: el 10 % de lo que había al cerrar el año 1.'] },
      13: { antes: [{ solo: 'cero', di: 'Avanza de a un año y mira la barra del compuesto: cada año sube un poco más que el anterior.' }] },
      14: q('600 000 al 5 % compuesto. Al año 1 hay 630 000. ¿De qué cantidad se saca el 5 % del año 2?', [
        no('De 600 000, lo que se ahorró', 'Eso sería interés simple. En el compuesto, ¿qué hay en la cuenta al empezar el año 2?'),
        si('De 630 000'),
        no('De 30 000, lo que se ganó', 'El interés sale de todo lo que hay, no solo de lo ganado. ¿Cuánto hay en total?'),
      ], 'Mira año por año.'),
      15: { pistas: ['El 25 % es la cuarta parte.', 'Para el año 2, saca la cuarta parte de lo que dio el año 1.'] },
      16: q('Una tasa es del 2 % mensual y el préstamo dura un año. ¿Cuántas veces se cobra el 2 %?', [
        no('Una vez', 'La tasa es por mes, no por año. ¿Cuántos meses tiene un año?'),
        si('Doce veces'),
        no('Dos veces', 'El 2 es la tasa, no el tiempo. Cuenta los períodos que caben en el plazo.'),
      ], 'Tasa y tiempo deben hablar del mismo período.'),
      17: { pistas: ['Cuenta los trimestres de un año.', 'Cada trimestre suma el 5 %.'] },
      18: {
        antes: [{ elige: 'Un crédito cobra 1.5 % mensual simple durante 2 años. ¿Por cuántos períodos multiplicas?', opciones: [
          no('Por 2', 'Los 2 están en años y la tasa en meses: no hablan el mismo idioma. Pásalos a meses.'),
          si('Por 24'),
          no('Por 12', 'Doce meses es un año. ¿Cuánto dura el crédito?'),
        ], bien: 'Mira la cuenta.' }],
        despues: [{ vamos: 18, otra: 'Si te pagan por hora y trabajaste dos días, primero cuentas las horas, no los días. Con la tasa pasa igual.' }],
      },
      19: {
        antes: [{ solo: 'cero', di: 'Pasa todo a meses: dos años y medio son 30 meses. Luego mira cuántos trimestres de 3 meses caben.' }],
        pistas: ['Un trimestre son 3 meses.', '¿Cuántas veces cabe 3 en 30?'],
      },
      20: q('Al 10 % anual, ¿cuál duplica la plata primero: simple o compuesto?', [
        no('El simple', 'El simple suma siempre el 10 % del inicio. ¿Y la otra cuenta, que gana sobre lo ganado, suma más o menos?'),
        si('El compuesto'),
        no('Los dos al mismo tiempo', 'Si al año 2 ya tienen distinto, ¿cómo llegarían juntos al doble?'),
      ], 'Mira cuántos años tarda cada uno.'),
      21: { pistas: ['La raya del doble está en dos veces lo de hoy.', 'Busca el primer año en que cada punto queda encima de la raya.'] },
      22: { pistas: ['Sube la tasa al 20 %.', 'Avanza año por año hasta que el compuesto pase la raya.'] },
      23: q('2 000 000 al 20 % compuesto. Al año 1 hay 2 400 000. ¿Cuánto se gana en el año 2?', [
        no('400 000, como el año 1', 'Eso es tratar el compuesto como simple. ¿De qué cantidad se saca el 20 % del año 2?'),
        si('480 000'),
        no('800 000', 'Eso sería el doble del año 1. El 20 % de 2 400 000, ¿da tanto?'),
      ], 'Mira los dos errores.'),
      24: { pistas: ['¿Cuánto había al cerrar el año 1?', 'El 10 % de ese saldo es lo que se suma en el año 2.'] },
      25: q('100 mil al 10 % compuesto. ¿Qué debe decir la tabla en el año 0?', [
        no('110 mil', 'En el año 0 todavía no ha pasado ningún año. ¿Ya se ganó algún interés?'),
        si('100 mil'),
        no('10 mil', 'Ese sería el interés de un año. En el año 0, ¿qué hay en la cuenta?'),
      ], 'Mira cómo se descartan las tablas.'),
      26: { pistas: ['En el mes 0 está la deuda original.', 'Cada mes se multiplica por 1.2.'] },
      27: {
        antes: [{ solo: 'cero', di: 'La abuela tiene menos tasa, pero cada año gana sobre lo ganado. Avanza despacio y compara año por año.' }],
        pistas: ['El simple de Mateo suma 12 mil cada año.', 'El compuesto de la abuela multiplica por 1.1: busca cuándo lo alcanza.'],
      },
    },
    final: { elige: 'Para cerrar: una tarjeta cobra 3 % mensual compuesto y no pagas nada en 3 meses. ¿Qué pasa con la deuda?', opciones: [
      no('Sube exactamente el 9 %', 'Sumar 3 + 3 + 3 trata el compuesto como simple. ¿De qué saldo se cobra el segundo mes?'),
      si('Sube un poco más del 9 %'),
      no('Sube el 3 %, porque es la tasa', 'El 3 % es de un mes. Pasan tres meses: ¿se cobra una sola vez?'),
    ], bien: 'Simple suma, compuesto multiplica, y tasa y tiempo en el mismo período: ya entiendes el interés.' },
    nota: 'Se usan tasas fijas y sin cobros extra; los créditos reales suman seguros y comisiones, y los bancos anuncian tasas efectivas anuales.',
  };
})();
;
//#archivo js/tutor-icf-ma-finanzas-2.js
// Clase con tutor de icf-ma-finanzas-2 (precios: porcentajes, contado y crédito, multiplicador, IVA de ida y vuelta,
// descuentos seguidos, cuotas con abono fijo y errores comunes). Las preguntas pasan por la tienda de doña Rosa.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-finanzas-2'] = {
    saludo: 'Hoy vas a leer precios como un experto: descuentos, IVA y cuotas. Ya no te van a engañar con un «60 % de descuento». Yo pregunto y la figura muestra.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Unos audífonos de 64 000 tienen 15 % de descuento. ¿Cómo armas el 15 %?', [
        no('Dividiendo entre 15', 'Dividir entre 15 da una de quince partes, no quince de cien. ¿Qué pedazos fáciles conoces?'),
        si('El 10 % más el 5 %'),
        no('El 10 % más el 1 %', 'Eso da 11 %. ¿Qué pedazo es la mitad del 10 %?'),
      ], 'Mira los pedazos.'),
      2: { antes: [{ solo: 'cero', di: 'Saca el 10 % corriendo el punto y toma la mitad para el 5 %. Lo que se paga es el precio menos esos dos pedazos.' }] },
      3: q('Una nevera de 1 800 000 se paga en 12 cuotas de 175 000. ¿Pagas más, menos o igual que de contado?', [
        no('Igual: es el mismo precio repartido', 'Multiplica 12 por 175 000 y compáralo con 1 800 000. ¿Da lo mismo?'),
        si('Más'),
        no('Menos: cada cuota es pequeña', 'Cada cuota es pequeña, pero son muchas. ¿Cuánto suman todas?'),
      ], 'Ese extra tiene nombre. Mira.'),
      4: { pistas: ['Cuenta 8 cuotas en la barra.', 'Compara ese total con el precio de contado.'] },
      5: q('Un descuento del 30 %: ¿por cuánto multiplicas el precio para saber lo que pagas?', [
        no('Por 0.3', 'Eso te da el pedazo que te quitan, no lo que pagas. ¿Qué parte del precio queda?'),
        si('Por 0.7'),
        no('Por 1.3', 'Multiplicar por más de 1 sube el precio. Un descuento, ¿lo sube o lo baja?'),
      ], 'Eso es el multiplicador. Mira.'),
      6: { pistas: ['Un descuento deja menos del precio: menos de 1.', 'Un aumento deja más del precio: más de 1.'] },
      7: {
        antes: [{ elige: 'Algo cuesta 357 mil con IVA del 19 %. ¿Cómo hallas el precio sin IVA?', opciones: [
          no('Le quito el 19 % a 357', 'El 19 % se sacó de la base, no de 357. Si lo sacas de 357, ¿quitas lo mismo que se sumó?'),
          si('Divido 357 entre 1.19'),
          no('Multiplico 357 por 0.81', 'Eso es quitarle el 19 % a 357, con otra cara. ¿De qué precio salió el IVA?'),
        ], bien: 'Ir es multiplicar; volver es dividir. Mira.' }],
        despues: [{ vamos: 7, otra: 'Si subiste tres pisos en ascensor, para volver bajas tres pisos, no «el 19 % del edificio». Volver es deshacer lo mismo que se hizo.' }],
      },
      8: { pistas: ['El 10 % se saca de la base, no de 550.', '¿Qué base por 1.1 da 550?'] },
      9: q('Un recibo dice 833 000 con IVA del 19 %. ¿Qué parte del precio base es ese total?', [
        no('El 100 %', 'El total ya trae el IVA encima. ¿Es solo el precio base?'),
        si('El 119 %'),
        no('El 81 %', 'Ese sería el precio menos el 19 %. Aquí el IVA se sumó, no se quitó.'),
      ], 'Mira cada cuenta.'),
      10: { antes: [{ solo: 'cero', di: 'El total es el 119 % del precio sin IVA. Para volver se divide entre el multiplicador.' }] },
      11: {
        antes: [{ elige: 'Una prenda tiene 50 % de descuento y encima otro 20 %. ¿Qué descuento total recibes?', opciones: [
          no('70 %', 'El 20 % no se saca del precio completo. ¿De qué precio se saca, después del primer descuento?'),
          si('60 %'),
          no('100 %, casi gratis', 'Ni sumándolos llegarías a 100. Y el segundo se saca de la mitad que quedó.'),
        ], bien: 'Mira por qué no se suman.' }],
        despues: [{ vamos: 11, otra: 'Si te comes la mitad de una pizza y después el 20 % de lo que queda, no te comiste el 70 % de la pizza: el segundo pedazo salió de la mitad.' }],
      },
      12: { pistas: ['Después del primer 10 %, quedan 90 cuadritos.', 'El segundo 10 % es de esos 90.'] },
      13: q('Unos zapatos de 160 000 bajan 25 % y luego 10 %. ¿De qué precio sale el 10 %?', [
        no('De 160 000', 'Eso sería si el primer descuento no hubiera pasado. ¿Cuánto cuestan después del 25 %?'),
        si('Del precio que quedó después del 25 %'),
        no('Del 25 % que se rebajó', 'El descuento se saca del precio, no de lo rebajado. ¿Qué precio tienen ahora?'),
      ], 'Mira cuenta por cuenta.'),
      14: {
        antes: [{ solo: 'cero', di: 'Devuélvete de a un descuento. Bajar 30 % deja el 70 %: para deshacerlo se divide entre 0.7.' }],
        pistas: ['Los 28 000 son el 70 % del precio tras la primera rebaja.', 'Ese precio es el 80 % del original.'],
      },
      15: q('Debes 300 mil al 3 % mensual y pagas una cuota de 59 mil. ¿Cuánto baja la deuda?', [
        no('59 mil, toda la cuota', 'Una parte de la cuota es interés: el precio de usar la plata. ¿Ese pedazo baja la deuda?'),
        si('Solo lo que se abona'),
        no('Nada: la cuota solo paga interés', 'El interés del mes es solo una parte de la cuota. ¿Qué pasa con el resto?'),
      ], 'Mira la cuota por dentro.'),
      16: { pistas: ['De la cuota, separa los 12 de interés.', 'Solo lo que queda baja la deuda.'] },
      17: {
        antes: [{ elige: 'Debes 1 500 000 al 2 % mensual y abonas 500 000 fijo cada mes. ¿Cómo cambia la cuota mes a mes?', opciones: [
          no('Siempre igual', 'El interés se saca de lo que se debe. ¿Lo que se debe se queda igual?'),
          no('Sube cada mes', 'Cada mes debes menos. ¿El interés de una deuda menor es mayor?'),
          si('Baja cada mes'),
        ], bien: 'Mira mes a mes.' }],
        despues: [{ vamos: 17, otra: 'Es como pagar arriendo por una bodega que vas vaciando: cada mes ocupas menos espacio y pagas menos por él.' }],
      },
      18: { pistas: ['Al empezar el mes 2 ya se abonaron 200 000.', 'Saca el 3 % de lo que se debe ahora y súmale el abono.'] },
      19: q('Un televisor tiene 10 % de descuento y paga IVA del 19 %. ¿Importa en qué orden se aplican?', [
        no('Sí: primero el IVA sale más caro', 'Las dos son multiplicaciones. ¿Importa el orden al multiplicar 2 por 3?'),
        si('No: da lo mismo'),
        no('Sí: primero el descuento sale más barato', 'Las dos son multiplicaciones. Prueba 0.9 por 1.19 y 1.19 por 0.9.'),
      ], 'Mira la trampa del 9 %.'),
      20: { pistas: ['El 25 % es la cuarta parte de 200.', 'El IVA se saca del precio ya rebajado.'] },
      21: q('Una camisa de 100 000 tiene 30 % y luego 10 % de descuento. ¿Cuánto pagas?', [
        no('60 000', 'Eso es sumar los descuentos. El 10 % se saca de lo que quedó, no de 100 000.'),
        si('63 000'),
        no('70 000', 'Ese precio solo tiene el primer descuento. ¿Qué pasó con el 10 %?'),
      ], 'Mira los dos errores.'),
      22: { pistas: ['Primero súbelo: por 1.2.', 'Después el 20 % se saca del precio nuevo, más grande.'] },
      23: q('Un celular cuesta 595 mil con IVA. Laura saca el 19 % de 595. ¿Qué falla?', [
        no('Nada: así se quita el IVA', 'El 19 % se sumó sobre el precio sin IVA. ¿Es lo mismo que el 19 % de 595?'),
        si('La base: 595 ya trae IVA'),
        no('Debió usar el 81 %', 'Usar el 81 % es lo mismo que quitar el 19 % de 595: el mismo error con otra cara.'),
      ], 'El error está donde nace. Mira.'),
      24: { pistas: ['Saca primero el interés del mes.', 'Solo el abono baja la deuda.'] },
      25: { pistas: ['Año 1: el carro vale el 80 % de 1 000.', 'Año 2: el 80 % de lo que valía al empezar ese año.'] },
      26: { pistas: ['Saca el total de cada forma de pago.', 'Compara los totales, no las cuotas.'] },
    },
    final: { elige: 'Para cerrar: una tienda sube los precios 25 % y luego anuncia «20 % de descuento». ¿Qué pasa con el precio original?', opciones: [
      no('Baja un 5 %', 'Restar 25 menos 20 trata los porcentajes como si se sumaran. Prueba con un precio de 100.'),
      si('Queda igual'),
      no('Sube un 5 %', 'El 20 % se saca del precio ya subido, que es más grande. Prueba con 100: 125 y luego…'),
    ], bien: 'Cada porcentaje es un multiplicador: ya no te engañan con los precios.' },
    nota: 'Se usa un IVA del 19 % porque es la tarifa general en Colombia; hay productos con otra tarifa o exentos.',
  };
})();
;
//#archivo js/tutor-icf-ma-forma-1.js
// Clase con tutor de icf-ma-forma-1 (ángulos: vecinos sobre una recta, suma en el triángulo, desigualdad triangular y
// paralelas). Antes de cada explicación va una predicción en el taller de Iván; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-forma-1'] = {
    saludo: 'Hoy entras al taller de Iván: tablas que giran, triángulos que cierran y otros que no. Yo pregunto antes de cada idea y tú predices.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('¿Cuántos grados mide la esquina de un cuaderno?', [
        no('180°', 'Con 180° los dos bordes quedarían en línea recta, como media vuelta. La esquina dobla.'),
        si('90°'),
        no('45°', 'Ese ángulo partiría la esquina por la mitad, como una diagonal. Mira la esquina completa.'),
      ], 'Mira cómo se miden las aberturas.'),
      2: { antes: [{ solo: 'cero', di: 'Abre primero un ángulo recto, 90°, y luego sigue abriendo la mitad de otro recto.' }] },
      3: {
        antes: [{ elige: 'Un rayo sale de una recta y abre 60° de un lado. ¿Cuánto mide el ángulo del otro lado?', opciones: [
          no('60°, lo mismo', 'Eso pasaría solo si el rayo estuviera en la mitad. ¿Está derecho hacia arriba?'),
          si('120°'),
          no('300°', 'Eso sería restar de la vuelta completa. Aquí solo hay media vuelta: la recta.'),
        ], bien: 'Mira cómo se mueven juntos.' }],
        despues: [{ vamos: 3, otra: 'Piensa en abrir una puerta pegada a la pared: lo que se abre de un lado es justo lo que se cierra del otro, y entre los dos siempre forman la pared recta.' }],
      },
      4: { pistas: ['Los dos vecinos completan la media vuelta, 180°.'] },
      5: q('Un triángulo tiene ángulos de 60° y 50°. ¿Cuánto mide el tercero?', [
        no('110°', 'Esa es la suma de los dos que conoces. El tercero es lo que falta para completar.'),
        si('70°'),
        no('250°', 'Restaste de la vuelta entera. Los tres ángulos de un triángulo juntos forman solo media vuelta.'),
      ], 'Mira cómo se acomodan.'),
      6: { pistas: ['Resta los dos ángulos conocidos de 180°.', 'El exterior de la punta es lo que le falta a ella para 180°.'] },
      7: {
        antes: [{ elige: 'Iván tiene varillas de 5 y 4. ¿Cierra un triángulo si la tercera mide 10?', opciones: [
          no('Sí, cualquier tercera sirve', 'Imagina las dos cortas pegadas en cada punta de la larga: ¿alcanzan a tocarse arriba?'),
          si('No, las otras dos no alcanzan'),
          no('Sí, si se inclinan bastante', 'Inclinarlas las aleja todavía más. Aunque las estires en línea recta, ¿llegan a 10?'),
        ], bien: 'Mira con varias medidas.' }],
        despues: [{ vamos: 7, otra: 'Piensa en dos personas que quieren darse la mano a través de un río: si sus brazos juntos no cubren el ancho, no se alcanzan.' }],
      },
      8: { antes: [{ solo: 'cero', di: 'Suma las dos varillas que ya tiene: la tercera debe ser menor que esa suma. Busca el entero más grande que cumpla.' }] },
      9: q('Una recta corta dos paralelas y forma ocho ángulos. Uno mide 65°. ¿Cuántas medidas distintas hay entre los ocho?', [
        no('Ocho, una por ángulo', 'Los dos cruces son copias, y en cada cruce los de enfrente son iguales. Se repiten mucho.'),
        no('Una sola: todos miden 65°', 'Los vecinos sobre la misma recta deben sumar 180°. ¿Pueden medir los dos 65°?'),
        si('Solo dos'),
      ], 'Mira cómo se copian.'),
      10: { pistas: ['Si uno mide 70°, su vecino sobre la recta completa 180°.'] },
      11: q('Pablo tiene palitos de 4, 6 y 11 cm. ¿Arma un triángulo?', [
        no('Sí: tiene tres palitos', 'Tres palitos no bastan: deben poder cerrar. Junta los dos cortos y compáralos con el largo.'),
        si('No'),
        no('Sí, porque 11 − 6 = 5', 'Esa resta da 5, y el palito corto mide 4: queda por debajo. ¿Eso ayuda o estorba?'),
      ], 'Mira cómo se descartan los porqués.'),
      12: { pistas: ['Halla el tercer ángulo antes de decidir si es obtuso.'] },
      13: { antes: [{ solo: 'cero', di: 'Isósceles quiere decir dos lados iguales. Prueba las dos opciones: que se repita el 4 o que se repita el 9, y mira cuál cierra.' }] },
    },
    final: { elige: 'Para cerrar: en un triángulo, un ángulo mide 100°. ¿Puede otro de sus ángulos medir también 100°?', opciones: [
      no('Sí, si el triángulo es isósceles', 'Isósceles permite dos ángulos iguales, pero los tres siempre suman lo mismo. ¿Cabe un tercero?'),
      si('No: ya sumarían 200°'),
      no('Sí, si los lados son muy largos', 'El tamaño de los lados no cambia la suma de los ángulos. Revisa cuánto suman siempre.'),
    ], bien: 'Media vuelta, los tres que suman 180° y los lados que deben alcanzarse: ya mandas en el taller.' },
    nota: 'Los dibujos son de una geometría plana ideal: rectas perfectas y varillas sin grosor.',
  };
})();
;
//#archivo js/tutor-icf-ma-forma-2.js
// Clase con tutor de icf-ma-forma-2 (teorema de Pitágoras: cuadrado y raíz, catetos e hipotenusa, sumar o restar, familias
// y triángulos escondidos). Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-forma-2'] = {
    saludo: 'Hoy vas a descubrir por qué dos cuadrados pequeños llenan uno grande. Con eso medirás escaleras, cables y techos sin cinta métrica.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('¿Cuánto es $3^2$?', [
        no('6', 'El 2 pequeño no multiplica por 2: dice que el 3 se multiplica por sí mismo.'),
        si('9'),
        no('32', 'No se pegan los números. El 2 de arriba es una instrucción, no un dígito más.'),
      ], 'Mira por qué se llama «al cuadrado».'),
      3: q('En un triángulo rectángulo, ¿cuál es el lado más largo?', [
        no('Uno de los que forman la esquina recta', 'Pon la esquina recta abajo: el lado que va de punta a punta por encima, ¿no es más largo?'),
        si('El de enfrente del ángulo recto'),
        no('Depende del triángulo', 'En un triángulo con esquina recta, siempre hay un lado que gana. Mira cuál queda enfrente de esa esquina.'),
      ], 'Mira los nombres.'),
      4: { antes: [{ solo: 'cero', di: 'La hipotenusa queda enfrente del cuadradito del ángulo recto, y siempre es la más larga.' }] },
      5: {
        antes: [{ elige: 'Los catetos miden 3 y 4. Sobre cada lado pones un cuadrado de baldosas. ¿Cuántas baldosas tiene el de la hipotenusa?', opciones: [
          no('49, porque $3 + 4 = 7$', 'Sumar los lados y luego elevar no es lo mismo que sumar los cuadrados. Cuenta las baldosas de cada cuadrado pequeño.'),
          si('25'),
          no('12, porque $3 \\cdot 4$', 'Multiplicar los catetos da el área de un rectángulo, no la del cuadrado grande.'),
        ], bien: 'Mira si las baldosas caben.' }],
        despues: [{ vamos: 5, otra: 'Imagina dos tanques de agua cuadrados que vacías en un tercero: si el triángulo tiene esquina recta, el agua de los dos pequeños llena justo el grande.' }],
      },
      6: { pistas: ['Junta las 36 y las 64 casillas.', 'Busca el lado de un cuadrado de 100 casillas.'] },
      7: q('La hipotenusa mide 20 y un cateto, 12. ¿Qué se hace para hallar el otro cateto?', [
        no('Sumar los cuadrados: $400 + 144$', 'Sumar daría un lado más largo que la hipotenusa. ¿Puede un cateto pasar al lado más largo?'),
        si('Restar: $400 - 144$'),
        no('Restar los lados: $20 - 12$', 'Los lados no se restan directo: se trabaja con los cuadrados.'),
      ], 'Mira lo que falta para llenar el grande.'),
      8: { pistas: ['El cable es la hipotenusa: réstale el cuadrado de los 9 m.'] },
      9: q('Si 3, 4 y 5 forman un triángulo rectángulo, ¿qué pasa con 30, 40 y 50?', [
        no('Ya no es rectángulo: los números cambiaron', 'Multiplicar todos los lados por lo mismo es como ampliar una foto: la forma no cambia.'),
        si('También es rectángulo'),
        no('Solo si se suman 10 a cada lado', 'Sumar lo mismo deforma la figura. Lo que conserva la forma es multiplicar.'),
      ], 'Mira las familias.'),
      10: { pistas: ['12 y 9 son múltiplos de 4 y 3.'] },
      11: {
        antes: [{ elige: 'Un techo tiene dos lados de 10 m y base de 12 m. ¿Cómo hallar su altura?', opciones: [
          no('No se puede: no hay ángulo recto', 'No se ve, pero se puede trazar. ¿Qué pasa si bajas una línea derecha desde la punta?'),
          si('Bajar la altura y usar media base'),
          no('Usar Pitágoras con 10, 10 y 12', 'Ese triángulo no tiene esquina recta. Hay que partirlo para que aparezca una.'),
        ], bien: 'Mira dónde se esconde.' }],
        despues: [{ vamos: 11, otra: 'Piensa en una carpa de camping: el palo del centro la parte en dos mitades iguales, y cada mitad es un triángulo con esquina recta en el piso.' }],
      },
      12: { antes: [{ solo: 'cero', di: 'Baja la altura desde la punta: parte la base de 16 en dos mitades de 8. Cada mitad tiene hipotenusa 17.' }] },
      13: q('Una tabla de 25 dm se apoya en un muro con el pie a 7 dm. ¿Puede la altura en el muro ser de 26 dm?', [
        no('Sí, si el muro es alto', 'La tabla misma mide 25. ¿Puede tocar el muro más arriba de lo que mide?'),
        si('No: la tabla es el lado más largo'),
        no('Sí, porque $\\sqrt{674}$ es casi 26', 'La raíz está bien calculada, pero el error está antes. ¿Se debía sumar o restar?'),
      ], 'Mira dónde está el error.'),
      14: { pistas: ['En Pitágoras se suman los cuadrados de los lados, no los lados.'] },
      15: { pistas: ['La parte caída es la hipotenusa; el pedazo en pie, un cateto.'] },
    },
    final: { elige: 'Para cerrar: una escalera de 5 m se apoya en una pared con el pie a 3 m. ¿A qué altura toca la pared?', opciones: [
      no('A unos 5.8 m', 'Eso sale de sumar los cuadrados. Pero la escalera es el lado más largo: nada puede pasarla.'),
      si('A 4 m'),
      no('A 2 m', 'Restaste los lados. Pitágoras trabaja con los cuadrados.'),
    ], bien: 'Busca el ángulo recto, suma para la hipotenusa y resta para un cateto: ya usas Pitágoras.' },
    nota: 'Pitágoras solo vale con un ángulo recto exacto; en la vida real paredes y pisos casi nunca son perfectos.',
  };
})();
;
//#archivo js/tutor-icf-ma-forma-3.js
// Clase con tutor de icf-ma-forma-3 (semejanza: mismo factor, sombras, teorema de Tales, área por k² y volumen por k³).
// Antes de cada explicación va una predicción en la ciudad de las sombras de Luna; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-forma-3'] = {
    saludo: 'Hoy acompañas a Luna, la fotógrafa: con una sombra medirás un poste sin subirte. La clave es la misma forma en otro tamaño. Yo pregunto, tú predices.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Una foto de 2 por 3 se amplía y el ancho pasa a 4. Para que la cara no se deforme, ¿cuánto debe medir el alto?', [
        no('5, sumando 2 también', 'Sumar lo mismo estira más lo corto que lo largo. ¿Por cuánto se multiplicó el ancho?'),
        si('6'),
        no('3, el alto no cambia', 'Si solo crece el ancho, la cara queda aplastada. Mira qué pasa en el dibujo.'),
      ], 'Mira qué es ser semejante.'),
      2: { antes: [{ solo: 'cero', di: 'Pregúntate por cuánto se multiplicó el ancho: de 2 a 5. Ese mismo número multiplica el alto.' }] },
      3: {
        antes: [{ elige: 'Un palo de 5 da una sombra de 2. Al lado, un poste da una sombra de 6. ¿Cuánto mide el poste?', opciones: [
          no('9, sumando los 4 que creció la sombra', 'En semejanza no se suma: algo creció «tantas veces». ¿Cuántas veces cabe 2 en 6?'),
          si('15'),
          no('12', 'Duplicaste la sombra para sacar el poste, pero el palo no es el doble de su sombra.'),
        ], bien: 'Mira por qué funciona.' }],
        despues: [{ vamos: 3, otra: 'Piensa en una fotocopia ampliada: si la nariz quedó tres veces más grande, los ojos y la boca también, porque la máquina amplía todo igual.' }],
      },
      4: { pistas: ['¿Por cuánto se multiplicó el lado de 5 para llegar a 20?'] },
      5: q('Repisas paralelas cortan dos cuerdas. En una, los trozos miden 4 y 6; en la otra, el primero mide 10. ¿Y el segundo?', [
        no('12, sumando lo mismo que en la primera', 'En la primera, el segundo trozo no es «2 más»: es cierto número de veces el primero.'),
        no('6, igual que en la primera', 'Las cuerdas tienen distinto largo; lo que se conserva es la proporción, no la medida.'),
        si('15'),
      ], 'Ese reparto parejo tiene nombre. Mira.'),
      6: { pistas: ['En la primera recta, ¿cuántas veces cabe 3 en 12?', 'El segundo trozo de la otra recta es ese mismo número de veces 5.'] },
      7: {
        antes: [{ elige: 'Un cuadrado duplica su lado. ¿Cuántas baldosas como la de antes caben ahora?', opciones: [
          no('2', 'El cuadrado creció a lo largo y también a lo ancho. Dibuja el doble de lado y cuenta.'),
          si('4'),
          no('8', 'Ese sería un cubo, que crece en tres direcciones. El cuadrado es plano.'),
        ], bien: 'Mira cómo crecen área y volumen.' }],
        despues: [{ vamos: 7, otra: 'Piensa en una pizza del doble de ancho: no alcanza para el doble de personas, sino para cuatro veces más, porque crece en largo y ancho.' }],
      },
      8: { pistas: ['La pintura cubre superficie y el volumen ocupa espacio en tres direcciones.'] },
      9: q('Una paralela a la base corta un triángulo. El lado grande mide 12 y el pequeño, desde la punta, 4. La base grande mide 15. ¿Y la pequeña?', [
        no('7.5, comparando con el trozo de abajo, 8', 'Ese trozo de abajo no es un lado del triángulo pequeño. Compara lados completos desde la punta.'),
        si('5'),
        no('11, restando lo mismo', 'En semejanza no se resta: se multiplica por el factor. ¿Qué parte de 12 es 4?'),
      ], 'Mira la trampa.'),
      10: { antes: [{ solo: 'cero', di: 'El factor sale de comparar el lado del triángulo pequeño, 5, con el lado completo del grande, 20. Nunca con el trozo de abajo.' }] },
      11: q('Dos terrenos con la misma forma; el lado del grande es el triple. El pequeño mide 40 m². ¿Cuánto mide el grande?', [
        no('120 m²', 'Multiplicaste por 3 una sola vez. El área crece a lo largo y a lo ancho.'),
        si('360 m²'),
        no('1 080 m²', 'Ese factor sirve para volúmenes. Un terreno es plano.'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Los litros son volumen: el factor se multiplica tres veces.'] },
      13: { pistas: ['Cada centímetro del plano es medio metro real.'] },
    },
    final: { elige: 'Para cerrar: una maqueta de un edificio está a escala 1 : 10. Si la maqueta usa 2 litros de pintura por fuera, ¿cuánta usaría el edificio real?', opciones: [
      no('20 litros', 'La pintura cubre superficie, y la superficie no crece igual que el largo.'),
      si('200 litros'),
      no('2 000 litros', 'Ese factor sería para llenarlo por dentro. La pintura solo cubre las paredes.'),
    ], bien: 'Mismo factor para los lados, al cuadrado para áreas y al cubo para volúmenes: ya escalas cualquier figura.' },
    nota: 'Se supone que el Sol está tan lejos que sus rayos llegan paralelos: por eso las sombras forman triángulos semejantes.',
  };
})();
;
//#archivo js/tutor-icf-ma-forma-4.js
// Clase con tutor de icf-ma-forma-4 (razones trigonométricas: dividir lados, seno, coseno y tangente, ángulos notables y medir
// sin llegar). Antes de cada explicación va una predicción con rampas y el farero; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-forma-4'] = {
    saludo: 'Hoy vas a medir la altura de un cerro sin subirlo, como el farero de la isla. Todo empieza dividiendo dos lados. Yo pregunto antes; tú predices.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: {
        antes: [{ elige: 'Una rampa sube 1 m por cada 4 que avanza. Otra, igual de inclinada, avanza 8. ¿Cuánto sube?', opciones: [
          no('5 m, sumando lo mismo', 'Sumar cambiaría la inclinación. Si avanza el doble, ¿qué le pasa a lo que sube?'),
          si('2 m'),
          no('1 m, como la primera', 'Con el doble de largo y la misma subida quedaría más plana. Pero son igual de inclinadas.'),
        ], bien: 'Mira qué número no cambia.' }],
        despues: [{ vamos: 0, otra: 'Piensa en una escalera de la casa: cada escalón sube y avanza lo mismo. Subas 2 o 10 escalones, la razón entre subir y avanzar es la misma.' }],
      },
      1: { antes: [{ solo: 'cero', di: 'La sombra mide 1.5 veces la altura del poste. Si la sombra debe medir 12, reparte 12 entre 1.5.' }] },
      3: q('Desde el ángulo θ, ¿cuál es el cateto opuesto?', [
        no('El que toca al ángulo θ', 'Ese lado forma el ángulo junto con la hipotenusa: está pegado a θ. Busca el que queda enfrente.'),
        si('El que queda enfrente de θ'),
        no('El lado más largo', 'El más largo es la hipotenusa, enfrente del ángulo recto. Aquí se mira desde θ.'),
      ], 'Mira los tres nombres.'),
      4: { antes: [{ solo: 'cero', di: 'Recuerda: seno es opuesto sobre hipotenusa, y tangente es opuesto sobre adyacente.' }] },
      5: q('Un triángulo tiene opuesto 3 e hipotenusa 5. Lo agrandas al doble. ¿Qué pasa con el seno?', [
        no('Se duplica', 'Los dos lados de la división crecieron. ¿Qué le pasa a una fracción si duplicas arriba y abajo?'),
        si('No cambia'),
        no('Baja a la mitad', 'La hipotenusa creció, sí, pero el opuesto también, en la misma medida.'),
      ], 'Mira por qué basta saber el ángulo.'),
      6: { pistas: ['Busca por cuánto se multiplicó el 4 de la tangente para llegar a 20.', 'Ese mismo número multiplica al 3 y al 5.'] },
      7: {
        antes: [{ elige: 'Desde 60 m se mira la punta de un cerro; la tangente de ese ángulo es 0.7. ¿Qué altura tiene el cerro?', opciones: [
          no('Unos 86 m, dividiendo 60 entre 0.7', 'La tangente es altura entre distancia. Si despejas la altura, ¿queda dividiendo o multiplicando?'),
          si('42 m'),
          no('60.7 m', 'Sumar mezcla una distancia con una razón. La razón dice cuántas veces cabe.'),
        ], bien: 'Mira cómo se mide sin llegar.' }],
        despues: [{ vamos: 7, otra: 'Es como una receta: si por cada taza de arroz van 0.7 de agua, con 60 tazas de arroz no divides, multiplicas.' }],
      },
      8: { pistas: ['Seno 0.5 quiere decir que la rampa sube la mitad de su largo.'] },
      9: q('Partes un triángulo equilátero de lado 2 por la mitad. Frente al ángulo de 30°, ¿cuánto mide el lado?', [
        no('2, como el lado del equilátero', 'Ese es la hipotenusa del triángulo nuevo. El lado frente a 30° quedó partido.'),
        si('1'),
        no('$\\sqrt3$', 'Ese es la altura, que queda frente al ángulo de 60°. Mira el lado más corto.'),
      ], 'Mira los ángulos notables.'),
      10: { pistas: ['Frente a 30° está la mitad de la hipotenusa.'] },
      11: q('A 30 m de un árbol se ve su punta a 35°. ¿Qué razón une la altura con los 30 m?', [
        no('El seno', 'El seno necesita la hipotenusa, la línea de la mirada, y no te la dan.'),
        no('El coseno', 'El coseno une el adyacente con la hipotenusa. La altura no aparece ahí.'),
        si('La tangente'),
      ], 'Mira cómo se descartan las expresiones.'),
      12: { pistas: ['La cuerda va de la punta al suelo: es la hipotenusa.', 'La altura queda enfrente del ángulo de 60°.'] },
      13: { pistas: ['Lo que sube desde los ojos es distancia por tangente; falta la altura de los ojos.'] },
      14: { pistas: ['Busca el ángulo cuyo seno es un medio.'] },
    },
    final: { elige: 'Para cerrar: una cometa tiene 40 m de cuerda tensa y la cuerda forma 30° con el suelo. ¿A qué altura vuela?', opciones: [
      no('A 40 m', 'La cuerda va inclinada: es la hipotenusa. La altura siempre queda por debajo de ella.'),
      si('A 20 m'),
      no('A unos 80 m', 'Dividiste entre el seno. La altura es opuesto, y opuesto es hipotenusa por seno.'),
    ], bien: 'Nombra los lados desde el ángulo y escoge la razón: ya mides sin llegar.' },
    nota: 'Se supone la cuerda recta y el suelo plano. Los valores como 0.7 se redondean; una calculadora da más decimales.',
  };
})();
;
//#archivo js/tutor-icf-ma-frecuencias-1.js
// Clase con tutor de icf-ma-frecuencias-1 (variables, frecuencia absoluta, relativa y acumulada, tablas de frecuencias).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-frecuencias-1'] = {
    saludo: 'Hoy vas a ordenar las respuestas de una encuesta: contarlas, ver qué parte del total es cada una y sumarlas hacia adelante. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Le haces la misma pregunta a 8 personas y anotas cada respuesta. ¿Cuántos datos tienes?', [
        no('1, porque es una sola pregunta', 'La pregunta es una, pero cada persona responde. ¿Qué se anota cada vez?'),
        si('8'),
        no('Depende de cuántas respuestas distintas haya', 'Aunque dos digan lo mismo, cada respuesta se anota. ¿Cuántas anotaste?'),
      ], 'Sueltos todavía no dicen mucho. Mira.'),
      1: q('En una urna hay 12 papeletas y 6 son del mismo candidato. ¿Qué parte de la urna ocupan?', [
        no('6 %', 'Seis serían de cada cien. Aquí son de cada 12: ¿qué parte de 12 es 6?'),
        si('La mitad'),
        no('Un sexto', 'Un sexto de 12 serían 2 papeletas. ¿Cuántas son?'),
      ], 'Contar y luego repartir entre el total. Ese es el tema de hoy.'),
      2: { antes: [{ solo: 'cero', di: 'Una parte se compara con su total. Pregúntate cuántas veces cabe la parte en el total y conviértelo a «de cada cien».' }] },
      3: q('Le preguntas a varias personas su color de ojos. ¿La respuesta es un número?', [
        no('Sí, porque se pueden contar', 'Contar cuántos tienen ojos cafés es otra cosa. La respuesta de una persona, ¿qué es?'),
        si('No: es una cualidad'),
        no('Depende de la persona', 'Todas responden el mismo tipo de cosa. ¿Alguien diría «ojos 3»?'),
      ], 'Esa diferencia le da nombre a la variable.'),
      5: q('El 47 de una ruta de bus, ¿es una cantidad?', [
        no('Sí, porque es un número', 'Que sea número no basta. ¿La ruta 47 tiene más de algo que la ruta 12?'),
        si('No: solo nombra la ruta'),
        no('Sí: es una medida', 'Medir sería algo como el largo o el tiempo. ¿Qué mide el 47?'),
      ], 'Una prueba fácil: ¿tiene sentido sumarlas?'),
      6: { pistas: ['Pregúntate si sumar dos respuestas da algo con sentido.', 'Contar da números enteros; medir puede dar decimales; nombrar no da cantidad.'] },
      7: q('En 17 loncheras hay bananos, uvas y guayabas. Si cuentas cada fruta, ¿cuánto deben sumar las tres cantidades?', [
        no('3, una por fruta', 'Tres son las clases de fruta. ¿Cuántas loncheras hay en total?'),
        si('17'),
        no('Depende de la fruta que más sale', 'La que más sale no cambia el total. Cada lonchera trae una fruta.'),
      ]),
      9: q('Para contar 12 respuestas sin perderte, ¿qué es lo que más ayuda?', [
        no('Contar todas las respuestas de una vez, de memoria', 'De memoria es fácil saltarse una o contarla dos veces. ¿Qué te dejaría una huella?'),
        si('Subir un cuadro por respuesta y marcar las ya usadas'),
        no('Contar solo la respuesta que más se repite', 'Así las demás quedan sin contar. Se necesitan todas.'),
      ], 'Así nunca se pierde una respuesta.'),
      11: q('Pintas 5 de 20 cuadros iguales. ¿Qué parte pintaste?', [
        no('5 %', 'Cinco sería de cada cien. ¿Cuántos serían de cada cien si son 5 de cada 20?'),
        no('La mitad', 'La mitad de 20 son 10. ¿Pintaste 10?'),
        si('La cuarta parte'),
      ], 'Eso se escribe de tres formas. Mira.'),
      12: { pistas: ['Si 40 estudiantes son el 100 %, ¿cuánto vale uno?', 'Multiplica lo que vale uno por los 14 marcados.'] },
      13: {
        antes: [{ elige: 'De 50 casas, 22 tienen perro. Para saber qué parte del total es, ¿qué haces?', opciones: [
          no('Divido 50 entre 22', 'Así sale un número mayor que 1. ¿Una parte puede ser más que el todo?'),
          si('Divido 22 entre 50'),
          no('Resto 50 menos 22', 'Eso da las casas sin perro. La pregunta es qué parte del total son las que sí tienen.'),
        ], bien: 'Esa división tiene nombre.' }],
        despues: [{ vamos: 13, otra: 'Piensa en una pizza: si te comes 3 porciones de 8, tu parte es 3 sobre 8. Una pizza más grande cambia el número de porciones, pero la parte se compara igual.' }],
      },
      15: q('A 25 personas les preguntaron su bebida: 11 agua, 5 avena y el resto leche. ¿Cuántas toman leche?', [
        no('25', 'Ese es el total de personas. A la leche le toca solo lo que queda.'),
        si('9'),
        no('16', 'Esa es la suma de agua y avena. ¿Cuánto falta para llegar a 25?'),
      ], 'En una tabla, lo que falta sale restando del total.'),
      16: { antes: [{ solo: 'cero', di: 'Para la relativa divide entre 50. Para la cantidad que falta, resta del total. Al final las dos relativas suman 100 %.' }] },
      17: q('En la barra del 100 %, salsa es 16 % y cumbia 44 %. ¿Dónde va el corte entre cumbia y lo que sigue?', [
        no('En 44', 'La cumbia no empieza en cero: empieza donde termina la salsa. ¿Dónde termina, entonces?'),
        si('En 60'),
        no('En 28', 'Restar no sirve: los pedazos van uno a continuación del otro. ¿Se juntan o se quitan?'),
      ], 'Cada corte suma lo que va antes.'),
      18: { pistas: ['Té: 3 de 20 en porcentaje. Ahí va el primer corte.', 'El segundo corte es el primero más el porcentaje del café.'] },
      19: {
        antes: [{ elige: 'Sabes que 6 personas son el 30 % de una encuesta. ¿Cuántas personas son en total?', opciones: [
          no('36', 'Sumar 30 y 6 mezcla porcentaje con personas. ¿Cuántas personas son el 10 %?'),
          no('18', 'Con 18, la tercera parte serían 6, y la tercera parte es más del 30 %. Prueba con pedazos de 10 %.'),
          si('20'),
        ], bien: 'Mira cómo se parte la barra en pedazos.' }],
        despues: [{ vamos: 19, otra: 'Es como saber que 3 cuadras de 10 te toman 6 minutos: cada cuadra son 2 minutos y las 10 cuadras, el doble de 10.' }],
      },
      21: q('Goles en 10 partidos: con 0 goles hubo 2 partidos y con 1 gol, 4. ¿Cuántos partidos tuvieron 1 gol o menos?', [
        no('4', 'Esos son solo los de 1 gol. «O menos» también incluye los de 0.'),
        si('6'),
        no('10', 'Ese es el total. Hubo partidos con 2 y 3 goles que no entran.'),
      ], 'Eso es sumar hacia adelante.'),
      22: { antes: [{ solo: 'cero', di: 'El primer escalón es solo la primera fila. Cada escalón siguiente es el anterior más su fila.' }] },
      23: q('En una escalera de acumulados, ¿puede un escalón quedar más bajo que el anterior?', [
        no('Sí, si su fila es pequeña', 'Una fila pequeña sube poco, pero nunca resta. ¿Qué se hace en cada escalón: sumar o quitar?'),
        si('No: siempre sube o se queda igual'),
        no('Sí, en el último', 'El último es el total de datos. ¿Hay algo más grande que todos los datos?'),
      ]),
      25: {
        antes: [{ elige: 'Acumulados hasta 0: 7; hasta 1: 15; total: 25. ¿Cuántos tienen «exactamente 1»?', opciones: [
          no('15', 'Ese acumulado incluye también los de 0. ¿Cómo los quitas?'),
          no('18', 'Ese es «al menos 1»: todos menos los de 0. Aquí se pide solo una columna.'),
          si('8'),
        ], bien: 'Cada frase pide un pedazo distinto. Mira las cuatro.' }],
        despues: [{ vamos: 25, otra: 'Piensa en una fila de un banco por turnos: «hasta el turno 15» son los primeros 15; «exactamente el turno de 8 a 15» se saca quitando los primeros 7.' }],
      },
      26: { pistas: ['Para cada frase, marca primero qué columnas entran.', '«Exactamente» es una sola columna: resta dos acumulados seguidos.'] },
      27: q('En un torneo de 60 jugadores, el equipo rojo es 0.3 del total. ¿Cuántos jugadores tiene?', [
        no('30', 'Eso trata el 0.3 como si fuera 30 jugadores. ¿Qué es tres décimas de 60?'),
        si('18'),
        no('0.3', 'Ese es la frecuencia relativa. Se piden jugadores: multiplica por el total.'),
      ], 'Con dos datos se halla el tercero.'),
      28: { pistas: ['El 45 % de 40: saca primero el 10 %.', 'Las verdes son lo que falta: 40 menos rojas menos azules.'] },
      29: q('De 30 estudiantes, 9 van en bus, 15 a pie y el resto en bici. ¿Qué calculas primero para el porcentaje en bici?', [
        no('Divido 9 entre 30', 'Eso da la parte del bus. Antes necesitas cuántos van en bici.'),
        si('Cuántos van en bici, restando del total'),
        no('Paso 15 a porcentaje', 'Eso es a pie. Pregúntate qué dato de la bici no tienes todavía.'),
      ], 'Cada renglón usa lo que halló el anterior.'),
      31: q('En una encuesta de colores favoritos, ¿tiene sentido la frecuencia acumulada?', [
        no('Sí, siempre se puede acumular', 'Acumular es sumar «hasta» un valor. ¿Qué color va antes que otro?'),
        si('No: los colores no tienen orden'),
        no('Sí, si hay muchos colores', 'La cantidad de colores no les da un orden. ¿Azul va «antes» que rojo?'),
      ], 'Ese es uno de cuatro errores. Mira los demás.'),
      32: { pistas: ['Los días sin lluvia son los que faltan para llegar al total.', 'La parte con lluvia va arriba; el total de días, abajo.'] },
      33: {
        antes: [{ elige: 'De 50 personas, 16 prefieren el cine. ¿Cuál es la frecuencia relativa de «cine»?', opciones: [
          no('16', 'Esa es la cantidad, la frecuencia absoluta. La relativa compara con el total.'),
          si('0.32'),
          no('32', 'Una parte del total nunca pasa de 1 como decimal. ¿Qué forma tiene 32 %?'),
        ], bien: 'Mira cómo cae cada opción falsa.' }],
        despues: [{ vamos: 33, otra: 'Pregúntate siempre qué te piden: ¿cuántos? (cuenta), ¿qué parte? (divide entre el total) o ¿hasta dónde? (acumula).' }],
      },
      34: { pistas: ['«16 o menos» junta dos edades: súmalas.', 'Compara esa suma con todo el equipo.'] },
    },
    final: { elige: 'Para cerrar: en 40 hogares, 10 no tienen televisor, 20 tienen uno y 10 tienen dos. ¿Qué porcentaje tiene uno o menos?', opciones: [
      no('50 %', 'Ese es solo el de un televisor. «O menos» también incluye a los que no tienen.'),
      si('75 %'),
      no('30 %', 'Contaste hogares, no porcentaje. ¿Qué parte de 40 son esos hogares?'),
    ], bien: 'Contar, repartir entre el total y acumular: ya lees cualquier tabla de frecuencias.' },
    nota: 'Las encuestas de la lección son pequeñas y redondas para que las cuentas salgan exactas.',
  };
})();
;
//#archivo js/tutor-icf-ma-frecuencias-2.js
// Clase con tutor de icf-ma-frecuencias-2 (intervalos, histogramas, ancho de los tramos y gráficas de líneas).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-frecuencias-2'] = {
    saludo: 'Hoy vas a ordenar medidas que casi nunca se repiten: agruparlas en tramos, dibujar un histograma y leer cómo cambia algo con el tiempo. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Pesas seis aguacates y ninguna medida se repite. ¿Sirve contar cuántas veces sale cada peso?', [
        no('Sí, igual que con los colores', 'Con colores varias personas dicen lo mismo. Aquí cada peso sale una sola vez: ¿qué dirías al contar?'),
        si('No mucho: todos saldrían una vez'),
        no('Sí, si los pesas dos veces', 'Pesar otra vez no cambia el problema: las medidas siguen siendo distintas entre sí.'),
      ], 'Entonces hay que agruparlas. Mira.'),
      1: q('Nueve corredores llegan en tiempos distintos. ¿Qué conviene para resumirlos?', [
        no('Una barra por cada tiempo', 'Serían nueve barras de altura 1. ¿Eso muestra dónde se juntan los tiempos?'),
        si('Contar cuántos caen en cada tramo de tiempo'),
        no('Quedarse solo con el más rápido', 'El más rápido es un dato. La pregunta es cómo ver a los nueve juntos.'),
      ], 'Esa gráfica tiene nombre.'),
      3: q('El tramo de aguacates va de 200 a menos de 250 gramos. ¿En qué tramo va uno de exactamente 250?', [
        no('En ese mismo, porque toca el borde', '«Menos de 250» deja afuera el propio 250. ¿Puede un dato estar en dos tramos?'),
        si('En el siguiente'),
        no('En ninguno', 'Todo dato debe caer en algún tramo. Si no entra aquí, ¿dónde empieza el próximo?'),
      ], 'Cada signo del borde dice eso. Mira.'),
      5: q('En el tramo $[60, 70)$, ¿cuál de estos números NO entra?', [
        no('60', 'El 60 está junto al corchete. ¿El corchete incluye su borde o lo deja?'),
        no('65', 'El 65 queda entre los dos bordes, bien adentro.'),
        si('70'),
      ], 'Revisemos uno por uno.'),
      6: { pistas: ['El número que toca el corchete entra.', 'El número que toca el paréntesis se va al tramo siguiente.'] },
      7: q('En un histograma con tramos iguales, ¿qué dice la altura de una barra?', [
        no('El valor de los datos de ese tramo', 'Los valores están abajo, en los bordes. Arriba se lee otra cosa.'),
        si('Cuántos datos cayeron en ese tramo'),
        no('El ancho del tramo', 'El ancho se ve acostado, abajo. La altura mide hacia arriba.'),
      ], 'Por eso las barras van pegadas.'),
      9: q('Edades de 10 personas en tramos de 10 años. Al terminar, ¿cuánto deben sumar las barras?', [
        no('El último borde, 50', 'Ese es donde termina el último tramo, no cuántas personas hay.'),
        si('10'),
        no('Depende del ancho', 'Cambiar el ancho cambia las barras, pero ¿cambia cuántas personas hay?'),
      ], 'Un tramo a la vez. Mira.'),
      10: { antes: [{ solo: 'cero', di: 'Toma un dato y pregúntate entre qué múltiplos de 5 está. Si es justo un múltiplo de 5, va en el tramo que empieza ahí.' }], pistas: ['El 10 y el 15 son bordes: van en el tramo que empiezan.', 'Revisa que las barras sumen los 8 datos.'] },
      11: {
        antes: [{ elige: 'Edades de 12 personas. Si cambias los tramos de 5 años por tramos de 10, ¿qué pasa?', opciones: [
          no('Hay más personas', 'Las personas son las mismas 12. ¿Qué cambia es cuántas personas, o cómo se juntan?'),
          si('Hay menos barras y más llenas'),
          no('Todo queda igual', 'Si los tramos crecen, cada uno abarca más edades. ¿Caben los mismos datos en cada barra?'),
        ], bien: 'Mira cómo cambia la forma.' }],
        despues: [{ vamos: 11, otra: 'Es como guardar medias en cajones: con muchos cajones pequeños cada uno tiene pocas; con pocos cajones grandes cada uno tiene más. Las medias son las mismas.' }],
      },
      13: q('Con los mismos 10 datos, ¿qué ancho de tramo puede juntar más datos en un solo tramo?', [
        no('El ancho 5', 'Un tramo angosto abarca pocos números. ¿Cabe más gente en un pasillo estrecho o en uno amplio?'),
        si('El ancho 15'),
        no('Da igual el ancho', 'Si fuera igual, el histograma no cambiaría al cambiar el ancho. ¿Viste que cambió?'),
      ], 'Se comprueba contando.'),
      14: { pistas: ['Prueba un ancho y cuenta los puntos del tramo más lleno.', 'Si sale más de 4, prueba un ancho menor; si sale menos, uno mayor.'] },
      15: q('En una gráfica de líneas, el día va abajo y los clientes a la izquierda. ¿Qué dice un punto?', [
        no('Solo el día', 'Si solo dijera el día, todos estarían a la misma altura. ¿Qué indica la altura?'),
        si('Qué día fue y cuántos clientes hubo'),
        no('Solo los clientes', 'Si solo dijera clientes, ¿cómo sabrías cuándo fue?'),
      ], 'Se ubica con los dos ejes.'),
      16: { antes: [{ solo: 'cero', di: 'Primero camina por abajo hasta el día; después sube hasta la altura de la cantidad. Ahí va el punto.' }] },
      17: q('Temperatura de un salón cada dos horas. Si la línea va hacia arriba, ¿qué pasa?', [
        no('Pasa más tiempo', 'El tiempo siempre corre hacia la derecha, suba o baje la línea. ¿Qué mide la altura?'),
        si('La temperatura sube'),
        no('La temperatura baja', 'Más alto en la gráfica es más grados. ¿Subir es ganar o perder grados?'),
      ], 'Y entre dos puntos no se midió nada.'),
      18: { pistas: ['Compara cada número con el siguiente.', 'Si los dos son iguales, no sube ni baja.'] },
      19: q('Panes sobrantes: 40, 20, 30 y 10 en cuatro días. ¿En qué orden se unen los puntos?', [
        no('Del menor al mayor', 'Eso ordena por cantidad y pierde el tiempo. ¿Qué eje manda el orden?'),
        si('En el orden de los días'),
        no('Da igual el orden', 'Si unes en otro orden, la línea contaría otra historia. ¿Qué pasó primero?'),
      ], 'Un dato, un punto. Mira.'),
      21: {
        antes: [{ elige: '¿Qué significa que una línea «suba sin parar» en un tramo?', opciones: [
          no('Que el último punto queda más alto que el primero', 'Puede subir, bajar y volver a subir y aun así terminar más alto. ¿Eso es «sin parar»?'),
          si('Que cada punto queda más alto que el anterior'),
          no('Que la línea es muy empinada', 'Empinada habla de cuánto sube, no de si se detiene. Busca puntos seguidos.'),
        ], bien: 'Busquemos ese tramo en la línea.' }],
        despues: [{ vamos: 21, otra: 'Es como una racha de victorias: cuenta mientras ganes partido tras partido. Con la primera derrota, la racha se acaba.' }],
      },
      22: { pistas: ['Recorre la línea de izquierda a derecha y cuenta pasos seguidos hacia arriba.', 'Una racha se corta con el primer paso que no sube.'] },
      23: q('Un tramo va de 26 a 26. ¿Qué hace?', [
        no('Sube', 'Para subir, el final debe quedar más alto que el comienzo. ¿Es así?'),
        no('Baja', 'Para bajar, el final debe quedar más abajo. Compara los dos números.'),
        si('Se queda igual'),
      ], 'Cada tramo se compara así.'),
      25: {
        antes: [{ elige: 'Un histograma tiene 4 datos en $[0, 10)$ y 6 en $[10, 20)$. ¿Cuántos datos valen exactamente 15?', opciones: [
          no('6', 'Seis datos están entre 10 y 20, pero ¿la barra dice cuánto vale cada uno?'),
          no('3, la mitad de la barra', 'Repartir parejo es una suposición. La barra no dice cómo se reparten por dentro.'),
          si('No se puede saber'),
        ], bien: 'Mira qué sí se puede responder.' }],
        despues: [{ vamos: 25, otra: 'Es como saber que en un bus van 6 personas entre 10 y 20 años: sabes cuántas son, pero no cuántas tienen 15 sin preguntarles.' }],
      },
      26: { pistas: ['Los del segundo tramo empiezan en 5: ¿pueden ser menores que 3?', 'En el mejor caso, todos los del primer tramo quedan a la izquierda.'] },
      27: q('Barras de 5, 8 y 2 en tramos de 20 minutos. ¿Cuántos datos hay en total?', [
        no('60', 'Ese es el borde donde termina el último tramo. Los datos se cuentan arriba, en las alturas.'),
        si('15'),
        no('8', 'Esa es solo la barra más alta. ¿Y las otras dos?'),
      ], 'Cada barra es un renglón de la tabla.'),
      28: { pistas: ['El primer escalón es la primera barra.', 'Cada escalón siguiente suma su barra a lo anterior.'] },
      29: q('De 40 personas hay 14 en el primer tramo y 16 en el segundo. ¿Cuántas en el tercero?', [
        no('30', 'Eso es lo que llevan los dos primeros juntos. ¿Cuánto falta para llegar a 40?'),
        si('10'),
        no('No se puede saber', 'Sí se puede: el total ya te lo dieron. Lo que falta sale restando.'),
      ], 'Cada renglón usa el anterior.'),
      30: { pistas: ['Lo que queda es el total menos las dos barras conocidas.', '«4 o más» junta los tramos que empiezan en 4 o después.'] },
      31: q('Un histograma tiene barras de 3, 5 y 2, y el último tramo termina en 30. ¿Cuántos datos hay?', [
        no('30', 'Ese es un borde de abajo, no una cantidad de datos. ¿Dónde se leen los datos?'),
        si('10'),
        no('3', 'Esa es la cantidad de barras. Cada barra trae varios datos.'),
      ], 'Ese es uno de los errores. Mira los demás.'),
      33: {
        antes: [{ elige: 'Edades: 9 en $[10, 20)$, 15 en $[20, 30)$ y 6 en $[30, 40)$. ¿Cuántas personas tienen 20 o más?', opciones: [
          no('15', 'Solo tomaste un tramo. Quien tiene 35 años, ¿tiene 20 o más?'),
          no('24', 'Sumaste los dos primeros tramos. ¿Quien tiene 12 años tiene 20 o más?'),
          si('21'),
        ], bien: 'Mira cómo caen las opciones falsas.' }],
        despues: [{ vamos: 33, otra: 'Antes de sumar, pinta con el dedo los tramos que cumplen la frase. Lo que queda sin pintar no entra.' }],
      },
      34: { pistas: ['«Menos de 50» toma los tramos que terminan en 50 o antes.', 'Suma solo esas barras.'] },
    },
    final: { elige: 'Para cerrar: un histograma de estaturas tiene 5 personas en $[150, 160)$, 12 en $[160, 170)$ y 3 en $[170, 180)$. ¿Cuántas miden menos de 170?', opciones: [
      no('12', 'Ese es solo un tramo. Quien mide 155, ¿mide menos de 170?'),
      no('20', 'Ese es el total. Los del último tramo miden 170 o más.'),
      si('17'),
    ], bien: 'Tramos con sus bordes, barras que cuentan y líneas que cambian: ya lees gráficas de medidas.' },
    nota: 'Los histogramas de la lección usan tramos del mismo ancho. Con tramos de ancho distinto lo que cuenta es el área de la barra, no solo su altura.',
  };
})();
;
//#archivo js/tutor-icf-ma-frecuencias-3.js
// Clase con tutor de icf-ma-frecuencias-3 (escoger la gráfica, ejes honestos, barras apiladas, circular, partes o personas).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-frecuencias-3'] = {
    saludo: 'Hoy vas a escoger la gráfica que responde cada pregunta y a pillar las que exageran. También vas a separar «qué parte» de «cuántas personas». Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('En una cafetería, de 24 pedidos, 12 fueron arepa. En una gráfica circular, ¿cuánto del círculo le toca a la arepa?', [
        no('12 % del círculo', 'Doce son pedidos, no porcentaje. ¿Qué parte de 24 son 12?'),
        si('La mitad'),
        no('Una cuarta parte', 'Una cuarta parte de 24 serían 6 pedidos. ¿Cuántos fueron?'),
      ], 'Cada figura deja ver una cosa distinta.'),
      1: q('Un titular dice que Norte triplica a Sur: 210 contra 150. ¿Es cierto?', [
        no('Sí, la gráfica lo muestra', 'Una gráfica puede mentir si el eje no empieza en cero. Mira los números: ¿210 es tres veces 150?'),
        si('No: 210 es poco más que 150'),
        no('Sí, porque Norte es mayor', 'Ser mayor no es ser el triple. Tres veces 150 serían 450.'),
      ], 'Mira dónde empieza el eje.'),
      3: q('Quieres mostrar cómo creció una planta semana a semana. ¿Qué gráfica usas?', [
        no('Circular', 'La circular reparte un total en partes. ¿La altura de la planta es una parte de algo?'),
        si('De líneas'),
        no('Histograma', 'El histograma cuenta medidas por tramos. Aquí se sigue una sola planta en el tiempo.'),
      ], 'Cada pregunta tiene su gráfica.'),
      4: { antes: [{ solo: 'cero', di: 'Si la pregunta habla de cambio en el tiempo, piensa en líneas. Si compara cantidades de varias cosas, piensa en barras.' }] },
      5: q('Una familia muestra en qué gasta su sueldo: arriendo, comida, transporte y ahorro. ¿Qué figura se lee mejor?', [
        no('Líneas', 'Las líneas siguen algo en el tiempo. Aquí no hay fechas, hay pedazos de un todo.'),
        no('Histograma', 'El histograma agrupa medidas en tramos. Arriendo y comida no son tramos de un número.'),
        si('Circular'),
      ], 'Cuatro preguntas ayudan a escoger.'),
      7: {
        antes: [{ elige: 'Vereda Alta: 12 de 40 familias tienen huerta. Vereda Baja: 9 de 15. ¿Dónde es mayor la parte con huerta?', opciones: [
          no('En la Alta, porque 12 es más que 9', 'La Alta también tiene muchas más familias. ¿Qué parte de cada vereda tiene huerta?'),
          si('En la Baja'),
          no('Son iguales', 'Calcula: 12 de 40 y 9 de 15. ¿Dan lo mismo?'),
        ], bien: 'Cada vereda se mide con su propio total.' }],
        despues: [{ vamos: 7, otra: 'Piensa en dos salones: en uno de 40 hay 12 con gafas, en uno de 15 hay 9. En el salón pequeño, si miras alrededor, ves gafas por todas partes.' }],
      },
      9: q('En el curso rojo, 28 de 80 traen botella; en el azul, 18 de 25. ¿Qué haces antes de comparar?', [
        no('Resto 28 menos 18', 'Esa resta compara cantidades, pero los cursos son de distinto tamaño. ¿Con qué regla común se miden?'),
        si('Paso cada uno a porcentaje de su propio total'),
        no('Divido 28 entre 18', 'Así comparas un curso con el otro, pero no sabes qué parte de cada curso trae botella.'),
      ], 'Así las dos barras miden lo mismo.'),
      10: { pistas: ['17 de 50: multiplica arriba y abajo por 2.', '21 de 25: multiplica arriba y abajo por 4.'] },
      11: q('Un grupo llega a 35 % y otro a 72 %. ¿Cómo se dice la diferencia?', [
        no('El segundo tiene 37 % más', '«Por ciento más» sería comparar contra el 35, que es otra cuenta. ¿Qué nombre tiene una resta de porcentajes?'),
        si('37 puntos porcentuales'),
        no('El segundo tiene el doble', 'El doble de 35 sería 70. Se acerca, pero la pregunta es cómo se nombra la resta.'),
      ], 'Por eso se dice «puntos».'),
      12: { pistas: ['Primero saca cada porcentaje con su propio total.', 'Después resta los dos porcentajes.'] },
      13: q('En un eje, las rayas están igual de separadas y dicen 0, 50, 100, 200. ¿Qué está mal?', [
        no('Nada, los números suben', 'Subir no basta. Mira cuánto avanza cada salto: ¿siempre lo mismo?'),
        si('El último salto vale el doble que los otros'),
        no('Que no empieza en 1', 'Empezar en cero está bien para barras. El problema está más arriba.'),
      ], 'Con saltos distintos, las alturas engañan.'),
      14: { antes: [{ solo: 'cero', di: 'Entre 0 y 40 hay dos saltos iguales. Si los dos suman 40, cada uno vale la mitad.' }] },
      15: {
        antes: [{ elige: 'Un eje dice 0, hueco, 80, hueco, 160. ¿Cuánto vale cada salto?', opciones: [
          no('80', 'Entre el 0 y el 80 hay una raya sin número: son dos saltos, no uno.'),
          si('40'),
          no('20', 'Con saltos de 20, del 0 al 80 harían falta cuatro saltos. ¿Cuántos hay?'),
        ], bien: 'Mira cómo se llenan los huecos.' }],
        despues: [{ vamos: 15, otra: 'Como las escaleras de un edificio: si del piso 0 al 80 hay dos tramos iguales, cada tramo sube la mitad.' }],
      },
      16: { pistas: ['Cuenta cuántos saltos hay del 0 a la tercera raya.', 'Reparte 36 entre esos saltos; la raya siguiente suma un salto más.'] },
      17: q('Una tienda tiene 40 ventas y otra 80. Si cada una se dibuja como barra del 100 %, ¿cómo quedan las barras?', [
        no('La segunda el doble de larga', 'Si fuera así, no serían barras del 100 %. ¿Cuánto vale cada barra completa?'),
        si('Del mismo largo'),
        no('La primera más larga', 'Menos ventas no hace más larga la barra. Cada una representa su total entero.'),
      ], 'Así se comparan partes de grupos distintos.'),
      19: q('De 20 estudiantes, 4 leen, 10 juegan y 6 dibujan. ¿Dónde va el segundo corte de la barra?', [
        no('En 50', 'El 50 % es lo que ocupan los que juegan. Pero ese pedazo empieza donde terminan los que leen.'),
        si('En 70'),
        no('En 10', 'Diez son estudiantes, no porcentaje. Y además el corte suma lo que va antes.'),
      ], 'Los pedazos van uno tras otro.'),
      20: { pistas: ['Cada persona es el 10 % de la barra.', 'El segundo corte suma playa y campo.'] },
      21: {
        antes: [{ elige: 'Un gasto es la mitad del total. ¿Qué ángulo le toca en la gráfica circular?', opciones: [
          no('50 grados', 'El 50 es un porcentaje. La vuelta entera mide 360 grados: ¿cuánto es la mitad de la vuelta?'),
          si('180 grados'),
          no('90 grados', 'Noventa grados es un cuarto de vuelta, como una esquina. ¿Es eso la mitad?'),
        ], bien: 'Cada parte toma de la vuelta lo mismo que del total.' }],
        despues: [{ vamos: 21, otra: 'Piensa en el reloj: un cuarto de hora es un cuarto de vuelta de la aguja. La circular hace lo mismo con cualquier parte.' }],
      },
      22: { antes: [{ solo: 'cero', di: 'Reparte los 360 grados entre las 40 personas: así sabes cuánto vale una. Luego multiplícalo por las que van en bus.' }], pistas: ['360 entre 40: ¿cuántos grados vale una persona?', 'Multiplica eso por 14.'] },
      23: q('Una tabla dice 5, 15 y 30. En la circular, ¿qué parte le toca al 5?', [
        no('5 %', 'Cinco es la cantidad, no el porcentaje. ¿Cuál es el total de la tabla?'),
        si('10 %'),
        no('Un tercio, porque son tres datos', 'Los tres datos no son iguales. El 5 es mucho menor que el 30.'),
      ], 'Barras, apilada y circular cuentan lo mismo.'),
      24: { pistas: ['Suma las tres cantidades para hallar el total.', 'Divide cada cantidad entre ese total.'] },
      25: {
        antes: [{ elige: 'En el colegio A el 50 % de 30 usa bus; en el B, el 20 % de 200. ¿Dónde hay más personas en bus?', opciones: [
          no('En A, porque su porcentaje es mayor', 'Un porcentaje mayor habla de la parte. Para contar personas, ¿no importa el tamaño del colegio?'),
          si('En B'),
          no('No se puede saber', 'Sí se puede: tienes el porcentaje y el total de cada uno.'),
        ], bien: 'Partes y personas no siempre van juntas.' }],
        despues: [{ vamos: 25, otra: 'Una taza llena de café es el 100 % de una taza, pero una olla a la cuarta parte tiene más café. La parte no dice la cantidad sin saber el tamaño.' }],
      },
      26: { pistas: ['A: el 40 % de 50.', 'B: el 10 % de 300. Compara las dos cantidades de personas.'] },
      27: q('Taller A: 25 % de 40 llega en bici. Taller B: 15 % de 120. ¿Qué frase es falsa?', [
        no('La parte en bici es mayor en A', 'Compara solo los porcentajes: 25 y 15. ¿Cuál es mayor?'),
        si('Hay más ciclistas en A'),
        no('B tiene más estudiantes', 'Mira los totales: 40 y 120. Esa frase se puede comprobar directo.'),
      ], 'Revisemos cada frase.'),
      29: q('Jornada C: 14 de 40 puestos venden flores. Jornada D: 15 de 25. ¿Por cuántos puntos gana D?', [
        no('Por 1 punto', 'Restaste cantidades: 15 menos 14. Pásalas primero a porcentaje.'),
        si('Por 25 puntos'),
        no('Por 60 puntos', 'Ese es el porcentaje de D. Falta restarle el de C.'),
      ], 'Dos divisiones, una comparación y una resta.'),
      31: q('Una gráfica de barras empieza su eje en 100. ¿Qué efecto tiene?', [
        no('Ninguno, solo ahorra espacio', 'Ahorra espacio, pero corta un pedazo de cada barra. ¿Cómo se ven las diferencias así?'),
        si('Exagera las diferencias'),
        no('Achica las diferencias', 'Al cortar la base, lo que sobresale se compara con menos. ¿Se ven más chicas o más grandes?'),
      ], 'Ese es uno de los cuatro errores.'),
      33: {
        antes: [{ elige: 'Jornada A: 45 de 90 van a un taller. Jornada B: 36 de 48. ¿Qué es cierto?', opciones: [
          no('A tiene mayor parte, porque 45 es más', 'Compara partes, no cantidades: A tiene casi el doble de estudiantes.'),
          si('B tiene mayor parte'),
          no('No se pueden comparar', 'Con porcentajes sí se puede. Divide cada uno entre su total.'),
        ], bien: 'Mira cómo caen las opciones falsas.' }],
        despues: [{ vamos: 33, otra: 'Primero las dos divisiones, después la comparación. Si no dividiste, cualquier opción con «más» te puede atrapar.' }],
      },
    },
    final: { elige: 'Para cerrar: un barrio grande tiene 20 % de jóvenes y uno pequeño 50 %. Alguien dice «hay más jóvenes en el pequeño». ¿Qué necesitas para saberlo?', opciones: [
      no('Nada: 50 % es más que 20 %', 'Eso compara partes. Para contar jóvenes hay que saber cuántas personas tiene cada barrio.'),
      si('Cuántos habitantes tiene cada barrio'),
      no('Una gráfica circular de cada barrio', 'La circular también muestra partes. Lo que falta es otro dato.'),
    ], bien: 'La pregunta escoge la gráfica, el eje debe ser parejo y el total convierte partes en personas.' },
    nota: 'Las cuentas de la lección salen exactas. En datos reales muchos porcentajes se redondean y los sectores pueden sumar 99 % o 101 %.',
  };
})();
;
//#archivo js/tutor-icf-ma-lineal-2.js
// Clase con tutor de icf-ma-lineal-2 (cobros lineales: un fijo más algo por cada unidad, su recta y cómo devolverse).
// Antes de cada explicación va una predicción con el taxi, gimnasios y lavanderías; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-lineal-2'] = {
    saludo: 'Hoy vas a leer cobros como el del taxi: algo que se paga una vez y algo que se paga por cada kilómetro. Yo pregunto antes; tú predices y la figura lo comprueba.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('«El triple de un número, menos 1». Si el número es 4, ¿cuánto da?', [
        no('8', 'Primero se hace el triple del número. ¿Cuánto es tres veces 4?'),
        si('11'),
        no('9', 'Ese resultado sale de restar antes de triplicar. El orden de la frase es: triple, y luego menos 1.'),
      ], 'Una letra es una caja para ese número. Mira.'),
      1: { antes: [{ solo: 'cero', di: 'La barra mide el 5 suelto más cuatro cajas iguales. Quita el 5 de los 41 y reparte lo que queda entre las 4 cajas.' }] },
      3: {
        antes: [{ elige: 'El taxímetro de Don Elkin marca 3 600 antes de arrancar y suma 800 por kilómetro. ¿Cuánto marca a los 2 km?', opciones: [
          no('1 600', 'Te faltó lo que ya marcaba antes de arrancar. ¿Ese cobro desaparece al moverse?'),
          no('8 800', 'El banderazo se cobra una sola vez, no por cada kilómetro.'),
          si('5 200'),
        ], bien: 'Mira cómo va subiendo.' }],
        despues: [{ vamos: 3, otra: 'Es como la entrada a un parque de diversiones: pagas la boleta una vez al entrar y luego cada atracción aparte.' }],
      },
      4: { pistas: ['Quita primero el banderazo de los 7 600.', 'Lo que queda son 4 000. ¿Cuántas veces cabe 800?'] },
      5: q('Dos cobros suben igual por cada unidad, pero uno tiene un fijo de 6 y el otro no tiene fijo. ¿En qué se diferencian sus rectas?', [
        no('La del fijo está más inclinada', 'La inclinación la da lo que se suma por cada unidad, y eso es igual en los dos.'),
        si('La del fijo empieza más arriba'),
        no('No se diferencian en nada', 'Con cero unidades, uno ya cobra 6 y el otro cero. ¿Dónde empieza cada recta?'),
      ], 'Mira lo fijo y lo que cambia en el plano.'),
      6: { antes: [{ solo: 'cero', di: 'La recta empieza en el fijo, 8. En cada unidad sube 1.5: en 8 unidades sube 8 veces eso.' }] },
      7: {
        antes: [{ elige: 'Pagaste 50: un fijo de 15 y 7 por hora. ¿Cuántas horas fueron?', opciones: [
          no('Unas 7, de dividir 50 entre 7', 'Repartiste también el fijo, que no es por hora. ¿Qué debes quitar primero?'),
          si('5 horas'),
          no('35 horas', 'Ese 35 es lo que se pagó por las horas, en pesos, no la cantidad de horas.'),
        ], bien: 'Mira cómo se devuelve uno.' }],
        despues: [{ vamos: 7, otra: 'Piensa en una cuenta de restaurante con propina fija: para saber cuántos platos pediste, primero quitas la propina y luego divides por el precio del plato.' }],
      },
      8: { pistas: ['Las 96 fotos ya estaban: no son del ritmo diario.', 'Faltan 84 fotos. ¿Cuántos días de 12 son eso?'] },
      9: q('Un gimnasio cobra $C = 50 + 20m$, en miles, con $m$ los meses. ¿Qué significa el 20?', [
        no('Lo que se paga una sola vez al inscribirse', 'Ese número va pegado a la letra de los meses. Lo que se paga una vez va solo.'),
        si('Lo que se paga por cada mes'),
        no('El total después de un mes', 'Con un mes pagarías 50 más 20. El 20 solo es una parte.'),
      ], 'Mira cómo se lee cada número.'),
      10: { pistas: ['El 2 500 va pegado a la letra de los viajes y tiene un menos adelante.'] },
      11: q('Una lavandería cobra 6 000 por servicio y 2 500 por kilo. ¿Cuánto cobra por 2 kilos?', [
        no('17 000', 'Así cobrarías el servicio dos veces. Se paga una sola vez.'),
        si('11 000'),
        no('5 000', 'Te faltó el servicio, que se cobra aunque lleves poca ropa.'),
      ], 'Ahora mira cómo se descartan las expresiones.'),
      12: { pistas: ['Con cero días el tanque tiene sus 800 litros completos.'] },
      13: { pistas: ['De 3 a 8 km son 5 km más y 3 500 pesos más: ¿cuánto por cada km?', 'Para el banderazo, devuélvete 3 km desde los 5 900.'] },
      14: { pistas: ['Quita los 200 000 iniciales y reparte entre lo que suma cada mes.'] },
    },
    final: { elige: 'Para cerrar: un parqueadero cobra 2 000 al entrar y 1 500 por hora. Pagaste 9 500. ¿Cuántas horas dejaste el carro?', opciones: [
      no('Algo más de 6, de dividir 9 500 entre 1 500', 'El cobro de entrada no es por hora: debe salir antes de repartir.'),
      si('5 horas'),
      no('7 500 horas', 'Ese número son los pesos que se pagaron por las horas. ¿Cuántas horas de 1 500 son?'),
    ], bien: 'Fijo solo, cambio pegado a la letra y devolverse quitando el fijo: ya lees cualquier tarifa.' },
    nota: 'En la vida real los taxímetros suelen cobrar por tramos y no por kilómetro exacto; aquí se toma el cobro como si fuera continuo.',
  };
})();
;
//#archivo js/tutor-icf-ma-lineal-3.js
// Clase con tutor de icf-ma-lineal-3 (comparar dos planes lineales: tabla, cruce, quién gana a cada lado y decidir).
// Antes de cada explicación va una predicción con planes de celular y talleres; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-lineal-3'] = {
    saludo: 'Hoy vas a decidir entre dos planes como el de un celular. Spoiler: el mejor depende de cuánto uses. Yo pregunto y tú predices antes de ver.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: {
        antes: [{ elige: 'Plan A: 10 fijos y 2 por uso. Plan B: sin fijo y 4 por uso. ¿Con cuántos usos cuestan lo mismo?', opciones: [
          no('Nunca: A siempre es más caro', 'A arranca más caro, pero sube más despacio. Prueba con varios usos y compara.'),
          si('Con 5 usos'),
          no('Con 10 usos', 'Haz la cuenta con 10: A cobra 30 y B cobra 40. Ya se pasaron. El empate llega antes.'),
        ], bien: 'Mira la tabla.' }],
      },
      1: { antes: [{ solo: 'cero', di: 'Prueba valores de x: con cada uno, calcula las dos y. Donde den lo mismo, ahí se cruzan las rectas.' }] },
      2: { pistas: ['Calcula los dos planes con 1, 2, 3 usos… hasta que coincidan.'] },
      3: {
        antes: [{ elige: 'Libre: 2 500 por GB sin fijo. Fijo: 10 000 al mes y 500 por GB. ¿Cuál conviene con 1 GB?', opciones: [
          no('El Fijo, porque cada GB es más barato', 'Con 1 GB ese ahorro es poquito y el Fijo ya cobró 10 000 de entrada.'),
          si('El Libre'),
          no('Cuestan lo mismo', 'Haz la cuenta con 1 GB: uno cobra 2 500 y el otro 10 500. ¿Son iguales?'),
        ], bien: 'Mira cómo lo alcanza el otro.' }],
        despues: [{ vamos: 3, otra: 'Es como dos corredores: uno sale con ventaja pero corre lento, el otro sale atrás pero más rápido. El cruce es donde el segundo lo alcanza.' }],
      },
      4: { pistas: ['B empieza 12 más caro y A se le acerca 3 por día.'] },
      5: q('A empieza en 2 y sube 2 por unidad. B cobra 10 fijos y no sube. ¿Quién gana con 7 unidades?', [
        no('A, porque empieza más barato', 'Empezar barato solo ayuda antes del cruce. Calcula A con 7 unidades.'),
        si('B'),
        no('Empatan', 'Empatan en otro punto. Con 7, A ya cobra 16.'),
      ], 'A cada lado del cruce gana uno distinto. Mira.'),
      6: { antes: [{ solo: 'cero', di: 'Busca primero el empate: B empieza 30 más caro y A se le acerca 5 por clase. La primera clase en que gana B es la siguiente al empate.' }] },
      7: q('A: 4 fijos y 3 por viaje. B: 16 fijos y 1 por viaje. ¿Cuál conviene con 12 viajes?', [
        no('A, porque tiene menos fijo', 'Con muchos viajes pesa más lo que se paga por cada uno. Haz las dos cuentas.'),
        si('B'),
        no('Da igual', 'Calcula: A da 40 y B da 28. No son iguales.'),
      ], 'Se decide con lo que vas a usar. Mira.'),
      8: { pistas: ['Calcula los dos cobros con 6 GB; el fijo se suma una sola vez.'] },
      9: {
        antes: [{ elige: 'A cobra 3 000 por copia. B, 7 000 fijos y 1 000 por copia. El empate da 3.5 copias. ¿Desde cuántas copias conviene B?', opciones: [
          no('Desde 3', 'Con 3 copias todavía no llegaste al cruce. Calcula los dos cobros con 3.'),
          si('Desde 4'),
          no('Nunca: no existe media copia', 'El empate exacto no existe, pero los planes sí se cruzan. Prueba el entero de después.'),
        ], bien: 'Mira cómo se prueban los vecinos.' }],
        despues: [{ vamos: 9, otra: 'Es como un ascensor que se detiene entre dos pisos: no puedes bajarte en el piso 3.5, así que miras qué hay en el 3 y en el 4.' }],
      },
      10: { pistas: ['La diferencia de fijos es 7 000; por hora se acercan 1 500.'] },
      11: q('Plan A: 20 000 fijos y 500 por minuto. Plan B: 1 000 por minuto. Ana habla 30 minutos. ¿Cuál le conviene?', [
        no('A, porque cada minuto es más barato', 'Ese ahorro necesita muchos minutos para pagar el fijo. Haz la cuenta con 30.'),
        si('B'),
        no('Da igual: empatan en 30', 'Con 30 minutos, A cobra 35 000 y B cobra 30 000. Revisa dónde empatan de verdad.'),
      ], 'Mira cómo se descartan los porqués.'),
      12: { pistas: ['Calcula X y Y con 5 horas antes de leer las razones.'] },
      13: { pistas: ['Con 8 GB el Fijo cobra 14 000.', 'Si el nuevo no tiene fijo, ¿cuánto por GB da 14 000 en 8 GB?'] },
      14: { pistas: ['Duplica hora a hora: 1, 2, 4, 8… y compáralo con 40, 50, 60…'] },
    },
    final: { elige: 'Para cerrar: un gimnasio cobra 60 000 de inscripción y 40 000 al mes; otro, 55 000 al mes sin inscripción. Vas a ir 6 meses. ¿Cuál eliges?', opciones: [
      no('El de 55 000, porque no cobra inscripción', 'No cobrar inscripción ayuda poco tiempo. Haz las dos cuentas con 6 meses.'),
      si('El de inscripción'),
      no('Cualquiera: cuestan igual', 'Calcula: uno da 300 000 y el otro 330 000. El empate es en 4 meses.'),
    ], bien: 'Tabla o cruce, un lado y el otro, y tu cantidad decide: ya comparas planes.' },
    nota: 'Los planes reales suelen tener letra pequeña: tramos, promociones y cobros extra. Aquí cada plan es una recta exacta.',
  };
})();
;
//#archivo js/tutor-icf-ma-medida-1.js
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
;
//#archivo js/tutor-icf-ma-medida-2.js
// Clase con tutor de icf-ma-medida-2 (círculo: radio, diámetro, π, borde y área, sectores, anillos y figuras compuestas).
// Antes de cada explicación va una predicción con ruedas, pizzas y jardines; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-medida-2'] = {
    saludo: 'Hoy vas a medir círculos: ruedas, pizzas, plazas y anillos. Yo pregunto antes de cada idea; tú predices y la figura te muestra si acertaste.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('En la fórmula $4 \\cdot l$, el lado $l$ vale 6. ¿Cuánto da?', [
        no('46', 'La letra no se pega como un dígito: el punto quiere decir «por».'),
        si('24'),
        no('10', 'El punto no es un más. Piensa en cuatro lados de 6 cada uno.'),
      ], 'Una letra es solo un puesto para un número. Mira.'),
      1: { antes: [{ solo: 'cero', di: 'Un círculo de radio 4 mide 4 desde el centro hasta cada lado. De un lado al otro, ¿cuántos radios caben?' }] },
      3: q('Si desenrollas el borde de un círculo, ¿cuántas veces cabe su diámetro?', [
        no('Exactamente 2 veces', 'Dos diámetros quedarían cortos: el borde da la vuelta completa, que es bastante más largo.'),
        si('Un poco más de 3 veces'),
        no('4 veces, como en un cuadrado', 'El cuadrado que encierra al círculo sí mide 4 lados, pero el círculo va por dentro, más corto.'),
      ], 'Ese número tiene nombre propio. Mira.'),
      4: { pistas: ['Una vuelta de rueda avanza su borde completo: dos radios por π.', 'Si el borde es $10\\pi$, dos veces el radio debe dar 10.'] },
      5: q('¿Cuánto es $5\\pi + 2\\pi$?', [
        no('$7\\pi^2$', 'Al sumar manzanas no salen manzanas al cuadrado. Cuenta cuántas π tienes.'),
        si('$7\\pi$'),
        no('$10\\pi$', 'Multiplicaste 5 por 2. Aquí se juntan: cinco π y dos π más.'),
      ], 'Contar en π es como contar cualquier objeto. Mira.'),
      7: {
        antes: [{ elige: 'Un círculo pasa de radio 3 a radio 6. ¿Qué le pasa a su superficie?', opciones: [
          no('Se duplica, como el radio', 'El borde sí se duplica. Pero la superficie crece a lo largo y a lo ancho a la vez.'),
          si('Se hace cuatro veces mayor'),
          no('Queda igual: sigue siendo un círculo', 'Un círculo más grande cubre más mesa. ¿Cuánto más?'),
        ], bien: 'Mira las dos fórmulas.' }],
        despues: [{ vamos: 7, otra: 'Piensa en una pizza de doble radio: no te alcanza para dos personas más, sino para cuatro veces lo que comía una.' }],
      },
      8: { pistas: ['Media vuelta mide π por el radio.', 'Si medio arco es $3\\pi$, el radio es 3. ¿Cuánto mide el diámetro?'] },
      9: q('Una plaza redonda ocupa $121\\pi$ m². ¿Cuánto mide su radio?', [
        no('60.5', 'Partiste 121 en dos. El área lleva el radio al cuadrado: busca la raíz, no la mitad.'),
        si('11'),
        no('121', 'Ese número es el radio al cuadrado. ¿Qué número, por sí mismo, da eso?'),
      ], 'Mira cómo se deshace la fórmula.'),
      10: { antes: [{ solo: 'cero', di: 'Quita la π y pregúntate: ¿qué número multiplicado por sí mismo da 144? Prueba con 10, 11, 12…' }] },
      11: q('¿Cómo se llama la tajada de pizza que va desde el centro hasta el borde?', [
        no('Arco', 'El arco es solo la orilla curva, sin lo de adentro. La tajada incluye el relleno.'),
        si('Sector'),
        no('Anillo', 'Un anillo rodea todo el centro como una dona. La tajada es solo una porción.'),
      ], 'Cada parte tiene su nombre. Mira.'),
      13: q('Un círculo mide $36\\pi$. ¿Cuánto mide un sector de 90°?', [
        no('$90\\pi$', 'Los grados dicen qué parte de la vuelta es, no el área. ¿Qué parte de 360 es 90?'),
        si('$9\\pi$'),
        no('$18\\pi$', 'Eso sería la mitad del círculo. 90° es menos que media vuelta.'),
      ], 'Un sector es una fracción y un anillo, una resta. Mira.'),
      14: { antes: [{ solo: 'cero', di: 'Pregúntate qué parte de $36\\pi$ es $15\\pi$; esa misma parte de 360° es el ángulo que debes abrir.' }] },
      15: {
        antes: [{ elige: 'Círculo de radio 9. Quieres un arco de $3\\pi$. ¿Cuántos grados abres?', opciones: [
          no('3 grados', 'El 3 del arco es largo, no grados. Compara el arco con el borde completo.'),
          no('120 grados', 'Para eso el arco sería un tercio del borde. Calcula el borde de radio 9 y compara.'),
          si('60 grados'),
        ], bien: 'Mira el paso a paso.' }],
        despues: [{ vamos: 15, otra: 'Piensa en una pista circular: si caminaste un sexto del recorrido, también giraste un sexto de la vuelta alrededor del centro.' }],
      },
      16: { pistas: ['El borde completo es dos veces π por el radio.', 'Compara $5\\pi$ con $20\\pi$: ¿qué parte es?'] },
      17: {
        antes: [{ elige: 'Un anillo tiene radio de afuera 7 y ocupa $24\\pi$. ¿Cuánto ocupa el hueco?', opciones: [
          no('$24\\pi$, lo mismo que el anillo', 'El anillo y el hueco juntos forman el disco completo. ¿Cuánto mide ese disco?'),
          si('$25\\pi$'),
          no('$7\\pi$', 'El 7 es un radio, no un área. Calcula primero el área del disco completo.'),
        ], bien: 'Mira cómo sale su radio.' }],
        despues: [{ vamos: 17, otra: 'Es como un CD: el plástico más el agujero dan el disco entero. Si sabes el disco y el plástico, el agujero es lo que falta.' }],
      },
      18: { pistas: ['El disco completo, de radio 10, ocupa $100\\pi$.', 'Resta el anillo y busca qué número, por sí mismo, da lo que queda.'] },
      19: q('Una casa de juguete: pared de 12 por 7 y techo en triángulo de base 12 y altura 6. ¿Cuánto cubre?', [
        no('156', 'Esa es la caja completa. Sobran las dos esquinas de arriba, a los lados del techo.'),
        si('120'),
        no('84', 'Te faltó el techo. Súmale el triángulo.'),
      ], 'Sumar piezas o quitar sobras da lo mismo. Mira.'),
      20: { pistas: ['¿Cuánto hay que quitar de la placa para que queden 45?'] },
      21: q('Jardín de 12 por 6 con medio círculo en un extremo. ¿Qué lados se caminan por el borde?', [
        no('Los cuatro lados del rectángulo y la curva', 'Uno de los lados cortos quedó tapado por la curva: está adentro. ¿Alguien camina por ahí?'),
        si('Dos largos, un corto y la curva'),
        no('Solo la curva y un lado largo', 'Recorre el jardín por fuera: hay más lados rectos a la vista.'),
      ], 'Mira el recorrido.'),
      22: { pistas: ['El lado de 8 queda tapado por la curva.', 'La curva es medio círculo de diámetro 8.'] },
      23: q('Tabla de 11 por 9 con un hueco cuadrado; deben quedar 50 cuadritos. ¿Qué lado tiene el hueco?', [
        no('49', 'Ese es el área del hueco. Te preguntan el lado: ¿qué número, por sí mismo, da eso?'),
        si('7'),
        no('24.5', 'Partir en dos no da el lado de un cuadrado. Busca la raíz.'),
      ], 'Mira el paso a paso.'),
      24: { antes: [{ solo: 'cero', di: 'Primero el total: 12 por 10. Luego resta lo que debe quedar. El hueco es un cuadrado: busca su lado con la raíz.' }] },
      25: q('Una pizza mide 30 cm de diámetro. ¿Cuál es su área?', [
        no('$900\\pi$', 'La fórmula pide el radio, y el 30 va de borde a borde. ¿Cuánto mide el radio?'),
        si('$225\\pi$'),
        no('$30\\pi$', 'Esa es la fórmula del borde. El área lleva el radio al cuadrado.'),
      ], 'Es la trampa más común. Mira.'),
      26: { pistas: ['¿Qué radio, multiplicado por sí mismo, da 9?', 'De borde a borde es el diámetro: ¿cuántos radios caben ahí?'] },
      27: q('Patio: rectángulo de 10 por 8 con medio círculo sobre el lado de 8. ¿Área del medio círculo?', [
        no('$32\\pi$', 'Usaste el 8 como radio. El lado de 8 cruza todo el medio círculo: ¿qué es entonces?'),
        no('$16\\pi$', 'Ese sería el círculo entero. Es solo medio.'),
        si('$8\\pi$'),
      ], 'Mira cómo se arma el total.'),
      28: { pistas: ['El lado de 12 es el diámetro: el radio es su mitad.'] },
      29: q('Anillo con radios 8 y 6. ¿Cuánto mide su área?', [
        no('$4\\pi$', 'Restaste los radios y luego elevaste. Hay que restar las áreas de los dos círculos.'),
        si('$28\\pi$'),
        no('$2\\pi$', 'Un anillo así es bastante grueso. Calcula el área de cada círculo antes de restar.'),
      ], 'Ese es uno de los cuatro errores. Mira los otros.'),
      30: { pistas: ['Parte 18 en dos antes de usar cualquier fórmula.'] },
      31: {
        antes: [{ elige: 'De una lámina cuadrada de 10 cm se recorta el círculo más grande posible. ¿Qué radio tiene ese círculo?', opciones: [
          no('10 cm', 'Un círculo de radio 10 mediría 20 de borde a borde: no cabe en la lámina.'),
          si('5 cm'),
          no('Depende de dónde se corte', 'El más grande toca los cuatro lados. Su ancho es justo el lado del cuadrado.'),
        ], bien: 'Mira cómo se descartan las opciones.' }],
      },
      32: { pistas: ['El prado es el cuadrado menos la fuente.', 'La fuente da el diámetro: pártelo en dos antes de elevar.'] },
      33: { pistas: ['El jardín ocupa $16\\pi$; súmale el camino.', 'El círculo grande ocupa $25\\pi$. ¿Qué radio tiene?'] },
    },
    final: { elige: 'Para cerrar: ¿qué trae más pizza, una de 40 cm de diámetro o dos de 20 cm?', opciones: [
      no('Las dos de 20: son dos pizzas', 'Calcula con radios: la grande tiene radio 20 y cada pequeña radio 10. Luego compara las áreas.'),
      no('Es lo mismo: 40 es el doble de 20', 'Duplicar el ancho no duplica la superficie. Recuerda qué pasa con el radio al cuadrado.'),
      si('La de 40 cm'),
    ], bien: 'Radio al cuadrado, contar en π y restar áreas: ya dominas el círculo.' },
    nota: 'π es un número con infinitos decimales; 3.14 es solo una aproximación. Por eso muchas respuestas se dejan escritas con π.',
  };
})();
;
//#archivo js/tutor-icf-ma-medida-3.js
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
;
//#archivo js/tutor-icf-ma-numeros-1.js
// Clase con tutor de icf-ma-numeros-1 (fracciones, decimales, porcentajes y notación científica).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-numeros-1'] = {
    saludo: 'Hoy vas a ver que una fracción, un decimal y un porcentaje pueden ser el mismo número, y a escribir lo enorme y lo diminuto con potencias de diez.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('En $\\tfrac{3}{5}$, ¿qué dice el 5?', [
        no('Cuántos pedazos se toman', 'Ese es el trabajo del número de arriba. El de abajo habla de cómo se partió el entero.'),
        si('En cuántos pedazos iguales se parte el entero'),
        no('Cuánto mide cada pedazo en centímetros', 'La fracción no trae unidades. Dice cómo se reparte, no cuánto mide.'),
      ], 'Mira cómo se vuelve decimal.'),
      1: q('En una regla donde cada raya es diez veces la anterior, ¿cuántas rayas hay de 1 metro a 1 000 metros?', [
        no('1 000 rayas', 'Cada raya multiplica por diez, no suma uno. ¿Cuántas veces multiplicas 1 por 10 para llegar a 1 000?'),
        si('3 rayas'),
        no('100 rayas', 'Piensa en los ceros: cada raya agrega uno. ¿Cuántos ceros tiene 1 000?'),
      ], 'Mira el museo de escalas.'),
      2: { antes: [{ solo: 'cero', di: '0.625 es una parte de la barra. Prueba pintando un pedazo, mira el decimal, y sigue hasta que coincida: cada pedazo es 1 ÷ 8.' }] },
      3: {
        antes: [{ elige: '¿Qué porcentaje es lo mismo que $\\tfrac{2}{5}$?', opciones: [
          no('25 %', 'Ese juntó los dos números sin dividir. La raya de la fracción es una división: ¿cuánto da 2 entre 5?'),
          si('40 %'),
          no('2.5 %', 'Eso sale al dividir 5 entre 2 y correr mal la coma. Divide el de arriba entre el de abajo.'),
        ], bien: 'Mira las tres formas.' }],
        despues: [{ vamos: 3, otra: 'Es como decir la hora: «media hora», «0.5 horas» y «30 minutos» son lo mismo escrito de tres maneras.' }],
      },
      4: { pistas: ['Cada franja de 5 casillas es una veinteava parte.', 'Cuenta las casillas pintadas: de 100, ¿cuántas son?'] },
      5: {
        antes: [{ elige: '¿Cuánto da $\\tfrac{1}{2} + \\tfrac{1}{5}$?', opciones: [
          no('$\\tfrac{2}{7}$', 'Sumar arriba y abajo da menos que la mitad sola. ¿Puede la suma ser menor que uno de los sumandos?'),
          si('$\\tfrac{7}{10}$'),
          no('$\\tfrac{1}{10}$', 'Eso es multiplicar. Para sumar, los pedazos tienen que ser del mismo tamaño.'),
        ], bien: 'Mira cómo se igualan los pedazos.' }],
        despues: [{ vamos: 5, otra: 'Es como sumar monedas de 200 y de 500: no dices «dos monedas de 700»; las pasas a pesos y ahí sí sumas.' }],
      },
      6: { antes: [{ solo: 'cero', di: 'Busca un número de partes que sirva para las dos barras: que se pueda partir en 3 y también en 4.' }],
        pistas: ['Los cortes caen juntos cuando las dos barras tienen partes del mismo tamaño.', 'Piensa en un número que esté en la tabla del 3 y en la del 4.'] },
      7: q('¿Cuál es 7 200 000 en notación científica?', [
        no('$72 \\cdot 10^5$', 'El valor está bien, pero adelante debe ir un número entre 1 y 10. ¿72 cumple?'),
        si('$7.2 \\cdot 10^6$'),
        no('$7.2 \\cdot 10^5$', 'Cuenta los lugares que corre la coma desde el final hasta quedar después del 7.'),
      ], 'Mira cómo se corre la coma.'),
      8: { pistas: ['Adelante debe quedar un número entre 1 y 10.', 'Cuenta cuántos lugares corriste la coma: ese es el exponente.'] },
      9: q('¿Cuál es mayor: $\\tfrac{3}{8}$, 0.4 o 35 %?', [
        no('$\\tfrac{3}{8}$, porque tiene el 8', 'Un número grande abajo hace los pedazos más pequeños. Pasa todo a decimal antes de comparar.'),
        no('35 %, porque 35 es el número más grande', 'El 35 % no es 35: es 35 de cada 100. Pásalo a decimal.'),
        si('0.4'),
      ], 'Mira cómo se comparan.'),
      10: { pistas: ['Pasa todos a decimal: 65 % es 0.65.', 'Compara cifra por cifra: 0.666…, 0.6 y 0.65.'] },
      11: {
        antes: [{ elige: 'Una célula mide $2 \\cdot 10^{-5}$ m y un grano de arena $5 \\cdot 10^{-4}$ m. ¿Qué haces con los exponentes para saber cuántas veces cabe la célula?', opciones: [
          no('Sumarlos', 'Se suman al multiplicar. Aquí se divide el grande entre el pequeño.'),
          si('Restarlos'),
          no('Multiplicarlos', 'Eso no pasa con potencias de la misma base. Piensa qué hace dividir con los exponentes.'),
        ], bien: 'Mira la cuenta completa.' }],
        despues: [{ vamos: 11, otra: 'Restar exponentes es contar cuántas rayas del museo hay entre las dos piezas.' }],
      },
      12: { pistas: ['Divide el número de la hormiga entre el del glóbulo: 4 entre 8.', 'Resta los exponentes: −3 menos −6.'] },
      13: { pistas: ['El grueso de cada hoja es el grueso total entre el número de hojas.', 'Divide 2 entre 2 y resta los exponentes.'] },
      14: q('Una pelota rebota cada vez a la mitad de la altura anterior. ¿Qué pasa con las alturas?', [
        no('Llegan a cero en el segundo rebote', 'La mitad de algo nunca es cero. ¿Qué queda después de partir a la mitad?'),
        si('Se acercan a cero sin llegar'),
        no('Bajan lo mismo cada vez', 'Bajar a la mitad de 4 es bajar 2; a la mitad de 2 es bajar 1. ¿Es lo mismo?'),
      ], 'Eso viene después.'),
    },
    final: { elige: 'Para cerrar: en una tienda, una camisa tiene 3/10 de descuento y otra el 25 %. ¿Cuál descuento es mayor?', opciones: [
      no('El 25 %, porque 25 es mayor que 3', 'Comparas números que no están en la misma forma. Pasa los dos a decimal.'),
      si('El de 3/10'),
      no('Son iguales', 'Divide 3 entre 10 y compáralo con 25 entre 100.'),
    ], bien: 'Fracción, decimal y porcentaje son el mismo número: para comparar, todo a decimal.' },
  };
})();
;
//#archivo js/tutor-icf-ma-numeros-2.js
// Clase con tutor de icf-ma-numeros-2 (conjuntos y diagramas de Venn: zonas, operaciones y contar sin repetir).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-numeros-2'] = {
    saludo: 'Hoy vas a contar grupos que se cruzan: los que juegan, los que cantan, los que hacen las dos cosas. El truco es no contar a nadie dos veces.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('¿Cuál de estas colecciones es un conjunto bien definido?', [
        no('Las canciones más bonitas del año', 'Pregúntale a dos amigos y te darán listas distintas. ¿Se sabe con seguridad quién está?'),
        si('Los días de la semana que empiezan por m'),
        no('Los estudiantes altos del curso', '¿Desde cuántos centímetros se es alto? Si nadie lo dijo, cada quien pone el corte donde quiere.'),
      ], 'Mira cómo se dibuja.'),
      2: {
        antes: [{ elige: 'De 20 personas, 10 están en A, 7 en B y 4 en los dos. ¿Cuántas están solo en A?', opciones: [
          no('10', 'Esos 10 incluyen a los 4 que también están en B. «Solo A» deja por fuera a los del centro.'),
          si('6'),
          no('14', 'Sumaste en vez de quitar. Los del centro ya están dentro de los 10.'),
        ], bien: 'Mira cómo se llena todo el diagrama.' }],
        despues: [{ vamos: 2, otra: 'Es como acomodar invitados en dos mesas que comparten una banca: primero sientas a los de la banca y después reparten el resto.' }],
      },
      3: { antes: [{ solo: 'cero', di: 'Si sumas los dos clubes, los que están en los dos quedan contados dos veces. La diferencia entre esa suma y los que están en alguno es justo el centro.' }],
        pistas: ['Suma 14 y 11: ¿cuánto se pasa de 19?', 'Ese exceso son las personas contadas dos veces.'] },
      4: q('A = {1, 2, 3} y B = {3, 4}. ¿Qué es la intersección?', [
        no('{1, 2, 3, 4}', 'Eso junta todo lo que hay en alguno de los dos. La intersección pide algo más exigente.'),
        si('{3}'),
        no('{1, 2}', 'Esos están en A pero no en B. La intersección pide estar en los dos a la vez.'),
      ], 'Mira las cuatro operaciones.'),
      5: { pistas: ['La a y la o están en P, pero no en Q.', 'Busca la operación «en uno, pero no en el otro».'] },
      6: {
        antes: [{ elige: '12 cantan, 9 bailan y 5 hacen las dos cosas. ¿Cuántas personas hay en total en los dos grupos?', opciones: [
          no('21', 'Así contaste dos veces a los que hacen las dos cosas. ¿Esas 5 personas son dobles?'),
          si('16'),
          no('26', 'Sumaste también los 5, pero ya estaban dentro de los 12 y de los 9.'),
        ], bien: 'Mira por qué.' }],
        despues: [{ vamos: 6, otra: 'Piensa en dos listas de invitados a una fiesta: quien aparece en las dos no va a comer dos veces. Se cuenta una vez.' }],
      },
      7: { pistas: ['Suma 28 y 22: ¿cuánto se pasa de 41?', 'Lo que se monta entre las dos franjas es lo que se contó dos veces.'] },
      8: q('De 40 estudiantes, 18 juegan fútbol, 15 baloncesto y 7 los dos. ¿Cuántos no juegan ninguno?', [
        no('7', 'Restaste 18 y 15 de 40, pero los 7 del centro quedaron restados dos veces.'),
        si('14'),
        no('0', 'Hay deporte para muchos, pero no para todos. Cuenta cuántos quedan adentro de los círculos.'),
      ], 'Mira cómo se llena del centro hacia afuera.'),
      9: { antes: [{ solo: 'cero', di: '«Todos los de teatro cantan» quiere decir que no puede haber nadie de teatro fuera del círculo de canto.' }],
        pistas: ['Ningún pedazo del círculo de teatro puede quedar fuera del de canto.', 'Y el de canto debe tener espacio para quien canta sin hacer teatro.'] },
      10: q('Todos los de teatro cantan, y algunos que cantan no hacen teatro. ¿Cómo van los círculos?', [
        no('Separados', 'Separados diría que nadie de teatro canta. Y todos cantan.'),
        no('Canto dentro de teatro', 'Así todos los que cantan harían teatro. ¿Qué pasa con quien solo canta?'),
        si('Teatro dentro de canto'),
      ], 'Ahora revisa los diagramas.'),
      11: { pistas: ['¿Puede un reptil tener plumas?', 'Si no hay nadie que esté en los dos, ¿se tocan los círculos?'] },
      12: { antes: [{ solo: 'cero', di: 'Quita primero a los que no tienen nada: lo que queda es la unión. Luego usa la cuenta de la unión para hallar el centro.' }],
        pistas: ['100 menos 15 da los que tienen algo.', 'Suma 70 y 50: lo que se pasa de los que tienen algo es el centro.'] },
      13: q('Con el diagrama lleno, ¿cómo hallas la probabilidad de que alguien esté solo en un club?', [
        no('Restando esa zona del total', 'Restar te da los que no están ahí. La probabilidad compara la zona con el todo.'),
        si('Dividiendo esa zona entre el total'),
        no('Sumando todas las zonas', 'Sumar todo da el total, que sirve, pero falta compararlo con la zona.'),
      ], 'Eso viene después.'),
    },
    final: { elige: 'Para cerrar: en un salón de 30, 20 usan bicicleta, 12 usan bus y 5 usan los dos. ¿Cuántos no usan ninguno?', opciones: [
      no('Ninguno: 20 + 12 ya pasa de 30', 'Si pasa de 30 es porque hay gente contada dos veces. Quítala primero.'),
      no('Usan alguno 32 y sobran −2', 'Un número negativo de personas no existe. ¿A quién contaste dos veces?'),
      si('3 estudiantes'),
    ], bien: 'Centro primero, «solo» resta el cruce y la unión no repite: ya cuentas grupos que se cruzan.' },
  };
})();
;
//#archivo js/tutor-icf-ma-numeros-3.js
// Clase con tutor de icf-ma-numeros-3 (sucesiones aritméticas y geométricas, término frente a suma, y límite).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-numeros-3'] = {
    saludo: 'Hoy vas a leer listas que siguen una regla: unas suman lo mismo, otras multiplican, y algunas se acercan a un número sin pasarlo. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Con palillos, un cuadrado usa 4. Pegas otro al lado y usas 7. ¿Por qué no 8?', [
        no('Porque el segundo cuadrado es más pequeño', 'Los dos cuadrados son iguales. Mira dónde se tocan.'),
        si('Porque el lado del medio se comparte'),
        no('Porque se cayó un palillo', 'No falta nada: los dos cuadrados están completos. ¿Qué palillo sirve a los dos a la vez?'),
      ], 'Mira cómo sigue la lista.'),
      1: { pistas: ['Reemplaza en 1 + 3n: ¿qué n hace que dé 31?', 'Quítale 1 a 31 y parte entre 3.'] },
      2: {
        antes: [{ elige: 'Una lista empieza en 4 y suma 6 cada vez. ¿Cuántos saltos hay del primer término al décimo?', opciones: [
          no('10 saltos', 'Del primero al segundo hay un salto, no dos. ¿Cuántos hay del primero al tercero?'),
          si('9 saltos'),
          no('6 saltos', 'El 6 es lo que se suma en cada salto, no cuántos saltos hay.'),
        ], bien: 'Mira la cuenta completa.' }],
        despues: [{ vamos: 2, otra: 'Es como los postes de una cerca: con diez postes hay solo nueve tramos entre ellos.' }],
      },
      3: { antes: [{ solo: 'cero', di: 'Del escalón 1 al escalón 6 hay **cinco** saltos. Lo que sube la escalera en total se reparte entre esos saltos.' }],
        pistas: ['De 9 a 29 la escalera sube 20.', 'Reparte esa subida entre los saltos que hay del 1 al 6.'] },
      4: q('En la lista 3, 6, 12, 24…, ¿qué se hace para pasar de un término al siguiente?', [
        no('Sumar 3', 'De 3 a 6 sí se suman 3, pero de 6 a 12 se suman 6. ¿Siempre se suma lo mismo?'),
        si('Multiplicar por 2'),
        no('Sumar 6', 'Revisa el primer paso: de 3 a 6 no se suman 6.'),
      ], 'Mira cómo se reconoce.'),
      5: { pistas: ['De la ronda 1 a la 4 hay tres multiplicaciones.', 'Prueba un multiplicador: 5 por él tres veces, ¿llega a 40?'] },
      6: {
        antes: [{ elige: 'Caminas hacia una puerta a 1 m: cada paso recorres la mitad de lo que falta. ¿Llegas a la puerta?', opciones: [
          no('Sí, en dos pasos', 'El primer paso te deja a mitad de camino. El segundo recorre la mitad de lo que falta, no todo.'),
          si('Te acercas cada vez más, pero nunca la tocas'),
          no('No: te alejas', 'Cada paso avanza algo hacia la puerta. ¿Puedes alejarte si siempre caminas hacia ella?'),
        ], bien: 'Mira cómo se acerca.' }],
        despues: [{ vamos: 6, otra: 'Piensa en compartir una torta: cada día te comes la mitad de lo que queda. Siempre sobra un pedacito, cada vez más pequeño.' }],
      },
      7: { pistas: ['Con n muy grande, 1/n se vuelve diminuto.', 'Si a 7 le quitas casi nada, ¿qué queda?'] },
      8: q('En 3, 5, 7…, ¿qué es más grande: el término 10 o la suma de los diez primeros?', [
        no('El término 10', 'La suma junta el término 10 y todos los anteriores. ¿Puede ser menor que una sola de sus partes?'),
        si('La suma de los diez primeros'),
        no('Son lo mismo', 'El término es un solo lugar de la lista; la suma junta muchos.'),
      ], 'Mira cómo se calculan.'),
      9: { antes: [{ solo: 'cero', di: 'Para sumar varios términos, empareja el primero con el último: todas las parejas suman lo mismo.' }],
        pistas: ['Suma término por término: 2, 8, 18… hasta llegar a 72.', 'Cuenta cuántos términos sumaste para llegar justo a 72.'] },
      10: q('Una tira de 2 m se dobla por la mitad una y otra vez. ¿Cuánto mide tras el primer doblez?', [
        no('0.5 m', 'Eso sería después de dos dobleces. Un doblez parte el largo a la mitad una sola vez.'),
        si('1 m'),
        no('0 m', 'Doblar no la desaparece. ¿Cuánto es la mitad de 2?'),
      ], 'Ahora mira las opciones.'),
      11: { pistas: ['Escribe 80, 40, 20, 10… y mira qué hace la lista.', 'La mitad de algo nunca es cero.'] },
      12: { pistas: ['Suma 20 + 10 + 5 + … y mira hacia dónde va.', 'Cada día falta justo lo último que se tomó para llegar al doble de la primera dosis.'] },
      13: q('Si dibujas los escalones de una sucesión aritmética y unes sus puntas, ¿qué forma sale?', [
        no('Una curva que sube cada vez más rápido', 'Eso pasa cuando se multiplica. Aquí cada escalón sube lo mismo.'),
        si('Una línea recta'),
        no('Una forma en zigzag', 'El zigzag sube y baja. Esta lista solo sube, y siempre igual.'),
      ], 'Mira cómo se conecta con la pendiente.'),
    },
    final: { elige: 'Para cerrar: ahorras 10 000 pesos la primera semana y cada semana 2 000 pesos más que la anterior. ¿Qué es lo que ahorras en la semana 5?', opciones: [
      no('20 000 pesos', 'Del lugar 1 al lugar 5 no hay cinco saltos. Cuenta los saltos con cuidado.'),
      si('18 000 pesos'),
      no('70 000 pesos', 'Eso es lo que juntas en las cinco semanas. Te piden solo lo de la semana 5.'),
    ], bien: 'Saltos uno menos que el lugar, término no es suma y algunas listas se acercan sin llegar: ya lees sucesiones.' },
  };
})();
;
//#archivo js/tutor-icf-ma-potencias-1.js
// Clase con tutor de icf-ma-potencias-1 (cuadrados y raíces: área y lado, signos, décimas, estimar y escalar).
// Antes de cada explicación va una predicción con tapetes, auditorios y canchas; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-potencias-1'] = {
    saludo: 'Hoy vas a ver el cuadrado y la raíz como lo que son: el área y el lado de un cuadrado. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('Un cuadrado tiene 10 baldosas en cada orilla. ¿Cuántas baldosas lo llenan?', [
        no('40', 'Esas son las baldosas del borde. ¿Y las de adentro?'),
        si('100'),
        no('20', 'Sumar dos orillas no cuenta las filas. ¿Cuántas filas hay y cuántas baldosas tiene cada una?'),
      ], 'Mira cómo se cuenta.'),
      3: q('¿Cuánto es $5^2$?', [
        no('10', 'El 2 de arriba no multiplica al 5: dice cuántas veces aparece el 5. ¿Cuántas filas de cuántos?'),
        si('25'),
        no('7', 'Sumar 5 y 2 no tiene que ver con el cuadrado. Dibuja un cuadrado de lado 5.'),
      ], 'Mira los cuadritos.'),
      6: {
        antes: [{ elige: 'Para calcular $17^2$ partes el lado en 10 y 7. ¿Cuántos pedazos te quedan dentro del cuadrado?', opciones: [
          no('Dos: 10 · 10 y 7 · 7', 'Mira el dibujo de un cuadrado partido así: hay dos rectángulos alargados que también cuentan.'),
          si('Cuatro'),
          no('Uno solo: 17 · 17', 'Ese es el cuadrado entero. Si partes las dos orillas, ¿en cuántas regiones queda dividido?'),
        ], bien: 'Mira los cuatro pedazos.' }],
        despues: [{ vamos: 6, otra: 'Piensa en un tablero de cancha: una parte grande, dos franjas a los lados y una esquina chiquita. Si olvidas las franjas, te falta pasto.' }],
      },
      7: { antes: [{ solo: 'cero', di: 'Dibuja el cuadrado de lado 21 partido en 20 y 1. Saca el área de cada uno de los cuatro pedazos y súmalas.' }] },
      8: q('Un tapete cuadrado tiene 49 cuadritos. ¿Cuánto mide su lado?', [
        no('24.5', 'Partir en dos no da el lado. ¿Un cuadrado de lado 24 tendría solo 49 cuadritos?'),
        si('7'),
        no('12.25', 'Dividir entre 4 da un pedazo del borde, no el lado. ¿Qué número por sí mismo da 49?'),
      ], 'Eso es la raíz.'),
      10: q('Un auditorio cuadrado tiene 676 sillas. Con 20 por fila salen 400 y con 30 salen 900. ¿Cuál es la última cifra del lado?', [
        no('6, igual que la del número', 'Prueba 26 · 26 y 24 · 24: mira con qué cifra termina cada uno. ¿Solo hay una opción?'),
        si('4 o 6'),
        no('Cualquiera: hay que probar todos', 'La última cifra de un cuadrado depende solo de la última cifra del lado. ¿Qué cifras al cuadrado terminan en 6?'),
      ], 'Mira cómo se ajusta.'),
      11: { pistas: ['Parte de 20 · 20 = 400 y sube.', 'Solo los lados que terminan en 2 u 8 dan un cuadrado que termina en 4.'] },
      12: q('Vas a colgar $5^2$, $\\sqrt{4}$ y $\\sqrt{289}$ en la recta. ¿Cuál queda más a la derecha?', [
        no('$\\sqrt{289}$, porque 289 es el más grande', 'El 289 está dentro de una raíz: primero hay que sacarla. ¿Qué número por sí mismo da 289?'),
        si('$5^2$'),
        no('$\\sqrt{4}$', 'La raíz de 4 es un número pequeño. Calcula los tres antes de comparar.'),
      ], 'Primero se calcula.'),
      13: { pistas: ['Resuelve la potencia o la raíz primero y después la resta o la suma.'] },
      14: q('Tres veces una deuda de 2 mil. ¿Qué signo tiene el resultado?', [
        no('Positivo: se está multiplicando', 'Multiplicar una deuda la hace más grande, pero sigue siendo deuda.'),
        si('Negativo'),
        no('Ninguno: se cancelan', 'No hay nada que la cancele. Tres deudas juntas, ¿qué son?'),
      ], 'Mira los cuatro casos.'),
      15: { antes: [{ solo: 'cero', di: 'Multiplica primero los números sin signo. Después mira: signos iguales dan más; distintos dan menos.' }] },
      16: {
        antes: [{ elige: '¿Cuánto es $-4^2$, sin paréntesis?', opciones: [
          no('16', 'Así sería si el menos estuviera dentro de un paréntesis. ¿Qué toma el cuadrado aquí?'),
          si('−16'),
          no('8', 'El cuadrado no multiplica por 2. ¿Cuánto es 4 por 4?'),
        ], bien: 'Mira los dos lados.' }],
        despues: [{ vamos: 16, otra: 'Piensa en un paquete: lo que está dentro del paréntesis se eleva todo junto. Lo que queda afuera espera su turno y se aplica al final.' }],
      },
      18: q('¿Cuánto es $(-2)^3$?', [
        no('8', 'Cuenta los menos: hay tres. ¿Todos forman pareja?'),
        si('−8'),
        no('−6', 'El exponente no multiplica por 3: repite el −2 tres veces.'),
      ], 'Mira cómo cambia con el exponente.'),
      19: { pistas: ['Cuenta los menos de adentro: si quedan sin pareja, el resultado es negativo.'] },
      20: q('¿Cuánto es $1.2 \\cdot 1.2$?', [
        no('14.4', 'Si cada factor tiene una cifra tras el punto, ¿cuántas cifras tiene el producto tras el punto?'),
        si('1.44'),
        no('2.4', 'Eso es 1.2 por 2. Elevar al cuadrado es multiplicar por sí mismo.'),
      ], 'Mira el punto.'),
      21: { antes: [{ solo: 'cero', di: 'Piensa sin punto: ¿qué número por sí mismo da 49? Luego recuerda que el resultado lleva dos cifras tras el punto.' }] },
      22: q('¿Entre qué dos enteros está $\\sqrt{20}$?', [
        no('Entre 10 y 11', 'La raíz no es la mitad. ¿Cuánto es 10 · 10?'),
        si('Entre 4 y 5'),
        no('Entre 19 y 21', 'La raíz es el lado, mucho más pequeño que el área. Busca dos cuadrados que encierren el 20.'),
      ], 'Se encierra.'),
      24: {
        antes: [{ elige: '$\\sqrt{70}$ está entre 8 y 9. Con $8.4^2 = 70.56$ y $8.3^2 = 68.89$, ¿cuál décima es mejor?', opciones: [
          no('8.3, porque no se pasa', 'Aquí se busca la más cercana, por encima o por debajo. ¿Cuál queda a menos distancia de 70?'),
          si('8.4'),
          no('8.5, la mitad', 'La mitad es solo un punto de partida. Calcula 8.5 al cuadrado: ¿se acerca o se aleja?'),
        ], bien: 'Mira cómo se afina.' }],
        despues: [{ vamos: 24, otra: 'Es como sintonizar una emisora: primero buscas la banda y luego mueves la perilla poquito hasta que suena más claro.' }],
      },
      25: { pistas: ['Prueba 6.3 y 6.4 al cuadrado y mira cuál no se pasa de 40.'] },
      26: q('Un cuadrado de lado 3 tiene 9 cuadritos. Si el lado se duplica, ¿cuántos cuadritos tiene?', [
        no('18', 'Duplicar el lado no duplica el área: crece hacia los dos lados. ¿Cuánto es 6 por 6?'),
        si('36'),
        no('12', 'Eso solo suma al borde. Cuenta las filas y las columnas del cuadrado nuevo.'),
      ], 'El área crece mucho más.'),
      27: { antes: [{ solo: 'cero', di: 'Primero calcula cuántos cuadritos son 16 veces 4. Después busca el lado de ese cuadrado.' }] },
      28: q('Una terraza de 4 m de lado se agranda hasta 25 veces su área. ¿Cuánto mide el lado nuevo?', [
        no('100 m', 'Multiplicar el lado por 25 haría el área 625 veces mayor. ¿Por cuánto crece el lado si el área crece 25 veces?'),
        si('20 m'),
        no('29 m', 'Sumar 25 al lado no tiene que ver con el área. ¿Cuántas copias caben en cada orilla?'),
      ], 'Mira las copias.'),
      29: { pistas: ['¿Por qué número se multiplica el lado para que el área crezca 49 veces?'] },
      30: q('¿Qué número multiplicado por sí mismo da 49?', [
        no('Solo el 7', 'Menos por menos da más. ¿Hay otro número que funcione?'),
        si('El 7 y el −7'),
        no('Ninguno negativo, porque el cuadrado es un área', 'El área es una forma de verlo, pero los números negativos también se multiplican. Prueba (−7) · (−7).'),
      ], 'Pero el signo de raíz es más estricto.'),
      32: q('Una cancha cuadrada de 576 m² se rodea con malla. ¿Cuántos metros de malla necesitas?', [
        no('144 m', 'Dividir el área entre 4 no da el lado. ¿Qué número por sí mismo da 576?'),
        si('96 m'),
        no('24 m', 'Ese es un solo lado. La malla rodea toda la cancha.'),
      ], 'Del área al lado y del lado al borde.'),
      33: { antes: [{ solo: 'cero', di: 'Aquí te dan el borde, no el área. Los cuatro lados juntos miden 100 cm.' }] },
      34: q('¿Cuánto es $\\sqrt{900}$?', [
        no('450', 'La raíz no es la mitad. ¿450 por 450 da 900?'),
        si('30'),
        no('300', 'Prueba: 300 por 300 son 90 000. Cuenta los ceros.'),
      ], 'Es uno de los errores. Hay más.'),
      36: q('Un jardín cuadrado tiene 144 m². ¿Cuánta cerca se necesita alrededor?', [
        no('36 m', 'Dividir el área entre 4 no da ningún lado. Saca primero el lado.'),
        no('12 m', 'Ese es un lado. La cerca rodea todo el jardín.'),
        si('48 m'),
      ], 'Así lo pregunta el examen.'),
      37: { pistas: ['Saca el lado con la raíz y luego suma los cuatro lados.'] },
    },
    final: { elige: 'Para cerrar: un mantel cuadrado tiene 2.25 m² de área. ¿Cuántos metros de encaje necesitas para el borde?', opciones: [
      no('9 m', 'Multiplicar el área por 4 no da el borde. Saca primero el lado: ¿qué número por sí mismo da 2.25?'),
      si('6 m'),
      no('1.5 m', 'Ese es el lado. El encaje rodea los cuatro lados.'),
    ], bien: 'Raíz para el lado, por cuatro para el borde: cuadrados y raíces de ida y vuelta.' },
  };
})();
;
//#archivo js/tutor-icf-ma-potencias-2.js
// Clase con tutor de icf-ma-potencias-2 (potencias de diez, estimar, exponentes negativos y notación científica).
// Antes de cada explicación va una predicción con videos virales, virus y tornillos; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-potencias-2'] = {
    saludo: 'Hoy vas a escribir números gigantes y diminutos sin perderte entre ceros. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Multiplicas 7 por 10 y luego otra vez por 10. ¿Qué número sale?', [
        no('27', 'Multiplicar por 10 no suma 10. Diez bolsas de 7 monedas, ¿cuántas son?'),
        si('700'),
        no('70', 'Ese es el primer paso. Falta multiplicar otra vez por 10.'),
      ], 'Cada 10 deja su huella.'),
      3: q('¿Cuántos ceros tiene $10^6$?', [
        no('5', 'Cuenta los dieces que se multiplican: 10 · 10 ya da 100, con dos ceros. ¿Y con seis dieces?'),
        si('6'),
        no('60', 'El exponente no se multiplica por 10. Cuenta cuántas veces aparece el factor.'),
      ], 'El exponente cuenta ceros.'),
      5: {
        antes: [{ elige: 'Un video empieza con 3 vistas y cada día se multiplican por 10. ¿Cuántos días tarda en llegar a 30 000?', opciones: [
          no('5', 'Cuenta solo los días que pasan desde el comienzo. El 3 del principio ya estaba el día 0.'),
          si('4'),
          no('10 000', 'Eso sería un día por cada vista. Cada día agrega un cero: ¿cuántos ceros tiene 30 000?'),
        ], bien: 'Mira la cadena.' }],
        despues: [{ vamos: 5, otra: 'Piensa en un chisme: tú se lo cuentas a 10, cada uno a 10 más… Cada ronda agrega un cero al número de personas que lo saben.' }],
      },
      6: { antes: [{ solo: 'cero', di: 'Cuenta los ceros de 8 000 000. Como cada semana agrega uno, ese es el número de semanas.' }] },
      7: q('¿Cuánto es $10^2 \\cdot 10^3$?', [
        no('$10^6$', 'Multiplicar los exponentes no cuenta los dieces. ¿Cuántos ceros tiene 100 por 1 000?'),
        si('$10^5$'),
        no('$100^5$', 'La base sigue siendo 10: solo cambia cuántos dieces hay.'),
      ], 'Los ceros se juntan.'),
      9: {
        antes: [{ elige: 'Para estimar 3 180 × 27, redondeas cada número a una cifra. ¿Qué cuenta haces?', opciones: [
          no('3 000 · 20', 'El 27 tiene un 7 en la segunda cifra. ¿Está más cerca de 20 o de 30?'),
          si('3 000 · 30'),
          no('3 200 · 27', 'Eso es casi la cuenta exacta, igual de difícil. Estimar es dejar una cifra y ceros.'),
        ], bien: 'Mira cómo se estima.' }],
        despues: [{ vamos: 9, otra: 'Es como calcular un mercado a ojo: si las 27 cosas cuestan unos 3 mil, piensas «unas 30 de 3 mil» y sabes que llevas unos 90 mil.' }],
      },
      10: { pistas: ['Redondea 6 800 a una cifra y 11 a una cifra; luego junta los ceros.'] },
      11: q('Divides 6 entre 10. ¿Qué sale?', [
        no('0', 'Repartir 6 en 10 partes no deja nada en cero: cada parte recibe algo. ¿Cuánto?'),
        si('0.6'),
        no('60', 'Eso es multiplicar. Repartir entre 10 achica el número.'),
      ], 'El punto corre.'),
      12: { antes: [{ solo: 'cero', di: 'Entre 10 el punto se corre un lugar a la izquierda; por 100, dos lugares a la derecha.' }] },
      13: q('¿Qué número es $10^{-3}$?', [
        no('−1 000', 'El menos del exponente no vuelve negativo el número. ¿Qué pasa si divides 1 entre 10 tres veces?'),
        si('0.001'),
        no('0.0001', 'Cuenta los lugares que corre el punto: uno por cada división entre 10.'),
      ], 'Hacia lo pequeño.'),
      15: q('¿Cuánto es $62.8 \\cdot 0.01$?', [
        no('6 280', 'Multiplicar por una centésima achica. ¿Puede dar algo mayor que 62.8?'),
        si('0.628'),
        no('6.28', 'Ese es por 0.1. ¿Cuántas cifras hay tras el punto en 0.01?'),
      ], 'Mira el punto.'),
      16: { pistas: ['Cuenta las cifras tras el punto de 0.0001: tantos lugares corre el punto a la izquierda.'] },
      17: q('¿Cómo se escribe 52 000 en notación científica?', [
        no('$52 \\cdot 10^3$', 'Vale lo mismo, pero adelante debe ir un número entre 1 y 10. ¿52 lo es?'),
        si('$5.2 \\cdot 10^4$'),
        no('$5.2 \\cdot 10^3$', 'Eso es 5 200. Cuenta los lugares que corrió el punto.'),
      ], 'Mira cómo corre el punto.'),
      19: {
        antes: [{ elige: '¿Qué exponente lleva 0.000047 en notación científica?', opciones: [
          no('5, positivo', 'El número es menor que 1. ¿Un exponente positivo lo haría grande o pequeño?'),
          no('−4', 'Cuenta los saltos hasta que el punto quede después del 4, no antes.'),
          si('−5'),
        ], bien: 'Se cuentan los saltos.' }],
        despues: [{ vamos: 19, otra: 'Es como bajar escalones hacia un sótano: cuentas cuántos bajaste para llegar al primer número que no es cero, y anotas con menos porque bajaste.' }],
      },
      20: { pistas: ['Escribe todas las cifras: el 9 seguido de las demás. Cuenta las que quedan detrás del 9.'] },
      21: q('Una persona mide unos $10^0$ m y un edificio $10^2$ m. ¿Cuántas veces más alto es el edificio?', [
        no('2 veces', 'El 2 cuenta saltos de × 10, no veces. ¿Cuánto es diez por diez?'),
        si('100 veces'),
        no('20 veces', 'Cada salto multiplica por 10, no suma. Dos saltos, ¿cuánto dan?'),
      ], 'Cada salto es por 10.'),
      22: { antes: [{ solo: 'cero', di: 'Pon la pulga en −3 y el perro en 0. Cuenta los saltos entre ellos: cada uno es por 10.' }] },
      23: q('Un plato mide $10^{-1}$ m y un virus $10^{-7}$ m. ¿Cuántos saltos de × 10 hay entre ellos?', [
        no('8', 'Sumar 7 y 1 olvida que los dos son negativos. Cuenta de −7 a −1 en la recta.'),
        si('6'),
        no('−6', 'Los saltos se cuentan como distancia: el plato es más grande, así que el resultado es positivo.'),
      ], 'Mira los saltos.'),
      24: { pistas: ['Ubica los dos tamaños como potencias de diez y cuenta las marcas entre ellos.'] },
      25: q('$(4 \\cdot 10^3) \\cdot (3 \\cdot 10^5)$ da $12 \\cdot 10^8$. ¿Cómo queda en notación científica?', [
        no('Así está bien', 'Adelante debe ir un número entre 1 y 10. ¿Lo es 12?'),
        si('$1.2 \\cdot 10^9$'),
        no('$1.2 \\cdot 10^7$', 'Al achicar el 12 diez veces, el exponente debe compensar: ¿sube o baja?'),
      ], 'Números aparte, potencias aparte.'),
      27: {
        antes: [{ elige: '$8.4 \\cdot 10^7$ tornillos en cajas de $2 \\cdot 10^4$. ¿Qué pasa con las potencias de diez?', opciones: [
          no('Se suman: $10^{11}$', 'Al repartir el número queda más pequeño. ¿Sumar exponentes agranda o achica?'),
          si('Se restan: $10^3$'),
          no('Se dividen: $10^{1.75}$', 'Los exponentes cuentan dieces. Si quitas cuatro dieces de siete, ¿cuántos quedan?'),
        ], bien: 'Mira el reparto.' }],
        despues: [{ vamos: 27, otra: 'Piensa en monedas apiladas en torres de diez: dividir es quitar torres. Si tenías siete niveles y quitas cuatro, quedan tres.' }],
      },
      28: { pistas: ['Arriba hay ocho dieces y abajo dos: cancela los que se repiten.'] },
      29: q('¿Cuánto es $10^4 \\cdot 10^5$?', [
        no('$10^{20}$', 'Multiplicar exponentes no junta dieces. Cuenta: cuatro dieces y cinco dieces.'),
        si('$10^9$'),
        no('$100^9$', 'La base no cambia al juntar dieces: sigue siendo 10.'),
      ], 'Hay más errores.'),
      31: q('Unos 55 000 000 km. ¿Cómo queda en notación científica?', [
        no('$5.5 \\cdot 10^6$', 'Seis son los ceros, pero el punto también salta sobre el segundo 5. Cuenta otra vez.'),
        si('$5.5 \\cdot 10^7$'),
        no('$55 \\cdot 10^6$', 'Vale lo mismo, pero adelante debe ir un número entre 1 y 10.'),
      ], 'Así lo pregunta el examen.'),
      32: { pistas: ['El número es menor que 1: el exponente lleva menos.'] },
    },
    final: { elige: 'Para cerrar: un glóbulo rojo mide unos $8 \\cdot 10^{-6}$ m. ¿Cuántos caben en fila en 8 cm, es decir $8 \\cdot 10^{-2}$ m?', opciones: [
      no('$10^{-4}$', 'Ese número es menor que 1: menos de un glóbulo. ¿Restaste en el orden correcto?'),
      si('$10^4$, unos diez mil'),
      no('$10^8$', 'Al dividir se restan los exponentes, no se suman. ¿Cuántos saltos hay de −6 a −2?'),
    ], bien: 'Contar ceros, correr el punto y restar exponentes: ya comparas lo gigante con lo diminuto.' },
  };
})();
;
//#archivo js/tutor-icf-ma-potencias-3.js
// Clase con tutor de icf-ma-potencias-3 (plano cartesiano: ubicar, trasladar, reflejar, distancias y áreas).
// Antes de cada explicación va una predicción con mapas de barrio, espejos y terrenos; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-potencias-3'] = {
    saludo: 'Hoy vas a ubicar cualquier lugar con dos números, como en un mapa de barrio. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('En una recta, ¿dónde queda el −4?', [
        no('Cuatro pasos a la derecha del cero', 'A la derecha van los que no llevan signo menos. ¿Qué le dice el menos al número?'),
        si('Cuatro pasos a la izquierda del cero'),
        no('Antes del −3, pegado al cero', 'El −3 está a tres pasos del cero. ¿El −4 está más cerca o más lejos?'),
      ], 'El signo dice el lado.'),
      3: q('Te dicen «ve a (3, 2)». ¿Qué haces primero desde el cruce de los ejes?', [
        no('Subir 3', 'El primer número del par va de lado, no de alto. ¿Cuál eje va de lado?'),
        si('Caminar 3 a la derecha'),
        no('Caminar 5, la suma', 'Los dos números no se suman: cada uno dice un camino distinto.'),
      ], 'El orden importa. Mira.'),
      4: { antes: [{ solo: 'cero', di: 'Sal del cruce de los ejes. El primer número es cuánto caminas de lado; el segundo, cuánto subes.' }] },
      6: q('Un parque está en (−5, 4). ¿En qué parte del mapa queda?', [
        no('Abajo a la izquierda', 'El 4 es positivo. ¿Positivo en la y es arriba o abajo?'),
        si('Arriba a la izquierda'),
        no('Arriba a la derecha', 'La x es −5. ¿Hacia qué lado van los negativos en el eje x?'),
      ], 'Desde el origen.'),
      7: { pistas: ['Cuenta primero las cuadras de lado desde el origen; después las de alto.'] },
      8: q('Una ficha en (−2, 4) va 5 a la derecha y baja 3. ¿Qué cambia al ir a la derecha?', [
        no('La y', 'Ir a la derecha no te sube ni te baja. ¿Qué eje va de lado?'),
        si('Solo la x'),
        no('Las dos', 'Moverse de lado no cambia la altura. Piensa en caminar por una calle plana.'),
      ], 'Mira cada movimiento.'),
      10: {
        antes: [{ elige: 'Un triángulo con punta A en (1, 3) se desliza 4 a la izquierda y 5 hacia abajo. ¿Desde dónde cuentas los pasos?', opciones: [
          no('Desde el origen', 'Si contaras desde el origen, la figura saltaría a otro lugar sin importar dónde estaba. ¿Quién es el que se mueve?'),
          si('Desde A'),
          no('Desde el eje x', 'El eje es solo una referencia. El triángulo se mueve desde donde está.'),
        ], bien: 'Mira la punta A.' }],
        despues: [{ vamos: 10, otra: 'Es como correr una mesa en la sala: cada pata se mueve lo mismo desde donde estaba. No la llevas primero a la puerta.' }],
      },
      11: { pistas: ['Empieza en A: a su x le sumas los pasos a la derecha; a su y, los de arriba.'] },
      12: q('Reflejas (3, 2) en el eje y, como en un espejo parado. ¿Qué cambia?', [
        no('La y', 'Un espejo parado no te sube ni te baja. ¿Qué cambia en tu reflejo?'),
        si('El signo de la x'),
        no('Los dos signos', 'Eso sería dar media vuelta alrededor del origen. Aquí hay un solo espejo.'),
      ], 'Los signos dicen el cuadrante.'),
      14: {
        antes: [{ elige: 'La punta A está en (5, −3), debajo del eje x. Su reflejo en el eje x queda en…', opciones: [
          no('(−5, −3)', 'Ese es el reflejo en el eje parado. ¿Este espejo está acostado o parado?'),
          si('(5, 3)'),
          no('(−5, 3)', 'Cambiar los dos signos es reflejar en los dos ejes. Aquí hay uno solo.'),
        ], bien: 'Mira el espejo acostado.' }],
        despues: [{ vamos: 14, otra: 'Piensa en un lago quieto: un árbol en la orilla se refleja hacia abajo, justo debajo de sí mismo. No se corre de lado.' }],
      },
      15: { antes: [{ solo: 'cero', di: 'Cuenta cuántos cuadros hay entre A y la línea resaltada. El reflejo queda igual de lejos, al otro lado y justo al frente.' }] },
      16: q('En un rectángulo con esquinas seguidas A, B y C, ¿qué x tiene la esquina que falta, D?', [
        no('La de B', 'D está enfrente de B, no en su misma línea. ¿Cuál vecina comparte línea parada con D?'),
        si('La de C'),
        no('La suma de las x de A y C', 'Las esquinas no se suman: se copian lados. Mira qué esquina queda en la misma línea parada que D.'),
      ], 'Los lados opuestos se caminan igual.'),
      18: q('A en (4, −3), B en (4, 2) y C en (−1, 2). ¿Dónde queda D?', [
        no('(−1, 2)', 'Ese es C. D está al bajar desde C lo mismo que de B a A.'),
        si('(−1, −3)'),
        no('(4, −1)', 'Ahí se mezclaron las coordenadas. D tiene la x de una vecina y la y de la otra.'),
      ], 'Se copia un lado.'),
      19: { pistas: ['Repite desde C el camino que va de B a A.'] },
      20: q('Dos puntos a la misma altura tienen x = −3 y x = 4. ¿Qué tan lejos están?', [
        no('1', 'Restar 4 − 3 olvida que uno está del otro lado del cero. ¿Cuántos pasos hay hasta el cero?'),
        si('7'),
        no('−7', 'Una distancia nunca es negativa. ¿Se puede caminar menos que cero?'),
      ], 'Dos tramos.'),
      22: {
        antes: [{ elige: 'Dos paradas en (−2, −4) y (−2, 2). ¿Cuántas cuadras hay entre ellas?', opciones: [
          no('2', 'Restar 4 − 2 sin signos olvida un tramo. ¿Dónde está el cero entre ellas?'),
          si('6'),
          no('0', 'Tienen la misma x, pero no la misma y. ¿Están en el mismo sitio?'),
        ], bien: 'Mira los dos tramos.' }],
        despues: [{ vamos: 22, otra: 'Es como un ascensor que va del sótano 4 al piso 2: subes 4 hasta la calle y 2 más. Son 6 pisos.' }],
      },
      23: { pistas: ['Cuenta de un punto al cero y del cero al otro.'] },
      24: q('Vas de (−2, −1) a (2, 3) por las calles. ¿Cuántas cuadras caminas?', [
        no('4', 'Ese es solo un tramo. ¿Caminas solo de lado o también de alto?'),
        si('8'),
        no('2', 'Restar sin signos se come los tramos del otro lado del cero. Cuenta cada uno.'),
      ], 'Y a mitad de camino, otra cuenta.'),
      25: { antes: [{ solo: 'cero', di: 'El punto medio promedia: suma las dos x y parte entre 2; luego haz lo mismo con las y.' }] },
      26: q('Un terreno va de x = −4 a x = 2 y de y = −1 a y = 4. ¿Cuánto mide el largo?', [
        no('2', 'Restar 4 − 2 olvida el signo. ¿Cuántos pasos hay de −4 a 2?'),
        si('6'),
        no('−2', 'Sumar −4 y 2 no mide nada. Una medida de lado no puede ser negativa.'),
      ], 'Y luego largo por ancho.'),
      27: { pistas: ['El largo cruza el cero: suma los dos tramos.'] },
      28: q('Te dan el punto (2, 5). ¿Cuál número va de lado?', [
        no('El 5', 'El orden del par es fijo: primero lo de lado. ¿Cuál está primero?'),
        si('El 2'),
        no('El que sea mayor', 'El tamaño no decide. Decide el lugar dentro del paréntesis.'),
      ], 'Hay cuatro errores.'),
      30: q('A = (−2, 3) se traslada 4 a la derecha y 5 hacia abajo. ¿Dónde queda?', [
        no('(2, 8)', 'Hacia abajo la y no crece. ¿Se suma o se resta?'),
        no('(−6, −2)', 'A la derecha no se resta. Revisa qué hace cada movimiento.'),
        si('(2, −2)'),
      ], 'Así lo pregunta el examen.'),
      31: { pistas: ['Tienen la misma y: resta las x con su signo.'] },
    },
    final: { elige: 'Para cerrar: un dron está en (−3, 2). Va 7 a la derecha y luego baja 6. ¿Qué tan lejos quedó, en línea recta parada, del eje x?', opciones: [
      no('8 cuadras', 'Sumar 2 y 6 no tiene en cuenta que bajó. ¿Dónde quedó su y?'),
      si('4 cuadras: está en (4, −4)'),
      no('A 0: quedó sobre el eje', 'Bajar 6 desde 2 pasa el cero. ¿Hasta dónde llega?'),
    ], bien: 'Par ordenado, signos y tramos: ya te mueves por el plano.' },
  };
})();
;
//#archivo js/tutor-icf-ma-proporcion-1.js
// Clase con tutor de icf-ma-proporcion-1 (razones, mezclas iguales, repartos proporcionales, escalas de mapas y área).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-proporcion-1'] = {
    saludo: 'Hoy vas a entender las razones: cuándo dos mezclas saben igual, cómo se reparte algo en partes y cómo se lee un mapa a escala. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
    pasos: {
      0: q('Hay 12 empanadas para 3 platos, y a cada plato le debe tocar lo mismo. ¿Cuántas van en cada plato?', [
        no('9', 'Eso es restar los platos a las empanadas. Repartir es dar de a una a cada plato hasta acabar.'),
        si('4'),
        no('36', 'Multiplicar haría que hubiera más empanadas que al principio. ¿Repartir aumenta o reparte lo que hay?'),
      ], 'Eso es dividir. Mira.'),
      2: q('Tienes 12 fichas azules y 18 doradas. Si armas grupos iguales lo más pequeños posible, ¿qué lleva cada grupo?', [
        no('1 azul y 1 dorada', 'Así las doradas no alcanzarían a repartirse igual que las azules: sobrarían. ¿Hay más doradas o azules?'),
        si('2 azules y 3 doradas'),
        no('6 azules y 9 doradas', 'Esos grupos sirven, pero todavía se pueden partir otra vez en partes iguales.'),
      ], 'Eso es simplificar. Mira cómo se para.'),
      4: q('Juan tiene 6 canicas y Leo 2. Si comparas dividiendo, ¿qué dices?', [
        no('Juan tiene 4 más', 'Esa es la comparación restando. Dividiendo se pregunta cuántas veces cabe una en otra.'),
        si('Juan tiene 3 veces las de Leo'),
        no('Leo tiene 3 veces las de Juan', 'Leo tiene menos. ¿Quién cabe en quién?'),
      ], 'Esa comparación es una razón.'),
      6: q('¿Cuánto es 4.2 multiplicado por 100?', [
        no('4.200', 'Poner dos ceros después del punto no cambia el valor: 4.200 sigue siendo 4.2. ¿Hacia dónde debe moverse el punto?'),
        si('420'),
        no('42', 'Eso es por 10: el punto se movió un solo lugar. ¿Cuántos ceros tiene 100?'),
      ], 'Cada cero mueve el punto un lugar.'),
      8: q('¿Cuántos centímetros tiene un kilómetro?', [
        no('1 000', 'Esos son los metros de un kilómetro. Y cada metro todavía tiene sus centímetros.'),
        no('100', 'Esos son los centímetros de un metro. Un kilómetro es mucho más largo.'),
        si('100 000'),
      ], 'Ese número lo vas a usar en los mapas.'),
      10: q('Un jugo lleva 2 de jugo por 3 de agua. Si le pones 3 de jugo y 4 de agua, ¿sabe igual?', [
        no('Sí: sumé uno a cada lado', 'Sumar lo mismo no mantiene cuántas veces cabe uno en otro. Prueba con 1 y 2 más 10: ¿11 y 12 se parecen a 1 y 2?'),
        si('No: la razón cambió'),
        no('Sí: hay más de los dos', 'Más cantidad no garantiza el mismo sabor. Lo que importa es la proporción entre ellos.'),
      ], 'La razón se conserva de otra forma. Mira.'),
      11: { antes: [{ solo: 'cero', di: 'El agua pasó de 2 a 8: ¿cuántas veces creció? El jugo tiene que crecer las mismas veces.' }] },
      12: q('El modelo es 6 de amarillo por 8 de azul. ¿Qué tarro da el mismo color?', [
        no('7 : 9', 'Ese es el modelo con 1 más en cada uno. Sumar no conserva la razón.'),
        si('15 : 20'),
        no('8 : 6', 'Son los mismos números, pero al revés: más amarillo que azul. ¿Sale el mismo color?'),
      ], 'Se simplifica y se compara.'),
      13: { pistas: ['Simplifica primero 10 : 4.', 'Simplifica cada opción y compárala, sin cambiar el orden.'] },
      14: {
        antes: [{ elige: 'Se reparten 56 en razón 3 : 5. ¿Entre cuántas partes iguales se divide el 56?', opciones: [
          no('Entre 3', 'El 3 son solo las partes de uno. Al otro también le tocan partes.'),
          no('Entre 5', 'El 5 son las partes del segundo. ¿Y las del primero?'),
          si('Entre 8'),
        ], bien: 'Con eso sale cuánto vale una parte.' }],
        despues: [{ vamos: 14, otra: 'Piensa en una sociedad: uno puso 3 tarros de pintura y otro 5. Al vender, la ganancia se parte en 8 porciones iguales y cada uno se lleva tantas como tarros puso.' }],
      },
      16: q('Masa: 7 de harina por 2 de azúcar, y se necesitan 45 tazas en total. ¿Cuánto vale una parte?', [
        no('45 entre 7', 'Así solo cuentas la harina. Las 45 tazas son harina y azúcar juntas.'),
        si('5 tazas'),
        no('45 entre 2', 'Así solo cuentas el azúcar. ¿Cuántas partes hay en un grupo completo?'),
      ], 'Mira cómo se arma todo.'),
      17: { antes: [{ solo: 'cero', di: 'Primero cuenta las partes de un grupo: agua más jugo. Después reparte los 55 entre esas partes.' }] },
      18: {
        antes: [{ elige: '90 minutos en razón 2 : 3 : 4. Los tramos miden 20, 30 y 40. ¿Dónde va el segundo corte?', opciones: [
          no('En 30', 'El 30 es el largo del segundo tramo, pero ese tramo empieza donde terminó el primero.'),
          si('En 50'),
          no('En 40', 'Ese es el largo del último tramo. El corte se mide desde el comienzo de la barra.'),
        ], bien: 'Los cortes se cuentan desde el comienzo.' }],
        despues: [{ vamos: 18, otra: 'Es como las paradas de un bus: si de la primera a la segunda hay 20 minutos y de ahí a la tercera 30, la tercera queda a 50 minutos de la salida.' }],
      },
      19: { pistas: ['Suma 2 + 3 + 5 y reparte 70 entre esas partes.', 'El primer corte son 2 partes; el segundo, 2 más 3.'] },
      20: q('Tres hermanas ahorran en razón 5 : 2 : 3 y Bea, la del 2, puso 14 mil. ¿Cuánto vale una parte?', [
        no('14 entre 10 mil', 'Dividir entre 10 sirve cuando conoces el total. Los 14 mil son solo lo de Bea.'),
        si('7 mil'),
        no('14 mil', 'Bea no tiene una parte: tiene dos. ¿Cuánto vale cada una?'),
      ], 'Con una parte salen todas.'),
      21: { pistas: ['¿Cuántas veces cabe el 2 de la receta en tus 10 tazas?', 'La leche crece las mismas veces que la harina.'] },
      22: q('Un mapa dice que 1 cm son 30 000 cm de verdad. ¿Cuántos metros son 4 cm del mapa?', [
        no('120 000 metros', 'Ese número está en centímetros, no en metros. ¿Cuántos centímetros tiene un metro?'),
        si('1 200 metros'),
        no('30 004 metros', 'Una escala no se suma: cada centímetro del mapa se convierte en 30 000.'),
      ], 'Del mapa a la realidad se multiplica.'),
      23: { antes: [{ solo: 'cero', di: 'La puerta mide 200 cm de verdad. En escala 1 : 50, el dibujo es 50 veces más pequeño.' }] },
      24: {
        antes: [{ elige: 'Escala 1 : 25 000 y dos pueblos a 8 cm en el mapa. ¿Cuántos kilómetros hay de verdad?', opciones: [
          no('200 km', 'Mira las unidades: 200 000 son centímetros. ¿Cuántos centímetros hay en un kilómetro?'),
          si('2 km'),
          no('20 km', 'Revisa cuántos ceros quitas al pasar de centímetros a kilómetros: son cinco.'),
        ], bien: 'Tres pasos: multiplicar, pasar a metros y pasar a kilómetros.' }],
        despues: [{ vamos: 24, otra: 'Piensa en una foto de tu casa en tamaño pequeño: todo se encoge igual. Para volver al tamaño real, multiplicas; y al final pasas a la unidad que te piden.' }],
      },
      26: q('Una pared pequeña se pinta con 1 tarro. Si la copias con el doble de ancho y el doble de alto, ¿cuántos tarros gastas?', [
        no('2', 'Si solo creciera el ancho, sí. Pero también creció el alto. ¿Cuántas paredes pequeñas caben ahora?'),
        si('4'),
        no('3', 'Dibuja la pared grande y llénala con copias de la pequeña. ¿Cuántas copias entran?'),
      ], 'La pintura cubre el área. Mira.'),
      27: { pistas: ['Prueba un número para el lado y multiplícalo por sí mismo.', 'Busca el número que por sí mismo da 16.'] },
      28: q('Azul y blanco en razón 2 : 3. ¿Qué parte de toda la pintura es azul?', [
        no('2 de 3', 'El 3 es solo el blanco. Toda la pintura es azul más blanco.'),
        si('2 de 5'),
        no('La mitad', 'Para ser la mitad tendría que haber tanto azul como blanco. ¿Hay?'),
      ], 'Parte a parte no es lo mismo que parte del total.'),
      29: { antes: [{ solo: 'cero', di: 'Imagina un grupo pequeño: 3 perros y 1 gato. ¿Cuántas mascotas hay en ese grupo?' }] },
      30: q('Rojo y blanco en razón 4 : 5 para 63 litros. ¿Qué va en el primer renglón?', [
        no('63 entre 4', 'Dividir entre un solo número olvida al blanco. ¿Cuántas partes hay en total?'),
        si('4 + 5 = 9 partes'),
        no('4 por 5', 'Multiplicar los números de la razón no cuenta partes. Las partes se juntan.'),
      ], 'Cada renglón usa el anterior.'),
      31: { pistas: ['Primer renglón: suma 5 y 3.', 'Segundo renglón: reparte 48 entre esa suma.'] },
      32: q('En escala 1 : 200, una pared mide 3 cm en el plano. ¿Cómo se halla su largo real?', [
        no('3 + 200', 'Sumar no respeta la escala: cada centímetro del plano vale 200 de verdad.'),
        si('3 · 200 cm'),
        no('200 ÷ 3', 'Dividir va de la realidad al plano. Aquí vas del plano a la realidad.'),
      ], 'Ese es uno de los cuatro errores.'),
      33: { pistas: ['Cuenta todas las partes: 4 más 5.', 'Reparte 45 entre esa suma y multiplica.'] },
      34: q('Escala 1 : 20 000 y dos parques a 6 cm. ¿Cuánto hay de verdad?', [
        no('12 km', 'Revisa el paso de centímetros a kilómetros: 120 000 cm, ¿cuántos kilómetros son?'),
        si('1.2 km'),
        no('20 006 cm', 'Una escala nunca se suma: es una razón.'),
      ], 'Mira cómo cae cada opción.'),
      35: { pistas: ['Multiplica 4.5 por la escala.', 'El resultado sale en centímetros: pásalo a metros.'] },
    },
    final: { elige: 'Para cerrar: una mezcla de cemento lleva arena y cemento en razón 3 : 1 y se necesitan 20 bultos. ¿Cuántos de cemento?', opciones: [
      no('Unos 6.7', 'Dividiste entre 3, que es solo la arena. ¿Cuántas partes tiene un grupo completo?'),
      no('20', 'Ese es el total de bultos. El cemento es solo una parte.'),
      si('5'),
    ], bien: 'Razones, partes iguales y escalas: ya sabes repartir y leer un mapa.' },
    nota: 'Las escalas reales de mapas tienen bordes y deformaciones por la curvatura de la Tierra. Aquí se tratan como planos.',
  };
})();
;
//#archivo js/tutor-icf-ma-proporcion-2.js
// Clase con tutor de icf-ma-proporcion-2 (porcentajes con piezas del 10 % y del 1 %, hallar el total, factores y cambios seguidos).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-proporcion-2'] = {
    saludo: 'Hoy vas a sacar porcentajes de cabeza, hallar un total a partir de una parte y entender por qué subir y bajar lo mismo no te deja donde empezaste. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Un cuadrado tiene 100 cuadritos y pintas 7. ¿Cómo se escribe esa parte como decimal?', [
        no('0.7', 'Siete décimas serían 70 cuadritos de 100. ¿Pintaste tantos?'),
        si('0.07'),
        no('7.0', 'Eso serían siete cuadrados enteros. Pintaste solo una parte pequeña de uno.'),
      ], 'Por ciento quiere decir de cada cien.'),
      1: { antes: [{ solo: 'cero', di: 'Pon el porcentaje sobre 100. Para el decimal, corre el punto dos lugares a la izquierda; para la fracción, simplifica.' }] },
      2: q('Sacar el 10 % de algo es lo mismo que…', [
        no('Restarle 10', 'Restar 10 da igual para 20 que para 1 000. ¿El 10 % de 1 000 es solo 10?'),
        si('Dividirlo entre 10'),
        no('Multiplicarlo por 10', 'Así saldría un número diez veces más grande. ¿Una parte puede ser mayor que el total?'),
      ], 'Con ese 10 % se arma todo lo demás.'),
      4: q('El 10 % de 60 es 6. ¿Cuánto es el 35 % de 60?', [
        no('35', 'El 35 es el porcentaje, no la cantidad. ¿Cuántas piezas de 6 necesitas?'),
        si('21'),
        no('18', 'Ese es el 30 %. Te falta un pedacito más.'),
      ], 'Mira cómo se junta.'),
      5: { antes: [{ solo: 'cero', di: 'Parte el 90 en diez pedazos iguales. El 70 % son siete de esos pedazos.' }] },
      6: q('Hay 40 plantas y el 65 % dio flor. ¿Hasta dónde llega la barra?', [
        no('Hasta 65', 'Solo hay 40 plantas en total. ¿Puede una parte ser más que el todo?'),
        no('Hasta 24', 'Ese es el 60 %. Falta un pedacito de 5 %.'),
        si('Hasta 26'),
      ], 'Revisa siempre: 65 % pasa de la mitad.'),
      7: { pistas: ['El 10 % de 120 se saca corriendo el punto.', 'El 5 % es la mitad del 10 %.'] },
      8: {
        antes: [{ elige: 'Quieres el 24 % de 700. Una pieza del 10 % vale 70 y una del 1 % vale 7. ¿Qué piezas tomas?', opciones: [
          no('24 piezas del 10 %', 'Eso sería el 240 %. ¿Cuántos dieces tiene el 24?'),
          si('Dos del 10 % y cuatro del 1 %'),
          no('Una del 50 %', 'El 50 % es más de la mitad de lo que pides. Te pasarías.'),
        ], bien: 'Mira cómo se suman.' }],
        despues: [{ vamos: 8, otra: 'Es como pagar con billetes y monedas: billetes de 10 % para lo grueso y monedas de 1 % para completar. 24 son dos billetes y cuatro monedas.' }],
      },
      10: q('En un club de 60 personas, 21 nadan. ¿Qué porcentaje es?', [
        no('21 %', 'Eso sería si el club tuviera 100 personas. Tiene 60: ¿cuánto vale cada 10 %?'),
        si('35 %'),
        no('Alrededor del 40 %', 'El 40 % de 60 serían 24 personas. ¿Nadan 24?'),
      ], 'Al revés: de la parte al porcentaje.'),
      11: { pistas: ['Cada 10 % de 120 son 12 pasajeros.', 'Cuenta cuántos trozos de 12 caben en 66, y si sobra medio trozo.'] },
      12: q('¿Cuántas veces cabe 0.5 en 3?', [
        no('1.5', 'Eso es la mitad de 3. Pero la pregunta es cuántos medios caben, no cuánto es la mitad.'),
        si('6'),
        no('2.5', 'Restar no cuenta cuántas veces cabe. Piensa: ¿cuántos medios tiene un entero?'),
      ], 'Hay un truco para quitar el punto.'),
      13: { pistas: ['Si hay una cifra tras el punto, multiplica los dos por 10.', 'Si hay dos cifras, multiplica los dos por 100.'] },
      14: {
        antes: [{ elige: '14 personas son el 20 % de un grupo. ¿Cuántas son en total?', opciones: [
          no('2.8', 'Eso es sacarle el 20 % a 14: vas al revés. ¿El total es más grande o más pequeño que la parte?'),
          no('34', 'Sumar 20 mezcla un porcentaje con personas. ¿Cuántas veces cabe el 20 % en el 100 %?'),
          si('70'),
        ], bien: 'Del pedazo se sale al todo.' }],
        despues: [{ vamos: 14, otra: 'Si un trozo de pizza que es la quinta parte trae 14 aceitunas, la pizza entera trae cinco trozos así. Del trozo se llega a la pizza.' }],
      },
      15: { antes: [{ solo: 'cero', di: 'Si 9 son el 30 %, primero averigua cuánto es el 10 %: el 30 % son tres de esos.' }] },
      16: q('42 sillas son el 35 % de un teatro. ¿Cuántas sillas hay?', [
        no('Unas 15', 'Eso es sacarle el 35 % a 42. Pero 42 es la parte: el total debe ser mayor.'),
        si('120'),
        no('77', 'Sumar 35 mezcla porcentaje con sillas. Parte el 35 % en trozos de 5 %.'),
      ], 'Mira cómo se hace con trozos de 5 %.'),
      17: { pistas: ['El 45 % son nueve trozos de 5 %.', 'Si nueve trozos son 18, ¿cuánto vale uno? El total son veinte trozos.'] },
      18: q('Un precio sube 30 %. ¿Por qué número se multiplica para tener el nuevo?', [
        no('0.30', 'Multiplicar por 0.30 da solo el aumento, no el precio nuevo. ¿Dónde quedó el precio de antes?'),
        si('1.30'),
        no('0.70', 'Ese factor deja el 70 %: el precio baja. ¿Este precio sube o baja?'),
      ], 'Un solo factor hace todo el cambio.'),
      19: { pistas: ['Si baja 20 %, ¿qué porcentaje del precio sigues pagando?', 'Escribe ese porcentaje como decimal: ese es el factor.'] },
      20: {
        antes: [{ elige: 'Una chaqueta de 60 mil sube 15 %. ¿Cuánto cuesta ahora?', opciones: [
          no('9 mil', 'Ese es el aumento, el pedazo que se suma. ¿Y el precio de antes?'),
          no('75 mil', 'Sumaste 15 mil, como si el porcentaje fueran pesos. ¿Cuánto es el 15 % de 60?'),
          si('69 mil'),
        ], bien: 'Mira los dos caminos.' }],
        despues: [{ vamos: 20, otra: 'Piensa en una cuerda de 60 cm que estiras un 15 %: le aparecen 9 cm más. Mides la cuerda entera, no solo lo que creció.' }],
      },
      21: { pistas: ['El 25 % es la cuarta parte: divide entre 4.', 'Súmale ese pedazo al precio de antes.'] },
      22: {
        antes: [{ elige: 'Algo vale 100. Sube 20 % y después baja 20 %. ¿Cuánto vale al final?', opciones: [
          no('100: queda igual', 'El segundo 20 % no se saca de 100, sino del precio que ya subió. ¿Es lo mismo el 20 % de 100 que el de 120?'),
          si('96'),
          no('104', 'Al bajar se quita más de lo que se sumó, porque el 20 % ahora es de un número mayor.'),
        ], bien: 'Cada cambio es un factor.' }],
        despues: [{ vamos: 22, otra: 'Es como subir una escalera mecánica de 20 escalones y bajar por otra que corre un 20 % sobre donde llegaste: los tramos no miden lo mismo y no vuelves al mismo piso.' }],
      },
      23: { antes: [{ solo: 'cero', di: 'Si baja 25 %, sigues pagando el 75 %. Multiplica 80 por ese decimal.' }] },
      24: q('De 200 personas, el 50 % usa transporte público y, de esas, el 30 % va en metro. ¿Qué parte del total va en metro?', [
        no('80 %', 'Sumar mezcla dos totales distintos: el 30 % es solo de los que usan transporte.'),
        no('30 %', 'El 30 % es de la mitad, no de todos. ¿Es lo mismo?'),
        si('15 %'),
      ], 'Los porcentajes de porcentajes se multiplican.'),
      25: { pistas: ['Primero el 25 % de 400.', 'Después el 40 % de ese grupo, no de los 400.'] },
      26: q('Un ventilador de 600 mil tiene 10 % de descuento y luego 5 % de envío. ¿Sobre qué precio se calcula el envío?', [
        no('Sobre 600 mil', 'El envío se suma después del descuento. ¿Qué precio había en ese momento?'),
        si('Sobre el precio ya rebajado'),
        no('Da igual', 'El 5 % de 600 no es lo mismo que el 5 % de 540. Hay que saber cuál es.'),
      ], 'Cada paso usa el anterior.'),
      27: { pistas: ['Si sube 15 %, pagas el 115 %.', 'Ese porcentaje como decimal es el factor.'] },
      28: q('Un precio de 100 sube 50 % y luego baja 50 %. ¿Dónde queda?', [
        no('En 100', 'El segundo 50 % se saca de 150. ¿Cuánto es la mitad de 150?'),
        no('En 150', 'Después de subir, también bajó. No te quedes en el primer paso.'),
        si('En 75'),
      ], 'Ese es uno de los cuatro errores. Mira los demás.'),
      29: { pistas: ['Primero cuenta cuántos juegan fútbol.', 'El 30 % se saca de los que juegan, no del colegio entero.'] },
      30: {
        antes: [{ elige: 'Rebajan 30 % y luego 20 % sobre lo rebajado. ¿Cuánto rebajaron en total?', opciones: [
          no('50 %', 'Sumar trata los dos porcentajes como si fueran del mismo precio. ¿El 20 % es de 100 o de 70?'),
          si('44 %'),
          no('10 %', 'Restar los porcentajes no sale de ninguna cuenta. Prueba con un precio de 100.'),
        ], bien: 'Mira cómo caen las opciones.' }],
        despues: [{ vamos: 30, otra: 'Truco del examen: si te dan porcentajes seguidos, inventa un precio de 100 y aplica uno tras otro. El número final te dice todo.' }],
      },
      31: { pistas: ['Empieza con un salario de 100.', 'Aplica el 10 % al salario que ya subió, no al de 100.'] },
    },
    final: { elige: 'Para cerrar: una tienda sube todo 25 % y anuncia «25 % de descuento». ¿Qué pagas comparado con el precio original?', opciones: [
      no('Lo mismo', 'El descuento se saca del precio subido, que es más grande. ¿Se quita lo mismo que se sumó?'),
      si('Menos que el original'),
      no('Más que el original', 'Prueba con 100: sube a 125 y luego quita la cuarta parte de 125. ¿Queda por encima de 100?'),
    ], bien: 'Piezas del 10 %, el total desde la parte y factores en cadena: ya no te engaña ningún descuento.' },
    nota: 'Los precios de la lección son redondos para que las cuentas salgan de cabeza. Con precios reales, la idea es la misma con calculadora.',
  };
})();
;
//#archivo js/tutor-icf-ma-proporcion-3.js
// Clase con tutor de icf-ma-proporcion-3 (valor unitario, proporción directa e inversa, trabajo fijo y regla de tres).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-proporcion-3'] = {
    saludo: 'Hoy vas a resolver regla de tres sin memorizar fórmulas: preguntando cuánto vale uno y si una cantidad sube o baja cuando la otra crece. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Una empanada cuesta 2 000 pesos. ¿Cuánto pagas por 3?', [
        no('2 003 pesos', 'Sumar 3 no paga tres empanadas. Cada empanada cobra sus propios 2 000.'),
        si('6 000 pesos'),
        no('5 000 pesos', 'Eso es sumar 3 000 al precio de una. Cuenta: una, dos, tres empanadas de 2 000.'),
      ], 'Al cambiar una cantidad, cambia la otra.'),
      2: q('5 panes cuestan 2 000. Para saber cuánto cuestan 8, ¿qué conviene hallar primero?', [
        no('Cuánto valen 3 panes más', 'Puedes, pero ¿cómo sabrías cuánto valen 3 sin saber cuánto vale cada uno?'),
        si('Cuánto vale un solo pan'),
        no('Cuántos panes hay en 8 000', 'Ese es otro problema. Aquí ya sabes los panes que quieres.'),
      ], 'Ese valor tiene nombre.'),
      3: { antes: [{ solo: 'cero', di: 'Divide 21 000 entre los 6 cuadernos para saber lo que vale uno. Después multiplica por los que quieres.' }] },
      4: q('4 kilos de mango cuestan 14 mil. ¿Cuánto vale un kilo?', [
        no('3 mil', '3 kilos por 4 dan 12, no 14. ¿Qué haces con los 2 que sobran?'),
        si('3.5 mil'),
        no('10 mil', 'Restar 4 no reparte el precio. Divide entre los 4 kilos.'),
      ], 'El unitario puede tener punto.'),
      5: { pistas: ['Divide 10 000 entre 4.', 'Multiplica ese valor por 6.'] },
      6: q('2 kilos cuestan 6 mil. Si llevas el doble de kilos, ¿qué pasa con el precio?', [
        no('Sube 2 mil', 'Subir de 2 a 4 kilos no es sumar un kilo: son dos kilos más. ¿Cuánto vale cada kilo?'),
        si('También se duplica'),
        no('Se queda igual', 'Más mango no sale gratis. Cada kilo cuesta lo mismo.'),
      ], 'Eso es una proporción directa.'),
      8: q('¿Cuántas veces cabe 1.5 en 3?', [
        no('1.5', 'Eso es restar. La pregunta es cuántos trozos de 1.5 caben en 3.'),
        si('2'),
        no('4.5', 'Sumar no cuenta cuántas veces cabe. Prueba poniendo 1.5 más 1.5.'),
      ], 'Y hay un truco para quitar el punto.'),
      9: { pistas: ['Multiplica los dos números por 10.', 'Luego divide como siempre.'] },
      10: {
        antes: [{ elige: '4 copias valen 6 mil. ¿Cuántas copias pagas con 18 mil?', opciones: [
          no('16', 'Sumar 12 a las copias no sigue el precio. ¿Cuántas veces cabe 6 en 18?'),
          no('27', 'Multiplicaste por el precio de una: así sale pesos, no copias. Ve al revés.'),
          si('12'),
        ], bien: 'Mira cómo se llena la tabla.' }],
        despues: [{ vamos: 10, otra: 'Piensa en una tienda que cobra igual cada copia: el doble de plata compra el doble de copias, el triple compra el triple. La tabla solo repite eso.' }],
      },
      11: { pistas: ['Halla lo que vale un jugo.', 'Divide 21 mil entre ese valor.'] },
      12: q('4 obreros tardan 6 días. Si son 8 obreros, ¿cuántos días tardan?', [
        no('12 días', 'Más gente para el mismo trabajo, ¿tarda más o menos?'),
        si('3 días'),
        no('10 días', 'Sumar 4 no tiene sentido aquí. El trabajo total se reparte entre más personas.'),
      ], 'Eso es una proporción inversa.'),
      13: { antes: [{ solo: 'cero', di: 'Calcula el trabajo total: obreros por días. Ese número no cambia aunque cambie la gente.' }] },
      14: {
        antes: [{ elige: '9 bombas llenan una piscina en 4 horas. Con 12 bombas, ¿cuántas horas?', opciones: [
          no('Unas 5.3 horas', 'Eso trata la relación como directa. Con más bombas, ¿la piscina se llena antes o después?'),
          si('3 horas'),
          no('1 hora', 'Restar 3 bombas a las horas mezcla cantidades distintas. Busca el trabajo total.'),
        ], bien: 'El trabajo total no cambia. Mira.' }],
        despues: [{ vamos: 14, otra: 'Piensa en una torta de 36 porciones: si la reparten entre 9 personas, cada una come 4; si llegan 12, cada una come menos. La torta es la misma.' }],
      },
      15: { pistas: ['Multiplica 7 por 8: ese es el trabajo del muro.', 'Reparte ese trabajo entre 4 obreros.'] },
      16: q('2 máquinas en 3 horas hacen 60 piezas. ¿Cuántas piezas hace una máquina en una hora?', [
        no('30', 'Dividiste solo entre las máquinas. También trabajaron 3 horas.'),
        no('20', 'Dividiste solo entre las horas. También eran 2 máquinas.'),
        si('10'),
      ], 'Desde ahí se arma cualquier pregunta.'),
      17: { pistas: ['Con 3 máquinas, ¿cuántas piezas salen en una hora?', 'Divide 120 entre esa cantidad.'] },
      18: {
        antes: [{ elige: '3 sastres cosen 36 camisas en 4 horas. ¿Cuántas camisas cose un sastre en una hora?', opciones: [
          no('12', 'Eso es lo que cosen los 3 sastres en una hora. ¿Y uno solo?'),
          si('3'),
          no('9', 'Eso es lo que cose uno en las 4 horas. ¿Y en una sola hora?'),
        ], bien: 'Con eso se calcula el equipo nuevo.' }],
        despues: [{ vamos: 18, otra: 'Es como una tabla de turnos: cada casilla es un sastre en una hora. Cuenta casillas, mira cuánto sale por casilla y luego busca cuántas casillas necesitas.' }],
      },
      19: { antes: [{ solo: 'cero', di: 'Cinco máquinas de 4 piezas por hora: primero mira cuántas piezas salen en una hora entre todas.' }] },
      20: q('Si al doble de velocidad se tarda la mitad del tiempo, ¿qué tipo de proporción es?', [
        no('Directa', 'En la directa, si una se duplica la otra también. ¿El tiempo se duplicó?'),
        si('Inversa'),
        no('No es proporcional', 'Sí lo es: el doble da exactamente la mitad. Eso tiene nombre.'),
      ], 'La prueba del doble decide el tipo.'),
      21: { pistas: ['Duplica la primera cantidad de cada situación.', 'Busca la que, al duplicar, deja la otra en la mitad.'] },
      22: q('A los 10 años alguien mide 1.40 m. ¿Medirá 2.80 m a los 20?', [
        no('Sí: es directa', 'Si fuera así, los adultos medirían cerca de 3 metros. ¿Cuadra con la gente que conoces?'),
        no('No: medirá 0.70 m, es inversa', 'Nadie se encoge al crecer. Inversa tampoco es.'),
        si('No: edad y estatura no son proporcionales'),
      ], 'La prueba del doble sirve para saberlo.'),
      23: { pistas: ['Duplica la primera cantidad de cada pareja.', 'Si la otra queda a la mitad, es inversa.'] },
      24: q('Una impresora de 20 hojas por minuto tarda 15 minutos. ¿Cuánto tarda una de 30 hojas por minuto?', [
        no('22.5 minutos', 'Trataste la relación como directa. Una impresora más rápida, ¿tarda más?'),
        si('10 minutos'),
        no('25 minutos', 'Sumar 10 al tiempo no tiene sentido: imprimir más rápido no alarga el trabajo.'),
      ], 'El producto no cambia.'),
      25: { pistas: ['En 10 minutos deben entrar 180 litros.', '¿Cuántos litros por minuto hacen falta?'] },
      26: q('Un trabajo son 48 días de una persona. Con 6 personas, ¿cuántos días?', [
        no('288 días', 'Multiplicar haría que más gente tardara más. ¿Tiene sentido?'),
        si('8 días'),
        no('42 días', 'Restar no reparte el trabajo. Piensa en repartir 48 entre 6.'),
      ], 'Ese es uno de los cuatro errores.'),
      27: { pistas: ['Pregúntate primero: más litros por minuto, ¿más o menos tiempo?', 'Divide 240 entre los minutos que te piden.'] },
      28: {
        antes: [{ elige: '2 grifos llenan un tanque en 9 horas. ¿Cuántas horas tardan 3 grifos?', opciones: [
          no('13.5 horas', 'Esa es la cuenta de una directa. Con más grifos, ¿el tanque se llena antes?'),
          si('6 horas'),
          no('10 horas', 'Sumar un grifo no suma una hora. El trabajo total se reparte.'),
        ], bien: 'Mira cómo se escribe con x.' }],
        despues: [{ vamos: 28, otra: 'Antes de multiplicar en cruz, pregúntate si la x debe salir mayor o menor. Si tu cuenta da lo contrario, volteaste la fracción equivocada.' }],
      },
      29: { pistas: ['Halla lo que vale un jugo.', 'Multiplica ese valor por 8.'] },
      30: q('4 pintores tardan 6 horas. Sofía dice que 8 pintores tardan 12. ¿Dónde está el error?', [
        no('En la división final', 'De 4x = 48 sí sale 12: la cuenta del final está bien hecha. El problema viene de antes.'),
        si('En decir que es directa'),
        no('En no usar decimales', 'Aquí no hacen falta decimales. Pregúntate si más pintores tardan más.'),
      ], 'Mira cómo se revisa cada paso.'),
      31: { pistas: ['Leo dijo que con más velocidad hay menos tiempo.', 'Mira el paso 3: ¿el tiempo bajó o subió?'] },
    },
    final: { elige: 'Para cerrar: 5 amigos alquilan una finca y cada uno paga 80 mil. Si van 8, ¿cuánto paga cada uno?', opciones: [
      no('128 mil', 'Con más amigos para el mismo alquiler, ¿cada uno paga más o menos?'),
      si('50 mil'),
      no('77 mil', 'Restar 3 mil por cada amigo nuevo no sale del problema. Busca el valor total del alquiler.'),
    ], bien: 'Lo que vale uno, la prueba del doble y el total fijo: ya resuelves cualquier regla de tres.' },
    nota: 'Se supone que todos trabajan al mismo ritmo y que nada se estorba. En la vida real, muchos obreros en un muro pequeño se estorban.',
  };
})();
;
//#archivo js/tutor-icf-ma-proporcion-4.js
// Clase con tutor de icf-ma-proporcion-4 (tasas, velocidad, tiempo con minutos, encuentros, persecuciones, llaves juntas y monedas).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-proporcion-4'] = {
    saludo: 'Hoy vas a entender las tasas: kilómetros por hora, pesos por kilo, litros por minuto. Con ellas sabrás cuándo se encuentran dos buses o cuánto tardan dos llaves juntas. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('Una moto avanza 50 km en una hora y sigue igual. ¿Cuánto lleva en 3 horas?', [
        no('53 km', 'Sumar 3 no cuenta las horas: cada hora agrega sus propios 50 km.'),
        si('150 km'),
        no('Unos 17 km', 'Dividir haría que más tiempo diera menos camino. ¿Tiene sentido?'),
      ], 'Esa rapidez tiene nombre y unidad.'),
      2: q('Una llave echa 60 litros en 5 minutos. ¿Cuántos litros echa por minuto?', [
        no('300', 'Multiplicar daría más litros que los que echó en total. ¿Un minuto echa más que cinco?'),
        si('12'),
        no('55', 'Restar mezcla litros con minutos. Reparte los litros entre los minutos.'),
      ], 'Eso es una tasa.'),
      4: q('¿Cuántas horas son 45 minutos?', [
        no('0.45', 'Una hora no tiene 100 minutos sino 60. ¿Qué parte de 60 son 45?'),
        si('0.75'),
        no('0.5', 'Media hora son 30 minutos. 45 es más que eso.'),
      ], 'Minutos a horas: siempre entre 60.'),
      5: { antes: [{ solo: 'cero', di: 'Piensa en el reloj: 0.25 es un cuarto de vuelta del minutero, 0.5 media vuelta y 0.75 tres cuartos.' }] },
      6: q('500 gramos de café cuestan 10 000 y 250 gramos cuestan 6 000. ¿Cuál sale más barato por gramo?', [
        no('El de 250, porque cuesta menos', 'Cuesta menos plata, pero también trae menos café. Compara lo que vale un gramo de cada uno.'),
        si('El de 500'),
        no('Salen igual', 'Si salieran igual, el paquete grande costaría el doble del pequeño. ¿Es así?'),
      ], 'Se compara lo que vale una unidad.'),
      7: { pistas: ['Halla cuántos pesos vale un dólar.', 'Divide 100 000 entre ese valor.'] },
      8: q('¿Cuánto es 140 ÷ 80?', [
        no('1.6', 'Sobran 60 después de una vez. ¿Qué parte de 80 son esos 60?'),
        si('1.75'),
        no('60', 'El 60 es lo que sobra, no el resultado de la división.'),
      ], 'Lo que sobra se escribe como parte con punto.'),
      9: { pistas: ['Cuenta cuántas veces cabe completo.', 'Lo que sobra, ¿es la mitad, un cuarto o tres cuartos del divisor?'] },
      10: {
        antes: [{ elige: 'Un carro a 60 km/h viaja media hora. ¿Cuántos kilómetros avanza?', opciones: [
          no('18 km', 'Eso es usar 0.30 como media hora. Media hora es la mitad de una hora: ¿cómo se escribe?'),
          si('30 km'),
          no('120 km', 'Eso sería en dos horas. ¿Media hora es más o menos que una hora?'),
        ], bien: 'Distancia es velocidad por tiempo.' }],
        despues: [{ vamos: 10, otra: 'Si caminas por un pasillo de baldosas y pisas 60 cada hora, en media hora pisas la mitad. El tiempo siempre en horas, como pide km/h.' }],
      },
      11: { pistas: ['Tiempo es distancia entre velocidad.', 'El 60 cabe dos veces en 150 y sobra la mitad de 60.'] },
      12: q('Una persona camina 14 km a 4 km/h. ¿Qué operación da el tiempo?', [
        no('14 · 4', 'Eso daría 56, que serían kilómetros, no horas. ¿Se multiplica o se divide?'),
        si('14 ÷ 4'),
        no('4 ÷ 14', 'Dividir al revés da menos de una hora para 14 km a pie. ¿Tiene sentido?'),
      ], 'Con dos datos sale el tercero.'),
      13: { antes: [{ solo: 'cero', di: 'Si falta la distancia, multiplica. Si falta el tiempo o la velocidad, divide la distancia entre el otro.' }] },
      14: {
        antes: [{ elige: 'Vas 180 km a 90 km/h y otros 180 km a 45 km/h. ¿Cuál es tu velocidad media?', opciones: [
          no('67.5 km/h', 'Ese es el punto medio entre 90 y 45. Pero en el tramo lento pasaste mucho más tiempo.'),
          si('60 km/h'),
          no('135 km/h', 'Sumar velocidades da más que el tramo más rápido. ¿Puedes ir en promedio más rápido que tu máximo?'),
        ], bien: 'Toda la distancia entre todo el tiempo.' }],
        despues: [{ vamos: 14, otra: 'Piensa en un día con 2 horas de clase alegre y 4 de clase aburrida: el día se siente más aburrido que alegre, porque pesa lo que dura más.' }],
      },
      15: { pistas: ['Calcula cuántas horas dura cada tramo.', 'Divide la distancia total entre el tiempo total.'] },
      16: q('Dos carros salen uno hacia el otro a 50 y 30 km/h. ¿Cuánto se acercan cada hora?', [
        no('20 km', 'Restar sirve cuando uno persigue al otro. Aquí los dos se mueven para juntarse.'),
        si('80 km'),
        no('50 km', 'Ese es solo el primero. El otro también avanza hacia él.'),
      ], 'De frente o detrás cambia la cuenta.'),
      17: { pistas: ['Uno persigue al otro: ¿cuántos km descuenta cada hora?', 'Divide la ventaja entre esa diferencia.'] },
      18: q('Dos buses salen de las puntas de una vía de 270 km, a 50 y 40 km/h. ¿Cuándo se encuentran?', [
        no('A las 27 horas', 'Restaste las velocidades. Van de frente: cada hora se acercan lo que avanzan los dos.'),
        si('A las 3 horas'),
        no('A las 5.4 horas', 'Solo usaste la velocidad de uno. El otro también está acortando la vía.'),
      ], 'Mira cómo se acortan.'),
      19: { antes: [{ solo: 'cero', di: 'Van de frente: suma las dos velocidades. Eso es lo que se acercan cada hora.' }] },
      20: {
        antes: [{ elige: 'Un camión con 50 km de ventaja va a 50 km/h y un carro lo sigue a 70. ¿En cuánto lo alcanza?', opciones: [
          no('En 1 hora: 70 es más que 50', 'Ir más rápido no basta: primero hay que comerse la ventaja. ¿Cuánto descuenta cada hora?'),
          no('En unos 0.4 horas', 'Sumaste las velocidades, pero van en la misma dirección. ¿Se acercan tanto?'),
          si('En 2.5 horas'),
        ], bien: 'Detrás, las velocidades se restan.' }],
        despues: [{ vamos: 20, otra: 'En una escalera eléctrica que sube, si caminas hacia arriba vas más rápido que alguien quieto: lo que te acercas cada segundo es la diferencia de los dos ritmos.' }],
      },
      21: { pistas: ['Resta las velocidades.', 'Divide la ventaja entre esa resta.'] },
      22: q('En una gráfica distancia-tiempo, ¿qué significa que dos rectas se crucen?', [
        no('Que van a la misma velocidad', 'Con la misma velocidad las rectas serían paralelas. ¿Las paralelas se cruzan?'),
        si('Que están en el mismo kilómetro a la misma hora'),
        no('Que uno se detuvo', 'Detenerse se ve como una recta acostada. Cruzarse es otra cosa.'),
      ], 'Mira cómo se dibuja la persecución.'),
      23: { pistas: ['Halla dónde va el camión a las 2 horas.', 'El carro sale del cero: divide esa distancia entre 2.'] },
      24: q('Un camión a 50 km/h sale 3 horas antes que un carro. ¿Qué ventaja tiene cuando arranca el carro?', [
        no('3 km', 'Tres son horas, no kilómetros. ¿Cuánto avanza el camión en esas horas?'),
        si('150 km'),
        no('53 km', 'Sumar horas y velocidad mezcla unidades. Cada hora el camión avanza 50.'),
      ], 'Salir antes es tener ventaja.'),
      25: { pistas: ['La ventaja ya te la dan: 30 km.', 'Divide esa ventaja entre la diferencia de velocidades.'] },
      26: {
        antes: [{ elige: 'Una llave llena un tanque en 10 horas y otra en 15. Abiertas las dos, ¿cuánto tardan?', opciones: [
          no('25 horas', '¿Con dos llaves abiertas el tanque se llena más despacio? Piensa: ¿ayudan o estorban?'),
          no('12.5 horas', 'Ese es el punto medio. Pero juntas deben ser más rápidas que la más rápida sola.'),
          si('6 horas'),
        ], bien: 'Se suman las partes del tanque, no las horas.' }],
        despues: [{ vamos: 26, otra: 'Piensa en dos amigos pintando una pared: uno solo tarda 10 horas y el otro 15. Juntos, cada hora la pared avanza lo de los dos, así que terminan antes que cualquiera.' }],
      },
      27: { antes: [{ solo: 'cero', di: 'Parte el tanque en 6 cuadritos. En una hora la primera llena 2 y la segunda 1.' }] },
      28: q('Un tren va a 90 km/h. Para saber cuántos metros avanza por minuto, ¿qué cambias?', [
        no('Solo los kilómetros a metros', 'Así tendrías metros por hora. Te piden por minuto: falta la unidad de abajo.'),
        no('Solo las horas a minutos', 'Así tendrías kilómetros por minuto. Te piden metros: falta la de arriba.'),
        si('Las dos unidades'),
      ], 'Una tasa tiene dos unidades.'),
      29: { pistas: ['30 minutos, ¿qué parte de una hora son?', 'Con el tiempo en horas, divide los 6 km.'] },
      30: q('Un euro vale 4 500 pesos. ¿Cuántos pesos son 300 euros?', [
        no('15 pesos', 'Dividiste: así vas de pesos a euros. Aquí tienes euros y quieres pesos.'),
        si('1 350 000'),
        no('4 800', 'Sumar no convierte monedas. Cada euro vale sus 4 500 pesos.'),
      ], 'Todo a la misma moneda y luego se compara.'),
      31: { pistas: ['De pesos a dólares se divide.', 'Divide 57 000 entre 3 800.'] },
      32: q('Un trote dura 1 hora y 45 minutos. ¿Cuántas horas son?', [
        no('1.45', 'Pegar los minutos tras el punto trata la hora como si tuviera 100 minutos.'),
        si('1.75'),
        no('105', 'Esos son los minutos. La velocidad pide horas.'),
      ], 'Antes de dividir, todo en horas.'),
      33: { pistas: ['15 minutos son un cuarto de hora.', 'Divide 9 km entre las horas con punto.'] },
      34: q('Ida a 40 km/h y vuelta a 120 km/h por el mismo camino. ¿Cuál es el error típico para la velocidad media?', [
        no('Dividir distancia total entre tiempo total', 'Ese es justo el camino correcto. El error es otro atajo más tentador.'),
        si('Promediar 40 y 120'),
        no('Pasar los minutos a horas', 'Eso hay que hacerlo cuando hay minutos. El error que buscas es con las velocidades.'),
      ], 'Ese es uno de cuatro errores.'),
      35: { pistas: ['Calcula el tiempo de cada tramo.', 'Divide los 180 km entre el tiempo total.'] },
      36: q('Un bus sale a las 6:00 y va a 60 km/h. ¿Qué dato falta para saber cuánto tarda?', [
        no('La hora de salida de otro bus', 'Otro bus no cambia este viaje. ¿Qué entra en la cuenta del tiempo?'),
        si('La distancia de A a B'),
        no('Ninguno: basta la velocidad', 'Con solo la velocidad, ¿qué divides entre 60?'),
      ], 'Escribe la cuenta y mira qué número te falta.'),
      37: { pistas: ['Piensa en la cuenta que convierte pesos en dólares.', '¿Qué número va en esa cuenta además de los 500 000?'] },
    },
    final: { elige: 'Para cerrar: dos amigas salen al tiempo de dos pueblos a 12 km uno del otro, caminando una hacia la otra a 4 y 2 km/h. ¿Cuándo se encuentran?', opciones: [
      no('A las 6 horas', 'Restaste las velocidades, pero van de frente. ¿Cuánto se acercan cada hora?'),
      no('A las 3 horas', 'Usaste solo la de 4 km/h. La otra también camina.'),
      si('A las 2 horas'),
    ], bien: 'Tasas, tiempo en horas y velocidades que se suman o se restan: ya resuelves viajes y llaves.' },
    nota: 'Se supone velocidad constante en cada tramo. En la vida real se frena y se acelera: la velocidad media resume todo eso.',
  };
})();
;
//#archivo js/tutor-icf-sc-bases-1.js
// Clase con tutor de icf-sc-bases-1 (el tiempo en la historia: fechas, romanos, décadas, siglos, restas y épocas de Colombia).
// Antes de cada explicación va una predicción con cosas de la vida diaria (la edad, el barrio, los cumpleaños).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-bases-1'] = {
    saludo: 'Hoy vas a ubicar cualquier hecho en el tiempo: su siglo, cuánto pasó y en qué época de Colombia cae. Yo pregunto y tú adivinas antes de ver.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('¿Cuál de estas cosas es un **hecho** histórico?', [
        no('El año 1991', 'Un año es solo una marca en el calendario. ¿Qué pasó en ese año?'),
        si('Que se estrenó una Constitución'),
        no('Lo que crees que pasará mañana', 'Un hecho ya ocurrió. ¿Lo de mañana ya pasó?'),
      ], 'Hecho y fecha van juntos. Mira.'),
      2: q('La tienda abrió en 1912 y el colegio en 1968. ¿Cuál es más antiguo?', [
        no('El colegio, porque su número es más grande', 'Un número más grande quiere decir más tarde. ¿Quién llegó primero al pueblo?'),
        si('La tienda'),
        no('Son igual de antiguos', 'Entre los dos hay más de cincuenta años. ¿Abrieron el mismo año?'),
      ], 'El número del año lo delata.'),
      4: q('En números romanos, I vale 1 y V vale 5. ¿Cuánto vale **IV**?', [
        no('6', 'Eso pasaría si la I fuera detrás, como en VI. Fíjate de qué lado está la I.'),
        si('4'),
        no('15', 'No se ponen las cifras una al lado de la otra como en nuestros números. Las letras se suman o se restan.'),
      ], 'Veamos cómo se leen.'),
      6: q('¿Cuántos años tiene una **década**?', [
        no('Cien', 'Cien años es otra medida, más larga. Piensa en «decena».'),
        si('Diez'),
        no('Mil', 'Mil años es un milenio. La década se parece a la palabra «decena».'),
      ], 'Año, década y siglo: tres medidas.'),
      8: {
        antes: [{ elige: '¿En qué año **empieza** el siglo XIII?', opciones: [
          no('1200', 'Ese año cierra el siglo anterior. Recuerda: el primer siglo empezó en el año 1, no en el 0.'),
          si('1201'),
          no('1300', 'Ese es el último año del siglo XIII, no el primero.'),
        ], bien: 'Siglo y década no empiezan igual. Mira.' }],
        despues: [{ vamos: 8, otra: 'Piensa en contar cien monedas empezando en 1: la moneda cien cierra la bolsa y la 101 abre la siguiente. Los siglos se cuentan igual.' }],
      },
      10: {
        antes: [{ elige: 'En el año 250, ¿cuántos siglos completos ya pasaron?', opciones: [
          no('Tres', 'Para tres completos habría que llegar al año 300. ¿Ya llegó?'),
          si('Dos'),
          no('Dos y medio, así que vas en el II', 'Ojo: aquí te preguntan cuántos ya terminaron, no en cuál vas. ¿Cuántos tramos de cien caben enteros hasta el 250?'),
        ], bien: 'De ahí sale el truco de sumar uno.' }],
        despues: [{ vamos: 10, otra: 'Es como los pisos de un edificio de cien escalones cada uno: si ya subiste dos pisos completos, estás caminando en el tercero.' }],
      },
      11: { antes: [{ solo: 'cero', di: 'Recuerda la edad: con 15 años cumplidos vas en tu año 16. Con los siglos es igual: la primera cifra son los que ya pasaron.' }] },
      12: q('¿De qué siglo es 1492?', [
        no('Siglo XIV', 'Te quedaste con las dos primeras cifras. Con 14 siglos completos, ¿en cuál vas?'),
        si('Siglo XV'),
        no('Siglo XIX', 'Mira solo las dos primeras cifras del año. El 9 y el 2 no cuentan para el siglo.'),
      ], 'Así funciona el truco.'),
      14: q('Los años 1645 y 1688, ¿caen en el mismo siglo?', [
        no('No, porque son años distintos', 'Un siglo guarda cien años. ¿Caben dos años distintos en él?'),
        si('Sí, los dos son del XVII'),
        no('Sí, los dos son del XVI', 'Tapa las dos últimas cifras: quedan 16. Falta un paso.'),
      ], 'Hagamos el truco con calma.'),
      16: q('La radio llegó en 1940 y la televisión en 1975. ¿Cómo sabes cuántos años pasaron?', [
        no('Sumo 1940 más 1975', 'Sumar dos años da un número enorme. ¿Pasaron casi cuatro mil años?'),
        si('Resto 1975 menos 1940'),
        no('Resto 1940 menos 1975', 'Así sale un número negativo. ¿Cuál año debe ir primero en la resta?'),
      ], 'Mira la llave entre los dos años.'),
      18: q('Un puente es de 1876 y el tren llegó en 1913. Si saltas primero hasta 1900, ¿cuánto llevas?', [
        no('76 años', 'Esas son las dos últimas cifras de 1876. ¿Cuánto falta de 76 para llegar a 100?'),
        si('24 años'),
        no('13 años', 'Ese es el segundo salto, de 1900 a 1913. ¿Y el primero?'),
      ], 'Por saltos no te enredas.'),
      19: { pistas: ['Primero salta hasta el año terminado en 00 más cercano.', 'Luego suma lo que falta desde ese año redondo hasta el final.'] },
      20: q('En una línea de tiempo, ¿dónde va la fundación de Bogotá (1538) frente a la Constitución de 1991?', [
        no('A la derecha, porque es muy importante', 'La importancia no decide el lugar. ¿Qué decide el lado en una línea de tiempo?'),
        si('A la izquierda'),
        no('En el mismo punto', 'Hay más de cuatrocientos años entre las dos. Cada año tiene su lugar.'),
      ], 'Mira la línea.'),
      22: q('La escuela es «de la década de 1820» y la imprenta de 1847. ¿Cuál va primero?', [
        no('La imprenta: tiene año exacto', 'Tener año exacto no la hace más antigua. ¿En qué tramo de años cae la década de 1820?'),
        si('La escuela'),
        no('No se puede saber sin el año exacto', 'La década da un tramo: de 1820 a 1829. ¿Ese tramo está antes o después de 1847?'),
      ], 'Ordenemos varios hechos.'),
      23: { antes: [{ solo: 'cero', di: 'Escribe al lado de cada hecho su número de año. Si es una década, piensa en su primer año. Luego ordena del menor al mayor.' }] },
      24: {
        antes: [{ elige: '¿En qué orden van estas épocas de Colombia?', opciones: [
          no('Colonia, Conquista, Independencia, República', 'Para gobernar una tierra, España primero tuvo que tomarla. ¿Qué va antes?'),
          si('Conquista, Colonia, Independencia, República'),
          no('Independencia, Conquista, Colonia, República', 'Para independizarse de España, antes hubo que depender de ella. ¿Cuándo empezó esa dependencia?'),
        ], bien: 'Veamos cada época.' }],
        despues: [{ vamos: 24, otra: 'Piensa en una casa: alguien la toma a la fuerza, después vive en ella mandando, luego los de adentro pelean para echarlo y al final se administran solos.' }],
      },
      26: q('¿De qué siglo es el año 1700?', [
        no('Siglo XVIII', 'El truco de sumar uno falla aquí. ¿1700 abre un siglo o cierra uno?'),
        si('Siglo XVII'),
        no('Siglo XVI', 'Ese siglo terminó en 1600. Te fuiste uno de más hacia atrás.'),
      ], 'Ojo con los años que terminan en 00.'),
      27: { pistas: ['Un año terminado en 00 cierra su siglo: no le sumes uno.', 'El año siguiente, el terminado en 01, sí abre el siglo nuevo.'] },
      28: q('Alguien dice: «1900 fue el primer año del siglo XX». ¿Qué oración lo desmiente?', [
        no('«En 1900 se abrió una escuela»', 'Habla del mismo año, pero ¿dice algo de cuándo empieza el siglo?'),
        si('«1900 fue el último año del siglo XIX»'),
        no('«El siglo XX fue muy largo»', 'Todos los siglos duran cien años. ¿Esa frase choca con la apuesta?'),
      ], 'Desmentir es mostrar que no pueden ser ciertas las dos.'),
      30: q('Texto: «La biblioteca abrió en 1904 y el teatro en 1932». Frase: «la biblioteca es más antigua que el teatro». ¿Cómo lo sabes?', [
        no('El texto lo dice tal cual', 'Busca esa frase en el texto. ¿Aparece «más antigua»?'),
        si('Se deduce comparando los años'),
        no('No está: habría que inventarlo', 'Sí hay de dónde sacarlo. Compara 1904 con 1932.'),
      ], 'Escrito, deducido o sin dónde salir.'),
      32: q('Pregunta: «Todo esto pasó en el siglo XIX, EXCEPTO…». ¿Qué opción buscas?', [
        no('La que sí es del siglo XIX', 'Excepto quiere decir «menos». ¿Buscas las que cumplen o la que sobra?'),
        si('La única que no es del siglo XIX'),
        no('La más antigua de todas', 'La edad no importa aquí. Importa si cumple o no la condición.'),
      ], 'Mira cómo se cazan las intrusas.'),
      34: q('¿Cuál es el último año de la década de 1870?', [
        no('1880', 'Ese año abre la década siguiente. ¿Con qué cifra termina una década?'),
        si('1879'),
        no('1870', 'Ese es el primero. Cuenta diez años desde ahí.'),
      ], 'Cuatro errores que quitan puntos.'),
      36: q('Un hecho pasó entre 1810 y 1819. ¿En qué siglo fue?', [
        no('Siglo XVIII', 'Te quedaste con 18 sin sumar uno. Es el error más común.'),
        si('Siglo XIX'),
        no('Siglo XX', 'Ese empieza en 1901. Te fuiste un siglo hacia adelante.'),
      ], 'Así lo pregunta el examen.'),
      38: { antes: [{ solo: 'cero', di: 'Cumplir 50 años es ir hacia adelante desde el nacimiento: al año de nacer se le suman los años.' }] },
    },
    final: { elige: 'Para cerrar: un fuerte se construyó en 1600 y otro en 1650. ¿Qué es cierto?', opciones: [
      no('Los dos son del siglo XVII', '1600 termina en 00. ¿Abre un siglo o cierra el anterior?'),
      si('El primero es del XVI, el segundo del XVII y entre ellos pasaron 50 años'),
      no('Los dos son del XVI y pasaron 50 años', 'La resta está bien, pero revisa el siglo de 1650: 16 más uno.'),
    ], bien: 'Siglos, el truco del 00 y la resta: ya ubicas cualquier fecha.' },
    nota: 'Las fechas de las épocas son aproximadas: la Conquista, la Colonia y la Independencia no empezaron ni terminaron en un solo día.',
  };
})();
;
//#archivo js/tutor-icf-sc-bases-2.js
// Clase con tutor de icf-sc-bases-2 (leer mapas: título, rosa de los vientos, convenciones, escala; Colombia, vecinos y regiones).
// Antes de cada explicación va una predicción con cosas cotidianas (el salón visto desde el techo, un plano del pueblo, un viaje).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-bases-2'] = {
    saludo: 'Hoy vas a leer un mapa como quien lee una carta: qué muestra, hacia dónde queda cada cosa y qué tan lejos. Yo pregunto y tú apuestas antes de ver.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Una mosca en el techo de tu salón mira hacia abajo. ¿Cómo ve los pupitres?', [
        no('Como sillas de lado, con sus patas', 'Así los ves tú, sentado. Desde el techo, ¿alcanzas a ver las patas?'),
        si('Como cuadritos ordenados'),
        no('Desordenados, cada uno en otro sitio', 'Mirar desde arriba no mueve las cosas. ¿Cambia el orden de los pupitres?'),
      ], 'Esa mirada desde arriba es la base de un mapa.'),
      2: q('En un mapa, ¿qué ayuda te dice dónde queda el **norte**?', [
        no('El título', 'El título dice de qué trata el mapa. Busca la ayuda que tiene forma de estrella con letras.'),
        si('La rosa de los vientos'),
        no('La escala', 'La escala sirve para medir distancias. ¿Mide direcciones?'),
      ], 'Un mapa trae cuatro ayudas. Míralas.'),
      4: q('Quieres saber por qué carretera ir de un pueblo a otro. Te dan un mapa titulado «Ríos de Colombia». ¿Te sirve?', [
        no('Sí, todo mapa trae carreteras', 'Cada mapa escoge qué mostrar. ¿Qué te promete este título?'),
        si('No: ese mapa muestra ríos, no vías'),
        no('Sí, si tiene escala', 'La escala mide, pero no dibuja lo que el mapa no trae. ¿Qué dice el título?'),
      ], 'Por eso el título se lee primero.'),
      6: q('En un mapa con el norte arriba, ¿hacia qué lado queda el **oriente**?', [
        no('A la izquierda', 'Por la izquierda se oculta el Sol en estos mapas. ¿Y por dónde sale?'),
        si('A la derecha'),
        no('Abajo', 'Abajo es el opuesto del norte. El oriente queda de lado.'),
      ], 'Mira la rosa sobre Colombia.'),
      8: q('En el plano de un pueblo, la biblioteca está arriba y a la derecha de la plaza. ¿Dónde queda, mirando desde la plaza?', [
        no('Al noroccidente', 'Arriba es norte, bien. Pero revisa el lado: ¿la derecha es oriente u occidente?'),
        si('Al nororiente'),
        no('Al suroriente', 'La derecha está bien. Pero, ¿arriba es norte o sur?'),
      ], 'Probemos la rosa en el pueblo.'),
      9: { antes: [{ solo: 'cero', di: 'Separa la palabra en dos: «sur» te dice si es arriba o abajo y «occidente» si es derecha o izquierda. Junta las dos.' }], pistas: ['Primero decide: ¿arriba o abajo de la plaza?', 'Luego decide el lado: el occidente es por donde se oculta el Sol.'] },
      10: q('En un mapa ves una estrella junto a una ciudad. ¿Cómo sabes qué significa?', [
        no('Siempre significa algo bonito', 'Adivinar engaña. Cada mapa elige sus dibujitos. ¿Dónde los explica?'),
        si('Leyendo el cuadro de convenciones'),
        no('Por el título del mapa', 'El título dice el tema general, no qué es cada dibujito.'),
      ], 'Las convenciones son el idioma del mapa.'),
      12: {
        antes: [{ elige: 'Escala: 1 cm = 40 km. Entre dos ciudades mides 7 cm. ¿Qué distancia real hay?', opciones: [
          no('47 km', 'Sumar mezcla centímetros con kilómetros. ¿Cuántas veces se repite el 40?'),
          si('280 km'),
          no('Unos 6 km', 'Dividir haría las distancias más chiquitas que el mapa. ¿El país real es más pequeño que el papel?'),
        ], bien: 'Veamos la escala tramo a tramo.' }],
        despues: [{ vamos: 12, otra: 'Piensa en baldosas: si cada baldosa del piso mide 40 cm y caminas 7 baldosas, recorriste siete veces 40. La escala es igual, pero en kilómetros.' }],
      },
      14: q('Te preguntan «¿qué tan lejos queda el puerto?». ¿Qué ayuda del mapa usas?', [
        no('Las convenciones', 'Ellas te dicen qué es cada símbolo, no cuánto mide un camino.'),
        si('La escala'),
        no('La rosa de los vientos', 'La rosa te dice hacia dónde, no a cuánto.'),
      ], 'Cuatro ayudas, en orden.'),
      16: q('¿En cuáles mares tiene costa Colombia?', [
        no('Solo en el Caribe', 'Mira el occidente del país, donde está el Chocó. ¿Llega al mar?'),
        si('En el Caribe y en el Pacífico'),
        no('En el Atlántico y en el Índico', 'El océano Índico queda al otro lado del mundo. Busca los mares que tocan a Colombia.'),
      ], 'Mira a Colombia en Suramérica.'),
      18: {
        antes: [{ elige: '¿Con cuántos países limita Colombia por tierra?', opciones: [
          no('Tres', 'Cuenta otra vez por todos los lados: también hay vecinos en el noroccidente y en el suroriente.'),
          si('Cinco'),
          no('Siete', 'Algunos países de Suramérica quedan lejos y no tocan a Colombia. Cuenta solo los que comparten borde.'),
        ], bien: 'Vamos uno por uno.' }],
        despues: [{ vamos: 18, otra: 'Piensa en tu casa: los vecinos son los que tocan tu pared, no todos los del barrio. Colombia tiene dos mares a los lados y cinco paredes con otros países.' }],
      },
      20: q('La Amazonía y el departamento del Meta. ¿Son la misma clase de división?', [
        no('Sí, las dos son departamentos', 'Una se reconoce por la selva y el clima. ¿Tiene gobernador la selva?'),
        si('No: una es región natural y otro es división para gobernar'),
        no('Sí, las dos son regiones naturales', 'El Meta tiene gobernador y capital, Villavicencio. ¿Eso lo marca la naturaleza?'),
      ], 'Hay dos maneras de partir un país.'),
      22: q('¿Cuántas regiones naturales tiene Colombia?', [
        no('Cinco', 'Te falta una que no está en el continente: está en el mar Caribe.'),
        si('Seis'),
        no('Treinta y dos', 'Ese número es de los departamentos, la otra manera de dividir.'),
      ], 'Recorramos las regiones.'),
      23: { pistas: ['Brasil queda al suroriente de Colombia: mira los departamentos de esa esquina.', 'Busca los que tocan la frontera con Brasil, desde la selva hasta el río Amazonas.'] },
      24: q('Texto: «El pueblo queda junto al río y la gente viaja en lancha». Frase: «el río sirve para transportarse». ¿Cómo lo sabemos?', [
        no('Está escrito tal cual', 'Busca esa frase exacta en el texto. ¿Aparece?'),
        si('Se deduce de unir río y lanchas'),
        no('No está: hay que inventarlo', 'Sí hay de dónde sacarlo. Junta los dos datos del texto.'),
      ], 'Escrito, deducido o inventado.'),
      26: q('El texto dice: «En el Llano **casi siempre** hace calor». Frase: «En el Llano siempre hace calor». ¿Dicen lo mismo?', [
        no('Sí, es casi igual', 'Una palabra de diferencia puede cambiarlo todo. ¿«Casi» deja excepciones?'),
        si('No: borró el «casi» y exagera'),
        no('Sí, porque en el Llano hace calor', 'Que sea cierto en la vida no basta. Compara palabra por palabra con el texto.'),
      ], 'Ojo con esas palabritas.'),
      28: q('Leticia está abajo y a la derecha de Bogotá en el mapa. Mirando desde Bogotá, ¿dónde queda?', [
        no('Al suroccidente', 'Abajo es sur, bien. ¿Pero la derecha es occidente?'),
        si('Al suroriente'),
        no('Al sur, sin más', 'También se corrió hacia un lado. Combina las dos direcciones.'),
      ], 'Todo depende de desde dónde miras.'),
      30: q('Escala 1 cm = 50 km. Mides 3 cm. Alguien responde «53 km». ¿Qué error cometió?', [
        no('Ninguno, está bien', 'Haz la prueba: ¿3 tramos de 50 km dan solo 53?'),
        si('Sumó en vez de multiplicar'),
        no('Se equivocó de norte', 'El norte no tiene que ver con medir. Revisa la operación que hizo.'),
      ], 'Cuatro errores que quitan puntos.'),
      32: q('Escala 1 cm = 20 km. Dos pueblos están a 6 cm en el mapa. ¿Qué distancia real hay?', [
        no('26 km', 'Ese es el error más común: sumar. ¿Cuántas veces se repite el 20?'),
        si('120 km'),
        no('600 km', 'Usaste 100 en vez de 20. Revisa cuánto vale cada centímetro.'),
      ], 'Así lo pregunta el examen.'),
      34: { antes: [{ solo: 'cero', di: 'Con decimales es igual: 2.4 cm son dos centímetros y cuatro décimas. Multiplica por lo que vale cada centímetro.' }] },
    },
    final: { elige: 'Para cerrar: escala 1 cm = 10 km. Un pueblo está 5 cm arriba y a la izquierda de otro. ¿Dónde queda y a qué distancia?', opciones: [
      no('Al nororiente, a 15 km', 'Revisa dos cosas: el lado izquierdo y la operación con la escala.'),
      si('Al noroccidente, a 50 km'),
      no('Al suroccidente, a 50 km', 'La distancia está bien. ¿Arriba es sur?'),
    ], bien: 'Norte, lados y escala: ya lees un mapa completo.' },
    nota: 'La escala da la distancia en línea recta; por carretera suele ser más largo. El norte casi siempre va arriba, pero hay mapas que lo ponen de otra manera: por eso se mira la rosa.',
  };
})();
;
//#archivo js/tutor-icf-sc-bases-3.js
// Clase con tutor de icf-sc-bases-3 (convivir con reglas: normas morales, sociales y jurídicas, autoridad legítima y el Estado).
// Antes de cada explicación va una predicción con escenas del barrio, la casa y el colegio.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-bases-3'] = {
    saludo: 'Hoy vas a entender por qué existen las reglas, quién puede hacerlas cumplir y qué es el Estado. Yo pregunto primero; tú apuestas y luego miramos.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('Dos hermanos quieren usar el único computador al mismo tiempo. ¿Qué es eso?', [
        no('Algo raro que no debería pasar', 'Piensa en tu casa o tu salón: ¿nunca chocan dos que quieren lo mismo?'),
        si('Un conflicto normal, que se puede resolver'),
        no('Una pelea que solo se arregla a gritos', 'Gritar es una forma de reaccionar, no la única. ¿Podrían hablar y repartirse el tiempo?'),
      ], 'Así empieza todo. Mira.'),
      2: q('En el barrio todos quieren la cancha a la misma hora y hay peleas. ¿Qué ayuda más?', [
        no('Que gane el que llegue más fuerte', 'Así se repetiría la pelea cada día. ¿Qué evitaría discutirlo siempre?'),
        si('Acordar turnos y escribirlos en un cartel'),
        no('Cerrar la cancha', 'Así nadie pelea, pero nadie juega. ¿Hay una forma de compartirla?'),
      ], 'Para eso sirven las normas.'),
      4: q('Para elegir representante del curso, ¿qué va antes del conteo de votos?', [
        no('La posesión del ganador', 'La posesión es cuando el ganador asume. ¿Se puede saber quién ganó sin contar?'),
        si('La votación'),
        no('Nada: se cuenta primero', 'No se puede contar lo que aún no existe. ¿Qué hay que tener antes en la urna?'),
      ], 'Veamos el orden completo.'),
      6: q('Encuentras una billetera, nadie te ve, y algo por dentro te dice que la devuelvas. ¿Cómo se llama esa voz?', [
        no('Costumbre', 'La costumbre es lo que el grupo suele hacer y espera de ti. Aquí nadie te mira.'),
        si('Conciencia'),
        no('Sanción', 'La sanción es un castigo de afuera. Aquí nadie te castiga: es algo tuyo.'),
      ], 'Tres palabras clave.'),
      8: {
        antes: [{ elige: 'No saludar al llegar a una reunión. ¿Qué te pasa si lo haces?', opciones: [
          no('Te ponen una multa', 'Piensa: ¿alguna autoridad del Estado te cobra por no saludar?'),
          si('Te miran mal'),
          no('Nada en absoluto', 'Algo pasa: la gente lo nota. ¿Cómo reacciona el grupo?'),
        ], bien: 'Cada clase de norma tiene su consecuencia.' }],
        despues: [{ vamos: 8, otra: 'Piensa en tres jueces distintos: uno vive dentro de ti, otro es el grupo que te rodea y otro es el Estado con su multa. Cada norma tiene su juez.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Para clasificar, imagina que alguien rompe la norma: ¿le pesa la conciencia, el grupo lo mira mal o el Estado lo sanciona?' }] },
      10: q('¿Quién hace las **leyes** en Colombia?', [
        no('El presidente', 'El presidente firma decretos y gobierna. Las leyes salen de un grupo elegido con votos.'),
        si('El Congreso'),
        no('El concejo municipal', 'El concejo aprueba acuerdos que valen en su municipio, no leyes para todo el país.'),
      ], 'Las normas jurídicas tienen autor oficial.'),
      12: q('Alguien dice: «Si rompes una norma, lo único que pasa es que te miran mal». ¿Qué oración lo desmiente?', [
        no('«Las normas sirven para convivir»', 'Es cierta, pero no habla de qué pasa al romperlas. ¿Choca con la afirmación?'),
        si('«Por no llevar casco te ponen una multa»'),
        no('«Las señales de tránsito son de colores»', 'Los colores no tienen nada que ver con el castigo. Busca una que hable de consecuencias.'),
      ], 'Desmentir es mostrar el choque.'),
      14: q('El más grande del grupo obliga a todos a darle su turno en la cancha. ¿Es una autoridad?', [
        no('Sí, porque todos le obedecen', 'Obedecer por miedo no es lo mismo que reconocer un cargo. ¿Por qué le obedecen?'),
        si('No: usa la fuerza, no un cargo reconocido'),
        no('Sí, si nadie se queja', 'Callar por miedo no es aceptar. ¿Alguien le dio ese puesto?'),
      ], 'Fuerza y autoridad no son lo mismo.'),
      16: q('¿Qué hace **legítima** a la presidenta de la junta de vecinos?', [
        no('Que grite más fuerte que todos', 'Gritar es imponer. ¿Cómo llegó ella al cargo?'),
        si('Que la eligieron y actúa dentro de las reglas'),
        no('Que lleva muchos años en el barrio', 'La antigüedad no da cargo. ¿Hubo una elección?'),
      ], 'Mira los dos requisitos.'),
      17: { pistas: ['Mira primero cómo llegó cada uno a mandar.', 'Luego revisa si hace lo que sus reglas le permiten o si impone a la fuerza.'] },
      18: {
        antes: [{ elige: 'La capitana del equipo tiene autoridad legítima. ¿Qué razón sostiene esa idea?', opciones: [
          no('Es la más alta', 'Si midiera menos, ¿dejaría de ser capitana? La estatura no dice cómo llegó.'),
          si('La eligió el equipo'),
          no('Tiene buen celular', 'Eso no dice nada del cargo. ¿Qué tiene que ver con mandar en la cancha?'),
        ], bien: 'Mira las columnas del techo.' }],
        despues: [{ vamos: 18, otra: 'Es como una silla: sus patas son cómo llegó al cargo y si respeta las reglas. El cojín bonito, la estatura o la fama, no la sostiene.' }],
      },
      20: q('¿Qué tres cosas tiene un Estado?', [
        no('Un presidente, un himno y una bandera', 'Son símbolos y un cargo. Piensa en algo más grande: la tierra, la gente y quien decide.'),
        si('Territorio, población y poder político'),
        no('Ríos, montañas y mares', 'Eso es solo una parte: el lugar. ¿Y la gente que vive allí?'),
      ], 'Por encima de la junta está el Estado.'),
      22: q('Una familia de pescadores que vive en la costa. ¿A qué elemento del Estado pertenece?', [
        no('Territorio, porque viven en la costa', 'La costa es el lugar. Pero aquí hablamos de las personas, no de la orilla.'),
        si('Población'),
        no('Poder político, porque votan', 'Votar es participar, pero ellos no deciden por todos desde un cargo.'),
      ], 'Veamos cada elemento.'),
      24: {
        antes: [{ elige: 'Hay elecciones y llega un presidente nuevo. ¿Qué cambió?', opciones: [
          no('El Estado', 'El territorio y la población siguen ahí. ¿Desapareció Colombia?'),
          si('El gobierno'),
          no('La Constitución', 'La Constitución no se cambia por elegir a alguien. Sigue poniendo los límites.'),
        ], bien: 'Tres cosas que se confunden.' }],
        despues: [{ vamos: 24, otra: 'Piensa en un bus: el bus es el Estado, el conductor de turno es el gobierno y el manual de tránsito es la Constitución. Cambia el conductor, el bus sigue.' }],
      },
      26: q('Texto: «Quien llega tarde espera una semana para volver a entrar. Julián llegó tarde el lunes». ¿Puede Julián entrar el martes?', [
        no('Sí, porque el texto no lo prohíbe', 'El texto sí trae una regla. Aplícala al caso de Julián.'),
        si('No, se deduce de la regla'),
        no('No se sabe: no está escrito', 'No está escrito con esas palabras, pero sale de juntar la regla con el día.'),
      ], 'Escrito, deducido o inventado.'),
      28: q('Pregunta: «El reglamento incluye todo esto, EXCEPTO…». ¿Qué buscas?', [
        no('La regla más importante', 'Importancia no es la pregunta. ¿Buscas las que están o la que falta?'),
        si('La que no aparece en el texto'),
        no('La que suena más rara', 'Algo puede sonar raro y estar en el texto. Compara con lo escrito.'),
      ], 'Así se caza la intrusa.'),
      30: q('Un rector, nombrado según la ley, cobra una multa que ninguna norma permite. ¿Sigue actuando bien?', [
        no('Sí, porque es la autoridad', 'Ser autoridad no es un permiso para todo. ¿Alguna regla le da esa multa?'),
        si('No: se pasó de lo que sus reglas le permiten'),
        no('Sí, si la multa es pequeña', 'El tamaño no importa. Importa si las reglas lo permiten.'),
      ], 'La legitimidad tiene límites.'),
      31: { antes: [{ solo: 'cero', di: 'Para cada caso pregúntate: ¿hay alguna regla que le permita hacer eso? Si no la hay, se está pasando.' }] },
      32: q('Robar está mal según tu conciencia y también lo prohíbe la ley. ¿Qué clase de norma es «no robar»?', [
        no('Solo moral', 'También hay una sanción del Estado para quien roba. ¿Eso es solo conciencia?'),
        no('Solo jurídica', 'También te pesa por dentro aunque nadie te vea. ¿Solo cuenta la ley?'),
        si('Moral y jurídica a la vez'),
      ], 'Cuatro errores que quitan puntos.'),
      34: q('¿Qué hace legítima a una autoridad?', [
        no('Que lleve más tiempo que nadie', 'La antigüedad no da el cargo. ¿Cómo llegó y cómo actúa?'),
        si('Llegar por un camino aceptado y respetar las reglas'),
        no('Que todos le tengan miedo', 'El miedo es imponer. La autoridad legítima no necesita asustar.'),
      ], 'Así lo pregunta el examen.'),
      36: { antes: [{ solo: 'cero', di: 'La junta organiza vecinos, pero no puede multar. Busca a quien sí es autoridad del Estado en el barrio.' }] },
    },
    final: { elige: 'Para cerrar: la alcaldesa, elegida por votos, quiere cobrar un impuesto que ninguna norma permite. ¿Qué pasa?', opciones: [
      no('Puede, porque la eligieron', 'Ser elegida es una de las dos condiciones. ¿Y la otra?'),
      si('Se pasa: actúa fuera de sus límites'),
      no('Puede, si lo cobra con la fuerza', 'La fuerza no da autoridad. Al contrario, la quita.'),
    ], bien: 'Reglas, autoridad con límites y Estado: ya tienes la base.' },
    nota: 'Se simplificó: hay más clases de normas jurídicas (ordenanzas, resoluciones) y más autoridades. Aquí está la idea central.',
  };
})();
;
//#archivo js/tutor-icf-sc-ciudadania-1.js
// Clase con tutor de icf-sc-ciudadania-1 (derecho, deber y favor; derechos escritos, deberes, límites de un derecho).
// Antes de cada explicación va una predicción con escenas cotidianas (la tienda, el bus, el vecino que presta la sal).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-ciudadania-1'] = {
    saludo: 'Hoy vas a separar lo que te deben, lo que te toca y lo que te regalan. Con dos preguntas lo vas a resolver. Yo pregunto y tú apuestas.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Pagas en la tienda y no te dan el vuelto. ¿Puedes exigirlo?', [
        no('No, sería como pedir un regalo', 'Un regalo depende de las ganas de otro. ¿El vuelto es de la tienda o es tuyo?'),
        si('Sí: te lo deben'),
        no('Solo si el tendero es amable', 'La amabilidad no cambia lo que te deben. ¿Podrías reclamarlo aunque esté de mal genio?'),
      ], 'Todo depende de si alguien está obligado.'),
      2: q('Una estudiante va al colegio público. ¿Su cupo depende de que la rectora sea amable?', [
        no('Sí, ella decide a quién recibe', 'Si dependiera de su ánimo, podría negarlo por capricho. ¿Hay algo escrito que la obligue?'),
        si('No: una norma le reconoce ese derecho'),
        no('Sí, si no paga matrícula', 'Que sea gratis no lo vuelve un favor. Lo garantiza una norma.'),
      ], 'Eso es un derecho.'),
      4: q('Un amigo te presta su cuaderno para copiar los apuntes. ¿Qué es?', [
        no('Un derecho tuyo', 'Si fuera tu derecho, podrías exigírselo. ¿Puedes obligarlo a prestarlo?'),
        si('Un favor'),
        no('Un deber de él', 'Si fuera su deber, alguien podría reclamarle por no hacerlo. ¿Le pueden reclamar?'),
      ], 'Tres palabras que se confunden.'),
      6: {
        antes: [{ elige: 'Tú pagas el pasaje del bus. Con las dos preguntas, ¿qué es?', opciones: [
          no('Un favor al conductor', 'Si fuera favor, podrías no pagar y nadie te diría nada. ¿Es así?'),
          si('Un deber tuyo'),
          no('Un derecho tuyo', 'El derecho es algo que otro te debe. Aquí, ¿a quién le toca hacer algo?'),
        ], bien: 'Sigue las dos preguntas del dibujo.' }],
        despues: [{ vamos: 6, otra: 'Es como un semáforo de dos luces: la primera dice si hay obligación o no; si la hay, la segunda dice si la deuda va hacia ti o sale de ti.' }],
      },
      7: { antes: [{ solo: 'cero', di: 'Hazlo en voz baja: «¿Alguien está obligado?». Si sí: «¿me lo deben o me toca a mí?». Con eso basta.' }] },
      8: q('En Colombia, ¿puede un juez condenar a alguien a muerte?', [
        no('Sí, por delitos muy graves', 'La Constitución protege la vida con fuerza. Piensa qué dice sobre la pena de muerte.'),
        si('No: el derecho a la vida lo impide'),
        no('Depende del presidente', 'El presidente no está por encima de la Constitución. ¿Qué derecho escrito protege a todos?'),
      ], 'Algunos derechos están escritos.'),
      10: q('Tener derechos, ¿trae también algo que te toca hacer?', [
        no('No: los derechos solo dan', 'Si nadie cumpliera nada, ¿quién haría que tus derechos funcionen?'),
        si('Sí: trae responsabilidades'),
        no('Solo para los adultos', 'Los deberes también tocan a los jóvenes: cuidar el agua, respetar a los demás.'),
      ], 'Mira los deberes de todos.'),
      12: q('En el hospital público le dicen a un señor que vuelva «cuando haya tiempo» por la historia clínica de su hija. ¿Qué hace?', [
        no('Ruega y espera', 'Rogar es para un favor. ¿Le están haciendo un favor o le deben algo?'),
        si('Lo reclama con una petición respetuosa'),
        no('Grita hasta que lo atiendan', 'Gritar no es una herramienta. La petición debe ser respetuosa y obliga a responder.'),
      ], 'Un derecho se reclama.'),
      14: q('A Leo se le pinchó la rueda y un vecino lo ayudó a arreglarla. ¿Qué va de último?', [
        no('Que se pinche la rueda', 'Eso es lo que arranca todo. ¿Puede ir al final?'),
        si('Las gracias'),
        no('La oferta de ayuda', 'Primero hay que ofrecer y después arreglar. ¿Qué cierra la historia?'),
      ], 'Ordenar es preguntar qué tenía que pasar antes.'),
      16: q('Alguien dice: «Andrés está obligado a prestar su cuaderno». Texto: «Andrés decide si presta o no sus cosas». ¿Qué hace esa frase?', [
        no('Le da la razón', 'Si él decide, puede decir que no. ¿Eso es estar obligado?'),
        si('Lo desmiente'),
        no('No dice nada sobre eso', 'Habla justo de prestar. Revisa si deja libertad o no.'),
      ], 'Desmentir una obligación.'),
      18: q('Tienes derecho a estudiar. ¿A quién le toca algo para que se cumpla?', [
        no('A nadie: el derecho se cumple solo', 'Un cupo no aparece solo. ¿Quién tiene que darlo?'),
        si('Al Estado, que debe darte un cupo'),
        no('Solo a tus papás', 'Ellos ayudan, pero hay alguien más obligado a garantizar el colegio. ¿Quién?'),
      ], 'Derechos y deberes van juntos.'),
      20: {
        antes: [{ elige: 'Lucía paga impuestos en un banco. ¿Qué razón sostiene que eso es un deber?', opciones: [
          no('Que paga en un banco', 'Si pagara en otra parte, ¿dejaría de ser deber? Ese dato es del cuento.'),
          si('Que la Constitución lo pone entre los deberes'),
          no('Que le gusta madrugar', 'Sus gustos no cambian sus obligaciones. ¿Qué la obliga?'),
        ], bien: 'Mira las columnas que sostienen el techo.' }],
        despues: [{ vamos: 20, otra: 'Como una carpa: las varas son la norma, la sanción y el gasto de todos. Los adornos de la historia, el banco o madrugar, se pueden quitar y la carpa sigue en pie.' }],
      },
      22: {
        antes: [{ elige: 'Pones música a todo volumen a medianoche porque «tienes derecho». ¿Es cierto?', opciones: [
          no('Sí: la libertad no tiene límite', 'Si tu libertad no tuviera límite, la del vecino tampoco. ¿Qué pasa con su descanso?'),
          si('No: pisas el derecho de los vecinos a descansar'),
          no('Sí, si es tu casa', 'Tu casa es tuya, pero el ruido sale y llega a otros. ¿Afecta a alguien?'),
        ], bien: 'Los derechos tienen límites.' }],
        despues: [{ vamos: 22, otra: 'Piensa en estirar los brazos en el bus: puedes moverlos, pero tu brazo se detiene donde empieza la cara de quien va al lado.' }],
      },
      23: { pistas: ['En cada caso, mira si alguien más sale dañado.', 'Opinar con respeto es distinto de humillar con mentiras.'] },
      24: q('Texto: «En la biblioteca no se come. Pedro comió en la biblioteca». Frase: «Pedro incumplió la regla». ¿Cómo lo sabemos?', [
        no('Está escrito tal cual', 'Busca la palabra «incumplió» en el texto. ¿Aparece?'),
        si('Se deduce de unir la regla y el hecho'),
        no('No está: hay que inventarlo', 'Sí hay de dónde sacarlo: junta la regla con lo que hizo Pedro.'),
      ], 'Leer sin inventar.'),
      26: q('Un aviso tiene dos listas: derechos y deberes. Te preguntan cuál NO es derecho. Una opción aparece en el aviso, pero en la lista de deberes. ¿Es la intrusa?', [
        no('No: aparece en el aviso', 'Estar en el texto no basta. ¿En qué grupo la puso el aviso?'),
        si('Sí: está en la otra lista'),
        no('No se puede saber', 'Sí se puede: mira en qué lista quedó cada opción.'),
      ], 'La intrusa de una lista.'),
      27: { antes: [{ solo: 'cero', di: 'Primero ubica la lista que te preguntan. Luego revisa en cuál grupo puso el texto cada opción.' }] },
      28: q('Pides «por favor, si se puede» que la alcaldía responda tu petición. ¿Qué error hay?', [
        no('Ninguno: así se pide', 'Ser amable está bien. Pero, ¿la respuesta es un regalo o algo que te deben?'),
        si('Pides como limosna lo que puedes reclamar'),
        no('Que la petición debe ser grosera', 'Debe ser respetuosa. El problema no es el tono, es creer que te hacen un favor.'),
      ], 'Cuatro errores que quitan puntos.'),
      30: q('Un ciudadano manda una petición y la alcaldía no contesta. ¿Contestar era…?', [
        no('Un favor de la alcaldía', 'Si fuera favor, nadie podría reclamar. ¿La ley la obliga a responder?'),
        si('Un deber de la alcaldía'),
        no('Un derecho de la alcaldía', 'El derecho es de quien pide. A la alcaldía, ¿qué le toca?'),
      ], 'Así lo pregunta el examen.'),
    },
    final: { elige: 'Para cerrar: el colegio debe darte el boletín, tú debes cuidar los libros prestados y una compañera te regala un lápiz. ¿Qué es cada uno?', opciones: [
      no('Tres favores', 'Haz la primera pregunta en cada caso: ¿alguien está obligado?'),
      si('Derecho, deber y favor'),
      no('Deber, derecho y favor', 'Revisa el primero: el boletín, ¿te lo deben o te toca a ti?'),
    ], bien: 'Se exige, se cumple o se agradece: ya lo distingues.' },
    nota: 'Se simplificó: hay muchos más derechos y deberes en la Constitución. Aquí están los que más se preguntan.',
  };
})();
;
//#archivo js/tutor-icf-sc-ciudadania-2.js
// Clase con tutor de icf-sc-ciudadania-2 (niveles del Estado, autoridades y normas de cada nivel, altas cortes y organización electoral).
// Antes de cada explicación va una predicción con casos del barrio, el departamento y el país.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-ciudadania-2'] = {
    saludo: 'Hoy vas a saber a qué puerta tocar: quién gobierna tu municipio, tu departamento y el país, qué corte decide cada caso y quién te da la cédula.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('Ipiales, Nariño y Colombia. ¿Cuál está dentro de cuál?', [
        no('Nariño está dentro de Ipiales', 'Piensa en cajas: ¿cuál es más grande, un departamento o un municipio?'),
        si('Ipiales dentro de Nariño, y Nariño dentro de Colombia'),
        no('Los tres son del mismo tamaño', 'Si fueran iguales, no habría que repetir los nombres. Uno es un país entero.'),
      ], 'Como cajas, una dentro de otra.'),
      2: q('El alcalde dura en su cargo cuatro años y luego hay elecciones. ¿Cómo se llama ese tiempo?', [
        no('Corporación', 'Una corporación es un grupo que decide junto. Aquí hablamos de un tiempo.'),
        si('Periodo'),
        no('Voto popular', 'El voto es cómo se escoge. ¿Cómo se llama lo que dura en el cargo?'),
      ], 'Cuatro palabras con ejemplo.'),
      4: q('¿Cuál es el nivel del Estado más cercano a la gente?', [
        no('La Nación', 'La Nación decide para todo el país, lejos de tu calle. ¿Y quién arregla el parque del barrio?'),
        si('El municipio'),
        no('El departamento', 'El departamento agrupa muchos municipios. Hay un nivel más pequeño.'),
      ], 'Tres niveles, cada uno con sus autoridades.'),
      6: {
        antes: [{ elige: 'El concejo de un municipio aprueba una norma. ¿Cómo se llama?', opciones: [
          no('Ley', 'Las leyes las hace el Congreso para todo el país. El concejo es del municipio.'),
          no('Ordenanza', 'Esa norma es de la asamblea del departamento. El concejo tiene la suya.'),
          si('Acuerdo'),
        ], bien: 'Cada nivel tiene quien gobierna y quien hace normas.' }],
        despues: [{ vamos: 6, otra: 'Piensa en una familia, un edificio y un conjunto residencial: cada uno tiene quien manda y su propio reglamento con nombre distinto. Así son Nación, departamento y municipio.' }],
      },
      7: { antes: [{ solo: 'cero', di: 'Tres parejas: Congreso y ley, asamblea y ordenanza, concejo y acuerdo. Repítelas antes de responder.' }] },
      8: q('Una alcaldesa vive y trabaja en Tunja, que es capital de Boyacá. ¿De qué nivel es?', [
        no('Departamental, porque Tunja es capital', 'Ser capital no cambia lo que ella manda. ¿Dirige todo Boyacá o solo Tunja?'),
        si('Municipal'),
        no('Nacional, porque es una autoridad', 'Nacional es para todo el país. ¿Hasta dónde llega lo que decide?'),
      ], 'El truco es el territorio.'),
      10: q('Un juez resuelve un pleito entre dos personas. ¿Qué dicta?', [
        no('Una ley', 'Las leyes son para todos y las hace el Congreso. El juez resuelve un caso.'),
        si('Una sentencia'),
        no('Un acuerdo', 'Los acuerdos los aprueba el concejo para un municipio. El juez no hace normas para todos.'),
      ], 'Cada decisión tiene su nombre.'),
      12: q('Dos vecinos pelean porque uno no le pagó al otro una deuda. ¿Qué clase de asunto es?', [
        no('Penal', 'Penal es cuando hay un delito, como un robo. ¿No pagar una deuda es lo mismo?'),
        si('Civil'),
        no('Laboral', 'Laboral es entre quien trabaja y quien lo contrató. Aquí son dos vecinos.'),
      ], 'Las palabras de la justicia.'),
      14: {
        antes: [{ elige: 'Alguien cree que una ley nueva va contra la Constitución. ¿Qué corte decide eso?', opciones: [
          no('La Corte Suprema', 'Ella es la cabeza en delitos, contratos y trabajo. ¿Cuál corte cuida la Constitución?'),
          si('La Corte Constitucional'),
          no('El Consejo de Estado', 'Allí llegan las demandas contra las autoridades. Aquí se trata de la Constitución.'),
        ], bien: 'Tres altas cortes, tres tipos de caso.' }],
        despues: [{ vamos: 14, otra: 'Piensa en un hospital con tres especialistas: uno ve corazones, otro huesos y otro la piel. Antes de buscar médico, miras qué te duele. Antes de la corte, de qué trata el caso.' }],
      },
      16: q('Una autoridad te pone una multa que crees injusta y la demandas. ¿A qué alta corte puede llegar?', [
        no('A la Corte Constitucional', 'Ella revisa leyes frente a la Constitución y tutelas. Aquí demandas una decisión de una autoridad.'),
        no('A la Corte Suprema', 'Ella ve delitos, contratos y trabajo. ¿Y las demandas contra el Estado?'),
        si('Al Consejo de Estado'),
      ], 'Escojamos la corte en cuatro casos.'),
      17: { pistas: ['Busca primero el caso que habla de un delito.', 'Luego separa la ley que choca con la Constitución del reclamo contra una entidad del Estado.'] },
      18: q('Cumpliste 18 años. ¿Quién te expide la cédula?', [
        no('La alcaldía', 'La alcaldía gobierna el municipio. Los documentos los da una entidad electoral.'),
        si('La Registraduría'),
        no('El Consejo Nacional Electoral', 'Suena parecido, pero él vigila a los partidos y las campañas.'),
      ], 'Dos entidades electorales.'),
      20: q('Alguien dice: «la Registraduría solo trabaja el día de las elecciones». ¿Qué oración lo desmiente?', [
        no('«Se vota en los colegios»', 'Habla de dónde se vota, no de lo que hace la entidad el resto del año.'),
        si('«Expide documentos durante todo el año»'),
        no('«Las campañas gastan mucho»', 'Eso es de las campañas y no toca a la Registraduría.'),
      ], 'Desmentir con la palabra «solo».'),
      22: q('Una carretera une varios municipios de un departamento. ¿A quién le toca?', [
        no('Solo al alcalde de uno de ellos', 'Un alcalde manda en su municipio. ¿La vía es de uno solo?'),
        si('Puede ser del departamento'),
        no('Siempre al Congreso', 'El Congreso hace leyes para todo el país, no arregla vías de una región.'),
      ], 'Cada asunto en su nivel.'),
      23: { antes: [{ solo: 'cero', di: 'Pregúntate siempre: ¿a cuántos municipios afecta? Uno solo, municipio. Varios del mismo departamento, el departamento.' }] },
      24: q('Solo ves los comienzos de los párrafos de un manual del colegio. Quieres saber cómo se vota por personero. ¿Dónde buscas?', [
        no('En el que dice «En cuanto a las clases»', 'Ese anuncia algo de enseñar. ¿Hablará de elecciones?'),
        si('En el que habla de escoger al personero'),
        no('En el primero, siempre', 'El primero suele presentar el tema general. Busca el que anuncia tu tema.'),
      ], 'Los comienzos son letreros.'),
      26: q('Texto: «El Consejo Nacional Electoral vigila las cuentas de las campañas. Ana hizo campaña». ¿Se deduce que pueden revisar sus cuentas?', [
        no('No, el texto no lo dice', 'No con esas palabras. Pero si vigila las cuentas de las campañas, ¿Ana queda por fuera?'),
        si('Sí, se sigue de lo escrito'),
        no('Sí, y además seguro ganó', 'Lo primero sí sale del texto. ¿Lo de ganar aparece en algún lado?'),
      ], 'Deducir no es adivinar.'),
      28: q('Pregunta: «Todos estos aprueban normas, EXCEPTO…». La Registraduría aparece en el texto, pero expidiendo documentos. ¿Es la intrusa?', [
        no('No, porque aparece en el texto', 'Que la nombren no basta. ¿Qué dice el texto que hace?'),
        si('Sí: expedir documentos no es aprobar normas'),
        no('No, porque es una entidad del Estado', 'Ser del Estado no la vuelve parte del grupo. Mira su tarea.'),
      ], 'La que no está en el grupo.'),
      30: q('Alguien escribe «el Consejo del municipio aprobó un acuerdo». ¿Qué error hay?', [
        no('Ninguno', 'Lee bien el nombre de la corporación del municipio. ¿Con qué letra se escribe?'),
        si('Es concejo, con c: el del municipio'),
        no('Que debía ser una ley', 'Las leyes son del Congreso. El acuerdo sí es la norma del municipio.'),
      ], 'Cuatro errores que quitan puntos.'),
      32: q('¿Qué entidad expide la cédula?', [
        no('El Consejo Nacional Electoral', 'Suena electoral, pero vigila partidos. ¿Expide documentos?'),
        si('La Registraduría'),
        no('La asamblea departamental', 'La asamblea aprueba ordenanzas. Los documentos van por otro lado.'),
      ], 'Así lo pregunta el examen.'),
    },
    final: { elige: 'Para cerrar: un municipio del Huila quiere una norma sobre su mercado y alguien demanda una decisión de la gobernación. ¿A quién va cada cosa?', opciones: [
      no('Norma: Congreso. Demanda: Corte Suprema', 'El mercado es de un municipio. ¿Lo decide el Congreso de todo el país?'),
      si('Norma: concejo, con un acuerdo. Demanda: justicia administrativa, hasta el Consejo de Estado'),
      no('Norma: asamblea. Demanda: Corte Constitucional', 'La asamblea es del departamento. Y la demanda es contra una autoridad, no contra una ley.'),
    ], bien: 'Territorio, tema y tarea: ya sabes a qué puerta tocar.' },
    nota: 'Se simplificó: hay más altas cortes y entidades, y las demandas contra el Estado empiezan en juzgados y tribunales antes de llegar al Consejo de Estado.',
  };
})();
;
//#archivo js/tutor-icf-sc-ciudadania-3.js
// Clase con tutor de icf-sc-ciudadania-3 (diversidad: grupos étnicos, lenguas oficiales, tierras colectivas, consulta previa e igualdad).
// Antes de cada explicación va una predicción con casos cotidianos (la natilla de diciembre, un lote, una represa).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-ciudadania-3'] = {
    saludo: 'Hoy vas a conocer los pueblos y las lenguas de Colombia y los derechos que protegen esa diversidad. Yo pregunto primero; tú apuestas y luego miramos.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Hacer natilla y buñuelos en diciembre en tu familia. ¿Qué es eso?', [
        no('Una lengua', 'Una lengua es un idioma. ¿La natilla se habla?'),
        si('Una costumbre'),
        no('Una creencia', 'Una creencia es lo que alguien tiene por cierto. Aquí se trata de algo que se hace.'),
      ], 'Cinco palabras para hablar de lo distinta que es la gente.'),
      2: q('En Colombia viven muchos pueblos distintos dentro de un mismo Estado. ¿Cómo se dice eso?', [
        no('Que es un país dividido', 'Varios pueblos no quiere decir que estén peleados. ¿Qué palabra habla de pueblos?'),
        si('Que es pluriétnico'),
        no('Que es muy poblado', 'La cantidad de gente es otra cosa. Aquí se habla de pueblos distintos.'),
      ], 'Dos palabras grandes.'),
      4: q('Los raizales, ¿de dónde son?', [
        no('De San Basilio de Palenque', 'Allí viven los palenqueros. Los raizales viven rodeados de mar.'),
        si('Del archipiélago de San Andrés'),
        no('De la Sierra Nevada', 'En la Sierra viven pueblos indígenas, como el arhuaco. Piensa en islas.'),
      ], 'Conozcamos los grupos étnicos.'),
      6: {
        antes: [{ elige: '¿Quiénes fundaron pueblos libres como San Basilio de Palenque?', opciones: [
          no('Los españoles', 'Los españoles llegaron a gobernar estas tierras. ¿Necesitaban huir de alguien?'),
          si('Africanos esclavizados que huyeron'),
          no('El pueblo Rrom', 'El pueblo Rrom es el gitano, con su lengua romaní. Aquí se habla de una huida a la libertad.'),
        ], bien: 'Veamos cada grupo con su historia.' }],
        despues: [{ vamos: 6, otra: 'Piensa en una gran casa con muchas familias: cada una tiene su historia, su forma de hablar y su cuarto, pero todas viven bajo el mismo techo con los mismos derechos.' }],
      },
      8: q('«Pluri» y «multi» quieren decir varios o muchos. ¿Qué es **multicolor**?', [
        no('De un solo color muy fuerte', '«Multi» no habla de fuerza. ¿Cuántos colores serían?'),
        si('De muchos colores'),
        no('Que tiene mucha gente', 'Aquí el segundo pedazo es «color». ¿De qué cosa se habla?'),
      ], 'Partamos las palabras grandes.'),
      9: { antes: [{ solo: 'cero', di: 'Separa cada palabra en dos: el comienzo dice cuántos (pluri, multi) y el final dice de qué se habla (lingüe, color, étnico).' }] },
      10: q('¿Dónde es oficial el wayuunaiki, la lengua del pueblo wayuu?', [
        no('En todo el país, como el castellano', 'El castellano sirve en todo el país. Las lenguas étnicas tienen su lugar propio.'),
        si('En el territorio wayuu'),
        no('En ninguna parte: solo el castellano es oficial', 'La Constitución también reconoce otras lenguas. ¿Dónde?'),
      ], 'Muchas lenguas en un mismo país.'),
      12: q('En Providencia hablas con una señora raizal. ¿Qué lengua propia escucharías?', [
        no('Wayuunaiki', 'Esa lengua es del pueblo wayuu, en La Guajira. Providencia es una isla.'),
        si('Creole'),
        no('Lengua palenquera', 'Esa se habla en San Basilio, en Bolívar. Piensa en el archipiélago.'),
      ], 'Cada lengua va con un pueblo y un lugar.'),
      13: { pistas: ['Primero piensa qué pueblo vive en cada lugar.', 'Luego une ese pueblo con su lengua. Sobra una ficha.'] },
      14: q('Un bosque es de todas las familias de una comunidad juntas. ¿Qué clase de propiedad es?', [
        no('Privada', 'Privada es cuando tiene un dueño propio. ¿Cuántos dueños tiene el bosque?'),
        si('Colectiva'),
        no('De nadie', 'Sí tiene dueños: todas las familias a la vez.'),
      ], 'Tierra de uno y de todos.'),
      16: {
        antes: [{ elige: 'Una empresa quiere hacer una mina en un resguardo indígena. ¿Qué tiene que pasar?', opciones: [
          no('Nada: la empresa decide', 'El territorio es de la comunidad. ¿Se puede decidir sin escucharla?'),
          si('Consultar a la comunidad antes'),
          no('Avisarles cuando ya esté abierta', 'Avisar después no es escuchar. ¿Cuándo debe ser la pregunta?'),
        ], bien: 'La diversidad trae derechos concretos.' }],
        despues: [{ vamos: 16, otra: 'Es como cuando alguien quiere hacer una obra en el patio común de un conjunto: antes de empezar, se reúne a los vecinos. Después ya no sirve preguntar.' }],
      },
      18: q('Una comunidad negra tiene un solo documento para las tierras de todas sus familias. ¿Qué es?', [
        no('Un resguardo', 'El resguardo es la tierra común de un pueblo indígena. Aquí se trata de otra comunidad.'),
        si('Un título colectivo'),
        no('Una consulta previa', 'La consulta es preguntar antes de un proyecto. Aquí se habla de un documento de tierra.'),
      ], 'Tres derechos, tres pistas.'),
      20: q('Alguien dice: «a la comunidad se le pregunta cuando la obra ya terminó». ¿Qué oración lo desmiente?', [
        no('«La obra duraría tres años»', 'Habla de cuánto dura, no de cuándo se pregunta.'),
        si('«Se le pregunta antes de decidir»'),
        no('«La comunidad vive junto al río»', 'Dice dónde viven, no el momento de preguntar.'),
      ], 'Desmentir sobre la consulta.'),
      22: q('Un dato menciona el namtrik. ¿De qué grupo habla?', [
        no('De los raizales', 'Los raizales hablan creole en las islas. El namtrik es de una montaña del Cauca.'),
        si('Del pueblo misak, indígena'),
        no('Del pueblo Rrom', 'La lengua del pueblo Rrom es el romaní. Busca otra pista.'),
      ], 'Pistas para saber el grupo.'),
      23: { pistas: ['El creole es lengua del archipiélago.', 'La lengua de un palenque va con su pueblo, y «gitanas» nombra a otro pueblo.'] },
      24: q('Una empresa no contrata a alguien por su acento. ¿Qué está pasando?', [
        no('Nada: la empresa escoge a quien quiera', 'Puede escoger por lo que sabe hacer. ¿El acento dice si trabaja bien?'),
        si('Lo discrimina por su origen'),
        no('Protege el castellano', 'El acento no daña ninguna lengua. ¿Se trata peor a la persona por quién es?'),
      ], 'Igualdad sin discriminación.'),
      26: q('Idea: «nadie vale menos por su religión». ¿Qué razón la sostiene?', [
        no('El templo es de color blanco', 'Si fuera azul, ¿cambiaría la idea? Ese es un adorno.'),
        si('La Constitución prohíbe discriminar por la religión'),
        no('Cantan los domingos', 'El día del canto es parte de la escena. ¿Sostiene la idea?'),
      ], 'Razones que sostienen una idea.'),
      28: {
        antes: [{ elige: 'Texto: «Antes de una mina en territorio étnico se consulta a la comunidad. Habrá una mina en un resguardo». Frase: «hay que consultar». ¿Cómo lo sabemos?', opciones: [
          no('Está escrito tal cual', 'Busca «hay que consultar» en el texto. ¿Lo dice así?'),
          si('Se deduce de unir la regla y el caso'),
          no('No está: hay que inventarlo', 'Sí tiene apoyo: la regla y el caso están ahí.'),
        ], bien: 'Leer sin inventar.' }],
        despues: [{ vamos: 28, otra: 'Es como una receta: si dice «todo pastel lleva huevo» y vas a hacer un pastel, no tiene que decir «este lleva huevo». Lo sacas tú.' }],
      },
      30: q('Pregunta EXCEPTO: tres opciones están nombradas en el texto y una no aparece en ningún renglón. ¿Cuál marcas?', [
        no('La que más te gusta', 'Tu gusto no cuenta aquí. ¿Qué respalda el texto?'),
        si('La que ningún renglón respalda'),
        no('La que está al final del texto', 'Estar al final igual es estar. Busca la que no aparece.'),
      ], 'La intrusa que no está.'),
      32: q('Un comunero quiere vender por su cuenta un pedazo del resguardo. ¿Puede?', [
        no('Sí, si vive allí', 'Vivir allí no lo vuelve dueño único. ¿De quién es esa tierra?'),
        si('No: es tierra de toda la comunidad'),
        no('Sí, si tiene un buen precio', 'El precio no cambia de quién es la tierra.'),
      ], 'Cuatro errores que quitan puntos.'),
      34: q('Un proyecto afecta a un grupo étnico en su territorio. ¿Qué debe hacerse?', [
        no('Hacerlo y avisar después', 'Avisar después llega tarde. ¿Qué quiere decir «previa»?'),
        si('Consultar al grupo antes'),
        no('Comprarle la tierra a una familia', 'Esas tierras son colectivas: una familia no las vende sola.'),
      ], 'Así lo pregunta el examen.'),
      36: { antes: [{ solo: 'cero', di: 'El tucano es la lengua de un pueblo del Vaupés. Recuerda dónde son oficiales las lenguas de los grupos étnicos.' }] },
    },
    final: { elige: 'Para cerrar: quieren construir un hotel en un resguardo wayuu, en La Guajira, y la escuela de allí enseña en wayuunaiki. ¿Qué es cierto?', opciones: [
      no('El wayuunaiki no vale porque solo el castellano es oficial', 'En su territorio, las lenguas étnicas también son oficiales.'),
      no('Basta avisar a la comunidad cuando el hotel abra', 'Avisar al final no es consultar. ¿Cuándo se escucha?'),
      si('Se consulta antes y el wayuunaiki es oficial en su territorio'),
    ], bien: 'Pueblos, lenguas, tierras comunes y consulta: ya ves la diversidad con sus derechos.' },
    nota: 'Se simplificó: la consulta previa tiene reglas propias y no todos los proyectos la exigen; y los derechos de cada grupo étnico tienen detalles distintos.',
  };
})();
;
//#archivo js/tutor-icf-sc-constitucion-1.js
// Clase con tutor de icf-sc-constitucion-1 (Estado social de derecho, tres ramas del poder y órganos de control).
// Antes de cada explicación va una predicción con casos de la vida diaria (un torneo, la junta del barrio, la alcaldía).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-constitucion-1'] = {
    saludo: 'Hoy vas a entender cómo se reparte el poder en Colombia y quién vigila a quien manda. Yo pregunto primero y tú decides; luego lo comprobamos juntos.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('La alcaldesa decide cerrar una calle y eso cambia la vida de todo el barrio. ¿Qué conviene preguntar siempre ante alguien que decide por muchos?', [
        no('Si es simpática o no', 'El carácter cambia de persona a persona. Piensa en algo que no dependa del gusto: ¿qué pasa si se equivoca?'),
        si('Quién la puede frenar si se pasa'),
        no('Cuánta plata tiene ella', 'La plata que importa aquí no es la suya. Piensa en el poder: ¿hay alguien que mire lo que hace?'),
      ], 'Mira cuatro palabras básicas del poder.'),
      2: q('El concejo tiene sobre la mesa un **proyecto** para construir un parque. ¿Ya se puede empezar la obra?', [
        no('Sí, ya está escrito', 'Escribir una idea no basta. Piensa en una propuesta de paseo: ¿se va si nadie dijo que sí?'),
        si('No, falta que lo aprueben'),
        no('Sí, si la empresa ya quiere', 'Las ganas de la empresa no deciden. ¿Quién tiene que dar el sí oficial antes?'),
      ], 'Vamos por las palabras de la plata pública.'),
      4: q('En un torneo de fútbol hay un reglamento. ¿A quién obliga?', [
        no('Solo a los jugadores', 'Si el árbitro pudiera inventar reglas a su gusto, ¿sería justo el partido?'),
        si('A jugadores y también a árbitros'),
        no('A nadie: es una guía', 'Si fuera solo una guía, cualquiera haría trampa. ¿Para qué se escribiría entonces?'),
      ], 'La Constitución funciona igual para un país.'),
      6: {
        antes: [{ elige: 'Un gobernador quiere hacer una obra aunque un juez le ordenó parar. En un Estado **de derecho**, ¿qué pasa?', opciones: [
          no('Puede seguir: lo eligió el pueblo', 'Ganar las elecciones da un cargo, no un permiso para todo. ¿La ley vale menos que su voto?'),
          si('Debe obedecer: también está bajo la ley'),
          no('Decide el que tenga más apoyo', 'Eso sería la ley del más fuerte. ¿Para qué existirían entonces jueces y reglas?'),
        ], bien: 'Y «social» añade algo más. Mira.' }],
        despues: [{ vamos: 6, otra: 'Piensa en un salvavidas en la piscina: «de derecho» es que él también respeta las reglas; «social» es que, si alguien se ahoga, no puede quedarse mirando.' }],
      },
      8: q('Colombia es una **República**. ¿Qué quiere decir eso?', [
        no('Que manda un rey elegido', 'Un rey suele mandar de por vida y heredar el cargo. ¿Cuánto dura un presidente en su puesto?'),
        si('Que no hay rey y los cargos duran un tiempo'),
        no('Que todo se decide en Bogotá', 'Eso tiene que ver con dónde se decide, otra palabra del artículo. República habla de quién gobierna y por cuánto.'),
      ], 'Hay más palabras en el artículo 1. Vamos una por una.'),
      10: q('Si una sola persona hiciera las leyes, gobernara y además juzgara, ¿qué problema habría?', [
        no('Ninguno: todo sería más rápido', 'Rápido no siempre es justo. Si esa persona se equivoca, ¿a quién le reclamas?'),
        si('Nadie podría frenarla'),
        no('Que tendría mucho trabajo', 'El cansancio no es lo grave. Piensa en un árbitro que también juega en un equipo.'),
      ], 'Por eso el poder se divide en tres.'),
      12: q('El **concejo** de tu municipio aprueba normas. ¿Es lo mismo que el Congreso?', [
        no('Sí, es el Congreso local', 'El Congreso hace leyes para todo el país. ¿El concejo manda en todo Colombia o solo en un municipio?'),
        si('No, es otra corporación, del municipio'),
        no('Sí, porque también lo elige la gente', 'Que los elijan por voto no los vuelve iguales. Mira hasta dónde llega lo que cada uno aprueba.'),
      ], 'Pongamos nombres en cada rama.'),
      14: q('«La alcaldía organiza la recolección de basuras.» ¿Qué rama actúa?', [
        no('Legislativa, porque es una norma', 'No está creando una regla nueva. ¿Está escribiendo algo o poniendo a funcionar un servicio?'),
        si('Ejecutiva'),
        no('Judicial, porque hay un problema', 'No hay dos partes peleando ante un juez. Fíjate en el verbo: organizar.'),
      ], 'El verbo te dice la rama. Practiquemos.'),
      16: {
        antes: [{ elige: 'Alguien quiere saber si la plata de un colegio público se gastó bien. ¿Quién sigue ese rastro?', opciones: [
          no('La Procuraduría', 'Ella mira cómo se portan los funcionarios. Aquí la pregunta es por la plata.'),
          si('La Contraloría'),
          no('La Defensoría del Pueblo', 'Ella acompaña a la gente cuando se tocan sus derechos. Aquí se sigue el dinero.'),
        ], bien: 'Mira a los tres que vigilan.' }],
        despues: [{ vamos: 16, otra: 'Piensa en un partido: el árbitro no mete goles, el revisor de tarjetas mira la conducta y el tesorero de la liga cuenta la plata. Vigilan, pero no juegan.' }],
      },
      18: q('Una **gobernación** dirige un departamento. ¿Es un órgano de control?', [
        no('Sí, porque controla el departamento', 'Dirigir no es vigilar a otro. ¿Hace el trabajo del Estado o revisa a quien lo hace?'),
        si('No: hace el trabajo, es de una rama'),
        no('Sí, porque es una autoridad', 'Ser autoridad no basta. Un alcalde también es autoridad y gobierna, no vigila.'),
      ], 'Una sola pregunta separa a los que hacen de los que vigilan.'),
      20: q('Ves solo el comienzo de cada párrafo de un reglamento de biblioteca. Te preguntan qué pasa si pierdes un libro. ¿Qué haces?', [
        no('Lees todo desde el principio', 'Sirve, pero gasta tiempo. ¿Para qué crees que está el comienzo de cada párrafo?'),
        si('Buscas el comienzo que habla de un libro perdido'),
        no('Buscas la palabra «pasa» en los comienzos', 'Copiar una palabra suelta engaña. Une la pregunta con el tema, no con una palabra.'),
      ]),
      22: q('En un mismo caso, el Congreso aprueba un gasto y luego alguien se roba parte. ¿Quién decide castigar ese delito?', [
        no('La Contraloría', 'Ella revisa si el dinero rindió. ¿Puede mandar a alguien a la cárcel?'),
        si('Un juez'),
        no('El Congreso, porque aprobó el gasto', 'El Congreso hace leyes, no resuelve casos de personas. ¿Qué rama decide según la ley?'),
      ], 'En un caso real, cada actor hace solo su parte.'),
      24: q('Una ley nueva. ¿Qué tiene que pasar primero?', [
        no('Que el presidente la firme', 'Firmar es un paso, pero ¿qué firmaría si nadie la ha discutido y aprobado?'),
        si('Que el Congreso la apruebe'),
        no('Que la Corte la revise', 'La Corte puede estudiarla si alguien la demanda. ¿Se puede demandar una ley que no existe?'),
      ], 'Mira el camino completo.'),
      26: {
        antes: [{ elige: 'Un texto dice: «La oficina atiende solo lunes y martes». ¿Se puede deducir que el jueves está cerrada para atender?', opciones: [
          no('No, porque no lo dice', 'No está escrito con esas palabras, cierto. Pero, ¿qué te cierra la palabra «solo»?'),
          si('Sí, sale de «solo lunes y martes»'),
          no('Depende de quién atienda', 'El texto no habla de personas aquí. Fíjate en la palabra que pone un límite a los días.'),
        ], bien: 'Escrito, deducido o inventado: mira la diferencia.' }],
        despues: [{ vamos: 26, otra: 'Como un detective: lo escrito es lo que dijo el testigo, lo deducido es lo que sale al juntar pistas y lo inventado es una sospecha sin prueba.' }],
      },
      27: {
        antes: [{ solo: 'cero', di: 'Antes de responder, lee la regla y pregúntate de cada frase: ¿la repite, la aplica a un caso o cuenta algo que nadie dijo?' }],
        pistas: ['Busca primero la frase que dice lo mismo que el texto con otras palabras.', 'Si una frase habla de algo que el texto nunca menciona, no puede salir de él.'],
      },
      28: q('Tesis: «el mercado ocupa la plaza y abarata la comida». Dato: «desde que hay mercado, la comida subió». ¿Qué hace el dato?', [
        no('La apoya, porque habla de comida', 'Hablar del mismo tema no es apoyar. Si es cierto, ¿crees más o menos en «abarata»?'),
        si('La debilita'),
        no('No pesa', 'Sí toca una parte de la tesis. ¿Cuadra «subió» con «abarata»?'),
      ], 'Pongamos varios datos en la balanza.'),
      30: q('Texto: «La personería recibió la queja y un juez ordenó entregar agua». Opción: «la personería ordenó entregar agua». ¿Es cierta?', [
        no('Sí, usa palabras del texto', 'Usar las palabras no basta. Revisa quién hizo cada acción.'),
        si('No: cambió quién dio la orden'),
        no('Sí, porque el agua se entregó', 'Que algo pasara no dice quién lo ordenó. ¿Qué actor nombra el texto para la orden?'),
      ], 'Ese truco es típico de las preguntas EXCEPTO.'),
      32: q('«La Contraloría abrió una investigación por un contrato.» ¿Eso quiere decir que el alcalde ya está condenado?', [
        no('Sí, si lo investigan es culpable', 'Investigar es averiguar. Piensa en un profesor que revisa un examen: ¿ya decidió la nota?'),
        si('No: investigar no es condenar'),
        no('Sí, y la Contraloría lo meterá preso', 'Ella cuida la plata pública. ¿Quién decide sobre los delitos?'),
      ], 'Mira cuatro errores que quitan puntos.'),
      34: q('Propuesta: el presidente podrá nombrar y retirar jueces cuando quiera. ¿Qué principio se afecta más?', [
        no('El sueldo de los jueces', 'La propuesta no habla de sueldos. ¿Qué cambia de verdad si el jefe del gobierno manda a los jueces?'),
        si('La separación de poderes'),
        no('Nada, si la mayoría lo aprueba', 'Ni la mayoría está por encima de la Constitución. Piensa en el árbitro que obedece a un solo equipo.'),
      ], 'Así lo pregunta el examen.'),
      35: { pistas: ['Imagina que nadie le pide cuentas al alcalde. ¿Qué deja de mirar alguien?', 'Una opción puede decir algo cierto sin responder qué se debilita. Busca la que habla del dinero de todos.'] },
      36: { antes: [{ solo: 'cero', di: 'Recuerda: el alcalde ejecuta y el concejo aprueba. Pregúntate qué pasa con el reparto del poder si uno se salta al otro.' }] },
    },
    final: { elige: 'Para cerrar: un ministro firma un contrato, se sospecha que la plata se perdió y alguien quiere un castigo. ¿Cómo se reparte el caso?', opciones: [
      no('El ministro mismo revisa y castiga', 'Si quien gasta se revisa solo, nadie lo frena. ¿Para qué existen los órganos de control?'),
      si('Contraloría sigue la plata y un juez decide el castigo'),
      no('El Congreso lo juzga y lo condena', 'El Congreso hace leyes. ¿Qué rama resuelve un caso según la ley?'),
    ], bien: 'Ramas que hacen, órganos que vigilan y jueces que deciden: ya ves el mapa del poder.' },
    nota: 'Se simplificó: los órganos de control tienen más tareas y el camino de una ley tiene más pasos (debates en cada cámara, objeciones). Aquí está lo esencial.',
  };
})();
;
//#archivo js/tutor-icf-sc-constitucion-2.js
// Clase con tutor de icf-sc-constitucion-2 (derechos y mecanismos: petición, tutela, acción popular, cumplimiento, habeas corpus).
// Antes de cada explicación va una predicción con casos cotidianos (una EPS, un humedal, un cupo escolar).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-constitucion-2'] = {
    saludo: 'Hoy vas a aprender qué hacer cuando te pasan por encima un derecho: a quién reclamar y con qué herramienta. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('Una tienda no te quiere devolver la plata de un producto dañado. ¿La tienda es una autoridad del Estado?', [
        no('Sí, porque te puede negar algo', 'Poder negarte algo no la vuelve oficina del Estado. ¿Alguien la nombró en un cargo público?'),
        si('No, es un particular'),
        no('Sí, si es grande', 'El tamaño no cambia lo que es. Una empresa enorme sigue sin ser parte del Estado.'),
      ], 'Mira a quién se le reclama.'),
      2: q('Te llegan mensajes anunciando que te van a sacar del colegio, pero aún no ha pasado. ¿Tu derecho está…?', [
        no('Vulnerado: ya te dañaron', 'Todavía estás en el colegio. ¿El daño ya ocurrió o está por ocurrir?'),
        si('Amenazado: está en peligro'),
        no('Bien: no ha pasado nada', 'Que no haya pasado no quiere decir que estés tranquilo. ¿Hay un peligro anunciado?'),
      ], 'Veamos los derechos más básicos.'),
      4: q('El colegio público te da cupo. ¿Es un favor del rector?', [
        no('Sí, si te lo dio él', 'Un favor depende del gusto de quien lo da. ¿Te lo podría negar solo porque le caes mal?'),
        si('No, es un derecho que te deben'),
        no('Sí, porque no pagas', 'No pagar no lo vuelve regalo. Lo pagan los impuestos de todos para garantizarlo.'),
      ], 'Un derecho tiene su herramienta para reclamarlo.'),
      6: q('Una fábrica ensucia el aire de toda una ciudad. ¿De quién es ese derecho?', [
        no('Solo de quien vive al lado', 'El humo no se queda en una casa. Si se arregla, ¿gana una persona o ganan todos?'),
        si('De todos a la vez'),
        no('De la fábrica, que paga impuestos', 'Pagar impuestos no compra el aire. ¿El aire es de alguien en particular?'),
      ], 'Mira la diferencia entre lo de uno y lo de todos.'),
      8: {
        antes: [{ elige: 'Solo quieres que la alcaldía te diga cuándo arreglan tu calle. ¿Qué herramienta usas?', opciones: [
          no('Una tutela', 'La tutela protege derechos fundamentales en peligro. Aquí solo buscas que te contesten.'),
          si('Un derecho de petición'),
          no('Un habeas corpus', 'Ese es para alguien encerrado ilegalmente. ¿Alguien está preso aquí?'),
        ], bien: 'Cada problema tiene su herramienta. Mira las cinco.' }],
        despues: [{ vamos: 8, otra: 'Piensa en una caja de herramientas: no clavas con un destornillador. Primero miras qué está dañado y después escoges.' }],
      },
      10: q('Tres alumnos son golpeados por un profesor. Como son varios, ¿el camino es la acción popular?', [
        no('Sí, porque son varios', 'Contar personas no basta. ¿El golpe a cada uno es un bien que todos comparten?'),
        si('No: cada uno tiene su derecho propio'),
        no('Sí, porque pasó en un colegio', 'El lugar no decide. Pregunta sobre quién cae el daño.'),
      ], 'Una pregunta decide entre tutela y acción popular.'),
      12: q('Mandas un derecho de petición y te responden: «Gracias por escribirnos». ¿Te respondieron de fondo?', [
        no('Sí, porque contestaron', 'Contestar algo no es contestar lo que preguntaste. ¿Ya sabes lo que querías saber?'),
        si('No: no contestaron lo pedido'),
        no('Sí, si fue rápido', 'La rapidez no reemplaza el contenido. ¿Qué te dijeron sobre tu pregunta?'),
      ], 'Mira las piezas de la petición.'),
      13: { pistas: ['Lee cada respuesta y pregúntate: ¿la persona ya sabe lo que quería saber?', 'Una negativa también puede contestar, si explica el porqué.'] },
      14: q('Un amigo está detenido sin orden de nadie y sin razón legal. ¿Qué herramienta lo protege?', [
        no('Un derecho de petición', 'La petición pide información o algo a una entidad. Aquí lo urgente es la libertad.'),
        si('El habeas corpus'),
        no('La acción popular', 'Ella defiende bienes de todos. Aquí el daño cae sobre una persona encerrada.'),
      ], 'Quedan tres herramientas que van ante un juez.'),
      16: {
        antes: [{ elige: 'Ya existe una resolución que ordena poner un semáforo, y la alcaldía la ignora. ¿Qué herramienta encaja?', opciones: [
          no('Tutela, porque es peligroso', 'Puede ser peligroso, pero la pista clave es otra: ¿ya existe una norma que ordena algo?'),
          si('Acción de cumplimiento'),
          no('Derecho de petición', 'Con la petición pides algo. Aquí lo que pides ya está ordenado; solo falta que lo hagan.'),
        ], bien: 'Ahora todo junto.' }],
        despues: [{ vamos: 16, otra: 'Es como pedir algo en un restaurante: preguntar el menú es petición; exigir lo que ya pagaste es cumplimiento; si te sacan a la fuerza, defiendes tu libertad.' }],
      },
      17: { antes: [{ solo: 'cero', di: 'Truco: en cada caso, busca la pista. ¿Hay una norma ignorada? ¿Solo se pide algo? ¿Se ataca un derecho fundamental de alguien?' }] },
      18: q('Un vecino te debe plata y no te paga. ¿Pones una tutela?', [
        no('Sí, la tutela sirve para todo', 'La tutela es rápida, pero tiene condición. ¿Una deuda tiene otro camino ante un juez?'),
        si('No: hay otro camino para cobrar'),
        no('Sí, si es mucha plata', 'El monto no la vuelve derecho fundamental. Piensa si hay otro camino eficaz.'),
      ], 'La tutela no sirve para todo. Mira por qué.'),
      20: q('Presentas una tutela. ¿Cuánto tiempo tiene el juez para decidir, como máximo?', [
        no('Quince días hábiles', 'Ese plazo suena a la petición. La tutela es más rápida.'),
        si('Diez días'),
        no('Treinta y seis horas', 'Ese plazo tan corto es del habeas corpus, por la libertad.'),
      ], 'Sigamos una tutela de principio a fin.'),
      22: q('Alguien dice: «Cualquier documento de la alcaldía se puede pedir». El texto agrega: «Pero la ley guarda algunos en secreto». ¿Qué hace esa frase?', [
        no('Le da la razón', 'Si hay secretos, ¿se pueden pedir todos? Fíjate en la palabra que abre la frase.'),
        si('Lo desmiente'),
        no('No tiene que ver', 'Habla de los mismos documentos. ¿Pone o no un límite a «cualquier»?'),
      ], 'Hay palabras que ponen límites.'),
      24: q('Una señora pidió su cita por petición, pasó el plazo sin respuesta y su salud empeora. ¿Qué puede hacer?', [
        no('Esperar: la petición sigue en curso', 'El plazo ya pasó y su salud está en riesgo. ¿Esperar la protege?'),
        si('Poner una tutela'),
        no('Mandar otra petición igual', 'Repetir lo mismo no cambia nada. ¿Qué herramienta protege un derecho fundamental ya?'),
      ], 'A veces una herramienta lleva a otra.'),
      25: { pistas: ['Separa los dos problemas: el ruido del barrio y el bebé enfermo.', 'Una opción da un camino para lo de todos y otro para lo de una persona.'] },
      26: q('En un habeas corpus, ¿qué va antes de que el juez estudie el caso?', [
        no('Que el juez decida', 'El juez no decide algo que no ha estudiado. ¿Qué necesita tener en la mano primero?'),
        si('Que alguien pida ayuda'),
        no('Que el detenido salga', 'Salir sería el final, si el juez lo ordena. ¿Qué arranca todo?'),
      ], 'Ordenar es preguntar qué tuvo que pasar antes.'),
      28: {
        antes: [{ elige: 'Un juez ordena a una empresa limpiar una quebrada. ¿Cuál dato sostiene esa decisión?', opciones: [
          no('Que la quebrada cruza una finca', 'Si la quebrada pasara por otro lado, ¿cambiaría la orden? Eso es parte del cuento.'),
          si('Que hay pruebas de que el agua está dañada'),
          no('El día en que pusieron la queja', 'Cambia la fecha y la decisión sigue igual. ¿Eso la sostiene?'),
        ], bien: 'Mira las columnas del techo.' }],
        despues: [{ vamos: 28, otra: 'Piensa en una mesa: las patas la sostienen; el mantel la adorna. Quita el mantel y la mesa sigue en pie.' }],
      },
      29: { antes: [{ solo: 'cero', di: 'Prueba de la columna: quita un dato. Si sin él el juez ya no podría ordenar lo mismo, ese dato sostiene el fallo.' }] },
      30: q('«El abogado llamó al alcalde. Este contestó.» ¿Quién contestó?', [
        no('El abogado', 'Él fue nombrado primero, más lejos. ¿A cuál apunta «este», al cercano o al lejano?'),
        si('El alcalde'),
        no('No se puede saber', 'Sí se puede: «este» y «aquel» apuntan según qué tan cerca se nombró a cada uno.'),
      ], 'Veamos cómo apuntan estas palabras.'),
      32: q('¿Para qué sirve el habeas corpus?', [
        no('Para pedir documentos', 'Para pedir papeles hay otra herramienta. Este protege algo muy urgente.'),
        si('Para proteger la libertad'),
        no('Para cobrar una deuda', 'Las deudas tienen su propio camino. Piensa en alguien encerrado sin razón.'),
      ], 'Mira cuatro errores comunes.'),
      34: q('A Pedro le niegan un cupo escolar por ser extranjero. ¿Procede la tutela?', [
        no('No: los extranjeros no tienen derechos aquí', 'Los derechos fundamentales protegen a las personas en Colombia. ¿Pedro es persona?'),
        si('Sí: se afecta un derecho fundamental y no hay otro camino eficaz'),
        no('Sí, porque la tutela sirve para todo', 'La conclusión puede ser buena con una razón falsa. ¿La tutela sirve para cobrar deudas?'),
      ], 'En el Sí/No revisa la conclusión y también la razón.'),
      35: { pistas: ['Pregunta de quién es el humedal: ¿de una persona o de todos?', 'Pedir información no obliga a nadie a frenar una obra.'] },
    },
    final: { elige: 'Para cerrar: un hospital público no entrega la medicina urgente a una niña y no hay otro camino rápido. ¿Qué mecanismo y por qué?', opciones: [
      no('Acción popular, porque es un hospital público', 'Que el hospital sea de todos no decide. ¿Sobre quién cae el daño aquí?'),
      no('Derecho de petición, porque se pide algo', 'La petición obliga a responder, no a proteger ya. Piensa en lo urgente.'),
      si('Tutela: su salud y su vida están en riesgo'),
    ], bien: 'Mira de quién es el derecho, si hay otro camino y escoge la herramienta.' },
    nota: 'Se simplificó: la petición tiene plazos distintos según lo que se pida (documentos, consultas) y la tutela tiene más detalles de procedencia.',
  };
})();
;
//#archivo js/tutor-icf-sc-economia-1.js
// Clase con tutor de icf-sc-economia-1 (oferta y demanda, monopolio y cartel, impuestos progresivos y regresivos).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-economia-1'] = {
    saludo: 'Hoy vas a entender de dónde sale un precio, quién manda en un mercado y a quién le pesa un impuesto. Yo pregunto; tú apuestas antes de ver.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En una subasta hay un solo cuadro y diez personas lo quieren. ¿Qué crees que pasa con el precio?', [
        no('Baja, porque hay mucha gente', 'Más gente queriendo lo mismo no abarata nada. ¿Qué hace cada uno para quedarse con el cuadro?'),
        si('Sube'),
        no('Queda igual al precio de salida', 'Si nadie ofreciera más, la subasta no tendría gracia. ¿Qué hacen los que lo quieren?'),
      ], 'Un mercado funciona parecido. Mira.'),
      2: q('Se daña la cosecha de tomate en todo el país y la gente quiere el mismo tomate de siempre. ¿Qué pasa con su precio?', [
        no('Baja', 'Hay menos tomate para el mismo número de compradores. ¿Eso abarata o encarece?'),
        si('Sube'),
        no('No cambia: el precio lo fija el gobierno', 'En un mercado libre nadie fija el precio del tomate. Sale del tira y afloje.'),
      ], 'Mira cómo se cruzan oferta y demanda.'),
      4: { antes: [{ solo: 'cero', di: 'Si sobra fresa en los puestos, los vendedores tienen más de lo que la gente compra a ese precio. ¿Para vender todo, lo suben o lo bajan?' }], pistas: ['Fíjate en la cuenta: ¿sobra o falta a este precio?', 'Mueve el precio hasta que lo que se ofrece y lo que se pide den igual.'] },
      6: {
        antes: [{ elige: 'Una helada daña la papa. ¿Cuál cambia primero: las ganas de comprar papa o cuánta papa hay para vender?', opciones: [
          no('Las ganas de comprar', 'Una helada no le quita el antojo a nadie. ¿Qué daña la helada?'),
          si('Cuánta papa hay para vender'),
          no('Las dos al mismo tiempo', 'La helada cae sobre los cultivos, no sobre los compradores. Solo uno de los lados cambió.'),
        ], bien: 'Esa es la pregunta clave: quién cambió. Mira.' }],
        despues: [{ vamos: 6, otra: 'Piensa en una fiesta: si llega menos comida, cambia lo que hay (oferta); si llegan más invitados con hambre, cambia lo que se quiere (demanda). Primero mira qué llegó distinto.' }],
      },
      8: q('En un pueblo hay una sola tienda que vende gas. ¿Qué crees que puede hacer con el precio?', [
        no('Nada: el precio lo pone el mercado', 'Con un solo vendedor, ¿a dónde se va el comprador si no le gusta el precio?'),
        si('Subirlo, porque nadie más le compite'),
        no('Tiene que bajarlo para no perder clientes', 'Bajaría si hubiera otra tienda que le robara clientes. Aquí no la hay.'),
      ], 'Importa cuántos venden y si se ponen de acuerdo.'),
      10: q('Si varias empresas compitieran de verdad, ¿qué haría una para quitarle clientes a las otras?', [
        no('Subir el precio igual que las demás', 'Si todas suben igual, nadie gana clientes. ¿Qué atrae a un comprador?'),
        si('Bajar su precio'),
        no('Dejar de vender un tiempo', 'Sin vender, pierde clientes en vez de ganarlos. Piensa en el precio.'),
      ], 'Por eso un aumento igual y a la vez es una señal. Mira.'),
      11: { pistas: ['Si compitieran, ¿alguna intentaría quedarse con los clientes de las otras?', 'Busca la opción que habla de una señal, no de una prueba segura.'] },
      12: q('Un impuesto cobra el 5 % a quien gana poco y el 20 % a quien gana mucho. ¿Cómo se llama?', [
        no('Regresivo', 'Regresivo le pesa más al que tiene menos. Aquí, ¿a quién se le cobra mayor parte?'),
        si('Progresivo'),
        no('Indirecto', 'Indirecto es el que va en el precio de lo que compras. Este depende de cuánto gana cada uno.'),
      ], 'Pregunta cuándo se paga y a quién le pesa más.'),
      14: {
        antes: [{ elige: 'El IVA es igual para todos en el precio de lo que se compra. ¿A quién crees que se le lleva una parte más grande de lo que gana?', opciones: [
          no('Al que gana más, porque compra más cosas', 'Paga más pesos, sí. Pero ¿qué parte de su ingreso es eso?'),
          si('Al que gana menos'),
          no('A todos igual, porque la tarifa es igual', 'La tarifa es igual por compra, no por ingreso. Quien gasta casi todo lo que gana, ¿qué parte entrega?'),
        ], bien: 'Mira la gráfica y lee primero las unidades.' }],
        despues: [{ vamos: 14, otra: 'Mil pesos de más en el bus le duelen distinto a quien gana poco que a quien gana mucho: el valor es igual, el peso no. Eso mide la gráfica.' }],
      },
      15: { pistas: ['Separa el dato de lo que alguien opina sobre él.', 'La gráfica muestra cuánto se gasta en comida; no dice por qué ni qué se debería hacer.'] },
      16: q('¿Quién crees que decide en Colombia que exista un impuesto nacional nuevo?', [
        no('El presidente, con un decreto', 'El presidente firma al final, pero no puede crear impuestos solo. ¿Quién vota las leyes?'),
        no('El ministro de Hacienda, en televisión', 'El ministro puede proponer, pero anunciar no es aprobar. Falta quien vota.'),
        si('El Congreso, con una ley'),
      ], 'Mira el camino de un impuesto.'),
      18: q('Hay sequía y la cebolla escasea; a la vez llegan muchos turistas que la quieren. ¿Qué pasa con el precio?', [
        no('No se sabe: son dos cambios', 'Mira hacia dónde empuja cada uno. Si los dos empujan al mismo lado, ¿hay duda?'),
        si('Sube con seguridad'),
        no('Baja, porque se compensan', 'Para compensarse tendrían que empujar a lados contrarios. ¿Es así?'),
      ], 'Mira cuándo se sabe y cuándo no.'),
      19: { antes: [{ solo: 'cero', di: 'Más cosecha empuja el precio hacia abajo. Más ganas de comprar lo empujan hacia arriba. Si empujan a lados contrarios, ¿se puede saber sin datos cuál gana?' }] },
      21: q('Sube el precio del arroz y la gente compra menos arroz. ¿Qué crees que cambió?', [
        no('Subió la demanda', 'Si más gente quisiera arroz, se compraría más, no menos. Mira qué pasó con la cantidad.'),
        si('Bajó la oferta'),
        no('Bajó la demanda', 'Si la gente quisiera menos arroz, el precio no tendría por qué subir. Busca el otro lado.'),
      ], 'Ese es uno de los errores que quitan puntos. Mira los demás.'),
      23: q('Un impuesto pone el mismo valor por botella de gaseosa a ricos y pobres. ¿A quién le pesa más?', [
        no('Al rico, porque compra más botellas', 'Puede pagar más pesos, pero piensa qué parte de su ingreso es eso.'),
        no('A la tienda, que lo cobra', 'La tienda lo recoge, pero va en el precio. ¿Quién saca la plata al final?'),
        si('Al que gana menos'),
      ], 'Mira cómo caen las otras opciones.'),
      25: { pistas: ['Si venden por debajo de lo que les cuesta, ¿ganan o pierden en cada libra?', 'Piensa en lo que harán los productores con su queso a ese precio.'] },
    },
    final: { elige: 'Para cerrar: en un pueblo hay dos panaderías que se ponen de acuerdo para subir el pan, y llega una tercera. ¿Qué es lo más probable?', opciones: [
      no('Las tres suben igual para siempre', 'La nueva quiere clientes. Si cobra igual, ¿por qué se iría la gente con ella?'),
      si('La nueva baja el precio y el pacto se debilita'),
      no('Nada cambia: el precio lo fija el alcalde', 'El precio del pan no lo fija el alcalde. Sale de cuántos venden y de la competencia.'),
    ], bien: 'Oferta y demanda, cuántos venden y a quién le pesa cada cobro: ya lees un mercado.' },
    nota: 'Los mercados de la lección son ideales: muchos compradores bien informados. En la vida real hay costos, publicidad y reglas que los cambian.',
  };
})();
;
//#archivo js/tutor-icf-sc-economia-2.js
// Clase con tutor de icf-sc-economia-2 (inflación, salario real, tasa de interés, desempleo, informalidad, pobreza y desigualdad).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-economia-2'] = {
    saludo: 'Hoy vas a entender por qué la plata rinde menos, quién cuenta como desempleado y por qué un promedio puede engañar. Yo pregunto; tú apuestas primero.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Hace un año tu mercado costaba 15 000 pesos y hoy cuesta 18 000 pesos. Tienes el mismo billete de antes. ¿Qué pasa?', [
        no('Alcanza igual: el billete vale lo mismo', 'El billete dice el mismo número, pero el mercado costó más. ¿Te alcanza para todo?'),
        si('Ahora llevas menos cosas'),
        no('Llevas más, porque el billete sube con los precios', 'Los billetes no cambian su número solos. ¿Quién subió: el billete o los precios?'),
      ], 'Eso tiene nombre: inflación.'),
      2: q('Tu sueldo no cambia en un año y los precios suben 8 %. ¿Qué pasa con lo que puedes comprar?', [
        no('Nada: el recibo dice lo mismo', 'El recibo dice los mismos pesos, pero cada cosa cuesta más. ¿Te alcanza para lo mismo?'),
        si('Puedes comprar menos'),
        no('Puedes comprar más', 'Para comprar más, tu sueldo tendría que subir más que los precios. Aquí no subió.'),
      ], 'Pesos en el recibo frente a cosas que compras: mira.'),
      4: { antes: [{ solo: 'cero', di: 'Si los precios subieron 10 %, el salario tiene que subir lo mismo para comprar igual. Mira la cuenta de canastas mientras mueves.' }] },
      6: {
        antes: [{ elige: 'Un producto pasa de 10 000 a 12 000 pesos. ¿Contra qué precio se compara la subida para sacar el porcentaje?', opciones: [
          no('Contra el precio nuevo, 12 000 pesos', 'Si comparas con el nuevo, la subida se ve más pequeña. ¿Desde dónde empezó a subir?'),
          si('Contra el precio de antes, 10 000 pesos'),
          no('Contra la suma de los dos', 'Sumar los dos precios no tiene sentido aquí. La subida se mide desde un punto de partida.'),
        ], bien: 'Esa es la clave. Mira la cuenta.' }],
        despues: [{ vamos: 6, otra: 'Si medías 150 cm y ahora mides 165 cm, creciste 15 cm de los 150 que tenías: un 10 %. Siempre se compara con lo que había al empezar.' }],
      },
      7: { pistas: ['Saca primero cuántos pesos subió.', 'Compara esos pesos con el precio que tenía antes: ¿qué parte son?'] },
      8: {
        antes: [{ elige: 'El Banco de la República sube la tasa de interés. ¿Qué crees que hace la gente con los créditos?', opciones: [
          no('Pide más, porque los bancos ganan más', 'Que el banco gane más no le conviene a quien pide prestado. ¿Le sale más caro o más barato?'),
          si('Aplaza compras a crédito'),
          no('Nada: la tasa no afecta a la gente', 'La tasa es lo que cuesta prestar. Si cambia, cambia la cuota de una moto o una casa.'),
        ], bien: 'Sigue la cadena hasta los precios.' }],
        despues: [{ vamos: 8, otra: 'Es como bajarle el fuego a una olla que hierve: la calma, pero también se cocina más lento todo lo demás, como el empleo.' }],
      },
      10: q('Andrés no trabaja y tampoco está buscando trabajo: estudia. ¿Cuenta como desempleado?', [
        no('Sí: no trabaja', 'No trabajar no basta. ¿Qué tiene que hacer alguien para contar como desempleado?'),
        si('No: no está buscando'),
        no('Sí, pero como informal', 'Informal es quien trabaja sin contrato. Andrés ni trabaja ni busca.'),
      ], 'Mira quién entra en la cuenta.'),
      11: { antes: [{ solo: 'cero', di: 'La tasa de desempleo se saca solo con los que trabajan y los que buscan. Los que no buscan se quedan por fuera de la cuenta.' }], pistas: ['Suma solo los que trabajan y los que buscan.', 'Divide los que buscan entre esa suma.'] },
      12: q('Alguien vende tintos en la calle todos los días, sin contrato. Para la encuesta de empleo, ¿qué es?', [
        no('Desempleado, porque no tiene contrato', 'Tiene un trabajo, aunque sea informal. ¿Busca y no encuentra?'),
        si('Ocupado, en la informalidad'),
        no('No cuenta para nada', 'Sí cuenta: trabaja todos los días. Lo que le falta es protección, no trabajo.'),
      ], 'Informal no es desempleado. Mira por qué igual es un problema.'),
      14: q('Dos pueblos tienen el mismo ingreso promedio. ¿Quiere decir que la gente vive igual en los dos?', [
        no('Sí: el promedio lo dice todo', 'Si una persona gana 91 y nueve ganan 1, el promedio es 10. ¿Viven todos con 10?'),
        si('No: el reparto puede ser muy distinto'),
        no('Sí, si tienen la misma población', 'Igual número de gente no dice cómo se reparte la plata. Mira el reparto.'),
      ], 'Cuánto falta y cómo se reparte son preguntas distintas.'),
      16: q('Un hogar tiene ingreso para comer, pero no tiene agua potable y los niños no van a la escuela. ¿Es pobre?', [
        no('No: si come, no es pobre', 'La comida es una parte. ¿Qué le falta a esa casa y a esos niños?'),
        si('Sí, en otras dimensiones de la vida'),
        no('Solo si gana menos que el promedio', 'Compararse con el promedio no mide el agua ni la escuela. Mira lo que le falta.'),
      ], 'Mira las cinco cosas que se miden.'),
      18: {
        antes: [{ elige: 'Este mes la comida sube mucho más que lo demás. ¿A quién crees que golpea más?', opciones: [
          no('A todos igual: la inflación es una sola cifra', 'La cifra es un promedio. ¿Todos gastan lo mismo en comida?'),
          si('Al hogar que gasta casi todo en comida'),
          no('Al hogar rico, porque compra más cosas', 'Compra más, pero la comida es poquito de su gasto. ¿Para quién es casi todo?'),
        ], bien: 'Mira qué compra cada hogar.' }],
        despues: [{ vamos: 18, otra: 'Si sube la gasolina, le duele más al taxista que a quien casi no sale de casa, aunque la subida sea la misma para los dos.' }],
      },
      20: q('Doña Marta debe una cuota fija de su casa y llega una inflación alta. ¿Qué le pasa a esa deuda?', [
        no('Pesa más, porque todo sube', 'La cuota no cambia, pero los precios y quizá su sueldo sí. ¿Esa cuota pesa más o menos?'),
        si('Pesa un poco menos frente a los precios'),
        no('Desaparece', 'La deuda sigue; tiene que pagarla. Solo cambia cuánto le cuesta en comparación.'),
      ], 'La inflación no le quita a todos igual.'),
      21: { pistas: ['Piensa en alguien cuyo ingreso no se mueve aunque todo suba.', 'Quien puede subir sus propios precios se defiende. ¿Quién no puede?'] },
      22: q('Una vendedora ambulante trabaja todos los días. ¿Cuenta como desempleada?', [
        no('Sí, porque no tiene contrato', 'No tener contrato no es no tener trabajo. ¿Busca trabajo o ya trabaja?'),
        no('Sí, porque gana poco', 'Ganar poco es otro problema. Desempleado es quien busca y no encuentra.'),
        si('No: es informal'),
      ], 'Mira cómo se descartan las demás.'),
      23: { pistas: ['Si alguien deja de buscar, sale de la cuenta del desempleo.', 'Que la tasa no cambie no prueba que haya más empleo.'] },
      24: { pistas: ['Si la tasa baja, ¿los créditos salen más caros o más baratos?', 'Con créditos baratos, la gente compra más. ¿Qué les pasa a los precios?'] },
    },
    final: { elige: 'Para cerrar: el sueldo de Juan sube 4 % y la inflación del año es 7 %. Su papá dice que Juan está mejor. ¿Qué le respondes?', opciones: [
      no('Tiene razón: subió el sueldo', 'Subió en pesos. Pero ¿qué subió más rápido: el sueldo o los precios?'),
      si('Juan puede comprar menos que antes'),
      no('Juan quedó igual', 'Quedaría igual si el sueldo subiera lo mismo que los precios. Aquí no.'),
    ], bien: 'Pesos y compras, quién busca trabajo y cómo se reparte: ya lees la economía de un hogar.' },
    nota: 'Las cifras son ejemplos redondos. La inflación y el desempleo oficiales se miden con encuestas más complejas.',
  };
})();
;
//#archivo js/tutor-icf-sc-economia-3.js
// Clase con tutor de icf-sc-economia-3 (comercio internacional, cadenas globales, aranceles y tratados, globalización).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-economia-3'] = {
    saludo: 'Hoy vas a ver cómo los países compran y venden entre sí, y por qué un problema lejano puede subir el precio del pan aquí. Yo pregunto; tú apuestas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Colombia le vende café a Alemania. Para Colombia, ¿eso qué es?', [
        no('Importar', 'Importar es traer algo de afuera. Aquí el café sale de Colombia hacia otro país.'),
        si('Exportar'),
        no('Un arancel', 'Un arancel es un impuesto a lo que entra. Aquí nadie está cobrando: Colombia está vendiendo.'),
      ], 'Unas palabras para empezar.'),
      2: q('Un celular que compras en Nariño, ¿en cuántos países crees que se hizo?', [
        no('En uno solo: el que dice la caja', 'La caja nombra dónde lo armaron. ¿Y los minerales, la pantalla, los programas?'),
        si('En muchos'),
        no('En Colombia, porque aquí lo compraste', 'Comprarlo aquí no quiere decir que se hizo aquí. Piensa de dónde salen sus partes.'),
      ], 'Sigue al celular por el mundo.'),
      4: {
        antes: [{ elige: 'Si el celular se hace en muchos países, ¿qué crees que pasa si una fábrica de chips para tres meses?', opciones: [
          no('Nada: otro país los hace de inmediato', 'Los chips se hacen en pocos lugares, con máquinas carísimas. ¿Se reemplazan de un día para otro?'),
          si('Se retrasan teléfonos en todo el mundo'),
          no('Solo le afecta al país de la fábrica', 'Esa fábrica le vende a muchas marcas de muchos países. ¿A quién le llegan tarde?'),
        ], bien: 'Mira la cadena parada por parada.' }],
        despues: [{ vamos: 4, otra: 'Es como un plato de bandeja paisa hecho por cinco cocineros: si el del chicharrón no llega, el plato no sale aunque los otros cuatro estén listos.' }],
      },
      5: { pistas: ['Recuerda cuántos lugares del mundo fabrican chips.', 'Piensa a cuántas marcas, en cuántos países, les vende esa fábrica.'] },
      6: q('Hace dos mil años, por la Ruta de la Seda, ¿qué crees que viajaba además de mercancías?', [
        no('Nada más: solo se movía seda', 'Por ahí llegaron el papel y la pólvora a Europa. Y también algo que nadie quería.'),
        si('Ideas, inventos y hasta enfermedades'),
        no('Solo soldados que conquistaban', 'Era sobre todo una red de comercio. Piensa qué más lleva un viajero que va de pueblo en pueblo.'),
      ], 'El comercio lejano no es nuevo. Mira.'),
      7: { antes: [{ solo: 'cero', di: 'Una mercancía es algo que se compra y se vende. Busca algo que se lleva de un lugar a otro sin que nadie lo pague.' }] },
      8: q('Colombia quita el arancel a unos zapatos importados. ¿Crees que todos ganan?', [
        no('Sí: todos pagan menos', 'El comprador ahorra, sí. ¿Y el taller colombiano que hace zapatos?'),
        si('No: el comprador ahorra y el taller de aquí arriesga'),
        no('No: todos pierden', 'Alguien sí gana: quien compra zapatos más baratos y quien los importa.'),
      ], 'La puerta se abre en los dos sentidos.'),
      10: {
        antes: [{ elige: 'Colombia firma un tratado de libre comercio con otro país. ¿Quién baja los aranceles?', opciones: [
          no('Solo Colombia', 'Si solo Colombia bajara, no sería un acuerdo entre dos. ¿Qué gana Colombia a cambio?'),
          no('Solo el otro país', 'El otro país no regala su mercado. ¿Qué pide a cambio?'),
          si('Los dos países'),
        ], bien: 'Mira quién gana y quién puede perder.' }],
        despues: [{ vamos: 10, otra: 'Es como dos vecinos que acuerdan quitar la reja entre sus patios: los dos pasan más fácil, pero la mascota del otro también entra a tu jardín.' }],
      },
      11: { pistas: ['Piensa en quién vendía leche en polvo aquí antes del tratado.', 'Si ahora llega una más barata de afuera, ¿a quién le compran menos?'] },
      12: q('Un grupo colombiano canta reguetón con palabras de su región. ¿Qué crees que es eso?', [
        no('Algo cien por ciento extranjero', 'Tiene palabras y sonidos de aquí. No es solo de afuera.'),
        no('Algo cien por ciento local', 'El género viajó por el mundo antes de llegar. No es solo de aquí.'),
        si('Una mezcla de lo mundial con lo local'),
      ], 'También viajan costumbres, reglas y problemas.'),
      14: q('¿Qué crees que le trae más plata de afuera a Colombia?', [
        no('Las flores', 'Colombia vende muchas flores, pero no son lo que más plata trae. Busca algo que se saca de la tierra y se acaba.'),
        si('El petróleo y el carbón'),
        no('El banano', 'El banano es importante en Urabá, pero no es lo primero. Piensa en minas y pozos.'),
      ], 'Mira qué vende cada región.'),
      15: { antes: [{ solo: 'cero', di: 'El petróleo sale sobre todo de los Llanos Orientales. Busca el departamento grande de los Llanos que queda junto a Cundinamarca.' }] },
      16: q('Una sequía en otro continente arruina la cosecha de trigo. ¿Puede subir el pan en Colombia?', [
        no('No: el problema fue lejos', 'Colombia compra casi todo su trigo afuera. Si hay menos trigo en el mundo, ¿a qué precio lo compra?'),
        si('Sí, porque baja la oferta de trigo'),
        no('Sí, pero solo si Colombia también tiene sequía', 'No hace falta sequía aquí. Basta con que el trigo que se importa salga más caro.'),
      ], 'Mira cómo viaja el problema.'),
      18: q('Colombia compra más celulares de afuera que antes. ¿Cómo se llama eso?', [
        no('Exportar', 'Exportar es vender afuera. Aquí los celulares entran al país.'),
        si('Importar'),
        no('Arancel', 'El arancel es el impuesto que se puede cobrar. Lo que pasa aquí es comprar afuera.'),
      ], 'Leer al revés cambia toda la respuesta. Mira otros errores.'),
      20: q('Un tratado quita el arancel al maíz importado, que es más barato. ¿Quién tiene más razones para oponerse?', [
        no('Las familias que compran maíz', 'Las familias pagarían menos. ¿Por qué se opondrían?'),
        no('Las empresas que importan maíz', 'Ellas venden más barato y ganan. Estarían a favor.'),
        si('Los que siembran maíz aquí'),
      ], 'Mira la tabla de quién gana y quién pierde.'),
      22: { pistas: ['Piensa quién respira el aire o toma el agua cerca de esas fábricas.', 'Busca el argumento que dice que otros pagan el daño.'] },
    },
    final: { elige: 'Para cerrar: sube mucho el precio mundial del petróleo. ¿Qué lección de hoy te ayuda a prever el efecto en Colombia?', opciones: [
      no('Que el comercio solo afecta a los países ricos', 'Colombia vende petróleo afuera. ¿No le llega nada de ese cambio?'),
      no('Que un cambio lejano nunca se siente aquí', 'Recuerda el trigo y los chips: en una red, lo lejano llega.'),
      si('Que entra más plata, sobre todo a las regiones petroleras'),
    ], bien: 'Lo que entra y sale, quién gana y quién arriesga, y lo lejano que llega: ya lees el comercio.' },
    nota: 'Las cadenas y tratados se cuentan de forma simple. En la realidad intervienen precios, monedas y reglas que aquí no caben.',
  };
})();
;
//#archivo js/tutor-icf-sc-fuentes-1.js
// Clase con tutor de icf-sc-fuentes-1 (qué es una fuente, primaria y secundaria, propósito, contexto y silencios).
// Antes de cada explicación va una predicción con huellas cotidianas (la bisabuela, un aviso, un periódico viejo, un afiche).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-fuentes-1'] = {
    saludo: 'Hoy vas a leer el pasado como un detective: cada fuente es un testigo, y a los testigos se les pregunta quién son, cuándo hablaron y para qué. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Quieres saber cómo vivía tu bisabuela cuando era joven. ¿Qué podría servirte?', [
        no('Solo un libro de historia', 'Un libro ayuda, pero no es lo único. ¿Qué dejó ella misma de su tiempo en los cajones de la casa?'),
        si('Cartas, fotos, recibos y objetos de su época'),
        no('Nada: si no está en internet, no existe', 'Mucho del pasado nunca se subió a internet. ¿Qué guarda un baúl viejo?'),
      ], 'Y cada huella tiene un autor. Mira.'),
      2: q('Sobre 1948 tienes un diario escrito ese año y un libro escrito hoy. ¿Cuál es fuente primaria?', [
        no('El libro, porque es más completo', 'Completo no es lo mismo que cercano. ¿Cuál se escribió mientras pasaban las cosas?'),
        si('El diario de 1948'),
        no('Los dos, porque hablan de 1948', 'Hablar de una época no basta. Fíjate en cuándo se hizo cada uno.'),
      ], 'Y ojo: cercana no quiere decir verdadera.'),
      4: {
        antes: [{ elige: 'Un aviso de 1930 dice: «Compre tierra: aquí no llueve de más». ¿Le crees sin más?', opciones: [
          no('Sí: es de la época', 'Ser de la época no le quita el interés. ¿Qué quería lograr quien pagó el aviso?'),
          si('No: quería vender, hay que compararlo con otras fuentes'),
          no('No: todo aviso viejo es mentira', '«Todo» dice de más. ¿Cómo sabrías si este aviso en particular exagera?'),
        ], bien: 'Mira qué dicen otras dos fuentes del mismo año.' }],
        despues: [{ vamos: 4, otra: 'Es como el anuncio de un apartamento «con vista al mar»: lo escribió quien quiere venderlo. Le crees más cuando un vecino, sin nada que ganar, te dice lo mismo.' }],
      },
      6: q('Un periódico de 1954 dice: «La política no es para damas». ¿Qué conviene hacer al leerlo?', [
        no('Botarlo: es machista', 'Botarlo te deja sin saber cómo pensaba esa época. ¿Qué te dice la frase sobre 1954?'),
        no('Creerle: era la verdad de ese tiempo', 'Era lo que decía ese periódico. ¿Hablaban también las mujeres en él?'),
        si('Ubicarlo en su época y buscar la voz de quienes faltan'),
      ], 'Mira el dato que le da contexto.'),
      8: {
        antes: [{ elige: 'Un afiche del gobierno muestra campos felices y graneros llenos. ¿Para qué pregunta sirve mejor?', opciones: [
          no('Para saber si había pobres', 'Un afiche hecho para convencer esconde lo que no le conviene. ¿Para qué otra pregunta sí es una prueba directa?'),
          si('Para saber qué quería mostrar el gobierno'),
          no('Para nada: tiene interés', 'Hasta lo que exagera dice algo. ¿De quién habla mejor ese afiche?'),
        ], bien: 'La utilidad cambia con la pregunta. Mira.' }],
        despues: [{ vamos: 8, otra: 'Piensa en la foto de perfil de alguien: no prueba cómo es su vida, pero sí muestra cómo quiere que lo vean. Lo mismo pasa con un afiche oficial.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Pregúntate quién escribió el diario y qué le convenía que se creyera. Con eso sabes de quién habla mejor.' }] },
      10: q('Una investigadora quiere saber cómo vivían las mujeres de un pueblo minero hacia 1900, y solo tiene la nómina de la mina. ¿Le sirve?', [
        no('Sí: es de la época', 'Ser de la época no basta. ¿A quiénes les pagaba la mina en ese tiempo?'),
        no('Sí: es un documento oficial', 'Que sea oficial no la vuelve útil para todo. ¿Aparecen ellas en esa lista?'),
        si('Poco: en esa nómina las mujeres no aparecen'),
      ], 'Fíjate en las trampas de las otras opciones.'),
      11: { pistas: ['Necesitas algo de ese tiempo que haya anotado lo que entraba al puerto.', 'Descarta lo que se escribió después o lo que no habla de mercancías.'] },
    },
    final: { elige: 'Para cerrar: encuentras el diario de un hacendado de 1880 que dice que su hacienda era la mejor del valle. ¿Qué haces?', opciones: [
      no('Le crees: es fuente primaria', 'Primaria quiere decir cercana, no verdadera. ¿Qué le convenía decir a él?'),
      si('Miras quién lo escribió y para qué, y lo comparas con otras voces'),
      no('Lo botas: tenía interés', 'Una fuente interesada todavía dice mucho de quien la hizo. ¿Para qué te sirve?'),
    ], bien: 'Cuándo, quién, para qué y de quién calla: así se interroga a un testigo del pasado.' },
    nota: 'Los documentos de los ejemplos son inventados. Las mujeres votaron por primera vez en Colombia en 1957.',
  };
})();
;
//#archivo js/tutor-icf-sc-fuentes-2.js
// Clase con tutor de icf-sc-fuentes-2 (qué prueba una fuente, sus límites, comparar, apoyar o debilitar una tesis).
// Antes de cada explicación va una predicción con datos cotidianos (encuestas, quejas, multas, una ciclorruta).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-fuentes-2'] = {
    saludo: 'Hoy vas a medir cuánto prueba un dato: ni más ni menos de lo que midió. Es lo que hace un buen juez. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Un titular dice «Toda la ciudad quiere ciclorrutas», y la encuesta se hizo en un solo barrio. ¿Qué prueba esa encuesta?', [
        no('Lo mismo que dice el titular', 'El titular habla de toda la ciudad. ¿A cuántos barrios les preguntaron?'),
        si('Solo lo que piensa la gente de ese barrio'),
        no('Nada: las encuestas no sirven', 'La encuesta sí dice algo. La pregunta es hasta dónde llega lo que dice.'),
      ], 'Mira dónde se pasa el titular.'),
      2: q('En la alcaldía hay 40 quejas por ruido. ¿Qué queda probado?', [
        no('Que el barrio es muy ruidoso', 'Se contaron quejas, no decibeles. ¿Qué aparato mide de verdad el ruido?'),
        si('Que 40 veces alguien se quejó'),
        no('Que solo a 40 personas les molesta', 'Quizá otros no se quejan porque es difícil o no sirve. ¿Qué se contó exactamente?'),
      ], 'Cada fuente cuenta una cosa distinta. Mira.'),
      4: q('Una encuesta por internet pregunta si la gente usa internet. Sale 100 % que sí. ¿Qué piensas?', [
        no('Que toda la ciudad tiene internet', 'Mira cómo se hizo la encuesta: ¿quién pudo responderla?'),
        si('Que quien no tiene internet no pudo responder'),
        no('Que la encuesta está mal sumada', 'La suma puede ser exacta. El problema está en a quién llegó.'),
      ], 'El dato es exacto; la conclusión, no. Mira.'),
      5: { antes: [{ solo: 'cero', di: 'El límite de una muestra es a quién no le llega. Piensa quién pasa por ese lugar y quién no pasa nunca.' }] },
      6: {
        antes: [{ elige: 'Una fuente dice que bajaron las multas de tránsito; otra, que subieron los choques. ¿Qué conclusión es prudente?', opciones: [
          no('La gente maneja mejor', 'Esa solo mira la primera fuente. ¿Qué dice la segunda?'),
          si('Bajaron las multas y subieron los choques; falta saber por qué'),
          no('Una de las dos fuentes miente', 'No tienen que mentir para no cuadrar. ¿Pueden bajar las multas por otra razón?'),
        ], bien: 'Mira cómo se comparan.' }],
        despues: [{ vamos: 6, otra: 'Es como un amigo que dice «estudié mucho» y una nota que dice 2.0. No eliges a uno: dices lo que muestran los dos y buscas qué pasó en medio.' }],
      },
      8: {
        antes: [{ elige: 'Tesis: «la ciclorruta bajó los accidentes de la avenida». Ese mismo año pusieron cámaras de velocidad allí. ¿Qué hace ese dato con la tesis?', opciones: [
          no('La apoya: hubo menos accidentes', 'El dato no habla de la ciclorruta. Si las cámaras también frenan a los carros, ¿a quién le das el crédito?'),
          si('La debilita: ofrece otra explicación'),
          no('No pesa: habla de otra cosa', 'Las cámaras sí tienen que ver con chocar o no chocar. ¿Podrían ellas haber bajado los accidentes?'),
        ], bien: 'Mira los demás datos uno por uno.' }],
        despues: [{ vamos: 8, otra: 'Es como sanarte de una gripa: tomaste jarabe, pero también descansaste tres días. ¿Fue el jarabe? Otra causa posible siempre le quita fuerza a la explicación.' }],
      },
      9: { pistas: ['Busca algo que haya cambiado al mismo tiempo que el comedor.', 'Si los niños llegan más fácil al colegio, ¿eso también subiría la asistencia?'] },
      10: q('Las denuncias por robo bajaron 30 % y la alcaldía concluye que hay menos robos. ¿Qué haría falta para sostenerlo?', [
        no('Que el alcalde lo repita en televisión', 'Repetir algo no lo vuelve cierto. ¿Qué otra cosa pudo bajar las denuncias?'),
        no('Nada: 30 % es una cifra grande', 'El tamaño del número no separa las explicaciones. ¿Denunciar y ser robado son lo mismo?'),
        si('Saber si la gente dejó de denunciar'),
      ], 'Mira por qué las otras opciones son trampa.'),
    },
    final: { elige: 'Para cerrar: un gimnasio dice: «El 90 % de nuestros clientes bajó de peso». Solo preguntó a quienes siguen inscritos. ¿Qué falla?', opciones: [
      no('Nada: 90 % es mucho', 'El tamaño no importa si la muestra está torcida. ¿A quién no le preguntaron?'),
      no('Que los números de un gimnasio nunca se creen', '«Nunca» dice de más. El dato puede ser exacto; el problema está en otra parte.'),
      si('Deja por fuera a quienes se fueron, quizá porque no bajaron'),
    ], bien: 'Qué midió, a quién dejó por fuera y qué otra causa cabe: así se pesa una prueba.' },
    nota: 'Los datos de los ejemplos son inventados para practicar. Un estudio serio usa grupos de comparación y muestras al azar.',
  };
})();
;
//#archivo js/tutor-icf-sc-fuentes-3.js
// Clase con tutor de icf-sc-fuentes-3 (caricatura, símbolos, ironía, razones y recursos en un discurso).
// Antes de cada explicación va una predicción con dibujos y frases cotidianas (un puente, una fila, un concejal).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-fuentes-3'] = {
    saludo: 'Hoy vas a leer dibujos que opinan y discursos que quieren convencerte. Aprenderás a ver qué exageran y qué queda cuando quitas los adornos. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En un dibujo, un político es enorme y la gente a su lado es diminuta. ¿Qué crees que quiere decir el autor?', [
        no('Que el político es muy alto', 'Una caricatura no mide estaturas. Si el tamaño es un símbolo, ¿de qué podría ser?'),
        si('Que el político tiene mucho poder y está lejos de la gente'),
        no('Nada: es solo un dibujo gracioso', 'La caricatura hace reír, sí, pero siempre toma partido. ¿Qué te quiere hacer pensar?'),
      ], 'Mira cómo se lee.'),
      2: q('Dibujo: un puente gigante cortado por la mitad, un alcalde sonriente corta la cinta y la gente cruza en canoa. ¿Qué opina el autor?', [
        no('Que el puente quedó muy bonito', 'Mira qué hace la gente para cruzar. ¿Les sirve el puente?'),
        no('Que la gente prefiere la canoa', 'La canoa no es gusto: es lo único que tienen. ¿Por qué no usan el puente?'),
        si('Que se inauguran obras sin terminar'),
      ], 'Fíjate en los tres símbolos.'),
      4: {
        antes: [{ elige: 'Dibujo: una fila que da la vuelta a la manzana. El letrero de la oficina dice «Trámite exprés». ¿Qué se entiende?', opciones: [
          no('Que el trámite es rapidísimo', 'Eso dice el letrero. ¿Qué muestra el dibujo de la fila?'),
          si('Que el trámite es lentísimo'),
          no('Que hay mucha gente feliz', 'Nadie celebra una fila de una cuadra. ¿Qué choca con qué?'),
        ], bien: 'Ese choque tiene nombre. Mira.' }],
        despues: [{ vamos: 4, otra: 'Es como cuando llueve a cántaros y tu amigo dice «¡qué día tan lindo para ir a la playa!». Nadie le cree: lo dice para que entiendas lo contrario.' }],
      },
      6: q('Un candidato dice: «Ellos odian esta ciudad». ¿Eso es una razón para votar por él?', [
        no('Sí: si odian la ciudad, hay que sacarlos', 'Pregúntate qué dato trae la frase. ¿Se puede revisar si alguien «odia» una ciudad?'),
        si('No: ataca a personas y no da ningún dato'),
        no('Sí, si lo dice con mucha fuerza', 'La fuerza de la voz no prueba nada. ¿Qué propone él y con qué lo sostiene?'),
      ], 'Mira cómo se separan razones de recursos.'),
      7: { antes: [{ solo: 'cero', di: 'Hazle tres preguntas a cada frase: ¿habla mal de una persona?, ¿deja solo dos salidas?, ¿trae un dato que se pueda revisar?' }] },
      8: {
        antes: [{ elige: 'Un discurso mezcla una cita de un científico famoso, un dato revisable y un ataque a un rival. ¿Qué sostiene la propuesta?', opciones: [
          no('La cita del famoso', 'Un nombre importante adorna, pero no prueba. ¿Qué pasaría si el famoso se equivocó?'),
          si('El dato que se puede revisar'),
          no('El ataque al rival', 'Hablar mal del otro no dice nada de la propuesta. ¿Qué le da apoyo de verdad?'),
        ], bien: 'Mira cómo queda el esqueleto.' }],
        despues: [{ vamos: 8, otra: 'Piensa en un vendedor que te dice «este celular lo usa un futbolista» y «la otra marca es de gente boba». Ninguna de las dos frases te dice cuánto dura la batería.' }],
      },
      9: { pistas: ['Una razón revisable se puede contar o comprobar.', 'Descarta las frases que se apoyan solo en quién lo dijo.'] },
      11: q('Dibujo: un río lleno de basura con un cartel que dice «Río limpio, gracias a nosotros». ¿Qué critica?', [
        no('Que todos los ríos del país están sucios', 'El dibujo muestra un río, no todos. Busca el choque dentro de la escena.'),
        no('Que hay basura en el río', 'Eso es lo literal. ¿Qué dice el cartel y qué se ve debajo?'),
        si('La propaganda que presume de lo que no cumple'),
      ], 'Mira cómo caen las otras opciones.'),
    },
    final: { elige: 'Para cerrar: un cartel muestra a un estudiante dormido sobre un libro y dice: «Jornada única: más energía para aprender». ¿Qué hace el cartel?', opciones: [
      no('Elogia la jornada única', 'Mira la imagen: ¿el estudiante tiene energía?'),
      si('Usa la ironía para criticarla'),
      no('Informa el horario del colegio', 'No da horas ni datos. ¿Qué choca entre la frase y el dibujo?'),
    ], bien: 'Qué exagera, con qué choca la frase y qué queda sin adornos: así se lee una opinión.' },
    nota: 'Las caricaturas y discursos de los ejemplos son inventados. En la vida real, para entender una caricatura también hay que saber de qué noticia habla.',
  };
})();
;
//#archivo js/tutor-icf-sc-geografia-1.js
// Clase con tutor de icf-sc-geografia-1 (regiones de Colombia, clima y altura, escala de mapas y densidad de población).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-geografia-1'] = {
    saludo: 'Hoy recorremos el territorio colombiano: sus regiones, por qué hace frío en la montaña y cómo se lee un mapa. Yo pregunto primero; tú apuestas.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Colombia está cerca del ecuador. ¿Qué crees que cambia más el clima de un lugar a otro aquí?', [
        no('Las estaciones: invierno y verano', 'Cerca del ecuador no hay estaciones fuertes como en Europa. ¿Qué sí cambia entre Cartagena y Bogotá?'),
        si('La altura'),
        no('La distancia al mar', 'Medellín y Bogotá están lejos del mar y tienen climas distintos. ¿Qué tienen diferente?'),
      ], 'Y una región es una zona con rasgos en común. Mira.'),
      1: q('Colombia tiene seis regiones naturales. ¿Cuál crees que es la más grande, pero con menos gente?', [
        no('La Andina', 'En la Andina vive la mayor parte de la gente del país. Busca una región de selva.'),
        no('La Caribe', 'La Caribe tiene ciudades grandes como Barranquilla y Cartagena. Busca una con muy pocas ciudades.'),
        si('La Amazonía'),
      ], 'Míralas encenderse una por una.'),
      2: { antes: [{ solo: 'cero', di: 'Busca el departamento del occidente que toca el Pacífico y que, por el norte, llega hasta el golfo de Urabá, en el Caribe.' }] },
      4: q('Si subes mil metros por una montaña colombiana, ¿cuánto crees que baja la temperatura?', [
        no('Nada: el clima es igual en todo el país', 'Piensa en Cartagena y Bogotá el mismo día. ¿Sientes lo mismo?'),
        si('Unos seis grados'),
        no('Unos treinta grados', 'Con eso, a 2 000 metros todo estaría congelado. Bogotá está más alto y no lo está.'),
      ], 'Con eso se calcula el clima de cualquier pueblo.'),
      5: { antes: [{ solo: 'cero', di: 'Tres mil metros son tres veces mil. Si cada mil quita unos seis grados, ¿cuántos grados quitan los tres?' }] },
      6: q('Un mapa de lluvias y un mapa de carreteras del mismo país, ¿muestran lo mismo?', [
        no('Sí: todo mapa muestra todo', 'Si un mapa lo mostrara todo, no se podría leer. ¿Qué tiene que hacer quien lo dibuja?'),
        si('No: cada mapa escoge qué mostrar'),
        no('Sí, pero con colores distintos', 'No es solo el color: uno tiene ríos y nubes, el otro vías. Cada uno deja cosas por fuera.'),
      ], 'Y además escoge a qué escala. Mira.'),
      7: { pistas: ['Pasa primero los 50 000 cm de cada centímetro a metros.', 'Si un centímetro son 500 metros, ¿cuántos metros son cuatro?'] },
      8: q('Hoy en Colombia, ¿dónde crees que vive la mayoría de la gente?', [
        no('En el campo, en veredas', 'Eso era así hace mucho. Muchas familias se movieron a las ciudades en el siglo XX.'),
        si('En las ciudades'),
        no('Repartida igual entre campo y ciudad', 'No hay empate: de cada cuatro personas, la mayoría está en un solo lado.'),
      ], 'La población se concentra, se mueve y envejece.'),
      9: {
        antes: [{ elige: 'Un departamento enorme de la Amazonía y uno pequeño del Caribe. ¿Cuál crees que tiene más personas por kilómetro cuadrado?', opciones: [
          no('El enorme, porque cabe más gente', 'Que quepa más no quiere decir que haya más. ¿Qué tan llena está la Amazonía de ciudades?'),
          si('El pequeño del Caribe'),
          no('Los dos igual', 'Densidad es gente entre área. Si el área es muy distinta y la gente también, ¿saldría igual?'),
        ], bien: 'Míralo en el mapa de densidad.' }],
        despues: [{ vamos: 9, otra: 'Densidad es qué tan apretados están: diez personas en un ascensor están más apretadas que cien en un estadio, aunque sean menos.' }],
      },
      10: { pistas: ['Divide la gente de cada lugar entre sus kilómetros cuadrados.', 'Compara los dos resultados: ¿cuál da más personas por km²?'] },
      11: {
        antes: [{ elige: 'En un mapa a escala 1 : 100 000, ¿cuánto vale en la realidad cada centímetro del mapa?', opciones: [
          no('100 metros', 'Son 100 000 centímetros. ¿Cuántos centímetros tiene un metro?'),
          si('Un kilómetro'),
          no('100 kilómetros', 'Te pasaste: 100 000 cm son 1 000 metros. ¿Cuántos kilómetros son mil metros?'),
        ], bien: 'Con eso, mira cómo se saca el área y la densidad.' }],
        despues: [{ vamos: 11, otra: 'Es como una receta en miniatura: primero pasas cada medida a tamaño real, y solo después cocinas. Si cocinas con las medidas del mapa, todo sale mal.' }],
      },
      12: { antes: [{ solo: 'cero', di: 'Ve en orden: convierte cada lado a kilómetros, multiplica para el área y al final divide la gente entre esa área.' }], pistas: ['A escala 1 : 50 000, cada centímetro es medio kilómetro.', 'Con los lados en kilómetros, el área sale pequeña. Divide 900 entre ella.'] },
      13: q('A un municipio llegan muchas familias jóvenes desde el campo. ¿Qué crees que va a necesitar más?', [
        no('Más hogares para ancianos', 'Llegan jóvenes, no viejos. ¿Qué traen las familias jóvenes?'),
        si('Más colegios y vivienda'),
        no('Nada: la población no cambia', 'Llegó más gente al mismo espacio. Algo tiene que cambiar.'),
      ], 'Mira cómo se descartan las otras.'),
      15: { pistas: ['En una pirámide de población, abajo van los más jóvenes.', 'Si la base es ancha, hay muchos de esas edades. ¿Qué necesitan?'] },
    },
    final: { elige: 'Para cerrar: un pueblo andino a 2 000 m crece rápido porque llegan familias del campo. ¿Qué dos datos de esta lección lo describen?', opciones: [
      no('Clima caliente y densidad que baja', 'A 2 000 m hace más fresco que en la costa, y con más gente en el mismo espacio la densidad no baja.'),
      si('Clima más fresco que en la costa y densidad que sube'),
      no('Clima igual al de la costa y densidad igual', 'La altura sí cambia el clima, y llegó gente nueva. Ninguno de los dos queda igual.'),
    ], bien: 'Regiones, altura, escala y población: ya lees el territorio.' },
    nota: 'La regla de unos seis grados por cada mil metros es aproximada. El clima también depende de vientos, lluvias y vegetación.',
  };
})();
;
//#archivo js/tutor-icf-sc-geografia-2.js
// Clase con tutor de icf-sc-geografia-2 (recursos naturales, sostenibilidad, quién gana y quién paga en un territorio).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-geografia-2'] = {
    saludo: 'Hoy vas a entender cómo usar la naturaleza sin acabarla y por qué una decisión en la montaña le llega a la ciudad. Yo pregunto; tú apuestas primero.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Un bosque y un pozo de petróleo. Si los usas durante muchos años, ¿cuál crees que puede volver a crecer?', [
        no('El petróleo, si se espera un poco', 'El petróleo tardó millones de años en formarse. ¿Tu vida alcanza para esperarlo?'),
        si('El bosque, si no se tala demasiado rápido'),
        no('Ninguno de los dos', 'Los árboles sí vuelven a crecer con el tiempo. La pregunta es a qué ritmo se cortan.'),
      ], 'A eso se le llama renovable y no renovable.'),
      1: { pistas: ['Pregúntate cuál tardó millones de años en formarse bajo tierra.', 'Si lo sacas y lo quemas, ¿vuelve a crecer en tu vida?'] },
      2: q('Los peces de un río se reproducen cada año. Si se pescan más de los que nacen, ¿qué crees que pasa?', [
        no('Nada: los peces son renovables', 'Renovable quiere decir que se repone, pero a su ritmo. ¿Qué pasa si sacas más rápido?'),
        si('Se acaban igual'),
        no('Nacen más para compensar', 'Los peces no saben que los están pescando. Nacen a su ritmo, no al tuyo.'),
      ], 'Renovable no es infinito. Mira.'),
      3: { antes: [{ solo: 'cero', di: 'Piensa en una cuenta de ahorros: entra un poco cada mes y sacas más. ¿Qué le pasa al saldo con el tiempo?' }] },
      4: q('Una mina da mucho empleo, pero envenena el río del pueblo. ¿Es sostenible?', [
        no('Sí, porque da empleo', 'El empleo es una sola pata. ¿Qué pasa con la gente que toma agua de ese río?'),
        no('Sí, si gana mucha plata', 'Ganar plata no arregla el río envenenado. ¿Cuántas cosas debe cuidar lo sostenible?'),
        si('No: le falla la pata del ambiente'),
      ], 'Lo sostenible se para en tres patas.'),
      5: { pistas: ['Revisa en cada proyecto si da ingreso, si incluye a la gente y si cuida el lugar.', 'Descarta los que fallan en alguna de las tres.'] },
      6: q('Se construye una carretera nueva. ¿Crees que todos ganan con ella?', [
        no('Sí: las carreteras siempre benefician a todos', 'Piensa en quien vivía justo donde pasa la vía. ¿Ganó o perdió?'),
        si('No: unos ganan y otros pierden'),
        no('No: nadie gana con una carretera', 'Alguien gana tiempo, ventas o un servicio. Pero no todos ganan lo mismo.'),
      ], 'Pregunta quién gana, quién pierde y quién decide.'),
      8: {
        antes: [{ elige: 'Arriba en la montaña alguien tala el bosque para poner ganado. ¿Dónde crees que se siente el costo?', opciones: [
          no('Solo en la finca de quien taló', 'El agua que cae allí no se queda en la finca. ¿Hacia dónde corre?'),
          si('Río abajo, en otros pueblos'),
          no('En ninguna parte: talar no tiene costo', 'Sin bosque, el agua baja de golpe o se acaba. Alguien lo nota.'),
        ], bien: 'Mira cómo el costo viaja con el agua.' }],
        despues: [{ vamos: 8, otra: 'Es como el vecino del piso de arriba que deja la llave abierta: él se ahorra el trabajo de cerrarla, pero el agua le cae al de abajo.' }],
      },
      9: {
        antes: [{ elige: 'El agua de los grifos de Bogotá, ¿de dónde crees que sale en su mayor parte?', opciones: [
          no('De pozos debajo de la ciudad', 'La mayor parte viene de lejos, por túneles y tubos. Piensa en una montaña con mucha agua.'),
          si('De un páramo lejos de la ciudad'),
          no('Del mar, después de quitarle la sal', 'Bogotá está a más de 2 500 metros y lejos del mar. Sería carísimo subirla.'),
        ], bien: 'Mira el caso real.' }],
        despues: [{ vamos: 9, otra: 'Piensa en una huerta que te da comida y que cuida un vecino: si quieres seguir comiendo de ella, tiene sentido ayudarle con el abono.' }],
      },
      10: { pistas: ['Recuerda el caso de Bogotá: ¿dónde nace el agua y quién la usa?', 'Busca la razón que conecta el páramo con lo que sale por los grifos del pueblo.'] },
      11: q('Van a sembrar palma en unos humedales para dar empleo. ¿Qué pregunta ayuda más a saber si es sostenible?', [
        no('¿Cuánta plata dará el primer año?', 'Eso mira una sola pata y por poco tiempo. ¿Qué pasa con el humedal y la gente?'),
        no('¿Al alcalde le gusta el proyecto?', 'Que a alguien le guste no mide nada del lugar. Busca una pregunta con datos.'),
        si('¿Qué pasa con la gente, la economía y el humedal a la vez?'),
      ], 'Mira cómo se descartan las demás.'),
      13: { pistas: ['Busca primero cuál es la mayor fuente de gases en ese país.', 'Una buena medida ataca esa fuente sin dejar sin sustento a la gente.'] },
    },
    final: { elige: 'Para cerrar: un pueblo de río abajo paga para que una vereda de arriba cuide su bosque. ¿Qué idea de la lección explica ese acuerdo?', opciones: [
      no('Que el bosque es no renovable', 'Un bosque sí se repone si se cuida. El acuerdo responde a otra cosa.'),
      si('Que quien usa el recurso y quien lo cuida viven en lugares distintos'),
      no('Que solo importa la pata económica', 'El acuerdo cuida el agua y a la gente de arriba. No es solo plata.'),
    ], bien: 'Usar con medida, tres patas y mirar la cuenca entera.' },
    nota: 'Los ejemplos se simplificaron. Un páramo, una represa o un cultivo tienen más efectos de los que caben aquí.',
  };
})();
;
//#archivo js/tutor-icf-sc-historia-1.js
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
;
//#archivo js/tutor-icf-sc-historia-2.js
// Clase con tutor de icf-sc-historia-2 (siglo XIX: federalismo y centralismo, partidos, constituciones, guerras y Panamá).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-historia-2'] = {
    saludo: 'Hoy vas a ver cómo Colombia, recién independiente, se armó y se desarmó varias veces en el siglo XIX. Yo pregunto primero y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Se ganó la independencia. ¿Ya estaba listo el país?', [
        no('Sí: solo faltaba celebrar', 'Ganar una guerra no dice quién va a mandar ni cómo. ¿Quién hacía las leyes ahora?'),
        si('No: faltaba decidir quién manda, cómo y desde dónde'),
        no('Sí: se siguió con el gobierno de España', 'Precisamente se querían reglas propias. ¿Quién iba a decidirlas ahora?'),
      ], 'Mira las dos maneras de repartir el poder.'),
      1: { antes: [{ solo: 'cero', di: 'Una pista para siempre: si el poder se reparte entre las regiones, es federalismo; si se concentra en la capital, es centralismo.' }] },
      2: q('Si te tocara escribir la constitución de un país nuevo en el siglo XIX, ¿qué preguntas causarían más pelea?', [
        no('El himno y la bandera', 'Eso se decide, pero rara vez lleva a una guerra. ¿Qué toca el poder de verdad?'),
        si('Centro o regiones, el lugar de la Iglesia y quién vota'),
        no('Solo cuánto cobrar de impuestos', 'Los impuestos importaban, pero había peleas más hondas sobre el poder y las creencias.'),
      ], 'Mira las tres preguntas del siglo.'),
      4: {
        antes: [{ elige: 'En un país federal, ¿quién tiene mucho poder?', opciones: [
          no('Solo el presidente en la capital', 'Eso describe lo contrario. ¿Qué pasa cuando cada región hace sus propias leyes?'),
          si('Cada estado, con su gobierno y sus leyes'),
          no('Nadie: no hay gobierno', 'Sí hay gobierno, solo que repartido. ¿Entre quiénes?'),
        ], bien: 'Mira cómo osciló Colombia.' }],
        despues: [{ vamos: 4, otra: 'Piensa en dos edificios: en uno, la administración decide todo; en el otro, cada piso pone sus reglas y hasta su vigilante. Colombia pasó del segundo al primero en 1886.' }],
      },
      6: q('A mediados del siglo XIX nacen dos partidos. ¿En qué crees que se diferenciaban más?', [
        no('En el color de su bandera, nada más', 'Había ideas de fondo, no solo colores. ¿Qué pensaba cada uno sobre el poder?'),
        si('En el poder del centro y el lugar de la Iglesia'),
        no('En que uno quería volver a depender de España', 'Ninguno pedía volver a la Colonia. ¿Qué discutían sobre las regiones y la religión?'),
      ], 'Mira lo que defendía cada uno, en general.'),
      8: {
        antes: [{ elige: 'Un zapatero de Bogotá, hacia 1850, ve llegar zapatos baratos de Europa. ¿Qué idea liberal lo molestaba?', opciones: [
          no('Separar la Iglesia del Estado', 'Eso no le quita ventas a un zapatero. ¿Qué idea abría la puerta a lo importado?'),
          si('El comercio libre, con pocos impuestos a lo importado'),
          no('El federalismo', 'Que las regiones manden no trae zapatos de Europa. ¿Qué regla hacía más baratos los importados?'),
        ], bien: 'Compáralos punto por punto.' }],
        despues: [{ vamos: 8, otra: 'Piensa en dos grupos del consejo estudiantil: uno quiere que el rector decida todo; el otro, que cada curso decida. Y dentro de cada grupo hay quien piensa distinto. Así eran los partidos.' }],
      },
      10: q('Entre 1863 y 1886, ¿cómo crees que cambió el poder en Colombia?', [
        no('Siguió igual de repartido', 'Mira qué pasó con los nueve estados en 1886. ¿Siguieron con ejército propio?'),
        si('Pasó de las regiones al centro'),
        no('Pasó del centro a las regiones', 'Revisa el orden: ¿cuál fue federal, la de 1863 o la de 1886?'),
      ], 'Mira el péndulo.'),
      12: q('En el siglo XIX, ¿quién escribía casi siempre una constitución nueva?', [
        no('Todo el pueblo, votando', 'Aún no votaban todos. ¿Qué pasaba justo antes de cada constitución nueva?'),
        si('El bando que ganaba la guerra'),
        no('Un tribunal de otro país', 'Las constituciones se hacían aquí. ¿Quién quedaba con el poder después de cada guerra?'),
      ], 'Mira el caso de 1886.'),
      14: q('¿Por qué crees que Panamá pudo separarse en 1903?', [
        no('Solo porque Estados Unidos lo quiso', '«Solo» es trampa. ¿Cómo estaba Colombia justo después de 1902?'),
        si('Por el interés de Estados Unidos y un país debilitado por la guerra'),
        no('Porque Colombia se la vendió', 'No hubo una venta. ¿Qué había pasado en Colombia entre 1899 y 1902?'),
      ], 'Mira la cadena de hechos.'),
      16: { pistas: ['Primero los estados con mucho poder; luego el poder vuelve a la capital.', 'Después del giro al centro vienen la guerra más larga y, al final, la pérdida de territorio.'] },
      17: {
        antes: [{ elige: 'En 1821 la Gran Colombia incluía lo que hoy son cuatro países. ¿Cuándo se separaron Venezuela y Ecuador?', opciones: [
          no('En 1903, junto con Panamá', 'Son dos momentos distintos, separados por más de setenta años. ¿Cuál fue antes?'),
          si('En 1830'),
          no('En 1819, con la batalla de Boyacá', 'En Boyacá se aseguró la independencia, y la Gran Colombia se organizó después. ¿Se iban a ir antes de que existiera?'),
        ], bien: 'Míralo sobre el mapa real.' }],
        despues: [{ vamos: 17, otra: 'Piensa en amigos que alquilan juntos una casa grande: a los años, dos se van porque no se entienden; mucho después, otro se va cuando la casa está en ruinas y un vecino poderoso le ofrece ayuda.' }],
      },
      18: { antes: [{ solo: 'cero', di: 'Busca el territorio angosto que une a Suramérica con Centroamérica, donde hoy pasa un canal entre dos océanos.' }] },
      19: q('Una opción dice: «Panamá se separó en 1830, junto con Venezuela y Ecuador». ¿Qué falla?', [
        no('Nada: los tres se fueron juntos', 'Venezuela y Ecuador se fueron en un momento; Panamá, en otro muy posterior. ¿Lo recuerdas?'),
        si('Junta dos momentos: Panamá se fue en 1903'),
        no('Que Panamá nunca fue parte de Colombia', 'Panamá sí formaba parte de la Nueva Granada. La pregunta es cuándo se separó.'),
      ], 'Mira otros errores que quitan puntos.'),
      21: q('Un acuerdo de 1887 le da a la Iglesia católica un papel central en la educación. ¿Con qué proceso lo relacionas?', [
        no('Con el Olimpo Radical', 'Los radicales querían alejar a la Iglesia del Estado. ¿Les habría gustado ese acuerdo?'),
        no('Con la Constitución de 1991', 'Revisa la fecha: falta más de un siglo. ¿Qué gobierno había justo en 1887?'),
        si('Con la Regeneración'),
      ], 'Mira cómo se descartan las otras.'),
      22: { pistas: ['Nueve estados con poder propio: ¿centro o regiones?', 'Revisa también que la fecha de cada opción cuadre con 1863.'] },
    },
    final: { elige: 'Para cerrar: un periódico de 1890 cuenta que el presidente nombra a los gobernadores de los departamentos. ¿Qué te dice eso?', opciones: [
      no('Que el país era federal', 'En un país federal cada región elige y manda. ¿Quién nombra aquí?'),
      si('Que el poder estaba en el centro, como lo dejó la Constitución de 1886'),
      no('Que ya regía la Constitución de 1991', 'Revisa la fecha: ¿qué constitución regía en 1890?'),
    ], bien: 'Centro o regiones, Iglesia, partidos, guerras y un mapa que se encoge: ya lees el siglo XIX.' },
    nota: 'Liberales y conservadores se resumen en ideas generales; dentro de cada partido había alas moderadas y radicales que a veces pactaban entre sí.',
  };
})();
;
//#archivo js/tutor-icf-sc-historia-3.js
// Clase con tutor de icf-sc-historia-3 (Colombia en el siglo XX: huelgas, la Violencia, Frente Nacional, 1991, víctimas y paz).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-historia-3'] = {
    saludo: 'Hoy recorremos el siglo XX colombiano: de una huelga reprimida a un acuerdo de paz. Yo pregunto primero y tú piensas; después lo vemos juntos.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Unos obreros de una fábrica quieren un mejor salario. ¿Qué crees que es una **huelga**?', [
        no('Que cada obrero renuncie por su cuenta', 'Si cada uno se va solo, el dueño contrata a otro y ya. ¿Qué pesa más: uno que se va o todos que se detienen?'),
        si('Que paren el trabajo todos juntos para exigir algo'),
        no('Que los obreros se tomen la fábrica a la fuerza', 'Eso ya sería otra cosa, con armas o violencia. Piensa en algo más sencillo que pueden hacer con los brazos cruzados.'),
      ], 'Esa y otras palabras del siglo te van a servir. Mira.'),
      2: q('El 9 de abril de 1948 asesinaron a Gaitán y la violencia creció. ¿Crees que ese día **empezó** la violencia entre partidos?', [
        no('Sí, antes de ese día había paz', 'En el siglo XIX ya hubo guerras entre los dos partidos. ¿Una rivalidad así desaparece y vuelve de golpe?'),
        si('No, ya venía de antes y ese día la multiplicó'),
        no('No, empezó mucho después, con las guerrillas', 'Las guerrillas llegaron más tarde. Antes de ellas, ¿quiénes se mataban en el campo?'),
      ], 'Un hecho grande puede agravar algo que ya existía.'),
      4: {
        antes: [{ elige: 'En 1928, en Ciénaga, los trabajadores de las bananeras hicieron huelga. ¿Qué crees que pasó?', opciones: [
          no('La empresa les subió el sueldo de inmediato', 'Este capítulo habla de fechas que el país «todavía recuerda». ¿Se recuerda así un aumento de sueldo?'),
          no('Los huelguistas atacaron al ejército', 'Ellos estaban parados, sin trabajar. Piensa quién tenía las armas ese día.'),
          si('El ejército disparó contra los huelguistas'),
        ], bien: 'Esa es la primera de cinco fechas en el mapa.' }],
        despues: [{ vamos: 4, otra: 'Piensa en estas fechas como las cicatrices de un cuerpo: cada una recuerda una herida y el lugar donde ocurrió, y la última es el intento de cerrarlas.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Ciénaga queda en la costa Caribe, cerca de Santa Marta. Busca el departamento que tiene a Santa Marta como capital.' }] },
      6: q('Entre 1946 y 1958 hubo una ola de muertes en el campo colombiano. ¿Quiénes crees que se enfrentaban?', [
        no('Guerrillas y paramilitares', 'Esos grupos aparecieron después. En esos años, la pelea era por el color político de cada vecino.'),
        si('Liberales y conservadores'),
        no('Colombia y un país vecino', 'No fue una guerra con otro país: los muertos eran vecinos de las mismas veredas.'),
      ], 'A ese tiempo se le llama la Violencia, con mayúscula.'),
      8: q('Para acabar la guerra entre dos partidos, ellos pactaron turnarse el poder. ¿Qué problema crees que trajo eso?', [
        no('Ninguno: todos quedaron contentos', 'Turnarse entre dos sirve a esos dos. ¿Y quién no era de ninguno de los dos?'),
        no('Que los dos partidos siguieron en guerra', 'Lo que buscaban sí lo lograron en buena parte. El problema fue con otros, no entre ellos.'),
        si('Que los demás grupos quedaron por fuera'),
      ], 'Una solución para dos puede ser una puerta cerrada para el resto.'),
      9: { pistas: ['Piensa quiénes podían ganar cargos en esos años.', 'Él no era liberal ni conservador. ¿Tenía puerta de entrada?'] },
      10: { pistas: ['Ubica primero la huelga de 1928 y el 9 de abril de 1948.', 'El pacto de dos partidos vino antes que la Constitución que abrió la puerta a todos.'] },
      11: {
        antes: [{ elige: 'Si los cargos del gobierno se reparten por mitades entre dos partidos durante dieciséis años, ¿qué pasa con un tercer partido?', opciones: [
          no('Gana si saca muchos votos', 'Si el pacto ya decía de quién era cada turno, ¿de qué le servían los votos a un tercero?'),
          si('No puede llegar al gobierno por las urnas'),
          no('Se le da un turno también', 'El pacto era entre liberales y conservadores. Nadie más estaba en el reparto.'),
        ], bien: 'Ahí está el costo. Mira las ventajas y lo que vino después.' }],
        despues: [{ vamos: 11, otra: 'Es como dos hermanos que se turnan el control del televisor para no pelear: dejan de pelear entre ellos, pero los primos nunca lo tocan, y se cansan.' }],
      },
      13: q('A finales de los ochenta, ¿quiénes crees que propusieron cambiar la Constitución?', [
        no('Los dos partidos del Frente Nacional', 'Ellos estaban cómodos con las reglas viejas. ¿Quién tenía más ganas de cambiarlas?'),
        si('Unos estudiantes'),
        no('Un gobierno militar', 'En esos años no gobernaban los militares. Busca a gente joven, sin cargos.'),
      ], 'La idea fue una papeleta de más en las elecciones.'),
      15: q('En el conflicto armado colombiano, ¿quiénes crees que pusieron la mayoría de las víctimas?', [
        no('Los soldados y los guerrilleros', 'Ellos tenían armas y sufrieron, sí. Pero piensa en Bojayá: ¿quiénes estaban en la iglesia?'),
        si('La población civil, que no tenía armas'),
        no('Los políticos de Bogotá', 'Hubo políticos asesinados, pero son pocos frente a todo el país. ¿Quién vivía en las zonas de guerra?'),
      ], 'Y la paz se ha intentado varias veces. Mira.'),
      17: {
        antes: [{ elige: 'En 2016 ganó el No en el plebiscito sobre el acuerdo. ¿Qué es lo primero que conviene mirar antes de decir qué piensa el país?', opciones: [
          no('Solo quién ganó', 'Si votó poca gente, ganar no dice lo que piensa todo el país. ¿Qué dato falta?'),
          si('Cuánta gente votó'),
          no('Qué dijeron los noticieros', 'Los noticieros opinan. El resultado se lee con números: ¿cuál primero?'),
        ], bien: 'Mira cómo se lee ese resultado paso a paso.' }],
        despues: [{ vamos: 17, otra: 'Es como una encuesta en tu colegio a la que solo responden tres de cada diez: lo que ganó es lo que piensan esos tres, no el colegio entero.' }],
      },
      18: { antes: [{ solo: 'cero', di: 'Hay dos datos distintos: cuántos votaron y quién ganó entre los que votaron. «La mayoría de los colombianos» habla del país entero.' }] },
      19: q('La tierra mal repartida y el narcotráfico aparecen en el conflicto. ¿Cuál llegó cuando la guerra ya existía y la alargó?', [
        no('La tierra mal repartida', 'La tierra fue un problema desde el principio. Busca lo que llegó después y trajo dinero.'),
        si('El narcotráfico'),
        no('Los dos al mismo tiempo, desde el inicio', 'Uno estaba en el fondo desde antes; el otro creció en los años setenta y ochenta. No son iguales.'),
      ], 'Originar y alimentar son cosas distintas.'),
      20: { pistas: ['Pregúntate qué existía antes de que empezaran las guerrillas.', 'Busca lo que trajo dinero a los grupos armados cuando ya peleaban.'] },
      21: q('Un testimonio dice: «Nos sacaron de la finca en una noche». ¿Qué palabras pesan más para responder?', [
        no('«En una noche»', 'La hora importa poco. Fíjate en quién decide que se vayan.'),
        si('«Nos sacaron»'),
        no('«La finca»', 'La finca dice de dónde venían, pero no cómo salieron. ¿Salieron por gusto?'),
      ], 'Mira cómo esas palabras tumban las opciones malas.'),
    },
    final: { elige: 'Para cerrar: un amigo dice que el conflicto colombiano empezó con el narcotráfico y que la Constitución de 1991 lo terminó. ¿Qué le respondes?', opciones: [
      no('Tiene razón en las dos cosas', 'Recuerda la tierra, el Frente Nacional y todo lo que pasó después de 1991. ¿Cuadra?'),
      no('Solo se equivoca en lo de 1991', 'Lo del narcotráfico también falla: llegó a alimentar algo que ya existía.'),
      si('Se equivoca en las dos: tuvo varias causas y la guerra siguió después de 1991'),
    ], bien: 'Varias causas, varios actores, víctimas civiles e intentos de paz: así se lee el siglo XX.' },
    nota: 'La historia del siglo XX colombiano tiene muchos más hechos y actores. Aquí van los que más se preguntan; las cifras son aproximadas.',
  };
})();
;
//#archivo js/tutor-icf-sc-modelos-1.js
// Clase con tutor de icf-sc-modelos-1 (poder, legal y legítimo, Estado, gobierno y nación, clase, etnia, género y cultura).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-modelos-1'] = {
    saludo: 'Hoy vas a entender de dónde sale el poder y por qué no es lo mismo mandar que ser aceptado. Yo pregunto primero; tú apuestas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En tu barrio, la gente respeta lo que decide la junta de acción comunal, sin miedo y sin que les paguen. ¿Por qué crees que obedecen?', [
        no('Por miedo a un castigo', 'Dijimos que no hay miedo. ¿Qué otra razón tendrían para hacer caso?'),
        no('Porque la junta les paga', 'Tampoco hay pago. Piensa en lo que la gente piensa de la junta.'),
        si('Porque reconocen que la junta tiene derecho a decidir'),
      ], 'El poder puede salir de varios lugares. Mira.'),
      2: q('Hay elecciones y cambia el presidente. ¿Qué crees que cambió: el Estado o el gobierno?', [
        no('El Estado', 'Al día siguiente siguen los jueces, las leyes y los ministerios. ¿Desapareció el Estado?'),
        si('El gobierno'),
        no('La nación', 'La nación es el grupo que comparte historia y lengua. ¿Cambia eso con unas elecciones?'),
      ], 'Tres palabras que se confunden. Mira.'),
      3: { pistas: ['Pregúntate qué cambia cada cuatro años y qué sigue igual.', 'La nación es lo que se siente: historia, lengua, costumbres.'] },
      4: {
        antes: [{ elige: 'Un alcalde ganó limpio las elecciones, pero casi nadie acepta lo que hace. ¿Cómo describes su poder?', opciones: [
          no('Ilegal', 'Ganó siguiendo las reglas. ¿Rompió alguna norma?'),
          si('Legal, pero poco legítimo'),
          no('Legítimo, pero ilegal', 'Es al revés: cumplió la norma, lo que le falta es que lo acepten.'),
        ], bien: 'Legal y legítimo no son lo mismo. Mira.' }],
        despues: [{ vamos: 4, otra: 'Un árbitro puede pitar según el reglamento (legal) y aun así el estadio entero no le cree (poco legítimo). Las dos cosas se miden por separado.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Legal: se hizo según la norma. Legítimo: la gente lo acepta como justo. Busca el caso que cumple lo primero y le falta lo segundo.' }] },
      6: q('Alguien dice: «En ese pueblo comen raro; nuestra comida sí es la normal». ¿Qué está haciendo?', [
        no('Respetando la otra cultura', 'Llamar raro a lo ajeno no es respetarlo. ¿Con qué medida está juzgando?'),
        si('Juzgando lo ajeno con la medida propia'),
        no('Describiendo un dato científico', 'Que una comida sea «normal» no se mide en un laboratorio. Es una opinión desde su costumbre.'),
      ], 'Clase, etnia, género y cultura: mira las capas.'),
      8: {
        antes: [{ elige: 'Hace mucho, una ley permitía la esclavitud. ¿Era legítima solo porque era legal?', opciones: [
          no('Sí: si es ley, es justa', 'Muchas leyes se han cambiado porque eran injustas. ¿Ley y justicia son lo mismo?'),
          si('No: legal y legítimo pueden separarse'),
          no('No, porque nunca fue legal', 'Sí fue legal: una ley la permitía hasta 1851. El punto está en otra parte.'),
        ], bien: 'Mira las cuatro combinaciones.' }],
        despues: [{ vamos: 8, otra: 'Piensa en una tabla de dos por dos: arriba, ¿cumple la norma?; al lado, ¿la gente lo acepta? Cada caso cae en una de las cuatro casillas.' }],
      },
      9: { pistas: ['Revisa la fecha que da el enunciado antes de elegir.', 'Busca la opción que separa lo que decía la ley de lo que es justo.'] },
      10: q('Un grupo armado manda en un pueblo y la gente obedece por miedo. ¿Qué concepto lo describe?', [
        no('Legitimidad', 'Obedecer por miedo no es aceptar. ¿La gente reconoce su derecho a mandar?'),
        no('Estado de derecho', 'En un Estado de derecho el que manda también está bajo la ley. ¿Este grupo lo está?'),
        si('Poder por la fuerza'),
      ], 'Mira cómo se descartan las palabras que se confunden.'),
      11: { pistas: ['Separa a las personas que se fueron de lo que siguió funcionando.', 'El gobierno son quienes mandan ahora; el Estado es la organización que queda.'] },
      12: { pistas: ['Compara la posición de los abuelos con la de la nieta.', 'Busca el concepto que habla de pasar de un lugar social a otro.'] },
    },
    final: { elige: 'Para cerrar: un líder indígena es reconocido por su comunidad aunque no tiene cargo oficial. ¿Qué concepto de hoy describe su poder?', opciones: [
      no('Poder por la fuerza', 'No obligan a nadie con armas ni castigos. ¿De dónde sale que le hagan caso?'),
      no('Poder por el dinero', 'No paga para que le obedezcan. Busca otra fuente.'),
      si('Legitimidad, aunque no tenga cargo legal'),
    ], bien: 'Poder, legal y legítimo, Estado y gobierno, y las capas de cada persona.' },
    nota: 'Los conceptos se separan para entenderlos; en la vida real el poder suele mezclar fuerza, dinero y reconocimiento.',
  };
})();
;
//#archivo js/tutor-icf-sc-modelos-2.js
// Clase con tutor de icf-sc-modelos-2 (modelos de sociedad, lógicas del Estado, evaluar decisiones, igualdad de oportunidades y de resultados).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-modelos-2'] = {
    saludo: 'Hoy vas a comparar formas de organizar una sociedad sin perderte en los nombres. Yo pregunto antes de cada idea; tú apuestas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('La maqueta de una casa no tiene tubos ni enchufes. ¿Sirve para algo?', [
        no('No: si no tiene todo, no sirve', 'Un mapa tampoco tiene cada piedra, y te lleva a donde vas. ¿Para qué se hace una maqueta?'),
        si('Sí: deja ver si caben los cuartos'),
        no('Sí, para vivir en ella', 'Es de cartón y pequeña. Sirve para pensar, no para habitar.'),
      ], 'Eso es un modelo. Mira.'),
      2: q('Un mapa de Colombia no muestra cada árbol. ¿Por qué crees que eso es útil?', [
        no('No es útil: es un mapa mal hecho', 'Si mostrara cada árbol sería del tamaño del país. ¿Podrías usarlo?'),
        si('Porque simplificar deja comparar lo importante'),
        no('Porque los árboles no importan', 'Sí importan, pero no para esa pregunta. Un modelo escoge según lo que quiere responder.'),
      ], 'Con unas pocas preguntas se compara cualquier propuesta.'),
      4: {
        antes: [{ elige: 'Una propuesta dice: «que cada uno compita y el Estado se meta lo menos posible». ¿Qué valor pone primero?', opciones: [
          no('La igualdad', 'La igualdad pediría repartir para emparejar. ¿Esta propuesta reparte?'),
          si('La libertad'),
          no('La comunidad', 'La comunidad pondría a decidir al grupo y sus costumbres. Aquí cada uno va por su lado.'),
        ], bien: 'Mira las cuatro lógicas.' }],
        despues: [{ vamos: 4, otra: 'Piensa en cómo repartir una torta en una fiesta: que cada uno tome lo que alcance, partirla igual, que sea de todos o que la familia decida según la costumbre.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Pregúntate en cada medida quién decide: el mercado con competencia, el Estado que reparte o la comunidad en asamblea.' }] },
      6: q('Un municipio decide cobrar el bus escolar. ¿Qué crees que conviene preguntar primero para evaluarlo?', [
        no('Si al alcalde le parece bien', 'Que le guste a alguien no evalúa nada. ¿Qué mira una buena evaluación?'),
        si('Quién gana y quién queda por fuera'),
        no('Cuánto cuesta un bus nuevo', 'El costo importa, pero solo es una parte. Falta ver a quién le sirve y a quién no.'),
      ], 'Valor, beneficio y costo. Mira.'),
      7: { pistas: ['Desde la igualdad, la pregunta es a quién deja por fuera.', 'Piensa en los estudiantes que no están entre los mejores.'] },
      8: {
        antes: [{ elige: 'Dos políticos dicen «igualdad». Uno pide becas para que todos arranquen parejo; el otro, un ingreso mínimo para todos. ¿Piden lo mismo?', opciones: [
          no('Sí: los dos dicen igualdad', 'La palabra es la misma, pero mira qué hace cada medida y en qué momento.'),
          si('No: uno mira el arranque y el otro la llegada'),
          no('No: uno pide igualdad y el otro libertad', 'Los dos hablan de igualdad. La diferencia está en dónde la buscan.'),
        ], bien: 'Mira las dos clases de igualdad.' }],
        despues: [{ vamos: 8, otra: 'En una carrera, puedes poner a todos en la misma línea de salida, o esperar a los últimos en la meta para que nadie llegue muy atrás. Son dos ideas de «justo».' }],
      },
      9: { pistas: ['Oportunidades mira el punto de partida, no el final.', 'Busca la medida que ayuda antes de competir, a quien empieza con desventaja.'] },
      10: q('Una empresa privada manejará el agua y cobrará según el consumo. Desde la igualdad, ¿cuál es la crítica más fuerte?', [
        no('Que las empresas privadas siempre roban', 'Eso es un prejuicio con «siempre», no un argumento. ¿Qué pregunta la igualdad?'),
        no('Que cobrar por consumo no existe en ningún lado', 'Es un dato falso: es común. La crítica debe salir de la lógica pedida.'),
        si('Que quien no pueda pagar se quede sin agua'),
      ], 'Mira cómo se descartan las otras.'),
      11: { pistas: ['Fíjate en quién toma la decisión.', 'Y de quién es el bosque: ¿de una persona, del Estado o de todos los de allí?'] },
    },
    final: { elige: 'Para cerrar: un país deja que las empresas compitan, pero da salud pública gratuita. ¿Qué te dice eso de los modelos?', opciones: [
      no('Que ese país no tiene ningún modelo', 'Sí tiene: mezcla dos. ¿Recuerdas qué pasa casi siempre en la realidad?'),
      si('Que la realidad casi siempre mezcla lógicas'),
      no('Que el mercado y los derechos no pueden convivir', 'Este país muestra que sí conviven. Un modelo puro es una maqueta, no la casa.'),
    ], bien: 'Simplificar para comparar, distinguir lógicas y ver a quién deja por fuera.' },
    nota: 'Las cuatro lógicas son modelos: ningún país real es una sola de ellas, y cada una tiene versiones y críticas que aquí no caben.',
  };
})();
;
//#archivo js/tutor-icf-sc-mundo-1.js
// Clase con tutor de icf-sc-mundo-1 (revoluciones: trece colonias, Francia, Haití e Industrial).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-mundo-1'] = {
    saludo: 'Hoy vas a entender las revoluciones de hace más de dos siglos: quién mandaba, qué cambió y para quién. Yo pregunto primero; tú piensas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Un rey hace las leyes, gobierna y además juzga, sin rendirle cuentas a nadie. ¿Cómo se llama ese tipo de gobierno?', [
        no('Democracia', 'En una democracia el poder sale de los que votan. Aquí, ¿alguien votó por algo?'),
        si('Monarquía absoluta'),
        no('República', 'En una república nadie hereda el poder ni lo junta todo. Aquí hay un rey que no rinde cuentas.'),
      ], 'Tres palabras te van a acompañar toda la lección.'),
      2: q('La Revolución Industrial se llama «revolución» aunque no derrocó a ningún rey. ¿Qué crees que cambió?', [
        no('Quién gobernaba en Inglaterra', 'En Inglaterra siguió habiendo rey. Busca algo que pasó en los talleres, no en el palacio.'),
        si('Cómo se producían las cosas'),
        no('Las fronteras de Europa', 'Las fronteras no se movieron por ella. Piensa en máquinas, telares y vapor.'),
      ], 'Hay revoluciones de dos clases. Mira.'),
      4: {
        antes: [{ elige: 'Los colonos de las trece colonias protestaban contra unos impuestos. ¿Qué crees que les molestaba más?', opciones: [
          no('Que fueran impuestos muy altos', 'No era solo cuánto pagaban. Su lema hablaba de quién decidía esos impuestos.'),
          si('Que nadie los había elegido para votar esos impuestos'),
          no('Que se pagaran en otra moneda', 'La moneda no era el problema. Piensa en quién se sentaba en el Parlamento a decidir.'),
        ], bien: 'Mira cómo esa queja terminó en un país nuevo.' }],
        despues: [{ vamos: 4, otra: 'Imagina que en tu casa te cobran una cuota cada mes, pero nunca te dejan opinar en la reunión donde se decide. Te molesta pagar sin voz, no solo pagar.' }],
      },
      6: q('Si en Francia se proclamó en 1789 que los hombres nacen libres e iguales, ¿qué crees que preguntaron los esclavizados de su colonia en Haití?', [
        no('Nada: no se enteraron de esas ideas', 'Las noticias viajaban en barco y llegaban a las colonias. Este capítulo trata justo de eso.'),
        no('Si podían volverse franceses ricos', 'No pedían riqueza. Piensa en lo primero que le falta a quien está esclavizado.'),
        si('Si esa libertad también era para ellos'),
      ], 'Sigue el viaje de las ideas en el mapa.'),
      7: { antes: [{ solo: 'cero', di: 'Haití comparte una isla del Caribe con República Dominicana, al oriente de Cuba. Busca la mitad occidental de esa isla.' }] },
      8: q('La Declaración de 1789 hablaba de los derechos de «todos». ¿Crees que en la práctica todos los tenían?', [
        no('Sí: si estaba escrito, se cumplía', 'Escribir algo no lo cumple solo. Piensa en las mujeres de esa época: ¿votaban?'),
        si('No: grupos enteros quedaron por fuera'),
        no('No: solo los tenía el rey', 'Al rey justamente le quitaron poder. El problema era otro: ¿quién no entraba en ese «todos»?'),
      ], 'Pregunta siempre quién entra en «todos».'),
      10: {
        antes: [{ elige: 'El artículo 3 de la Declaración dice de dónde sale el poder. ¿Qué crees que dice?', opciones: [
          no('Que sale de Dios, a través del rey', 'Eso es lo que decía el orden viejo. Una revolución, ¿lo repetiría?'),
          si('Que sale de la nación, del pueblo'),
          no('Que sale de los nobles', 'Los nobles perdían privilegios con esta revolución. ¿A quién se lo dieron?'),
        ], bien: 'Ahora lee frase por frase lo que dice y lo que calla.' }],
        despues: [{ vamos: 10, otra: 'Leer un documento de época es como leer un contrato: cuenta lo que promete, pero también fíjate en quién no aparece firmando.' }],
      },
      11: { pistas: ['Quédate solo con lo que dice el artículo 3, no con todo lo que pasó en Francia.', 'El artículo habla del origen del poder. Busca la frase que diga eso y nada más.'] },
      12: q('Con las fábricas se produjo mucho más. ¿Qué crees que les pasó a quienes trabajaban en ellas?', [
        no('Se volvieron ricos como los dueños', 'Producir más no quiere decir que se reparta igual. ¿Quién se quedaba con la ganancia?'),
        si('Muchos vivían mal y se organizaron para pedir derechos'),
        no('Dejaron de trabajar porque las máquinas lo hacían todo', 'Las máquinas no se movían solas: alguien las atendía catorce horas al día.'),
      ], 'De ese choque salieron ideas nuevas.'),
      14: q('Hacia 1840, en una fábrica inglesa, ¿quiénes crees que trabajaban?', [
        no('Solo hombres adultos', 'Los dueños buscaban mano de obra barata. ¿Quién cobraba menos que un hombre adulto?'),
        si('Adultos y también niños de ocho o nueve años'),
        no('Solo máquinas, casi sin personas', 'Las máquinas necesitaban manos que las alimentaran y vigilaran. Mira quiénes eran.'),
      ], 'Mira un día en esa fábrica.'),
      15: { antes: [{ solo: 'cero', di: 'Una consecuencia social habla de la vida de las personas: dónde viven, cómo trabajan, cómo se organizan. Una máquina nueva es un cambio técnico.' }] },
      16: q('La Revolución Francesa fue en 1789 y la independencia de las trece colonias en 1776. ¿Cuál pudo influir en cuál?', [
        no('La francesa influyó en la de las colonias', 'Mira los años: ¿algo que todavía no ha pasado puede dar ejemplo?'),
        si('La de las colonias pudo influir en la francesa'),
        no('Ninguna influyó en la otra', 'Lafayette peleó en América y volvió a Francia con ideas nuevas. ¿No hubo contacto?'),
      ], 'Ordénalas y verás la cadena.'),
      18: q('¿La Revolución Industrial empezó un día exacto, como la toma de la Bastilla?', [
        no('Sí, el día que inventaron la máquina de vapor', 'Un invento no cambia un país en un día. ¿Cuánto tardaron las fábricas en llenar las ciudades?'),
        si('No, fue un proceso de décadas'),
        no('Sí, el día que abrió la primera fábrica', 'Una fábrica no es toda una revolución. Piensa en cuántos años tardó en cambiar el trabajo de millones.'),
      ], 'Ese y otros errores comunes. Míralos.'),
      20: q('Un informe inglés de 1833 dice que niños de 9 años trabajaban 12 horas. ¿Qué se puede concluir con esa fuente?', [
        no('Que en toda Europa los niños trabajaban así', 'El informe es de Inglaterra. ¿Habla por Francia o por España?'),
        si('Que en esas fábricas había condiciones que pedían leyes'),
        no('Que los niños estaban contentos de trabajar', 'El informe cuenta horas y edades. ¿Dice algo de lo que sentían?'),
      ], 'Mira cómo se descartan las que le hacen decir de más.'),
      22: { pistas: ['Fíjate en por qué el conde no paga: ¿por lo que hace o por cómo nació?', 'La revolución atacó los privilegios que venían con el nacimiento.'] },
    },
    final: { elige: 'Para cerrar: un país nuevo proclama «libertad para todos», pero solo votan los hombres con tierras. ¿Qué pregunta de esta lección le harías?', opciones: [
      no('¿Cuándo inventó máquinas?', 'Las máquinas cambian cómo se produce. Aquí el asunto es otro: quién tiene derechos.'),
      si('¿Quiénes entran de verdad en ese «todos»?'),
      no('¿Por qué no tiene rey?', 'No tener rey no garantiza que todos voten. Mira a quién deja por fuera.'),
    ], bien: 'Qué cambió y para quién, en qué orden pasó: así se leen las revoluciones.' },
    nota: 'Se cuentan pocas revoluciones y con fechas redondas. Cada una tuvo muchos más actores y matices que los de esta lección.',
  };
})();
;
//#archivo js/tutor-icf-sc-mundo-2.js
// Clase con tutor de icf-sc-mundo-2 (guerras mundiales, crisis de 1929 y Guerra Fría).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-mundo-2'] = {
    saludo: 'Hoy vas a entender por qué el siglo XX tuvo dos guerras mundiales y una guerra «fría». Yo te pregunto antes de cada idea y tú apuestas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En el colegio, dos se pelean y de pronto entran los amigos de cada uno. ¿Qué tiene que ver eso con 1914?', [
        no('Nada: los países no tienen amigos', 'Los países firmaban pactos de defensa. ¿Qué hace un amigo con pacto cuando atacan al otro?'),
        si('Los países tenían pactos y entraron a defender a sus aliados'),
        no('Que todos los países querían pelear desde el principio', 'Muchos entraron por un compromiso, no por ganas. ¿Qué los obligaba?'),
      ], 'Tres palabras para entender el siglo. Míralas en el mapa.'),
      2: q('Un disparo en Sarajevo, en 1914, terminó en guerra mundial. ¿Bastó con ese disparo?', [
        no('Sí, sin ese disparo no habría pasado nada', 'Un fósforo solo prende si hay algo para quemar. ¿Qué se venía acumulando?'),
        si('No: había tensiones de años y el disparo las encendió'),
        no('No: el disparo no tuvo nada que ver', 'Sí tuvo que ver: fue lo que lo disparó todo. Pero ¿solo eso?'),
      ], 'Chispa y pólvora: mira la diferencia.'),
      4: {
        antes: [{ elige: '¿Cuál de estas es una **causa de fondo** de la Primera Guerra Mundial y no la chispa?', opciones: [
          no('El atentado en Sarajevo', 'Ese hecho tiene día y lugar exactos. Una causa de fondo se acumula durante años.'),
          si('La competencia entre potencias por las colonias'),
          no('La firma de la paz en 1919', 'Eso pasó al final de la guerra. ¿Puede causar algo que ya ocurrió?'),
        ], bien: 'Mira cómo se juntó la pólvora.' }],
        despues: [{ vamos: 4, otra: 'Piensa en una olla a presión: la presión sube por horas (causas de fondo) y la tapa salta en un segundo (chispa). La tapa no explica por qué había presión.' }],
      },
      6: q('Alemania perdió la Primera Guerra y tuvo que pagar mucho. ¿Qué crees que sembró eso?', [
        no('Paz duradera, porque aprendieron la lección', 'Unos veinte años después hubo otra guerra. Una paz que humilla, ¿calma o enciende rencores?'),
        si('Rencor y crisis, que ayudaron a otra guerra'),
        no('Nada, porque Alemania se olvidó pronto', 'La humillación no se olvida fácil. Mira qué prometió alguien a los alemanes después.'),
      ], 'De una guerra a otra hay una cadena. Mira.'),
      8: { pistas: ['La guerra termina con un tratado: eso va primero.', 'Después del tratado viene la crisis, y con ella crecen los extremismos.'] },
      9: {
        antes: [{ elige: 'En 1929 mucha gente había comprado acciones con plata prestada. ¿Qué crees que pasa si todos quieren vender a la vez?', opciones: [
          no('Los precios suben porque hay mucho movimiento', 'Si todos venden y nadie compra, ¿el precio sube o baja?'),
          si('Los precios se hunden'),
          no('No pasa nada: cada uno recupera su plata', 'Si el precio cae, lo que vendes vale menos de lo que pagaste. Y la deuda sigue.'),
        ], bien: 'Mira cómo esa caída se regó por el mundo.' }],
        despues: [{ vamos: 9, otra: 'Es como una fila de fichas de dominó: cae la bolsa, caen los bancos, cierran fábricas, nadie compra café y la ficha llega hasta Colombia.' }],
      },
      10: { antes: [{ solo: 'cero', di: 'Colombia vendía sobre todo café al exterior. Si en el mundo la gente tiene menos plata, ¿compra igual o compra menos?' }] },
      11: q('Después de 1945, Estados Unidos y la Unión Soviética eran rivales, pero nunca se atacaron directamente. ¿Por qué crees?', [
        no('Porque se volvieron amigos', 'Eran rivales en todo: armas, espacio, deportes. ¿Eso es amistad?'),
        si('Porque las dos tenían bombas atómicas'),
        no('Porque estaban muy lejos una de otra', 'La distancia no los frenó en Corea ni en Cuba. Piensa en qué arma tenían.'),
      ], 'Fría entre ellas; caliente en otros países.'),
      13: q('En la Unión Soviética, ¿quién crees que era dueño de las fábricas?', [
        no('Empresarios particulares', 'Eso es lo que pasaba en el otro bloque. Aquí, ¿quién planeaba qué producir?'),
        si('El Estado'),
        no('Cada obrero, de su propia máquina', 'Sonaba así en el discurso, pero la planeación la hacía alguien desde arriba.'),
      ], 'Compara los dos modelos punto por punto.'),
      15: q('Si las dos potencias nunca se dispararon, ¿dónde crees que murió la gente en la Guerra Fría?', [
        no('En casi ningún lado: fue una guerra sin muertos', 'Corea y Vietnam fueron guerras de verdad. ¿Quiénes pusieron los muertos?'),
        si('En otros países, donde los bloques se enfrentaban'),
        no('En Estados Unidos y Rusia', 'Esos territorios no fueron campo de batalla. Busca países ajenos.'),
      ], 'Mira el mapa de los puntos calientes.'),
      16: { antes: [{ solo: 'cero', di: 'Cuba es la isla más grande del Caribe, justo al sur de la Florida.' }] },
      17: q('La Guerra Fría terminó sin una gran batalla. ¿Cómo crees que terminó?', [
        no('Estados Unidos invadió la Unión Soviética', 'No hubo invasión. Mira lo que pasaba dentro de la Unión Soviética.'),
        si('Uno de los bloques se deshizo por dentro'),
        no('Las dos potencias firmaron que eran iguales', 'No fue un empate. Uno de los dos dejó de existir.'),
      ], 'Mira los años: 1989, 1990, 1991.'),
      19: q('Después del horror de la Segunda Guerra, ¿qué crees que creó el mundo?', [
        no('Un ejército mundial que acabó con las guerras', 'Después de 1945 hubo Corea, Vietnam y muchas más. Nada las acabó del todo.'),
        si('La ONU y derechos para toda persona'),
        no('Nada nuevo: todo siguió igual', 'Por primera vez se juzgó a líderes por crímenes contra la humanidad. Algo sí cambió.'),
      ], 'Mira las reglas nuevas, y una trampa.'),
      21: q('En 1962 la Unión Soviética puso misiles en Cuba. ¿Por qué fue tan grave?', [
        no('Porque Cuba iba a invadir Estados Unidos', 'Cuba era pequeña frente a Estados Unidos. El peligro era de quién eran los misiles.'),
        no('Porque empezaba la Segunda Guerra Mundial', 'Esa guerra había terminado en 1945. Ubica el hecho en su época.'),
        si('Porque las dos potencias casi chocan de frente'),
      ], 'Mira cómo se descartan las otras.'),
      22: { pistas: ['Pregúntate quién hizo el cartel y qué quería lograr.', 'Una fuente con interés dice mucho de su autor; no prueba lo que acusa.'] },
    },
    final: { elige: 'Para cerrar: un país vive una crisis con mucho desempleo y aparece un líder que culpa a un grupo de todo. ¿Qué te enseña esta lección?', opciones: [
      no('Que eso nunca puede terminar mal', 'Recuerda Alemania en 1933: la crisis y los culpables inventados terminaron en dictadura y guerra.'),
      no('Que la crisis es la única causa de una guerra', 'Una crisis ayuda, pero las guerras tienen varias causas. Cuidado con «la única».'),
      si('Que la crisis puede abonar el terreno para extremismos'),
    ], bien: 'Chispa y pólvora, crisis y dictaduras, dos bloques: ya lees el siglo XX.' },
    nota: 'Las dos guerras y la Guerra Fría se resumen en pocas causas; los historiadores discuten muchas más.',
  };
})();
;
//#archivo js/tutor-icf-sc-mundo-3.js
// Clase con tutor de icf-sc-mundo-3 (descolonización, fronteras heredadas y movimientos sociales).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-mundo-3'] = {
    saludo: 'Hoy vas a ver cómo muchos pueblos dejaron de ser colonias y cómo la gente organizada cambió leyes injustas. Yo pregunto y tú apuestas primero.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Un salón entero se pone de acuerdo, durante semanas, para pedir que cambien una regla injusta. ¿Cómo se llama algo así en grande?', [
        no('Un partido político', 'Un partido busca ganar elecciones para gobernar. Este salón no quiere gobernar: quiere cambiar una regla.'),
        si('Un movimiento social'),
        no('Una revolución armada', 'Nadie tomó armas. Fíjate en lo que hacen: organizarse y pedir juntos.'),
      ], 'Dos ideas para la segunda mitad del siglo XX.'),
      2: q('Después de 1945 casi todas las colonias se volvieron países. ¿Qué crees que pesó más?', [
        no('Que los europeos decidieron regalar la libertad', 'Pocas potencias soltaron sus colonias por gusto. ¿Qué hicieron los pueblos colonizados?'),
        si('Que la gente de las colonias se organizó'),
        no('Que las colonias ya no tenían riquezas', 'Muchas tenían oro, petróleo o algodón. No fue por falta de riqueza.'),
      ], 'Dos causas y dos caminos. Mira.'),
      4: {
        antes: [{ elige: 'Gandhi quería vencer al Imperio británico sin disparar. ¿Qué crees que hizo con la sal, que pagaba impuesto?', opciones: [
          no('Atacó los depósitos de sal del imperio', 'Atacar sería violencia, y ese no era su método. Piensa en una ley que se incumple en paz.'),
          si('Caminó hasta el mar y tomó sal sin pagar'),
          no('Pidió que bajaran el impuesto por carta', 'Pedir por carta no presiona mucho. Su idea era desobedecer en público, con miles de personas.'),
        ], bien: 'Mira el camino de la India paso a paso.' }],
        despues: [{ vamos: 4, otra: 'Es como si todo un barrio dejara de pagar un peaje injusto a la vez y en calma: no hay pelea, pero el dueño del peaje no puede encarcelarlos a todos sin quedar mal.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Fíjate en lo que tienen en común: en ninguna de las dos hubo armas ni golpes, pero las dos le quitaban algo al imperio.' }] },
      6: q('En 1950 casi toda África era colonia. ¿Cuánto crees que tardó en llenarse el mapa de países nuevos?', [
        no('Más de cien años', 'Fue mucho más rápido. Solo en 1960 se independizaron diecisiete países.'),
        si('Unos treinta años'),
        no('Un solo año, todos a la vez', 'Hubo un año muy fuerte, pero Ghana fue en 1957 y las colonias portuguesas en 1975.'),
      ], 'Míralo en el mapa.'),
      7: { antes: [{ solo: 'cero', di: 'Este país está en el norte de África, frente a España y Francia, cruzando el mar Mediterráneo.' }] },
      8: q('Un país se independiza y estrena bandera. ¿Crees que eso borra las fronteras y leyes que dejó la colonia?', [
        no('Sí, con la bandera empieza todo de cero', 'Las fronteras siguieron donde estaban. ¿Quién las había trazado?'),
        si('No, muchas fronteras y leyes heredadas siguieron'),
        no('No, porque el país vuelve a ser colonia', 'Ya es independiente. El problema es lo que heredó, no que vuelva atrás.'),
      ], 'Mira las rayas y las leyes que quedaron.'),
      10: {
        antes: [{ elige: 'Muchas fronteras de África son rayas rectas. ¿Quiénes crees que las trazaron?', opciones: [
          no('Los pueblos africanos, según sus territorios', 'Un pueblo que vive allí sigue ríos, montañas y su propia gente, no reglas rectas. ¿Quién no conocía el terreno?'),
          si('Países europeos, reunidos en una mesa'),
          no('Nadie: son los límites naturales de los desiertos', 'La naturaleza casi nunca hace líneas rectas. Alguien usó una regla.'),
        ], bien: 'Mira dónde y cómo se repartió un continente.' }],
        despues: [{ vamos: 10, otra: 'Imagina que un desconocido divide tu barrio con una regla sobre el mapa: tu casa queda en una ciudad y la de tu abuela, en otra. Así quedaron muchos pueblos.' }],
      },
      12: q('¿En qué crees que se diferencia un movimiento social de un partido político?', [
        no('El movimiento usa armas y el partido no', 'Un movimiento social no usa armas. La diferencia está en lo que busca.'),
        si('El movimiento no busca llegar a gobernar'),
        no('No hay diferencia: son lo mismo', 'Un partido quiere ganar elecciones. Un movimiento, ¿quiere eso?'),
      ], 'Mira sus herramientas.'),
      14: q('En Montgomery, miles de personas negras dejaron de subirse a los buses. ¿Por qué crees que eso presionaba?', [
        no('Porque los buses se dañaban sin uso', 'Un bus vacío no se daña. Piensa en la caja de la empresa al final del día.'),
        si('Porque la empresa perdía su plata'),
        no('Porque así el alcalde los oía mejor', 'Nadie habló con el alcalde al principio. Fue la empresa la que sintió el golpe primero.'),
      ], 'Mira cómo cayó una ley injusta.'),
      16: q('El voto femenino llegó a Colombia en 1954. ¿Crees que ese mismo año ya votaron las mujeres?', [
        no('Sí, apenas salió la ley', 'Una ley no siempre se aplica el mismo día. Hubo que esperar a unas elecciones.'),
        si('No, se usó por primera vez tres años después'),
        no('No, nunca se usó', 'Sí se usó: hoy las mujeres votan. Lo que tardó fue la primera vez.'),
      ], 'La ley llega antes que la práctica.'),
      17: { pistas: ['Separa lo que la ley ordena de lo que la gente ya hace.', 'Busca la frase que dé por hecho algo que la ley sola no prueba.'] },
      18: q('Un país africano se independiza y luego lo gobierna un dictador. ¿Es eso posible?', [
        no('No: al independizarse se vuelve democracia', 'Ser libre de afuera no dice cómo se gobierna adentro. ¿Un país libre no puede tener dictador?'),
        si('Sí: independencia y democracia son cosas distintas'),
        no('No: los dictadores solo existen en colonias', 'Hubo dictadores en países libres en todo el mundo. Separa las dos ideas.'),
      ], 'Ese y otros errores que quitan puntos.'),
      19: { pistas: ['Recuerda el país que se independizó y luego tuvo dictador.', 'Fíjate en la palabra «todos»: ¿qué la desmiente?'] },
      20: q('Argelia se independizó de Francia en 1962 tras una guerra. Una opción dice «todas las independencias fueron por guerra». ¿Qué tiene de malo?', [
        no('Nada: Argelia lo demuestra', 'Un caso no habla por todos. Recuerda a Ghana y a la India.'),
        si('Generaliza: hubo independencias sin guerra'),
        no('Que Argelia se independizó de España', 'La metrópoli de Argelia fue Francia. El problema de la frase está en otra palabra.'),
      ], 'Mira cómo se descartan las que exageran.'),
    },
    final: { elige: 'Para cerrar: un pueblo logra una ley que prohíbe discriminarlo, pero años después la discriminación sigue. ¿Qué te enseña esta lección?', opciones: [
      no('Que la ley no sirvió de nada', 'La ley abre una puerta y da con qué reclamar. ¿Eso es nada?'),
      si('Que la ley llega antes que el cambio en la vida diaria'),
      no('Que mejor debieron hacer un partido', 'Un partido busca gobernar. El reto aquí es otro: que la práctica alcance a la ley.'),
    ], bien: 'Caminos para dejar de ser colonia, gente organizada y leyes que se demoran en cumplirse.' },
    nota: 'Se cuentan pocos casos de descolonización y de movimientos; cada uno tuvo muchos más actores y matices.',
  };
})();
;
//#archivo js/tutor-icf-sc-participacion-1.js
// Clase con tutor de icf-sc-participacion-1 (democracia representativa y participativa, mecanismos de participación, revocatoria y consulta).
// Antes de cada explicación va una predicción con casos del barrio y del municipio.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-participacion-1'] = {
    saludo: 'Hoy vas a ver que participar no es solo votar por alguien: también se puede decidir, proponer y hasta retirar a un alcalde. Yo pregunto y tú apuestas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Los habitantes de un pueblo votan para escoger el nombre nuevo de su plaza. ¿Qué están haciendo?', [
        no('Eligiendo a alguien que decida por ellos', 'Fíjate en lo que marcan en el voto: ¿un nombre de persona o el nombre de la plaza?'),
        si('Decidiendo el asunto directamente'),
        no('Nada: solo el alcalde decide', 'Si la decisión sale de sus votos, ellos sí participan. ¿Quién decide aquí?'),
      ], 'Participar tiene dos caras.'),
      2: q('Votas por un concejal y él decide en el concejo durante cuatro años. ¿Qué clase de democracia es esa?', [
        no('Participativa', 'Votaste, sí, pero ¿quién decide después cada asunto?'),
        si('Representativa'),
        no('Ninguna: votar no es democracia', 'Votar es la forma más conocida de democracia. Falta saber de cuál clase.'),
      ], 'Elegir a quien decide o decidir tú.'),
      4: {
        antes: [{ elige: 'Los ciudadanos votan para aprobar o rechazar una **norma**. ¿Qué mecanismo es?', opciones: [
          no('Plebiscito', 'El plebiscito apoya o rechaza una decisión del presidente. Aquí se vota una norma.'),
          si('Referendo'),
          no('Cabildo abierto', 'En el cabildo se conversa con el concejo. No se vota una norma.'),
        ], bien: 'Cada mecanismo tiene su uso.' }],
        despues: [{ vamos: 4, otra: 'Piensa en una caja de herramientas otra vez: si es una norma, referendo; si es lo que decidió el presidente, plebiscito; si es un tema, consulta; si es para hablar, cabildo; si traes la norma con firmas, iniciativa.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'En cada caso pregúntate qué se pone en manos de la gente: ¿una norma, una decisión del presidente, un asunto o una conversación?' }] },
      6: q('Los ciudadanos están molestos con el presidente. ¿Pueden revocarle el mandato?', [
        no('Sí, como a cualquier elegido', 'La revocatoria tiene condiciones. ¿A qué cargos alcanza?'),
        si('No: la revocatoria es para alcaldes y gobernadores'),
        no('Sí, si lleva más de un año', 'El año es una condición, pero antes está otra: ¿a quién se le puede aplicar?'),
      ], 'Retirar del cargo tiene reglas.'),
      7: { pistas: ['Primero mira el cargo: solo alcaldes y gobernadores pueden ser revocados.', 'Luego revisa el tiempo: ¿ya pasó un año desde que empezó?'] },
      8: {
        antes: [{ elige: 'En una consulta popular el Sí sacó el 90 %, pero votaron muy pocas personas. ¿Obliga?', opciones: [
          no('Sí: ganó con mucha ventaja', 'Ganar es una condición. ¿Hay otra sobre cuánta gente votó?'),
          si('No, si no votó el mínimo de personas'),
          no('Sí, si el alcalde la aceptó', 'Lo que la vuelve obligatoria son los votos, no el gusto del alcalde.'),
        ], bien: 'Ganar no siempre basta.' }],
        despues: [{ vamos: 8, otra: 'Es como una reunión de padres: para que lo decidido valga, no basta que todos los presentes estén de acuerdo; tiene que llegar un mínimo de padres.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Dos cuentas: primero, el tercio de los inscritos (divide entre 3). Segundo, la mitad de los que votaron. Compara cada una.' }], pistas: ['El tercio de 12 000 es el mínimo de votantes. ¿Votaron más o menos?', 'Ahora mira si 3 000 pasa de la mitad de los que votaron.'] },
      10: q('Unos jóvenes quieren que el concejo discuta en público la falta de parques. ¿Qué mecanismo les sirve?', [
        no('Revocatoria del alcalde', 'Ellos quieren discutir, no sacar a nadie. ¿Qué mecanismo es para hablar?'),
        si('Cabildo abierto'),
        no('Plebiscito', 'El plebiscito lo convoca el presidente. Aquí son jóvenes ante el concejo.'),
      ], 'Así lo pregunta el examen.'),
      12: { antes: [{ solo: 'cero', di: 'Fíjate en el verbo: proponen un acuerdo y reúnen firmas. ¿Qué mecanismo es presentar una norma?' }] },
    },
    final: { elige: 'Para cerrar: un municipio tiene 9 000 inscritos; en una consulta votan 2 500 y el Sí saca 2 000. ¿Obliga?', opciones: [
      no('Sí: el Sí sacó más de la mitad', 'Ganó, sí. Pero revisa el mínimo de votantes: ¿cuánto es un tercio de 9 000?'),
      si('No: no votó un tercio de los inscritos'),
      no('Sí, porque votaron más de 2 000', 'El mínimo no es 2 000. Saca el tercio de los inscritos.'),
    ], bien: 'Mecanismo correcto, condiciones cumplidas: así se participa.' },
    nota: 'Se simplificó: cada mecanismo tiene más requisitos (firmas, plazos, quién lo convoca) que dice la ley de participación.',
  };
})();
;
//#archivo js/tutor-icf-sc-participacion-2.js
// Clase con tutor de icf-sc-participacion-2 (control: Contraloría, Procuraduría, Fiscalía, Ministerio Público y veedurías).
// Antes de cada explicación va una predicción con casos cotidianos (la vaca del paseo, una obra a medias, una EPS).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-participacion-2'] = {
    saludo: 'Hoy vas a descubrir quién vigila lo que es de todos: el dinero, la conducta de los funcionarios y los delitos. Y qué puedes hacer tú. Yo pregunto primero.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En un paseo, todos ponen plata para la comida: una «vaca». ¿Qué es lo más natural que quieran saber?', [
        no('Quién cocina mejor', 'Eso es un gusto. La plata es de todos: ¿qué pregunta harías sobre ella?'),
        si('En qué se gastó la plata'),
        no('Nada: el que la guardó decide', 'Si la puso cada uno, ¿no tienen derecho a ver las cuentas?'),
      ], 'Con lo público pasa igual.'),
      2: {
        antes: [{ elige: 'Un funcionario se quedó con plata de una obra. ¿Cuántas preguntas distintas abre esa falta?', opciones: [
          no('Una sola: si se robó la plata', 'Piensa en tres cosas: la plata perdida, cómo se portó como funcionario y si cometió un delito.'),
          si('Tres: el dinero, la conducta y el delito'),
          no('Ninguna, si devuelve la plata', 'Devolver ayuda con el dinero, pero ¿borra cómo se portó o el delito?'),
        ], bien: 'Cada pregunta tiene su entidad.' }],
        despues: [{ vamos: 2, otra: 'Piensa en un jugador que golpea a otro: el árbitro lo expulsa, la liga lo sanciona y, si hubo lesión grave, puede ir a un juez. Tres preguntas, tres respuestas.' }],
      },
      4: q('La Fiscalía investiga delitos. ¿Es un organismo de control?', [
        no('Sí, porque investiga', 'Investigar delitos no es vigilar el gasto ni la conducta. ¿A qué rama pertenece?'),
        si('No: es de la rama judicial'),
        no('Sí, es igual a la Contraloría', 'La Contraloría sigue el dinero. La Fiscalía persigue delitos y está en otra parte del Estado.'),
      ], 'No todos son de control.'),
      5: { antes: [{ solo: 'cero', di: 'Los de control son la Contraloría y el Ministerio Público: Procuraduría, Defensoría y personerías. Lo demás es de una rama.' }] },
      6: q('Unos vecinos forman una veeduría para mirar la obra del parque. ¿Pueden multar al contratista?', [
        no('Sí, si encuentran fallas', 'Encontrar fallas les permite algo, pero no castigar. ¿Quién puede sancionar?'),
        si('No: pueden mirar y denunciar, no castigar'),
        no('Sí, porque son ciudadanos', 'Ser ciudadano da derecho a vigilar, no a poner multas.'),
      ], 'Los ojos de la gente.'),
      8: {
        antes: [{ elige: 'La Procuraduría ya destituyó a un funcionario por un contrato amañado. ¿Puede igual ir a juicio por delito?', opciones: [
          no('No: ya lo castigaron una vez', 'La destitución respondió a su conducta. ¿Respondió también si hubo delito?'),
          si('Sí: cada sanción responde algo distinto'),
          no('Solo si la Procuraduría lo pide', 'La Fiscalía actúa por su cuenta cuando hay un posible delito.'),
        ], bien: 'Una falta, varias sanciones.' }],
        despues: [{ vamos: 8, otra: 'Es como dañar el carro de un vecino: te pueden castigar en casa, el seguro te cobra el arreglo y, si fue a propósito, la ley también actúa. Una cosa no borra la otra.' }],
      },
      9: { pistas: ['La destitución responde a cómo se portó como funcionario.', 'Si además hubo delito, otra entidad hace esa otra pregunta.'] },
      10: q('Un hospital público pagó ambulancias que nunca llegaron. ¿Quién revisa ese gasto?', [
        no('La Defensoría del Pueblo', 'Ella acompaña cuando se tocan derechos. Aquí la pregunta es por el gasto.'),
        si('La Contraloría'),
        no('El Congreso', 'El Congreso hace leyes. ¿Revisa un contrato de un hospital?'),
      ], 'Así lo pregunta el examen.'),
      12: { antes: [{ solo: 'cero', di: 'Lee bien: no se perdió dinero y no hay delito a la vista. Lo que se discute es cómo se porta la funcionaria.' }] },
    },
    final: { elige: 'Para cerrar: una veeduría descubre que un alcalde pagó una calle que no existe. ¿Cómo sigue el caso?', opciones: [
      no('La veeduría lo multa y lo destituye', 'Ella mira y denuncia. ¿Puede castigar?'),
      si('Denuncia y cada entidad investiga su pregunta: dinero, conducta y delito'),
      no('Solo la Contraloría actúa y las demás esperan', 'Una pregunta no reemplaza a las otras. ¿Quién mira la conducta y quién el delito?'),
    ], bien: 'La gente mira, el Estado sanciona: así se cuida lo de todos.' },
    nota: 'Se simplificó: cada entidad tiene más funciones y procedimientos; aquí está la pregunta principal de cada una.',
  };
})();
;
//#archivo js/tutor-icf-sc-participacion-3.js
// Clase con tutor de icf-sc-participacion-3 (la Constitución como regla mayor y sus tres caminos de reforma).
// Antes de cada explicación va una predicción con casos cotidianos (el reglamento de un conjunto, una norma del concejo).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-participacion-3'] = {
    saludo: 'Hoy vas a entender por qué la Constitución manda sobre todas las normas y por qué cambiarla cuesta tanto. Yo pregunto y tú apuestas antes de ver.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En un conjunto de casas, un vecino quiere cambiar el reglamento a su gusto. ¿Puede hacerlo solo?', [
        no('Sí, si es el dueño más antiguo', 'La antigüedad no le da el poder de cambiar las reglas de todos. ¿Quién debería decidir?'),
        si('No: se necesita una asamblea y más votos'),
        no('Sí, si avisa antes', 'Avisar no es lo mismo que decidir entre todos. ¿Qué piden las reglas importantes?'),
      ], 'Con la Constitución pasa igual, pero más exigente.'),
      2: q('Un concejo aprueba una norma que choca con la Constitución. ¿Qué pasa con esa norma?', [
        no('Vale, porque es más reciente', 'Que sea nueva no la pone más arriba. ¿Quién está en el escalón más alto?'),
        si('No vale'),
        no('Vale solo en ese municipio', 'Ningún territorio está por fuera de la regla mayor. ¿Puede una norma de abajo contradecirla?'),
      ], 'Las normas tienen escalones.'),
      4: {
        antes: [{ elige: 'Los ciudadanos votan directamente un texto que cambia un artículo de la Constitución. ¿Qué camino es?', opciones: [
          no('Acto legislativo', 'Ese camino se recorre en el Congreso. Aquí vota la gente.'),
          si('Referendo'),
          no('Asamblea constituyente', 'En la asamblea deciden miembros elegidos para eso. Aquí la gente vota el texto mismo.'),
        ], bien: 'Tres caminos para reformarla.' }],
        despues: [{ vamos: 4, otra: 'Piensa en cambiar las reglas de un torneo: las puede cambiar el comité tras varias reuniones, todos los equipos votando una propuesta, o un grupo elegido solo para reescribirlas.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Para cada caso, mira quién discute o quién vota: ¿el Congreso, toda la gente o unos miembros elegidos para eso?' }] },
      6: q('¿Para qué sirve que cambiar la Constitución sea lento y difícil?', [
        no('Para que nunca se pueda cambiar', 'Sí se puede: hay tres caminos. La dificultad tiene otro fin.'),
        si('Para proteger a quien hoy es minoría'),
        no('Para que los congresistas trabajen más', 'El trabajo no es el objetivo. Piensa en una mayoría que cambia de un año a otro.'),
      ], 'La lentitud tiene un para qué.'),
      8: {
        antes: [{ elige: 'Un acto legislativo para reformar la Constitución, ¿cuántos debates necesita en el Congreso?', opciones: [
          no('Uno, si hay muchos votos', 'Muchos votos no reemplazan los pasos. Una reforma pide más que una ley.'),
          no('Cuatro, como una ley', 'Una ley ordinaria pide cuatro. La Constitución exige el doble.'),
          si('Ocho'),
        ], bien: 'Los pasos y el límite.' }],
        despues: [{ vamos: 8, otra: 'Es como cambiar los cimientos de una casa: puedes cambiar ventanas y pisos con permisos, pero no tumbar las columnas que la sostienen. Reformar no es reemplazar los pilares.' }],
      },
      9: { pistas: ['Recuerda cuántos debates pide un acto legislativo.', 'Piensa en quién revisa si el camino de la reforma se respetó.'] },
      10: q('¿Qué argumento apoya mejor que reformar la Constitución sea difícil?', [
        no('Que nunca se puede cambiar', 'Eso es falso: hay tres caminos. Un argumento no puede apoyarse en algo falso.'),
        si('Que protege los derechos de quien hoy es minoría'),
        no('Que todo cambio es malo', 'El «todo» generaliza sin datos. ¿Explica el porqué?'),
      ], 'Así lo pregunta el examen.'),
      11: { antes: [{ solo: 'cero', di: 'En un referendo vota la gente, pero antes alguien debe aprobar que se lleve a las urnas: el Congreso, con una ley.' }] },
    },
    final: { elige: 'Para cerrar: una mayoría en el Congreso quiere, en un solo debate, quitar la división del poder. ¿Qué pasa?', opciones: [
      no('Se puede: tienen la mayoría', 'Los votos no saltan los pasos ni los límites. ¿Cuántos debates y qué se puede tocar?'),
      si('No vale: faltan debates y no se puede sustituir un pilar'),
      no('Vale si después lo firma el presidente', 'La firma no arregla un camino mal hecho. ¿Quién revisa el procedimiento?'),
    ], bien: 'Regla mayor, tres caminos exigentes y un límite: ya lo tienes.' },
    nota: 'Se simplificó: los tres caminos tienen más requisitos (mayorías, firmas, umbrales) y la doctrina de la sustitución tiene matices.',
  };
})();
;
//#archivo js/tutor-icf-sc-perspectivas-1.js
// Clase con tutor de icf-sc-perspectivas-1 (conflicto, actores, posición e interés, el actor ausente).
// Antes de cada explicación va una predicción con casos del barrio (un lote, una discoteca, una mina, una vereda).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-perspectivas-1'] = {
    saludo: 'Hoy vas a aprender a mirar un conflicto como lo mira un buen mediador: quién está, qué pide, para qué lo pide y quién falta. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En el barrio hay un lote vacío. Unos lo quieren como parque y otros como parqueadero. Nadie ha peleado todavía. ¿Ya hay un conflicto?', [
        no('No: un conflicto es cuando hay pelea', 'Los golpes son solo una forma de mostrarlo. ¿Caben el parque y el parqueadero a la vez en el mismo lote?'),
        si('Sí: lo que quieren unos no cabe con lo que quieren otros'),
        no('No: solo cuando la alcaldía se mete', 'La alcaldía puede decidir, pero el choque ya existe antes. ¿Qué pasa si los dos grupos insisten?'),
      ], 'Mira cómo se arma la tabla de un conflicto.'),
      2: q('Unos vecinos gritan: «¡Que cierren la discoteca!». ¿Qué es lo que de verdad buscan?', [
        no('Que el dueño pierda su negocio', 'Eso sería ir contra alguien. Pregúntales para qué la quieren cerrada: ¿qué les quita el ruido de noche?'),
        si('Poder dormir tranquilos'),
        no('Que abran otra discoteca más lejos', 'Eso es otra petición, no la razón de fondo. ¿Qué necesitan ellos cada noche?'),
      ], 'Lo que se pide y para qué se pide son dos cosas distintas.'),
      4: {
        antes: [{ elige: 'Una mina quiere entrar a un pueblo. ¿Cuántos lados crees que tiene ese conflicto?', opciones: [
          no('Dos: la mina y el pueblo', 'El pueblo no es una sola voz. ¿El agricultor y el transportador ganan o pierden lo mismo con la mina?'),
          si('Varios, y algunos ni siquiera están en la mesa'),
          no('Uno: la alcaldía decide y ya', 'Quien decide también es un actor, con su propio interés. ¿Y los que ganan o pierden no cuentan?'),
        ], bien: 'Mira cuántos aparecen.' }],
        despues: [{ vamos: 4, otra: 'Piensa en el paseo del curso: quien organiza, quien paga, el conductor del bus y el profe que da permiso. Todos cuentan, aunque solo dos discutan en voz alta.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Pregúntate de cada actor qué hace en el mercado: ¿compra, vende u ordena el paso de los carros? Lo que hace te dice lo que quiere.' }] },
      6: q('Una bióloga y un hotelero se oponen a talar un bosque. ¿Piensan igual?', [
        no('Sí: están del mismo lado', 'Estar del mismo lado no dice por qué. ¿Qué gana cada uno si el bosque se queda en pie?'),
        si('No: coinciden, pero por razones distintas'),
        no('No: uno de los dos finge', 'Nadie tiene que fingir para coincidir. Pregúntale a cada uno para qué quiere el bosque.'),
      ], 'Y dentro de un mismo grupo también hay diferencias. Mira.'),
      8: {
        antes: [{ elige: 'Una minera quiere sacar material cerca del río donde pescan. La alcaldía organiza la reunión. ¿La alcaldía es neutral?', opciones: [
          no('Sí: solo organiza la reunión', 'Organizar no le quita intereses. ¿Recibe algo la alcaldía si la mina empieza a trabajar?'),
          si('No del todo: también puede ganar con la mina'),
          no('No: está del lado de los pescadores', 'Mira qué le entra a la alcaldía si la mina trabaja. ¿Eso la acerca a quienes necesitan el río limpio?'),
        ], bien: 'Llenemos la tabla con los cuatro actores.' }],
        despues: [{ vamos: 8, otra: 'Es como un árbitro que también apostó al partido: dice ser neutral, pero algo gana con un resultado. Y siempre mira quién se quedó sin silla en la mesa.' }],
      },
      9: {
        antes: [{ solo: 'cero', di: 'Para hallar al ausente, haz la lista de todos a quienes les cambia la vida con la decisión y luego tacha a los que estaban en la reunión.' }],
        pistas: ['Piensa en un día normal con la jornada nueva: ¿a quién le toca reorganizarse además de profesores y directivos?', 'Busca a quien no trabaja en el colegio pero vive cada día las horas del colegio.'],
      },
      10: q('Quieren convertir una vereda cafetera en zona de turismo de aventura. ¿Qué actor tendría más razones para oponerse?', [
        no('Las agencias de turismo', 'Pregúntate qué ganan ellas con el cambio. ¿Alguien se opone a lo que le trae clientes?'),
        no('Todos los habitantes, sin excepción', '«Todos» borra diferencias: dentro de una vereda hay quien gana y quien pierde con el turismo.'),
        si('Quienes cultivan café allí'),
      ], 'Fíjate cómo se descartan las otras opciones.'),
      11: { pistas: ['Arma la tabla: ¿quién pierde con la norma y quién gana con ella?', 'El choque está entre quien se gana la vida en el andén y quien solo quiere pasar por él.'] },
    },
    final: { elige: 'Para cerrar: en un conjunto quieren prohibir las mascotas en las zonas comunes. Una señora dice: «Mi perro es mi única compañía». ¿Qué ayuda más a buscar una salida?', opciones: [
      no('Ver quién grita más en la asamblea', 'El volumen no dice quién gana o pierde. ¿Qué pide cada uno y para qué?'),
      si('Separar lo que pide cada uno de para qué lo pide, y ver a quién falta oír'),
      no('Votar ya, sin hablar', 'Votar sin entender deja intereses por fuera. ¿Qué necesita la señora en el fondo?'),
    ], bien: 'Actor, qué quiere y por qué: con esa tabla ves el conflicto entero.' },
    nota: 'Los casos son inventados y cortos. En la vida real un conflicto tiene más actores y matices de los que caben en una tabla de tres columnas.',
  };
})();
;
//#archivo js/tutor-icf-sc-perspectivas-2.js
// Clase con tutor de icf-sc-perspectivas-2 (cosmovisión, prejuicio, motivos de una acción, supuestos escondidos).
// Antes de cada explicación va una predicción con casos cotidianos (un río, un cerro, un barrio, una tienda).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-perspectivas-2'] = {
    saludo: 'Hoy vas a descubrir las gafas con las que cada quien mira el mundo, y a cazar un prejuicio aunque venga disfrazado de dato. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Una ingeniera y una comunidad indígena miran el mismo río. ¿Ven lo mismo?', [
        no('Sí: un río es un río', 'El agua es la misma, pero ¿le dan el mismo valor? Piensa qué querría hacer cada una con él.'),
        si('No: cada una lo mira desde lo que valora'),
        no('No: una de las dos está equivocada', 'Mirar distinto no es equivocarse. ¿Hay una sola manera correcta de valorar un río?'),
      ], 'Mira de dónde sale esa diferencia.'),
      2: q('Un geólogo, una comunidad y un alpinista miran el mismo cerro y lo ven distinto. ¿De dónde sale esa diferencia?', [
        no('De qué tan bien ve cada uno', 'No es cosa de vista: los tres ven las mismas rocas. ¿Qué traen ellos en la cabeza?'),
        si('De lo que cada uno cree, hace y ha vivido'),
        no('De cuánta plata tiene cada uno', 'Al alpinista el cerro no le da plata y aun así lo valora. ¿Qué otra cosa moldea su mirada?'),
      ]),
      4: {
        antes: [{ elige: '¿Cuál es un prejuicio? A: «Los de ese barrio son peligrosos». B: «Juan, de ese barrio, robó». C: «En ese barrio hubo dos robos este año».', opciones: [
          no('La B, porque habla de un robo', 'Habla de una persona y de un hecho concreto. ¿Juzga a alguien más que a Juan?'),
          si('La A'),
          no('La C, porque le da mala fama al barrio', 'Un conteo se puede revisar. Busca la frase que no trae ningún dato y habla de todos.'),
        ], bien: 'Mira cómo se separan las tres.' }],
        despues: [{ vamos: 4, otra: 'Piensa en el profe que, sin conocerte, dice «los de once no estudian». No te ha visto estudiar: te juzgó por el grupo. Eso es un prejuicio.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Hazle a cada frase una pregunta: ¿juzga a todo un grupo o cuenta algo que se puede revisar? Las que juzgan a todos son las que buscas.' }] },
      6: q('Tres personas siembran árboles. ¿Tienen que tener el mismo motivo?', [
        no('Sí: si hacen lo mismo, piensan lo mismo', 'Tres personas madrugan: una por el trabajo, otra por el gimnasio, otra por el trancón. ¿Hacer lo mismo dice por qué?'),
        si('No: la misma acción puede tener motivos distintos'),
        no('Sí: todos lo hacen por el ambiente', 'Ese motivo lo supones tú. ¿Y si a alguno le dan un beneficio por sembrar?'),
      ]),
      8: {
        antes: [{ elige: 'Alguien dice: «Conozco tres vecinos de ese barrio que no pagan sus deudas; allá nadie paga». ¿Qué falla?', opciones: [
          no('Nada: trae casos reales', 'Que los casos sean ciertos no basta. ¿Cuántos vecinos tiene un barrio y cuántos casos trae él?'),
          si('Salta de unos pocos casos a todo el barrio'),
          no('Que se inventó los casos', 'Supón que los tres casos son verdad. Aun así, ¿qué no puede concluir con ellos?'),
        ], bien: 'Así se disfraza un prejuicio de dato.' }],
        despues: [{ vamos: 8, otra: 'Es como probar una uva verde y decir que todo el racimo está verde: la uva es real, pero el salto a todo el racimo no tiene base.' }],
      },
      10: q('Frase: «Para qué un colegio en la vereda, si los campesinos no quieren estudiar». ¿Qué da por cierto sin decirlo?', [
        no('Que el colegio cuesta mucho', 'La frase no habla de plata. ¿Qué cree sobre las personas de la vereda?'),
        si('Algo sobre todo un grupo, sin haberle preguntado'),
        no('Que en la vereda no hay profesores', 'Ese dato no está en la frase. Busca lo que ella necesita creer para sonar lógica.'),
      ], 'Mira cómo caen las demás opciones.'),
      11: { pistas: ['Una buena crítica no responde con otro grupo juzgado.', 'Busca la opción que habla del error de juzgar al grupo, no de quién es mejor o peor.'] },
    },
    final: { elige: 'Para cerrar: un tendero dice: «A los estudiantes no les fío: a uno le fié y nunca me pagó». ¿Qué le dirías?', opciones: [
      no('Que tiene razón: tuvo un caso real', 'El caso es real, pero ¿habla por todos los estudiantes del barrio?'),
      si('Que un caso no habla por todo un grupo'),
      no('Que los tenderos también son tramposos', 'Responder con otro grupo juzgado es caer en lo mismo. ¿Qué error comete él?'),
    ], bien: 'Lente, prejuicio y supuesto: ya sabes ver lo que una frase da por cierto.' },
    nota: 'Las frases son inventadas para practicar. Un dato real puede mostrar una tendencia de un grupo; lo que no vale es juzgar a cada persona por eso.',
  };
})();
;
//#archivo js/tutor-icf-sc-perspectivas-3.js
// Clase con tutor de icf-sc-perspectivas-3 (soluciones: a quién deja por fuera, viabilidad, cumplimiento, lo innegociable).
// Antes de cada explicación va una predicción con casos cotidianos (el televisor, el trancón, una vereda lejana, una cancha).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-perspectivas-3'] = {
    saludo: 'Hoy vas a evaluar salidas a un conflicto: a quién ayudan, si se pueden hacer y si alguien las va a cumplir. Yo pregunto primero y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Dos hermanos pelean cada noche por el control del televisor. ¿Qué salida crees que se cumple más?', [
        no('Que la mamá esconda el control', 'Así se acaba la pelea esa noche, pero nadie quedó de acuerdo. ¿Cuánto crees que dura?'),
        si('Turnos que acuerdan los dos y dejan escritos'),
        no('Que el mayor decida siempre', 'El menor no ganó nada. ¿Va a respetar eso o buscará cómo saltárselo?'),
      ], 'Mira qué tiene una salida que dura.'),
      2: q('Para bajar el trancón proponen un peaje en el centro. ¿A quién puede dejar por fuera?', [
        no('A nadie: menos carros es bueno para todos', 'Toda salida le cuesta algo a alguien. ¿A quién le duele más pagar cada vez que entra?'),
        si('A quien gana poco y necesita entrar en carro'),
        no('A quienes van en bus', 'Al que va en bus el peaje casi no le cobra. ¿Quién paga cada vez que pasa?'),
      ], 'Y cada salida tiene su propio costo. Mira.'),
      4: q('En unas veredas lejanas no hay atención médica. ¿Qué salida se puede hacer de verdad?', [
        no('Un hospital en cada vereda', 'Ayudaría mucho, sí. ¿Pero alcanza el dinero para construir y sostener todos esos hospitales?'),
        si('Una lancha ambulancia'),
        no('Un decreto que prohíba enfermarse', 'Escribirlo es fácil. ¿Alguien puede cumplir una orden así?'),
      ], 'Buena no es lo mismo que posible.'),
      6: {
        antes: [{ elige: 'En una cuadra quieren acabar con la basura en la acera. ¿Qué regla crees que se cumple más?', opciones: [
          no('La que llega impuesta desde arriba', 'Cuando una regla cae de arriba, mucha gente busca cómo esquivarla. ¿Tú la cuidarías?'),
          si('La que acordaron los vecinos y todos pueden ver si se cumple'),
          no('Cualquiera, si la multa es alta', 'Una multa que nadie cobra no asusta a nadie. ¿Qué hace que la gente cuide una regla?'),
        ], bien: 'Mira las tres reglas.' }],
        despues: [{ vamos: 6, otra: 'Piensa en las reglas del grupo de chat del curso: las que propusieron todos se respetan; las que puso uno solo se rompen el primer día.' }],
      },
      8: {
        antes: [{ elige: 'Una vía pasaría por un sitio sagrado de un resguardo indígena. La empresa ofrece pagar bien. ¿Se arregla así?', opciones: [
          no('Sí: con buena plata todo se negocia', 'Para ellos ese sitio no tiene precio. ¿Venderías la tumba de tus abuelos?'),
          si('No: hay cosas que para ese grupo no se venden'),
          no('Sí, si el gobierno decide sin preguntarles', 'Decidir sin ellos choca con un derecho que tienen los pueblos étnicos en Colombia. ¿Recuerdas cuál?'),
        ], bien: 'Mira qué choca con qué.' }],
        despues: [{ vamos: 8, otra: 'Es como invitar a una familia vegetariana a un asado y ofrecerles plata para que coman carne: no arregla nada. Hay que buscar juntos un plato que todos puedan comer.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Algo innegociable es lo que un grupo no cambia ni por plata ni por comodidad. Busca la salida que no le deja ningún espacio a eso.' }] },
      10: q('Unos vecinos quieren dormir y unos jugadores usan de noche una cancha iluminada. ¿Qué propuesta aceptarían los dos?', [
        no('Cerrar la cancha para siempre', 'Los vecinos dormirían, sí. ¿Y qué ganan los jugadores con eso?'),
        no('Dejar jugar a cualquier hora', 'Los jugadores quedan felices. ¿Y quién duerme?'),
        si('Un horario acordado por los dos, con límite y revisión'),
      ], 'Mira por qué caen las demás.'),
      11: { pistas: ['Descarta primero las salidas que dejan a un grupo sin nada.', 'Entre las que quedan, ¿cuál tiene a alguien que lleve la cuenta de lo acordado?'] },
    },
    final: { elige: 'Para cerrar: en el colegio, los de once y los pequeños quieren la cancha en el descanso. ¿Qué salida tiene más chance de durar?', opciones: [
      no('Que el rector se la dé a los de once', 'Los pequeños quedan por fuera y no acordaron nada. ¿La van a respetar?'),
      si('Turnos que acuerdan los dos grupos, a la vista y con revisión'),
      no('Quitar la cancha para que nadie pelee', 'Se acaba la pelea, pero todos pierden. ¿Eso atiende a alguien?'),
    ], bien: 'A quién atiende, si se puede y si la acordaron: así se mide una salida.' },
    nota: 'La consulta previa es un derecho de los pueblos indígenas y afrocolombianos ante proyectos que los afectan; aquí se resume mucho cómo funciona.',
  };
})();
;
//#archivo js/tutor-icf-sc-sistemico-1.js
// Clase con tutor de icf-sc-sistemico-1 (causa y consecuencia, detonante y fondo, cadenas y círculos, juntas no es por).
// Antes de cada explicación va una predicción con casos del barrio (un río, un bombillo, una panadería, el precio del agua).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-sistemico-1'] = {
    saludo: 'Hoy vas a seguir las flechas de un problema: qué lo dispara, qué lo venía preparando y qué trae después. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Una fábrica bota residuos al río y, meses después, desaparecen los peces. ¿Qué es cada cosa?', [
        no('Los peces son la causa y los residuos la consecuencia', 'Mira el orden: ¿qué pasó primero y qué resultó de eso?'),
        si('Los residuos son la causa y la falta de peces, la consecuencia'),
        no('Las dos son causas', 'Una de las dos es lo que resultó. ¿Los peces desaparecieron solos o por algo?'),
      ], 'Como fichas de dominó: una tumba a la siguiente.'),
      2: q('Se fundió un bombillo de la cuadra y los vecinos protestaron. Llevaban un año sin alumbrado. ¿Por qué protestaron?', [
        no('Solo por el bombillo de ese día', 'Un bombillo se cambia en minutos. ¿Protestarías tanto si fuera la primera vez?'),
        si('Por algo que se venía acumulando; el bombillo fue la gota que rebosó'),
        no('Por gusto de protestar', 'Juzgar a los vecinos no explica nada. ¿Qué venía pasando en esa cuadra?'),
      ], 'Mira las capas del problema.'),
      4: {
        antes: [{ elige: 'Baja la venta de una panadería y despide a dos personas. ¿Qué puede pasar después?', opciones: [
          no('Nada más: ahí termina', 'Esas dos personas también compran en el barrio. ¿Qué cambia si se quedan sin sueldo?'),
          si('Ellas compran menos y las ventas bajan otra vez'),
          no('La panadería vende más porque gasta menos', 'Ahorrar en sueldos no trae clientes. ¿De dónde salen los clientes del barrio?'),
        ], bien: 'Sigue las flechas.' }],
        despues: [{ vamos: 4, otra: 'Es como un perro que se persigue la cola: cada vuelta lo lleva al mismo punto. Para frenarlo, basta con cambiar un punto del círculo.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Para ordenar una cadena, pregúntale a cada hecho: ¿qué tuvo que pasar antes para que esto ocurriera?' }] },
      6: q('En enero llegó una familia nueva al barrio y en enero subió el precio del agua. Alguien dice: «El agua subió por ellos». ¿Qué opinas?', [
        no('Tiene razón: pasó el mismo mes', 'Pasar juntas no prueba que una cause la otra. ¿Qué más pudo cambiar en enero?'),
        si('Falta revisar si subió también en otros lugares'),
        no('Tiene razón: los recién llegados gastan mucho', 'Eso es juzgar sin un dato. ¿Tiene la familia algo que ver con la tarifa?'),
      ], 'Mira el dato que lo resuelve.'),
      8: {
        antes: [{ elige: 'Cierran la única fábrica de un pueblo. ¿Cuál es la consecuencia más directa?', opciones: [
          no('Baja la matrícula del colegio', 'Puede pasar, pero mucho después. ¿Cuántos pasos hay entre el cierre y el colegio?'),
          si('Cien personas quedan sin empleo'),
          no('Las tiendas venden menos', 'Eso pasa porque antes pasó otra cosa. ¿Qué ocurre el mismo día del cierre?'),
        ], bien: 'Mira los eslabones.' }],
        despues: [{ vamos: 8, otra: 'Piensa en una piedra que cae al lago: la primera onda es pequeña y cercana; las lejanas llegan después y se mezclan con el viento. Cuanto más lejos, más cosas las mueven.' }],
      },
      9: { pistas: ['Busca lo que pasa el primer día, sin esperar a nada más.', 'Las otras consecuencias necesitan que antes ocurra algo en el medio.'] },
      10: q('Las inundaciones de una ciudad aumentaron tras diez años de tapar humedales y quebradas con cemento. Llueve igual que antes. ¿Cuál es la causa de fondo?', [
        no('La lluvia', 'La lluvia dispara cada inundación, pero llueve igual que antes. ¿Qué cambió?'),
        si('Ya no hay dónde guardar el agua'),
        no('Que la gente bota basura', 'El caso no da ningún dato sobre la basura. Busca lo que sí cambió en diez años.'),
      ], 'Mira cómo se descartan las otras.'),
    },
    final: { elige: 'Para cerrar: en un colegio, tras años sin arreglar los baños, un estudiante se resbala y los padres protestan. ¿Qué cambia de fondo el problema?', opciones: [
      no('Secar el piso ese día', 'Eso apaga el detonante, pero el problema sigue ahí. ¿Qué venía de años atrás?'),
      si('Arreglar los baños, que llevan años dañados'),
      no('Castigar al estudiante que se resbaló', 'Él no causó el daño. ¿Qué lo venía preparando?'),
    ], bien: 'Detonante, fondo y cadena: ya sabes seguir las flechas de un problema.' },
    nota: 'Los casos son inventados. En la vida real una consecuencia casi siempre tiene varias causas a la vez.',
  };
})();
;
//#archivo js/tutor-icf-sc-sistemico-2.js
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
;
//#archivo js/tutor-icf-sc-sistemico-3.js
// Clase con tutor de icf-sc-sistemico-3 (intervenir, efectos no buscados, a quién le pesa, medir y corregir).
// Antes de cada explicación va una predicción con medidas cotidianas (ratas, citas médicas, multas, un jardín infantil).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-sistemico-3'] = {
    saludo: 'Hoy vas a pensar como quien diseña una medida: qué busca, cómo se acomodará la gente, a quién le pesa y cómo saber si sirvió. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Para bajar el trancón ponen pico y placa. ¿Qué crees que hace la gente?', [
        no('Obedece y ya: menos carros', 'La gente no se queda quieta ante una regla. ¿Qué harías tú si no pudieras sacar el carro ciertos días?'),
        si('Busca cómo acomodarse: otro horario, otro carro, otro camino'),
        no('Nada: las reglas no cambian lo que la gente hace', 'Si no cambiaran nada, nadie haría leyes. ¿Cambia algo en tu casa cuando hay pico y placa?'),
      ], 'Mira qué es intervenir.'),
      2: {
        antes: [{ elige: 'Una ciudad paga por cada rata muerta que le lleven. Al principio bajan las ratas. ¿Qué puede pasar después?', opciones: [
          no('Se acaban las ratas para siempre', 'Piensa en quien vive de cobrar ese pago. ¿Le conviene que se acaben?'),
          si('Alguien empieza a criarlas para cobrar'),
          no('Nadie vuelve a cazar ratas', 'Mientras paguen, hay quien quiere cobrar. ¿Cómo conseguiría más ratas?'),
        ], bien: 'Mira cómo se acomoda alguien.' }],
        despues: [{ vamos: 2, otra: 'Es como apretar una bomba de agua: lo que hundes por un lado se infla por otro. La gente se acomoda a la regla, y no siempre como esperabas.' }],
      },
      3: { antes: [{ solo: 'cero', di: 'El efecto no buscado es lo que nadie quería cuando se hizo la medida. Pregúntate: ¿para qué regalaron las bolsas?' }] },
      4: q('Una cita médica cuesta 50 mil pesos para todos. ¿La regla pesa igual para todos?', [
        no('Sí: el precio es el mismo', 'El número es el mismo. ¿Pero qué parte de su plata es para cada quien?'),
        si('No: a quien gana poco le cuesta mucho más'),
        no('Sí: en promedio todos pueden pagar', 'El promedio junta al que gana mucho con el que gana poco. ¿Qué esconde?'),
      ], 'Mira a Ana y a Luis.'),
      6: q('Meta: menos accidentes de tránsito. ¿Qué conviene medir?', [
        no('El número de multas', 'Más multas no quiere decir menos choques. ¿Qué mide de verdad la meta?'),
        si('Cuántos heridos hay cada mes'),
        no('Cuántos agentes salen a la calle', 'Eso mide lo que se hizo, no lo que se logró. ¿Qué se quería bajar?'),
      ], 'Y además hay que decidir cuándo corregir.'),
      8: {
        antes: [{ elige: 'Un jardín infantil empieza a multar a los padres que recogen tarde a los niños. ¿Qué crees que pasa?', opciones: [
          no('Todos llegan a tiempo', 'Piensa cómo cambia llegar tarde cuando se puede pagar por ello. ¿Sigue dando la misma pena?'),
          no('Nada cambia', 'La multa sí cambia algo en la cabeza de los padres. ¿Qué piensan ahora al llegar tarde?'),
          si('Llegan tarde más padres que antes'),
        ], bien: 'Mira por qué salió al revés.' }],
        despues: [{ vamos: 8, otra: 'Es como cobrar por pedir prestado un lápiz: antes daba pena pedirlo; ahora lo pagas y lo pides cada día. El cobro cambió el sentido de pedir.' }],
      },
      9: { pistas: ['Una de las opciones es justo lo que se buscaba: no es esa.', 'Piensa en alguien que antes entraba al parque y ahora no tiene con qué pagar.'] },
      10: q('Ponen un impuesto alto, solo a las gaseosas de botella grande, para que se tome menos. ¿Qué es lo más probable?', [
        no('Que nadie vuelva a tomar gaseosa', '«Nadie» casi nunca es verdad. ¿Qué otra gaseosa sigue barata?'),
        si('Que la gente se pase a la botella pequeña'),
        no('Que desaparezcan las botellas grandes', 'Un impuesto encarece, pero no borra un producto. ¿Por dónde se escapa la gente?'),
      ], 'Mira por qué caen las demás.'),
    },
    final: { elige: 'Para cerrar: para que los estudiantes lean más, un colegio da un punto por cada libro reportado como leído. ¿Qué es lo más probable?', opciones: [
      no('Que todos lean mucho más y mejor', 'Piensa en cómo se acomoda alguien que quiere el punto sin leer. ¿Quién revisa?'),
      si('Que algunos reporten libros que no leyeron'),
      no('Que nadie reporte ningún libro', 'Hay un premio de por medio. ¿Por qué nadie lo querría?'),
    ], bien: 'Meta, acomodo, a quién le pesa y cómo medir: así se piensa una medida.' },
    nota: 'El caso del jardín infantil se parece a un experimento real que se ha estudiado; los demás son inventados.',
  };
})();
