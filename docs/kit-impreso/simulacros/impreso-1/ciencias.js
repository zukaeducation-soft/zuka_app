// Simulacro impreso 1 · Ciencias naturales (24 preguntas A–D). Formato: docs/kit-impreso/simulacros/FORMATO.md
const P = (m, q, o, r, e, d, g) => ({ m, q, o, r, e, d: d ?? null, g: g ?? null });
const T = (title, paras, g) => ({ title, paras, g: g ?? null });

// Átomos para el dibujo de partículas: relleno = elemento 1, vacío = elemento 2.
const lleno = (x, y) => `<circle class="fi" cx="${x}" cy="${y}" r="4"/><circle class="tr" cx="${x}" cy="${y}" r="4"/>`;
const vacio = (x, y) => `<circle class="tr" cx="${x}" cy="${y}" r="4"/>`;
const caja = (x, n) => `<rect class="tr" x="${x}" y="5" width="50" height="58"/><text class="lb" x="${x + 22}" y="77">${n}</text>`;
const PARTICULAS = '<svg viewBox="0 0 240 82">'
  + caja(5, 1) + lleno(15, 18) + lleno(35, 15) + lleno(45, 35) + lleno(20, 38) + lleno(30, 52) + lleno(46, 53)
  + caja(65, 2) + vacio(75, 18) + vacio(83, 18) + vacio(93, 32) + vacio(101, 32) + vacio(76, 50) + vacio(84, 50) + lleno(105, 15) + lleno(102, 52)
  + caja(125, 3) + vacio(135, 18) + vacio(143, 18) + vacio(155, 26) + vacio(163, 26) + vacio(136, 42) + vacio(144, 42) + vacio(157, 52) + vacio(165, 52)
  + caja(185, 4) + lleno(195, 18) + vacio(203, 18) + lleno(215, 29) + vacio(223, 29) + lleno(193, 45) + vacio(201, 45) + lleno(213, 53) + vacio(221, 53)
  + '</svg>';

const RAMPA = '<svg viewBox="0 0 232 82">'
  + '<polygon class="fi" points="10,70 190,70 190,30"/><polygon class="tr" points="10,70 190,70 190,30"/>'
  + '<polygon class="fi" points="145.7,35.7 170.2,30.3 168.0,20.5 143.6,25.9"/><polygon class="tr" points="145.7,35.7 170.2,30.3 168.0,20.5 143.6,25.9"/>'
  + '<circle class="tr" cx="151.1" cy="36.6" r="2"/><circle class="tr" cx="165.7" cy="33.3" r="2"/>'
  + '<line class="ac" x1="190" y1="30" x2="190" y2="70"/>'
  + '<text class="lb" x="80" y="48">1,2 m</text><text class="lb" x="194" y="54">24 cm</text>'
  + '</svg>';

const DINAMOMETRO = '<svg viewBox="0 0 170 112">'
  + '<line class="tr" x1="10" y1="5" x2="70" y2="5"/><rect class="tr" x="34" y="5" width="12" height="30"/>'
  + '<text class="lb" x="50" y="24">5,0 N</text><line class="tr" x1="40" y1="35" x2="40" y2="50"/>'
  + '<rect class="fi" x="30" y="50" width="20" height="20"/><rect class="tr" x="30" y="50" width="20" height="20"/>'
  + '<text class="lb" x="30" y="88">aire</text>'
  + '<line class="tr" x1="90" y1="5" x2="150" y2="5"/><rect class="tr" x="114" y="5" width="12" height="30"/>'
  + '<text class="lb" x="130" y="24">3,0 N</text><line class="tr" x1="120" y1="35" x2="120" y2="60"/>'
  + '<rect class="tr" x="95" y="45" width="50" height="50"/><line class="ac" x1="95" y1="52" x2="145" y2="52"/>'
  + '<rect class="fi" x="110" y="60" width="20" height="20"/><rect class="tr" x="110" y="60" width="20" height="20"/>'
  + '<text class="lb" x="108" y="108">agua</text>'
  + '</svg>';

