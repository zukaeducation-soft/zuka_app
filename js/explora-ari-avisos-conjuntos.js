// Aritmética · lo que se dice al fallar en las explicaciones del mundo «conjuntos» (xpAvisa, js/explora-molde.js; spec 2026-12-30-aritmetica-mover-y-comprobar).
xpAvisa('alg-0a', [
  ['Mira qué cuerpos encierra el lazo: tiene que entrar el último planeta de hoy, y Plutón ya quedarse afuera.', [null,
    'Esa era la cuenta de antes de 2006, con Plutón en la lista. Mira si el lazo todavía lo encierra.',
    'Esa cuenta mete también a Plutón y a Eris. Cuenta solo los que quedan dentro del lazo.']],
  ['Compara cada cuerpo del conjunto con la Tierra: los gigantes son mucho más anchos. ¿Entró uno pequeño o falta alguno?'],
  ['Pon el límite de modo que Plutón lo pase y Eris no. Fíjate en cuál de los dos es un poco más ancho.', [
    'Plutón y Eris no miden lo mismo. Mira el espacio que hay entre los dos tamaños: ¿cabe ahí una línea?',
    null,
    'Con ese límite se quedan afuera los dos: ni Plutón ni Eris llegan a ese ancho.']],
  ['Mira las tres condiciones debajo del cuerpo que examinas. Si una sola dice que no, sigue con el aro hasta otro.', [
    'Ceres gira alrededor del Sol y es redondo. Llévale el aro y mira la tercera condición: comparte su órbita con miles de asteroides.',
    'Plutón gira alrededor del Sol y es redondo, pero le falta una condición: mira cuántos vecinos tiene en su órbita.',
    null]],
  ['Compara la lista con los cuatro rocosos: Mercurio, Venus, Tierra y Marte. Mira si el tope deja a alguno afuera o mete a Júpiter.', [
    'Mueve el tope un poquito más allá de Marte, sin llegar a Júpiter. ¿Cambió la lista?',
    'Mira la lista de ahora: ya tiene a los cuatro rocosos y a nadie más. Ese tope funciona.',
    null]],
  ['Todavía quedan letras de la palabra sin pasar. Llega hasta la última y mira qué hace el conjunto con cada una.', [
    'Esas son las letras escritas. Mira qué pasó cuando la A intentó entrar por segunda vez.',
    null,
    'Así se queda afuera la letra repetida. La A sí pertenece al conjunto: lo que no hace es entrar dos veces.']],
  ['Mira cuántos círculos distintos quedaron dentro del conjunto. Busca un año en el que ninguna cifra se repita.', [
    'Lleva la perilla a 2010 y mira sus ceros: están escritos dos veces y entran al conjunto una sola.',
    'Lleva la perilla a 2012 y compara la primera cifra con la última: al conjunto entran como una sola.',
    null]],
  ['Haz las tres preguntas a cada cuerpo: ¿gira alrededor del Sol?, ¿es redondo?, ¿comparte su órbita? Si una falla, no entra.'],
]);
xpAvisa('alg-0b', [
  ['El gotero todavía no pasa por todas las personas. Llévalo hasta la última y mira qué sangre cambia.', [
    '«Rara» depende de quién mire: dos personas podrían armar listas distintas. Busca algo que se vea en el tubo.',
    null,
    '«Buena» no dice para qué ni cómo se comprueba. Mira qué les pasó a las gotas de quienes sí entraron en G.']],
  ['Unitario quiere decir con un solo elemento. Busca una sangre de letra O y cuenta sus marcas con la lupa.', [
    'Pasa la lupa por O negativo y cuenta sus marcas. ¿Queda algún elemento dentro de esas llaves?',
    null,
    'Hay dos sangres con la letra O. La O dice que faltan A y B, pero no dice nada del Rh: revisa las dos.']],
  ['Mira dentro de la nevera: mientras la bolsa siga ahí, el conjunto tiene algo. Arrástrala hasta que quede afuera.', [
    'Eso es lo que hay dentro de la bolsa. Al empezar, ¿qué se veía al abrir la nevera?',
    null,
    'Contaste la bolsa y también su vacío. El vacío no agrega ninguna cosa: cuenta solo lo que podrías sacar con la mano.']],
  ['Mira las marcas que viajan de la bolsa al paciente: ninguna puede chocar en el borde, y deben ser todas las que quepan.', [
    'Esa bolsa trae también Rh. Búscalo entre las marcas del paciente: ¿dónde se quedaría?',
    null,
    'Mira el signo de esa bolsa: el + es la marca Rh, y este paciente no la tiene.']],
  ['Mira las dos flechas: la sangre debe caber de ida y también de vuelta. Si una falla, sobra o falta alguna marca.', [
    null,
    'Esos son los tipos que pueden recibir de B positivo. Falta mirar cuáles, además, le pueden dar.',
    'Esos son los tipos que le pueden dar a B positivo. Falta mirar a cuáles les sirve la sangre de vuelta.']],
  ['Revisa cada renglón. Sin llaves es un elemento suelto. Con llaves es un conjunto: mira si algo suyo se sale de P.', [
    'Ese símbolo es para un elemento suelto, como Rh sin llaves. Aquí {Rh} lleva llaves: ya es un conjunto.',
    null,
    'Ese símbolo dice que algo de la izquierda se sale de P. Busca Rh dentro de P y mira si se sale.']],
  ['Cuenta las marcas que llevas, no los tipos. Baja hasta tener A, B, Rh y también K.', [
    'Eso agrega un solo tipo. Pero la K puede acompañar a cualquiera de los que ya había: compara los círculos de una fila con los de la siguiente.',
    'Así, solo la mitad de los tipos de antes tendría su versión con K. Mira si alguno se queda sin partirse.',
    null]],
  ['Mira a la persona que tiene las marcas A y B: debe quedar dentro de los dos círculos a la vez.', [
    'Disjuntos quiere decir que nadie está en los dos. Mira a la persona de las dos marcas: ¿en qué círculos quedó?',
    null,
    'Para ser iguales tendrían que encerrar a las mismas personas. Sturli tiene la marca A: ¿está también en B?']],
  ['Este paciente no tiene ninguna marca. Busca una bolsa de la que no se salga nada al pasar.', [
    'Esa es la cuenta de a quiénes les puede dar. Aquí recibe: prueba con la bolsa A+ y mira qué marcas chocan.',
    'Esas son las bolsas sin Rh. Pero prueba la A− o la B−: su letra también es una marca que el paciente no tiene.',
    null]],
  ['Mira las marcas de cada bolsa: todas deben estar en {B, Rh}. Revisa si entró una con A o si quedó afuera otra que cabe.'],
  ['Cuenta los tipos encendidos en la red, con el propio paciente incluido. Muévelo hasta que sean cuatro.', [
    'Ese paciente solo puede recibir de O− y de su mismo tipo. Llévalo ahí y cuenta los tipos encendidos.',
    null,
    'Cuatro son los tipos que le sirven, no sus marcas. Las marcas posibles son A, B y Rh: mira cuáles tiene el paciente.']],
]);
xpAvisa('alg-0c', [
  ['Mira qué tapas siguen cerradas: para ver el conjunto completo tienen que estar prendidas las tres luces.', [
    'Esas son las luces, no los colores. Cada color es una combinación: también cuentan las mezclas y el negro.',
    'Ahí sumaste prendida y apagada de cada luz. Pero cada estado de una luz se combina con todos los de las otras.',
    null]],
  ['Mira los dos círculos de luz: la polilla debe estar dentro del rojo y, a la vez, dentro del verde.', [null,
    'Mira las zonas de un solo color: ahí llega la roja o llega la verde, pero no ambas. Se piden las dos a la vez.',
    'Esas son las zonas donde llega al menos alguna luz. Aquí la palabra es «y»: revisa en cuáles se cumplen ambas.']],
  ['Para estar en R y en V deben estar prendidas la roja y la verde. Después mira cuál luz convierte la mezcla en blanco.', [
    'Con la roja y la verde prendidas, abre y cierra la tapa azul: el color cambia y sigue estando en R y en V.',
    null,
    'Esos son los colores que llevan roja o verde. El símbolo ∩ pide que estén prendidas ambas.']],
  ['Mira qué luces le llegan a la polilla: debe recibir la roja y salirse por completo de la verde.', [
    'Eso describe el cruce, donde llegan las dos luces. Al restar V, justo esa parte se quita.',
    null,
    'Eso es la resta al revés, V − R: verde sin roja. Mira cuál conjunto está escrito primero.']],
  ['Revisa que el filtro sea el verde y que haya pasado por todas las tarjetas, hasta la última.', [
    'El blanco lleva las tres luces prendidas. Mira si entre ellas hay verde: con el filtro verde, ¿brilla o se apaga?',
    'El amarillo sale de juntar roja y verde. Mira su tarjeta debajo del filtro verde: ¿qué luz deja pasar?',
    null]],
  ['Deja prendida la azul. De la roja y la verde, △ pide que esté una sola: mira cuántas de esas dos tienes.', [
    'El blanco tiene prendidas la roja y la verde a la vez. El símbolo △ deja afuera lo que está en ambas.',
    null,
    'Con solo la azul, el color no está en R ni en V. Para △ hace falta estar en alguno de los dos.']],
  ['Mira los tres círculos: la polilla debe estar dentro del rojo y del azul, y por fuera del verde.', [
    'Para ver blanco tienen que llegar las tres luces. En esta zona hay una que no llega: ¿cuál?',
    null,
    'Ese color sale de juntar verde y azul. Aquí la verde no llega: mira qué luces sí tocan a la polilla.']],
  ['Lee cuántas baldosas hay encendidas. Si son más de 24, los cuadros deben cruzarse más. Si son menos, sepáralos.', [
    'Con ese cruce quedarían 28 encendidas. Compara 16 + 16 con las 24 que hay: lo que sobra se contó dos veces.',
    null,
    'Con ese cruce quedarían solo 20 encendidas. Cuenta en el dibujo las baldosas donde se enciman las dos luces.']],
  ['La suma directa solo es cierta si ninguna baldosa recibe las dos luces. Mira si todavía hay cruce.', [
    'Esa cuenta suma 16 + 12 como si no hubiera cruce. Al empezar sí lo hay, y esas baldosas quedaron contadas dos veces.',
    null,
    'Esas son solo las baldosas del cruce. La pregunta es por todas las encendidas: las del cruce y las demás.']],
  ['Mira cuántas fotos quedan sin ninguna luz: deben ser 5. Corre la cinta verde hasta que se vean esas cinco libres.', [
    'Esa cuenta hace que las 40 fotos lleven alguna luz. Hay 5 sin ninguna: quítalas del total antes de comparar.',
    null,
    'Esas son las fotos que no usan ninguna luz. Busca en las cintas el tramo donde la roja y la verde se enciman.']],
]);
