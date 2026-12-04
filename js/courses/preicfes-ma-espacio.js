// Preicfes · Matemáticas · mundo 11 «Movimientos y Vistas» (spec 2026-11-25-preicfes-estructura). Números y contextos propios.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = ICF;

  const l1 = leccion('icf-ma-espacio-1', 'Traslación, rotación, reflexión y homotecia', guion(
    ['Trasladar', 'Todos los puntos se mueven lo mismo.'],
    ['Reflejar', 'La imagen queda igual de lejos de la línea, al otro lado.'],
    ['Rotar', 'Cada punto gira sin cambiar su distancia al centro.'],
    ['Homotecia', 'Las distancias al centro se multiplican por el factor.']), [
    x('espejo-silueta', 'En el estudio de diseño, la figura dorada debe reflejarse en un espejo de modo que su reflejo caiga **justo sobre la silueta punteada**. Corre el espejo y gíralo hasta el lugar donde eso pasa; al comprobar, la figura se dobla sobre él.', { fig: [[1, -4], [2, -4], [2, -2], [4, -2], [3, -1], [4, 0], [1, 0]], a: 45, d: 0, ini: [0, -3] },
      'El espejo va sobre la recta $y = x$: cada vértice $(a, b)$ cae en $(b, a)$, a la misma distancia del espejo y en una línea que lo cruza en ángulo recto.', 'Une con la mirada un vértice con su copia en la silueta: el espejo corta ese trazo por la mitad y lo cruza en ángulo recto.'),
    x('centro-giro', 'La figura dorada debe girar **un cuarto de vuelta contra el reloj** y caer sobre la silueta punteada. Clava el centro del giro y lánzalo; tienes tres intentos y cada uno deja su huella.', { fig: [[-5, -3], [-2, -3], [-2, -2], [-4, -2], [-4, -1], [-5, -1]], c: [-1, 0], g: 90, ini: [0, 2] },
      'El centro es $(-1, 0)$: desde ahí cada vértice y su copia están a la misma distancia y forman un ángulo recto; $(-5, -3)$ va a $(2, -4)$.', 'Elige un vértice y su copia: el centro está igual de lejos de los dos y desde él se ven en ángulo recto. Prueba y mira la huella.'),
    x('caleidoscopio', 'Un caleidoscopio tiene un espejo fijo (abajo) y otro con bisagra. La figura se refleja primero en el fijo y luego en el móvil. Abre el espejo móvil para que el doble reflejo deje la figura **girada 120°**, sobre la silueta punteada.', { g: 120, ini: 135 },
      'Dos reflejos seguidos dan un giro del doble del ángulo entre los espejos: con los espejos abiertos $60^\\circ$ la figura gira $120^\\circ$.', 'Después de dos reflejos la figura ya no queda volteada: queda girada. Compara ese giro con la abertura entre los dos espejos.'),
    x('proyector-homotecia', 'El proyector del estudio amplía la figura dorada desde su lámpara. La imagen debe caer **exactamente** sobre la pantalla punteada. Pon la lámpara, elige el factor y enciéndelo; tienes tres intentos.', { fig: [[-4, -3], [-2, -3], [-4, -1]], o: [-6, -4], k: 2, ini: [2, 3] },
      'Las rectas de cada vértice a su copia se cruzan en $(-6, -4)$, y cada copia queda al doble de distancia de ahí que el original: homotecia de centro $(-6, -4)$ y factor 2.', 'Prolonga con la mirada las rectas que unen cada vértice con su copia: la lámpara está donde se cruzan. Luego compara las distancias a la lámpara.'),
    x('orden-movimientos', 'La figura dorada primero se **refleja en el eje y** y después se **traslada** con la flecha que armes. Arma la flecha para que la figura termine sobre la silueta punteada; tienes tres intentos.', { fig: [[2, 1], [4, 1], [4, 2], [3, 2], [3, 4], [2, 4]], w: [2, -4], ini: [-1, -1] },
      'Al reflejar, $(2, 1)$ pasa a $(-2, 1)$; para llegar a $(0, -3)$ falta avanzar 2 a la derecha y bajar 4: la flecha es $(2, -4)$.', 'Haz primero el reflejo en tu cabeza (la x cambia de signo) y después mide la flecha desde esa figura volteada hasta la silueta.'),
    x('pintura-ampliada', 'Un vitral de **2 por 1.5** palmos se copia en grande desde la esquina marcada, sin deformarlo. La copia debe gastar **16 veces** el vidrio del original. Arrastra la esquina de la copia.', { w: 2, h: 1.5, veces: 16 },
      'El vidrio crece con el cuadrado del factor: $k^2 = 16$, así que $k = 4$ y la copia mide 8 por 6 palmos.', 'El vidrio es una superficie: crece por el factor dos veces, una a lo ancho y otra a lo alto.'),
    x('gira-bandera', 'La veleta del estudio gira **contra el reloj** alrededor del clavo. Lleva la manivela al giro que la deja sobre la silueta punteada y suelta. Puedes fallar **una** vez.', { tiros: [
      { q: 'El viento cambió: gira la veleta contra el reloj hasta la silueta punteada.', b: 90, g: 270 },
      { q: 'Otra ráfaga: lleva la veleta, contra el reloj, a la silueta punteada.', b: 0, g: 135 },
      { q: 'Una ráfaga más: gira la veleta contra el reloj hasta taparla con la silueta.', b: 225, g: 180 }] },
      'Tres cuartos de vuelta son $270^\\circ$; un cuarto de vuelta y un octavo, $135^\\circ$; y media vuelta, $180^\\circ$.', 'Cuenta cuartos de vuelta desde donde apunta el mástil hasta la silueta, siempre subiendo desde la derecha.'),
    sol('A $(2, 5)$ se refleja en el eje x y después se traslada 3 a la izquierda.', ['Al reflejar, la y cambia de signo: $(2,$ [[−5]]$)$', 'Al trasladar, $x = 2 - 3 =$ [[−1]]', 'Queda en el cuadrante [[tercero]]'], ['5', '1', 'segundo'], 'Queda en $(-1, -5)$: x y y negativas.', 'Haz un movimiento a la vez.'),
    err('Se aplica una homotecia de centro en el origen y factor 2 a $(3, -4)$.', ['Se multiplica cada coordenada por 2', 'Queda $(6, -8)$', 'La distancia al origen pasa de 5 a 7'], 2, ['La distancia al origen pasa de 5 a 10', 'La distancia al origen sigue en 5', 'La distancia al origen pasa de 5 a 25'], 'Todas las distancias al centro se multiplican por 2.', '¿Qué les hace la homotecia a las distancias?'),
    opc('Al girar 180° alrededor del origen el punto $(-5, 2)$, queda en:', ['$(5, 2)$', '$(5, -2)$', '$(-5, -2)$', '$(2, -5)$'], 1, 'En una media vuelta cambian los dos signos.', 'Media vuelta: pasa al lado opuesto del origen.'),
  ]);

  const l2 = leccion('icf-ma-espacio-2', 'Vistas y desarrollos planos', guion(
    ['Vistas', 'De frente se ve la torre más alta de cada columna; de lado, la de cada fila.'],
    ['Contar', 'Se suman las alturas, incluso lo que queda oculto.'],
    ['Desarrollo', 'El molde plano que al doblarse arma el cuerpo.'],
    ['Opuestas', 'En fila, dos caras separadas por una quedan opuestas.']), [
    x('dobla-caja', 'Este molde arma una caja. Pon la moneda ● en la cara que quedará **enfrente** de la estrella ★ y dobla el molde para comprobarlo. Tienes **dos** intentos.', { cel: [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], raiz: 2, est: 0, ini: 4 },
      'La estrella queda en la pared izquierda (se dobla sobre la de atrás) y la cara $(2, 1)$ en la derecha: son opuestas. Ninguna de las dos toca a la otra.', 'Imagina la cara del centro como el piso y levanta las demás una por una: la opuesta es la única que no comparte arista con la estrella.'),
    x('sombras-torre', 'Dos lámparas proyectan la torre: una de frente y otra de lado. Las sombras deben llenar **exactamente** las dos siluetas punteadas, y la torre debe usar la **menor cantidad** de cubos posible. Sube las torres en el plano.', { cols: [3, 1, 2], filas: [3, 1] },
      'Atrás van torres de 3, 0 y 2; adelante, una sola de 1 en el medio: 6 cubos. Cada sombra la hace la torre más alta de su columna o de su fila.', 'Empieza por las torres que la sombra obliga: una columna alta que solo cabe en una fila. Después pregúntate si alguna torre puede servir a las dos sombras.'),
    x('mesa-giratoria', 'La construcción está en una mesa giratoria y hay un ojo a su **izquierda**. Su plano, de atrás hacia adelante: **1 3 1**, **2 1 0** y **1 1 2**. Dibuja en la tarjeta la silueta que verá el ojo (la fila de atrás a la izquierda) y gira la mesa para comprobarlo.', { h: [[1, 3, 1], [2, 1, 0], [1, 1, 2]] },
      'Desde la izquierda cada fila se ve como su torre más alta: atrás 3, en medio 2 y adelante 2.', 'En cada fila el ojo solo ve la torre más alta; cuida el orden: lo que está atrás queda a la izquierda del ojo.'),
    x('cierra-piramide', 'Una carpa de base cuadrada de **6 m** de lado tiene un poste central con una argolla a **4 m**. Las cuatro caras triangulares son iguales. Estíralas para que, al levantarlas, la punta toque **justo** la argolla.', { b: 6, h: 4 },
      'La altura de 4, la mitad de la base, 3, y la altura de la cara forman un triángulo rectángulo: $\\sqrt{16 + 9} = 5$ m.', 'Corta la carpa por la mitad: el poste, media base y la altura de una cara forman un triángulo rectángulo.'),
    x('enrolla-etiqueta', 'La tapa de una lata tiene **5 cm** de radio. Corta la etiqueta del largo justo para que dé **una vuelta completa**, sin hueco y sin montarse (usa $\\pi \\approx 3.14$). Tienes tres intentos.', { r: 5 },
      'Una vuelta es la circunferencia: $2 \\cdot 3.14 \\cdot 5 = 31.4$ cm. Con el diámetro, 10 cm, faltaría casi todo.', 'Una vuelta alrededor de la tapa es su circunferencia: decide si se usa el radio o el diámetro, y cuántas veces.'),
    x('repara-molde', 'Al molde de una caja se le cayó la **tapa**. Pégala en un borde del molde de modo que la caja **cierre** y la tapa quede **colgando de la cara ★** (su bisagra en la estrella).', { fijas: [[0, 0], [0, 1], [0, 2], [1, 1], [2, 1]], est: 0, raiz: 3, marco: [[-1, -1], [3, 3]], ini: [1, 2] },
      'La cara que falta tiene cuatro bordes donde la caja cierra; de ellos, solo el que queda a la izquierda de la estrella la deja colgando de ella.', 'Dobla en tu mente las caras pegadas a la estrella: busca qué lado de la caja queda vacío y cuál borde de la estrella llega hasta allá.'),
    x('dado-vuelca', 'En un dado las caras opuestas suman 7. Elige el número que quedará **arriba** después de que el dado ruede y suelta. Puedes fallar **una** vez.', { tiros: [
      { q: 'Arriba **2**, al frente **3**, a la derecha **1**. Rueda una vez hacia ti.', T: 2, F: 3, R: 1, dir: 'adelante', n: 1 },
      { q: 'Arriba **6**, al frente **2**, a la derecha **4**. Rueda una vez a la derecha.', T: 6, F: 2, R: 4, dir: 'derecha', n: 1 },
      { q: 'Arriba **1**, al frente **5**, a la derecha **3**. Rueda dos veces hacia ti.', T: 1, F: 5, R: 3, dir: 'adelante', n: 2 }] },
      'Hacia ti sube la cara de atrás: $7 - 3 = 4$. A la derecha sube la de la izquierda: $7 - 4 = 3$. Dos veces hacia ti, el dado queda de cabeza: $7 - 1 = 6$.', 'Al rodar, sube la cara del lado contrario al que va el dado; las escondidas salen restando de 7.'),
    sol('Un prisma recto tiene base triangular. ¿Qué piezas lleva su desarrollo plano?', ['Lleva [[2]] triángulos', 'Lleva [[3]] rectángulos', 'En total, [[5]] caras'], ['4', '6', '1'], 'Dos bases y una cara por cada lado de la base.', 'Cuenta las bases y los lados de la base.'),
    err('Alguien dibuja el desarrollo de un cilindro.', ['Lleva dos círculos, que son las tapas', 'La cara curva se abre en un rectángulo', 'El rectángulo mide de largo el diámetro del círculo'], 2, ['El rectángulo mide de largo la circunferencia del círculo', 'El rectángulo mide de largo el radio del círculo', 'El rectángulo mide de largo la altura'], 'La cara curva da toda la vuelta al borde de la tapa.', '¿Qué recorre el borde del rectángulo al enrollarse?'),
    opc('Un sólido visto de frente es un triángulo y visto desde arriba es un círculo. El sólido puede ser:', ['Una esfera', 'Un cilindro', 'Un cubo', 'Un cono'], 3, 'El cono se ve como triángulo de frente y como círculo desde arriba.', 'Descarta los que de frente no se ven como un triángulo.'),
  ]);

  const l3 = leccion('icf-ma-espacio-3', 'Coordenadas cartesianas, polares y en 3D', guion(
    ['Cartesianas', 'Cuánto de lado y cuánto de alto.'],
    ['Polares', 'Cuánto girar desde la derecha y cuántos pasos dar.'],
    ['En el espacio', 'Tres números: x, y y la altura z.'],
    ['Distancia', 'Con Pitágoras, sobre las diferencias.']), [
    x('radar-barco', 'El barco da vueltas a la isla sin cambiar de anillo, y avanza lo mismo cada minuto: las marcas de su estela muestran dónde estaba hace 1 y 2 minutos. La sonda tarda **3 minutos** en llegar. Fija el rumbo y la distancia para que la sonda llegue **justo** al barco.', { r0: 4, g0: 60, w: 45, min: 3 },
      'Entre marca y marca hay $45^\\circ$: en 3 minutos el barco avanza $135^\\circ$ y pasa de $60^\\circ$ a $195^\\circ$, siempre a 4 anillos. La sonda va a $(4;\\ 195^\\circ)$.', 'Mide cuántos grados separan las marcas de la estela: eso avanza en un minuto. Luego cuenta los minutos que tarda la sonda.'),
    x('estaca-cuadrada', 'Las estacas **A** y **B** ya están clavadas. Clava **C** y **D** para que la cerca **ABCD** sea un **cuadrado** hacia el lago (hacia arriba).', { A: [1, 1], B: [4, 2], ini: [5, 3, 2, 2] },
      'De A a B se avanza 3 y se sube 1; girado un cuarto de vuelta, eso es retroceder 1 y subir 3: $C = (3, 5)$ y $D = (0, 4)$.', 'Mira cuánto avanza y cuánto sube la cerca de A a B: el lado siguiente usa los mismos números, pero girado un cuarto de vuelta.'),
    x('otro-radio', 'Lucas dice: «Los únicos puntos de la cuadrícula a **10** pasos en línea recta del origen son los cuatro que están sobre los ejes». Demuéstrale que se equivoca: lleva el punto a **otro** punto de la cuadrícula que también esté a 10 del origen.', { d: 10, sol: [6, 8], varias: 8 },
      '$6^2 + 8^2 = 36 + 64 = 100$: $(6, 8)$ está a 10 del origen sin estar en los ejes. Sirven también $(8, 6)$ y los demás con signos cambiados.', 'La distancia al origen sale de Pitágoras con las dos coordenadas como catetos: busca dos cuadrados que sumen el cuadrado de la distancia.'),
    x('dron-rincon', 'Un dron está atado al **rincón** del galpón con un cable de **12 m**. Debe volar sobre la **línea pintada** del piso (la diagonal que sale del rincón) y con el cable **tenso**. Mueve su sombra en el piso y su altura.', { lado: 8, alto: 9, cable: 12, sol: [8, 8, 4] },
      'Sobre la línea, las dos medidas del piso son iguales: $8^2 + 8^2 + 4^2 = 64 + 64 + 16 = 144 = 12^2$. El dron va en $(8, 8, 4)$.', 'El cable es la diagonal de una caja: suma los cuadrados de lo que avanza en cada dirección. Sobre la línea, las dos medidas del piso son iguales.'),
    x('antena-pueblos', 'La antena va sobre la **carretera** (el eje x) y su señal debe llegar **al mismo tiempo** a los pueblos **A** y **B**, es decir, quedar igual de lejos de los dos. Ponla y enciéndela; tienes tres intentos.', { A: [1, 6], B: [9, 2], sol: 3 },
      'En $x = 3$: hasta A, $2^2 + 6^2 = 40$; hasta B, $6^2 + 2^2 = 40$. Las dos distancias son $\\sqrt{40}$.', 'Para cada pueblo la distancia es la hipotenusa de lo que se avanza por la carretera y lo que se sube: busca dónde los dos cuadrados son iguales.'),
    x('niebla-puerto', 'En la niebla no se ve el puerto. La bitácora dice que el barco salió del puerto y navegó en línea recta **7 millas** con rumbo **120°** (medido como en el radar: desde el este, contra el reloj). Fija rumbo y distancia para volver; tienes tres intentos.', { r0: 7, g0: 120 },
      'Volver es deshacer el viaje: la misma distancia, 7 millas, y el rumbo opuesto, $120^\\circ + 180^\\circ = 300^\\circ$.', 'Volver es deshacer el viaje: la misma distancia, con el rumbo que apunta exactamente hacia atrás.'),
    x('haz-del-faro', 'El faro está en el origen y su haz se mide desde el este, contra el reloj. Apunta el haz al bote que pide ayuda y suelta. Puedes fallar **una** vez.', { tiros: [
      { q: 'Un bote pide ayuda desde el punto $(-3, 3)$.', x: -3, y: 3 },
      { q: 'Otro bote se quedó sin motor en el punto $(-5, 0)$.', x: -5, y: 0 },
      { q: 'Una lancha enciende su bengala en el punto $(4, -4)$.', x: 4, y: -4 }] },
      '$(-3, 3)$ está a la izquierda y arriba, en la diagonal: $135^\\circ$. $(-5, 0)$ está a la izquierda: media vuelta, $180^\\circ$. $(4, -4)$, en la diagonal de abajo a la derecha: $315^\\circ$.', 'Los signos de x y de y dicen el cuadrante; si las dos coordenadas miden lo mismo, el bote está en la diagonal.'),
    sol('Un dron sale de $(0, 0, 0)$ y llega a $(4, 4, 7)$. ¿Cuánto vuela en línea recta?', ['Los cuadrados son 16, 16 y [[49]]', 'Suman [[81]]', 'Vuela [[9]]'], ['14', '65', '15'], '$\\sqrt{16 + 16 + 49} = 9$.', 'Suma los cuadrados de los tres avances.'),
    err('Alguien pasa $(-3, 0)$ a polares.', ['Está a 3 pasos del origen', 'Está a la izquierda', 'Es 3 pasos a 90°'], 2, ['Es 3 pasos a 180°', 'Es 3 pasos a 0°', 'Es 3 pasos a 270°'], 'A la izquierda se mira tras media vuelta: 180°.', '¿Cuánto hay que girar desde la derecha?'),
    opc('Un punto está a 10 pasos del origen, a 90°. Sus coordenadas cartesianas son:', ['$(0, 10)$', '$(10, 0)$', '$(10, 90)$', '$(0, -10)$'], 0, 'Un cuarto de vuelta deja mirando hacia arriba: $(0, 10)$.', 'Piensa hacia dónde se mira tras un cuarto de vuelta.'),
  ]);

  return mundo('icf-ma-espacio', 'Movimientos y Vistas', 'matematicas', [l1, l2, l3], [
    ['icf-ma-espacio-1', 'Reflejar: igual de lejos, al otro lado.', play('espejo-figura', 'Pinta el reflejo de la figura', { rounds: [{ n: 6, axis: 'v', cells: [[0, 1], [1, 1], [2, 2], [1, 3]] }] }, 'Cada cuadro queda igual de lejos de la línea, en el mismo renglón.', { hint: 'Cuenta cuántos cuadros hay hasta la línea.' })],
    ['icf-ma-espacio-1', 'Girar conserva la forma.', play('gira-figura', 'Gira la figura hasta que quede como la pedida', { rounds: [{ cells: [[0, 0], [0, 1], [0, 2], [1, 2], [1, 0]], k: 3 }] }, 'Tres cuartos de vuelta.', { hint: 'Fíjate en hacia dónde apunta la parte abierta.' })],
    ['icf-ma-espacio-1', 'En una homotecia el área va por el cuadrado.', opc('Se amplía una figura con factor 4. Su área queda multiplicada por:', ['4', '8', '16', '2'], 2, 'El área se multiplica por el factor al cuadrado: 16.', 'Piensa en un cuadrado de lado 1.')],
    ['icf-ma-espacio-2', 'Se cuentan también los que no se ven.', play('cubos-ocultos', '¿Cuántos cubos hay en la pila?', { rounds: [{ h: [[3, 4], [2, 3], [1, 1]] }] }, 'Las alturas suman 14.', { hint: 'Suma la altura de cada torre.' })],
    ['icf-ma-espacio-2', 'La menor de las dos vistas limita la torre.', play('torres-vistas', 'Arma la construcción con **más cubos** que tenga estas dos vistas', { rounds: [{ front: [2, 4], side: [4, 2] }] }, 'Cada torre no pasa de la menor de sus dos vistas.', { hint: 'Empieza por la torre más alta.' })],
    ['icf-ma-espacio-2', 'Un molde debe cerrar.', opc('El desarrollo plano de una pirámide de base cuadrada lleva:', ['Cuatro triángulos', 'Un cuadrado y cuatro triángulos', 'Dos cuadrados y cuatro rectángulos', 'Cinco triángulos'], 1, 'Una base y una cara triangular por cada lado.', 'Cuenta la base y las caras que llegan a la punta.')],
    ['icf-ma-espacio-3', 'Polares: giro y pasos.', play('atrapa-punto', 'Toca el punto al que se llega con el giro pedido', { rounds: [{ prompt: 'Gira 225° desde la derecha', angles: [225] }] }, '225° es media vuelta y 45° más: abajo a la izquierda.', { hint: 'Media vuelta son 180°: mira cuánto falta.' })],
    ['icf-ma-espacio-3', 'La distancia sale de Pitágoras.', play('escalera-pared', 'Apoya la escalera en la ventana', { rounds: [{ L: 13, h: 12 }] }, '$169 - 144 = 25$: el pie queda a 5.', { hint: 'Resta los cuadrados del largo y de la altura.' })],
    ['icf-ma-espacio-3', 'Tres coordenadas en el espacio.', opc('Una caja va de $(0, 0, 0)$ a $(5, 3, 2)$. El vértice que está en el piso, opuesto al origen, es:', ['$(5, 3, 2)$', '$(0, 3, 2)$', '$(5, 0, 2)$', '$(5, 3, 0)$'], 3, 'En el piso la altura es 0 y los otros dos avances son completos.', 'En el piso, ¿cuánto vale z?')],
  ]);
})());