const CIRCUITO = '<svg viewBox="0 0 200 100">'
  + '<line class="tr" x1="20" y1="20" x2="20" y2="42"/><line class="tr" x1="8" y1="42" x2="32" y2="42"/>'
  + '<line class="tr" x1="14" y1="50" x2="26" y2="50"/><line class="tr" x1="20" y1="50" x2="20" y2="80"/>'
  + '<text class="lb" x="34" y="50">6 V</text>'
  + '<line class="tr" x1="20" y1="20" x2="60" y2="20"/><circle class="tr" cx="70" cy="20" r="10"/>'
  + '<text class="lb" x="66" y="24">A</text><line class="tr" x1="80" y1="20" x2="180" y2="20"/>'
  + '<line class="tr" x1="20" y1="80" x2="180" y2="80"/>'
  + '<line class="tr" x1="110" y1="20" x2="110" y2="38"/><rect class="fi" x="102" y="38" width="16" height="24"/>'
  + '<rect class="tr" x="102" y="38" width="16" height="24"/><line class="tr" x1="110" y1="62" x2="110" y2="80"/>'
  + '<text class="lb" x="84" y="54">3 Ω</text>'
  + '<line class="tr" x1="180" y1="20" x2="180" y2="38"/><rect class="fi" x="172" y="38" width="16" height="24"/>'
  + '<rect class="tr" x="172" y="38" width="16" height="24"/><line class="tr" x1="180" y1="62" x2="180" y2="80"/>'
  + '<text class="lb" x="150" y="54">6 Ω</text>'
  + '</svg>';

module.exports = {
  textos: {
    germina: T('Semillas y temperatura', [
      'Un grupo de estudiantes de un colegio rural quiere saber cómo influye la temperatura en la germinación del fríjol. Ponen 50 semillas en cada una de seis cajas con algodón, todas con 20 mL de agua y en oscuridad, y dejan cada caja en una cámara a una temperatura distinta.',
      'A los 7 días cuentan las semillas germinadas. Los resultados están en la tabla.',
    ], { t: 'tabla', filas: [
      ['Temperatura (°C)', 'Germinadas (de 50)', 'Porcentaje'],
      ['10', '6', '12 %'],
      ['15', '20', '40 %'],
      ['20', '39', '78 %'],
      ['25', '45', '90 %'],
      ['30', '42', '84 %'],
      ['35', '15', '30 %'],
    ] }),
    curvas: T('Curvas de solubilidad', [
      'La gráfica muestra cuántos gramos de dos sales, X y Y, se disuelven como máximo en 100 g de agua a distintas temperaturas. Por encima de esa cantidad, la sal sobrante queda sin disolver.',
    ], { t: 'lineas', titulo: 'Solubilidad de dos sales', ejeX: 'Temperatura (°C)', ejeY: 'g de sal en 100 g de agua', series: [
      { nombre: 'Sal X', puntos: [[0, 30], [20, 35], [40, 40], [60, 45], [80, 50]] },
      { nombre: 'Sal Y', puntos: [[0, 14], [20, 30], [40, 60], [60, 100], [80, 150]] },
    ] }),
    rampa: T('Carritos en una rampa', [
      'Un grupo suelta desde el reposo carritos de 200, 400 y 600 g por una rampa lisa de 1,2 m de largo, con un extremo levantado 24 cm. Cronometran cinco veces el tiempo que tarda cada carrito en llegar abajo y sacan el promedio.',
    ], { t: 'tabla', filas: [
      ['Masa del carrito (g)', 'Tiempo promedio (s)'],
      ['200', '1,10'],
      ['400', '1,11'],
      ['600', '1,09'],
    ] }),
  },
  preguntas: [
    // ── Biología ──
    P('icf-cn-indaga', 'En el experimento, ¿cuál es la variable independiente, la que los estudiantes cambian a propósito?',
      ['El porcentaje de semillas germinadas.', 'La temperatura de cada cámara.', 'La cantidad de agua de cada caja.', 'El número de semillas de cada caja.'],
      1, 'Lo único que se cambió a propósito fue la temperatura; el porcentaje germinado es lo que se mide, y el agua y el número de semillas se dejaron iguales.', 'germina'),
    P('icf-cn-indaga', '¿Qué conclusión se puede sacar de los datos de la tabla?',
      ['La temperatura ideal para el fríjol es exactamente 27 °C.', 'A 40 °C no germinaría ninguna semilla.', 'A mayor temperatura, siempre germinan más semillas.', 'Entre 10 y 25 °C, a mayor temperatura germinó un porcentaje mayor; a 30 y 35 °C el porcentaje bajó.'],
      3, 'Los datos muestran que el porcentaje sube hasta 25 °C y luego baja. No se midió a 27 ni a 40 °C, así que esas afirmaciones no se pueden sacar de la tabla.', 'germina'),
    P('icf-cn-indaga', 'Otro estudiante cree que la luz también influye en la germinación. ¿Qué montaje permite poner a prueba su idea?',
      ['Dos cajas de 50 semillas a 25 °C con 20 mL de agua: una con luz y otra en oscuridad.', 'Una caja con luz a 25 °C y otra en oscuridad a 35 °C.', 'Una sola caja de 50 semillas con luz, para ver cuántas germinan.', 'Dos cajas en oscuridad, una a 20 °C y otra a 25 °C.'],
      0, 'Para probar el efecto de la luz se cambia solo la luz y se deja todo lo demás igual. Si además cambia la temperatura, no se sabría cuál de las dos causó la diferencia.', 'germina'),
    P('icf-cn-celula', 'Se sumergen 10 minutos en vinagre cubos de agar teñidos con un indicador que cambia de color con el ácido. En todos, el color avanza 0,3 cm desde cada cara (tabla). ¿Qué ayudan a explicar estos resultados sobre el tamaño de las células?',
      ['Los cubos grandes absorben menos vinagre en total que los pequeños.', 'El vinagre avanza más rápido en los cubos pequeños.', 'Cuanto más pequeña es una célula, más superficie tiene por cada unidad de volumen, y las sustancias llegan antes a todo su interior.', 'Las células grandes tienen una membrana más gruesa que frena la entrada de sustancias.'],
      2, 'El vinagre avanzó lo mismo en todos los cubos; lo que cambia es la superficie por volumen (6 ÷ lado). En el cubo pequeño casi todo el interior queda cerca de una cara, como en una célula pequeña.', null,
      { t: 'tabla', filas: [
        ['Lado del cubo (cm)', 'Superficie ÷ volumen (1/cm)', 'Volumen que cambió de color'],
        ['1', '6', '94 %'],
        ['2', '3', '66 %'],
        ['3', '2', '49 %'],
      ] }),
    P('icf-cn-celula', 'La gráfica muestra la glucosa en la sangre de dos personas que, en ayunas, tomaron la misma bebida azucarada. ¿Cuál es la explicación más probable de lo que le pasa a la persona 2?',
      ['Su cuerpo produce poca insulina o sus células no responden bien a ella, y la glucosa no entra a las células.', 'Su cuerpo produce demasiada insulina, y la insulina sube la glucosa en la sangre.', 'Su hígado guarda la glucosa más rápido que el de la persona 1.', 'Tomó más bebida que la persona 1, por eso la glucosa sube más.'],
      0, 'La insulina hace que las células tomen la glucosa de la sangre. Si falta o no actúa, la glucosa sube mucho y tarda en bajar, como en la persona 2.', null,
      { t: 'lineas', titulo: 'Glucosa en la sangre', ejeX: 'Tiempo después de la bebida (min)', ejeY: 'Glucosa (mg/dL)', series: [
        { nombre: 'Persona 1', puntos: [[0, 90], [30, 140], [60, 115], [90, 100], [120, 92]] },
        { nombre: 'Persona 2', puntos: [[0, 105], [30, 210], [60, 230], [90, 205], [120, 180]] },
      ] }),
    P('icf-cn-ecosistemas', 'En un invernadero de tomate se contaron cada dos meses los pulgones, que se alimentan de la savia, y las mariquitas, que se comen a los pulgones. ¿Qué afirmación se apoya en la gráfica?',
      ['Las mariquitas hacen que los pulgones aumenten.', 'Los aumentos de mariquitas llegan después de los de pulgones: con más alimento, la población del depredador crece.', 'Las dos poblaciones suben y bajan al mismo tiempo.', 'Las mariquitas desaparecerán del invernadero en pocos meses.'],
      1, 'Los pulgones llegan a su máximo en el mes 4 y las mariquitas en el mes 6: el depredador crece cuando abunda su presa y después la reduce.', null,
      { t: 'lineas', titulo: 'Poblaciones en el invernadero', ejeX: 'Mes', ejeY: 'Número de individuos', series: [
        { nombre: 'Pulgones (decenas)', puntos: [[0, 20], [2, 80], [4, 150], [6, 60], [8, 30], [10, 90]] },
        { nombre: 'Mariquitas', puntos: [[0, 20], [2, 40], [4, 120], [6, 160], [8, 60], [10, 40]] },
      ] }),
    P('icf-cn-herencia', 'En los cuyes, el pelo negro (N) domina sobre el blanco (n). Un criador tiene un macho negro y no sabe si es NN o Nn. Lo cruza con varias hembras blancas y nacen 7 crías negras y 6 blancas. ¿Qué puede concluir?',
      ['El macho es NN, porque la mayoría de las crías son negras.', 'Las hembras blancas son Nn.', 'No se puede saber nada, porque el blanco es recesivo.', 'El macho es Nn: una cría blanca (nn) necesita recibir un alelo n de cada padre.'],
      3, 'Las hembras blancas son nn y solo dan n. Para que nazcan crías nn, el macho tiene que dar n, así que es Nn; con NN todas las crías serían negras.'),
    P('icf-cn-herencia', 'En un potrero vivían saltamontes verdes y cafés; el color se hereda. Un incendio dejó el suelo oscuro y sin pasto por varios años, y las aves que comen saltamontes siguieron llegando. ¿Qué explica mejor el cambio que muestra la tabla?',
      ['Los saltamontes verdes cambiaron su color a café para esconderse.', 'El fuego produjo mutaciones que volvieron cafés a los saltamontes.', 'Sobre el suelo oscuro las aves ven y comen más a los verdes; los cafés sobreviven más, se reproducen y pasan su color a las crías.', 'Los saltamontes cafés comen más y por eso tienen más crías.'],
      2, 'Es selección natural: el ambiente no cambia a cada individuo, sino que los mejor camuflados sobreviven y dejan más descendencia, y su proporción crece generación tras generación.', null,
      { t: 'tabla', filas: [
        ['Generación', 'Verdes', 'Cafés'],
        ['Antes del incendio', '80 %', '20 %'],
        ['2', '65 %', '35 %'],
        ['4', '45 %', '55 %'],
        ['6', '30 %', '70 %'],
      ] }),
    // ── Química ──
    P('icf-cn-particulas', 'En el dibujo, cada círculo es un átomo: los rellenos son de un elemento y los vacíos de otro. ¿Qué recipiente contiene un compuesto puro?',
      ['El 1, porque todos sus átomos son iguales.', 'El 2, porque tiene átomos de los dos elementos.', 'El 3, porque sus átomos están unidos de a dos.', 'El 4, porque todas sus partículas son iguales y cada una une átomos de dos elementos distintos.'],
      3, 'Un compuesto puro tiene un solo tipo de partícula formada por átomos de elementos distintos. El 1 y el 3 son elementos, y el 2 es una mezcla de dos elementos.', null,
      { t: 'svg', ancho: 110, svg: PARTICULAS }),
    P('icf-cn-atomo', 'La tabla muestra las partículas de cuatro átomos o iones, W, X, Y y Z. ¿Qué afirmación es correcta?',
      ['W y X son átomos del mismo elemento con distinta masa, es decir, isótopos.', 'Y es un ion positivo, porque tiene más electrones que protones.', 'W y Z son el mismo elemento, porque tienen 18 neutrones.', 'X tiene más masa que W porque tiene más electrones.'],
      0, 'El elemento lo define el número de protones: W y X tienen 17, pero distinto número de neutrones, así que son isótopos. Y tiene un electrón de más: es un ion negativo.', null,
      { t: 'tabla', filas: [
        ['Partícula', 'Protones', 'Neutrones', 'Electrones'],
        ['W', '17', '18', '17'],
        ['X', '17', '20', '17'],
        ['Y', '17', '18', '18'],
        ['Z', '18', '18', '18'],
      ] }),
    P('icf-cn-materia', 'A 40 °C se agregan 50 g de la sal Y a 100 g de agua y se agita. ¿Qué se obtiene?',
      ['Una disolución saturada con 10 g de sal sin disolver en el fondo.', 'Una disolución no saturada: aún se podrían disolver unos 10 g más de Y.', 'Una disolución saturada, justo en el límite, sin sal en el fondo.', 'Solo se disuelven 40 g, igual que la sal X, y quedan 10 g en el fondo.'],
      1, 'A 40 °C caben hasta 60 g de Y en 100 g de agua. Con 50 g todo se disuelve y faltan 10 g para saturar.', 'curvas'),
    P('icf-cn-materia', 'Una disolución con 100 g de Y en 100 g de agua a 60 °C se enfría despacio hasta 20 °C. ¿Cuántos gramos de Y se separan como cristales?',
      ['30 g', '100 g', '70 g', '40 g'],
      2, 'A 20 °C solo caben 30 g de Y en 100 g de agua; el resto, 100 − 30 = 70 g, se separa como sólido.', 'curvas'),
    P('icf-cn-reacciones', 'Un trozo de esponjilla de hierro se pesa en un plato de cerámica, se quema al aire libre y se vuelve a pesar con el residuo que queda (tabla). ¿Qué explica el cambio de masa?',
      ['La llama le agregó masa al hierro.', 'En la reacción se creó materia nueva.', 'El hierro se combinó con oxígeno del aire, y la masa de ese oxígeno (0,6 g) quedó en el producto.', 'El calor que absorbió el hierro tiene masa.'],
      2, 'La masa se conserva: el óxido pesa más que el hierro porque incluye el oxígeno que tomó del aire. 85,6 − 85,0 = 0,6 g de oxígeno.', null,
      { t: 'tabla', filas: [
        ['Medida', 'Masa (g)'],
        ['Plato con esponjilla, antes', '85,0'],
        ['Plato con residuo, después', '85,6'],
      ] }),
    P('icf-cn-reacciones', 'A 20 mL de jugo de limón diluido se le agregan gotas de una disolución básica y se mide el pH después de cada adición (gráfica). ¿Qué describen los datos?',
      ['Con unas 10 gotas la mezcla queda neutra; con más gotas se vuelve básica.', 'Con 20 gotas la mezcla queda neutra, porque es la última medida.', 'Con 10 gotas queda neutra y con más gotas vuelve a ser ácida.', 'La base no cambia el pH hasta que se agregan 12 gotas.'],
      0, 'El pH pasa por 7 cerca de las 10 gotas: la base neutralizó el ácido. Después sigue subiendo por encima de 7, así que la mezcla queda básica.', null,
      { t: 'lineas', titulo: 'pH del jugo al agregar base', ejeX: 'Gotas de base', ejeY: 'pH', series: [
        { nombre: 'pH', puntos: [[0, 2.8], [4, 3.2], [8, 4], [10, 7], [12, 10], [16, 11], [20, 11.4]] },
      ] }),
    P('icf-cn-gases', 'Se tapa la punta de una jeringa llena de aire y se empuja el émbolo despacio, sin que cambie la temperatura, mientras se mide la presión (tabla). ¿Qué presión se espera cuando el aire ocupe 15 mL?',
      ['350 kPa', '600 kPa', '200 kPa', '400 kPa'],
      3, 'En todas las filas presión × volumen = 6 000; es una relación inversa, no lineal. 6 000 ÷ 15 = 400 kPa.', null,
      { t: 'tabla', filas: [
        ['Volumen (mL)', 'Presión (kPa)'],
        ['60', '100'],
        ['40', '150'],
        ['30', '200'],
        ['20', '300'],
      ] }),
    // ── Física ──
    P('icf-cn-indaga', 'En este experimento, ¿qué se mide y qué se mantiene controlado?',
      ['Se mide la masa; se controla el tiempo de bajada.', 'Se mide el tiempo de bajada; se controlan el largo y la altura de la rampa.', 'Se mide la altura de la rampa; se controla la masa.', 'Se mide el largo de la rampa; se controla el tiempo.'],
      1, 'Los estudiantes cambian la masa y miden el tiempo. Para que la comparación sea justa, la rampa (largo y altura) debe ser la misma en todos los ensayos.', 'rampa',
      { t: 'svg', ancho: 90, svg: RAMPA }),
    P('icf-cn-movimiento', '¿Qué conclusión permiten los datos de la tabla?',
      ['La masa casi no cambia el tiempo de bajada: las diferencias son de centésimas, del tamaño del error al cronometrar.', 'El carrito de 400 g es el más lento, así que una masa intermedia frena más.', 'Los carritos más pesados bajan más rápido.', 'Los carritos más pesados bajan más despacio.'],
      0, 'Los tiempos varían entre 1,09 y 1,11 s sin seguir un orden: la masa no influye. Sin rozamiento, todos los cuerpos aceleran igual en la misma rampa.', 'rampa'),
    P('icf-cn-movimiento', 'Si el extremo de la rampa se sube a 48 cm, sin rozamiento la aceleración del carrito se duplica. ¿Qué tiempo de bajada se espera ahora para el de 400 g?',
      ['Unos 0,55 s, la mitad del tiempo.', 'Unos 2,22 s, el doble del tiempo.', 'El mismo, 1,11 s, porque el largo no cambió.', 'Unos 0,78 s: el tiempo se divide entre √2.'],
      3, 'Desde el reposo, d = a × t² ÷ 2, así que t = √(2d ÷ a). Si a se duplica, t se divide entre √2: 1,11 ÷ 1,41 ≈ 0,78 s.', 'rampa'),
    P('icf-cn-movimiento', 'Un bloque colgado de un dinamómetro marca 5,0 N en el aire y 3,0 N totalmente sumergido en agua. Con g = 10 m/s² y densidad del agua de 1 000 kg/m³, ¿cuál es el volumen del bloque?',
      ['300 cm³', '200 cm³', '500 cm³', '2 cm³'],
      1, 'El empuje es 5,0 − 3,0 = 2,0 N, igual al peso del agua desalojada: 0,2 kg de agua, que ocupan 200 cm³. Ese es el volumen del bloque.', null,
      { t: 'svg', ancho: 80, svg: DINAMOMETRO }),
    P('icf-cn-energia', 'Se calientan 200 g de agua y 200 g de aceite en recipientes iguales, sobre la misma parrilla eléctrica y durante el mismo tiempo (gráfica). ¿Qué se concluye?',
      ['El aceite recibió más calor que el agua.', 'El agua tiene menor calor específico, porque su temperatura sube menos.', 'El agua necesita más energía para subir cada grado: su calor específico es cerca del doble del del aceite.', 'Los dos tienen el mismo calor específico, porque empezaron a 20 °C.'],
      2, 'Con el mismo calor y la misma masa, el agua subió 15 °C y el aceite 30 °C. El que sube menos necesita más energía por grado: su calor específico es mayor, unas dos veces.', null,
      { t: 'lineas', titulo: 'Calentamiento de agua y aceite', ejeX: 'Tiempo (min)', ejeY: 'Temperatura (°C)', series: [
        { nombre: 'Agua', puntos: [[0, 20], [1, 23], [2, 26], [3, 29], [4, 32], [5, 35]] },
        { nombre: 'Aceite', puntos: [[0, 20], [1, 26], [2, 32], [3, 38], [4, 44], [5, 50]] },
      ] }),
    P('icf-cn-ondas', 'En una cubeta con agua, un vibrador produce ondas de distinta frecuencia y se mide su longitud de onda (tabla). Si el vibrador se pone a 10 Hz, la longitud de onda será',
      ['3 cm', '6 cm', '60 cm', '5 cm'],
      1, 'En todas las filas frecuencia × longitud de onda = 60 cm/s, la rapidez de la onda en esa agua. A 10 Hz: 60 ÷ 10 = 6 cm.', null,
      { t: 'tabla', filas: [
        ['Frecuencia (Hz)', 'Longitud de onda (cm)'],
        ['2', '30'],
        ['4', '15'],
        ['5', '12'],
        ['6', '10'],
      ] }),
    P('icf-cn-electrico', 'En el circuito, una pila de 6 V alimenta dos resistencias en paralelo, de 3 Ω y de 6 Ω. ¿Cuánta corriente marca el amperímetro que está junto a la pila?',
      ['0,67 A', '1 A', '2 A', '3 A'],
      3, 'En paralelo cada resistencia recibe los 6 V: pasan 6 ÷ 3 = 2 A y 6 ÷ 6 = 1 A. Junto a la pila circula la suma, 3 A. (0,67 A sería si estuvieran en serie.)', null,
      { t: 'svg', ancho: 80, svg: CIRCUITO }),
    // ── Ciencia, tecnología y sociedad ──
    P('icf-cn-cts', 'Un municipio discute si construir un relleno sanitario a 300 m de una quebrada que surte el acueducto de una vereda. ¿Cuál de estas preguntas se puede responder con mediciones científicas?',
      ['¿Llegarían a la quebrada líquidos del relleno y en qué concentración?', '¿Es justo que la vereda reciba la basura de todo el pueblo?', '¿Vale más el empleo que crea el relleno que el paisaje de la vereda?', '¿Prefieren los vecinos el relleno o pagar más por llevar la basura lejos?'],
      0, 'La llegada de líquidos contaminantes al agua se puede medir con muestras y análisis. Las otras preguntas dependen de valores u opiniones, no de mediciones.'),
    P('icf-cn-cts', 'Una noticia dice: «Tener huerta escolar mejora las notas de ciencias», y muestra los promedios de dos colegios (gráfica). ¿Qué haría falta para apoyar mejor esa afirmación?',
      ['Nada: la diferencia de 11 puntos lo demuestra.', 'Medir las notas solo en el colegio que tiene huerta.', 'Comparar muchos grupos parecidos en todo lo demás, unos con huerta y otros sin ella, y medir sus notas antes y después.', 'Preguntar a los estudiantes si les gusta trabajar en la huerta.'],
      2, 'Dos colegios pueden diferir en muchas cosas (docentes, recursos, horarios). Para atribuir la mejora a la huerta hay que comparar grupos parecidos en lo demás y medir antes y después.', null,
      { t: 'barras', titulo: 'Promedio en ciencias', ejeY: 'Puntaje (de 100)', datos: [['Colegio con huerta', 72], ['Colegio sin huerta', 61]] }),
  ],
};
