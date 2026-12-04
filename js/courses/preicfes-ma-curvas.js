// Preicfes · Matemáticas · mundo 10 «Funciones que Curvan» (spec 2026-11-25-preicfes-estructura). Números y contextos propios.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = ICF;

  const l1 = leccion('icf-ma-curvas-1', 'Cuadráticas: trayectorias y máximos', guion(
    ['La parábola', 'Una función con $x^2$ dibuja una curva simétrica.'],
    ['El vértice', 'Está a mitad de camino entre dos puntos de igual altura.'],
    ['Los ceros', 'Donde la curva toca el eje x: ahí la función vale 0.'],
    ['Máximos', 'Si abre hacia abajo, el vértice es el punto más alto.']), [
    x('arco-vertice', 'Un balón sale del suelo en **1 m**, debe subir justo hasta la cuerda de **8 m** y caer en la bandera, en **11 m**. Solo se ve la subida. Arrastra el **punto más alto**.', { a: 1, b: 11, k: 8, xm: 12, ym: 10, sy: 2 },
      'La parábola es simétrica: el punto más alto queda en $\\tfrac{1 + 11}{2} = 6$ m, a 8 m de altura.', 'Lo que avanza subiendo es lo mismo que avanza bajando: busca el punto que está a igual distancia de la salida y de la caída.'),
    x('pelota-en-t', 'La altura de una pelota es $h = 16t - 2t^2$ (metros, segundos). Sube cada punto a la altura que tiene en **2**, **4** y **6** segundos.', { A: -2, B: 16, ts: [2, 4, 6], xm: 8, ym: 32, sx: 1, sy: 8, paso: 4, ex: 'segundos' },
      'En 2: $32 - 8 = 24$. En 4: $64 - 32 = 32$. En 6: $96 - 72 = 24$. Sube y baja por las mismas alturas.', 'Reemplaza cada instante en la fórmula: primero eleva al cuadrado y después multiplica.'),
    x('espejo-parabola', 'Un chorro llega a lo más alto sobre **x = 5** y pasa por el punto **(3, 9)**. Arrastra el punto al **otro lugar** en que el chorro vuelve a estar a esa misma altura.', { eje: 5, q: [3, 9], k: 12, xm: 10, ym: 14, sy: 2 },
      'El punto (3, 9) está a 2 del eje: su pareja está a 2 del otro lado, en (7, 9).', 'La línea punteada es un espejo: mide a qué distancia de ella está el punto que conoces.'),
    x('pies-chorro', 'La altura de un chorro es $y = (x - 2)(10 - x)$. Arrastra los dos pies de la curva a los lugares donde el chorro **toca el suelo**.', { r: [2, 10], ini: [5, 7], xm: 12, ym: 18, sy: 4 },
      'La altura es 0 cuando un factor es 0: $x - 2 = 0$ o $10 - x = 0$. Sale en 2 y cae en 10.', 'Un producto da 0 solo si alguno de sus factores es 0: mira qué número anula cada paréntesis.'),
    x('corral-cuerda', 'Con **16 m** de malla se cierra un corral contra un muro, que sirve de cuarto lado. Arrastra el **fondo** hasta encerrar la **mayor área**.', { L: 16 },
      'El área es $x(16 - 2x)$: vale 0 con fondo 0 y con fondo 8, y es mayor en la mitad, $x = 4$: $4 \\cdot 8 = 32$ m².', 'Prueba varios fondos y mira la huella que dejan abajo: ¿dónde está el punto más alto de esa curva?'),
    x('abre-curva', 'La curva es $y = a\\,x^2$ y solo se ve un trozo. Sube o baja el punto para que, al seguir, pase por **(2, −6)**.', { q: [2, -6] },
      'En $x = 2$ vale $a \\cdot 4$: para que dé $-6$, $a = -6 \\div 4 = -1.5$. Negativa: abre hacia abajo.', 'El punto que arrastras está en x = 1 y vale a. En x = 2 la curva vale cuatro veces eso.'),
    x('atrapa-balde', 'Lleva el balde al lugar donde va a **caer** el chorro y suéltalo. Puedes fallar **una** vez.', { xm: 14, ym: 10, tiros: [
      { q: 'El chorro sale en **0 m** y llega a lo más alto sobre **4 m**.', a: 0, eje: 4, k: 8 },
      { q: 'El chorro sale en **3 m** y llega a lo más alto sobre **8 m**.', a: 3, eje: 8, k: 9 },
      { q: 'El chorro sale en **2 m** y su altura es $y = \\tfrac14 (x - 2)(12 - x)$.', a: 2, eje: 7, k: 6.25, sin: true }] },
      '$4 + 4 = 8$; $8 + 5 = 13$; y el segundo factor se anula en $x = 12$.', 'Lo que el chorro avanza hasta lo más alto lo avanza otra vez al bajar.'),
    sol('Se venden entradas: con precio $p$ (miles) llegan $60 - 2p$ personas. ¿Con qué precio se recibe más?', ['El ingreso es $p(60 - 2p)$: vale 0 con $p = 0$ y con $p =$ [[30]]', 'El máximo está en la mitad: $p =$ [[15]] mil', 'Llegan [[30 personas]]'], ['60', '20', '45 personas'], '$15 \\cdot 30 = 450$ mil, el mayor ingreso.', 'Halla los precios con ingreso 0 y busca la mitad.'),
    err('Alguien busca el punto más alto de $y = -x^2 + 10x$.', ['Los ceros están en $x = 0$ y $x = 10$', 'El eje está en $x = 5$', 'La altura máxima es 5'], 2, ['La altura máxima es $-25 + 50 = 25$', 'La altura máxima es 10', 'La altura máxima es $0$'], '5 es dónde ocurre; la altura se halla reemplazando.', '¿Ese número es una x o una y?'),
    opc('La trayectoria de un chorro es $y = -x^2 + 6x$. El chorro alcanza su altura máxima en:', ['$x = 3$ y la altura es 9', '$x = 6$ y la altura es 0', '$x = 3$ y la altura es 6', '$x = 9$ y la altura es 3'], 0, 'Los ceros son 0 y 6: el eje es 3 y $-9 + 18 = 9$.', 'Busca la mitad entre los dos cortes.'),
  ]);

  const l2 = leccion('icf-ma-curvas-2', 'Exponenciales y logarítmicas', guion(
    ['Multiplicar siempre por lo mismo', '$y = C \\cdot k^x$: en cada paso se multiplica por $k$.'],
    ['Crece o baja', 'Con base mayor que 1 crece; entre 0 y 1, baja sin llegar a 0.'],
    ['El logaritmo', 'Pregunta a qué exponente hay que elevar.'],
    ['Escalas', 'En una escala logarítmica cada paso es multiplicar.']), [
    x('antes-del-dato', 'En un laboratorio se contaron las bacterias de un cultivo: **12** a las 2 h y **48** a las 4 h. Crece multiplicando siempre por lo mismo cada hora. Sube los tubos de las horas **0** y **1** a lo que había entonces.', { pts: [[2, 12], [4, 48]], max0: 12, max1: 24, xm: 5, ym: 50 },
      'De 12 a 48 se multiplicó por 4 en dos horas: es $\\times 2$ cada hora. Hacia atrás se divide: a la hora 1 había $12 \\div 2 = 6$ y al empezar, $6 \\div 2 = 3$.', 'Mira por cuánto se multiplicó entre las dos mediciones y reparte ese factor entre las horas; luego devuélvete dividiendo.'),
    x('placa-mitad', 'Una colonia de bacterias se **duplica cada hora** y cubre **toda la placa a las 10 h**. ¿A qué hora cubría solo la **cuarta parte** de la placa? Lleva el reloj a esa hora y lanza el cultivo. Tienes tres intentos.', { llena: 10, parte: 4, hmax: 12 },
      'Una hora antes de llenarse cubría la mitad, y otra hora antes, la mitad de la mitad: la cuarta parte a las $10 - 2 = 8$ h.', 'Piensa hacia atrás: si cada hora se duplica, cada hora antes es la mitad de lo que había.'),
    x('pliega-hoja', 'Una hoja de papel mide **0.1 mm** de grueso y se dobla por la mitad una y otra vez: cada doblez **duplica** el grueso. ¿Cuántos dobleces hacen falta, **como mínimo**, para que la pila pase los **2 m** de una puerta? Tienes tres intentos.', { grosor: 0.1, meta: 2000, nmax: 24 },
      '2 m son 2 000 mm: hay que multiplicar el grueso por 20 000. $2^{14} = 16\\,384$ no alcanza y $2^{15} = 32\\,768$ sí: 15 dobleces. Ese exponente es un logaritmo: $\\log_2 20\\,000 \\approx 14.3$.', 'Pasa la altura a milímetros, divide entre el grueso de la hoja y busca qué potencia de 2 pasa ese número.'),
    x('repara-cociente', 'Un cultivo crece **multiplicando por lo mismo** cada día y empezó con **16** células. En el registro hay un dato mal copiado. Arrastra los puntos hasta que el registro vuelva a crecer así.', { d: [16, 24, 36, 54, 81], mal: 3, como: 48, k: 1.5 },
      'Los cocientes $24 \\div 16$, $36 \\div 24$ y $81 \\div 54$ dan 1.5: el día 3 debía ser $36 \\cdot 1.5 = 54$. El 48 sumaba 12, como el paso anterior: eso sería crecer lineal.', 'Divide cada dato entre el anterior: en un crecimiento exponencial todos esos cocientes son iguales. Busca el que rompe el patrón.'),
    x('dos-cultivos', 'Dos placas: la de la izquierda tiene **64** bacterias y, con antibiótico, se **parte a la mitad** cada hora; la de la derecha tiene **2** y se **duplica** cada hora. ¿A qué hora tienen **la misma** cantidad? Tienes tres intentos.', { A: 64, B: 2, hmax: 6 },
      '$64 \\cdot 2^{-t} = 2 \\cdot 2^{t}$ pide $2^{2t} = 32 = 2^5$: $2t = 5$ y $t = 2.5$ h. Las dos tienen $2 \\cdot 2^{2.5} \\approx 11.3$.', 'Escribe cuántas veces cabe una cantidad en la otra como potencia de 2: cada hora esa razón se divide dos veces entre 2.'),
    x('alcanza-duplicando', 'Ana ahorra en dos alcancías: la azul empieza con **100** y recibe **40** cada mes; la verde empieza con **5** y **se duplica** cada mes. Solo se ven los primeros meses. Lleva la bandera al **primer mes** en que la verde tiene **más** que la azul.', { A: [100, 40], B: [5, 2], mmax: 9, vis: 3 },
      'La verde va 5, 10, 20, 40, 80, 160, 320, 640 y la azul 100, 140, 180, …, 340, 380. En el mes 6 aún pierde (320 contra 340) y en el 7 gana (640 contra 380).', 'Sigue las dos mes a mes: a una se le suma lo mismo y la otra se multiplica. Sigue después de lo que se ve.'),
    x('regla-semivida', 'Lleva la marca a la hora pedida y suéltala: la dosis empieza a bajar. Puedes fallar **una** vez.', { tiros: [
      { q: 'Un medicamento de **80 mg** se reduce a la **mitad** cada **4 h**. ¿A las cuántas horas quedan **10 mg**?', dosis: 80, T: 4, queda: 10 },
      { q: 'Un isótopo de **96 g** se reduce a la **mitad** cada **3 h**. ¿A las cuántas horas quedan **12 g**?', dosis: 96, T: 3, queda: 12 },
      { q: 'Una sustancia se reduce a la **mitad** cada **5 h**. ¿A las cuántas horas queda la **dieciseisava parte**?', dosis: 64, T: 5, queda: 4 }] },
      'De 80 a 10 hay tres mitades: $3 \\cdot 4 = 12$ h. De 96 a 12, tres mitades de 3 h: 9 h. La dieciseisava parte son cuatro mitades: $4 \\cdot 5 = 20$ h.', 'Cuenta cuántas veces hay que partir a la mitad para llegar a lo que queda y multiplica por lo que tarda cada mitad.'),
    sol('Un carro de 40 millones pierde cada año el 10 % de su valor. ¿Cuánto vale a los 2 años?', ['Cada año queda el [[90]] %', 'Al año 1 vale [[36]] millones', 'Al año 2 vale [[32.4]] millones'], ['10', '32', '30'], '$40 \\cdot 0.9^2 = 32.4$ millones.', 'El segundo 10 % se saca de lo que quedó.'),
    err('Alguien resuelve $3^x = 81$.', ['Se escribe 81 como potencia de 3', '$81 = 3^4$', 'Entonces $x = 81 \\div 3 = 27$'], 2, ['Entonces $x = 4$', 'Entonces $x = 3$', 'Entonces $x = 78$'], 'Si las bases son iguales, los exponentes son iguales: $x = 4$.', 'Compara los exponentes de las dos potencias.'),
    opc('Una población se triplica cada año y hoy hay 20. La expresión que da la población a los $t$ años es:', ['$20 + 3t$', '$20 \\cdot 3t$', '$3 \\cdot 20^t$', '$20 \\cdot 3^t$'], 3, 'Se empieza en 20 y se multiplica por 3 una vez cada año.', 'Prueba con $t = 1$ y $t = 2$.'),
  ]);

  const l3 = leccion('icf-ma-curvas-3', 'Trigonométricas y periódicas', guion(
    ['Periódica', 'Se repite igual cada cierto tiempo: ese tiempo es el periodo.'],
    ['Línea media', 'Está a mitad de camino entre el máximo y el mínimo.'],
    ['Amplitud', 'Es la distancia de la línea media al máximo.'],
    ['Seno y giro', 'El seno da la altura de un punto que gira.']), [
    x('dos-norias', 'En la feria hay dos norias: la grande da una vuelta cada **12 s** y la pequeña cada **18 s**. Al empezar, las dos cabinas marcadas están **abajo**. ¿A los cuántos segundos vuelven a estar **abajo a la vez** por primera vez? Tienes tres intentos.', { T1: 12, T2: 18, tmax: 72 },
      'La grande está abajo a los 12, 24, 36, 48… y la pequeña a los 18, 36, 54…: coinciden por primera vez a los 36 s (3 vueltas de una y 2 de la otra).', 'Escribe los momentos en que cada cabina está abajo: son múltiplos de lo que tarda su vuelta. Busca el primero que esté en las dos listas.'),
    x('tambor-registro', 'Un tambor registrador pinta en gris la oscilación de un puente. Ajusta el radio de la manivela (la **amplitud**) y lo que tarda una vuelta (el **periodo**) hasta que tu trazo caiga **justo encima** del registro. Tienes tres intentos.', { A: 3, T: 8, Tmin: 2, Tmax: 16 },
      'La cresta del registro está 3 cuadros sobre la línea del centro: amplitud 3. De una cresta a la siguiente hay 8: periodo 8.', 'La amplitud se mide desde la línea del centro, no desde el valle; el periodo va de una cresta a la siguiente.'),
    x('cabina-bajando', 'La noria tiene radio **8 m**, su centro está a **10 m** del suelo y gira contra el reloj. Lleva la cabina al lugar donde está a **14 m** del suelo **mientras baja**.', { r: 8, c: 10, y: 14, va: 'baja' },
      'Está 4 m por encima del centro, la mitad del radio: $\\operatorname{sen}\\theta = 0.5$. Eso pasa a 30° (subiendo) y a 150°, después de la cima, cuando ya baja.', 'Compara lo que sube sobre el centro con el radio. Hay dos lugares con esa altura: uno antes de la cima y otro después.'),
    x('noria-predice', 'Una cabina sale a la altura del centro, subiendo: su altura es $h = 12 + 10\\operatorname{sen}(9°\\cdot t)$ y la noria da una vuelta cada **40 s**. Pon la altura que tendrá a los **70 s** y a los **100 s**. Al comprobar, la noria gira y la onda se dibuja.', { r: 10, c: 12, T: 40, ts: [70, 100], tmax: 120 },
      '70 = 40 + 30: sobran 30 s, tres cuartos de vuelta, y está abajo: 2 m. 100 = 2 · 40 + 20: sobra media vuelta y está otra vez a la altura del centro, bajando: 12 m.', 'Quita las vueltas completas: solo importa el tiempo que sobra. Piensa qué parte de una vuelta es y dónde queda la cabina.'),
    x('marea-puerto', 'En un puerto la marea alta llega a **11 m** y la baja a **3 m**, y de una marea alta a la baja siguiente pasan **6 h**. A las 0 h el agua está en su nivel medio y subiendo. Arma la ola: arrastra su **línea media** y su **primera marea alta**.', { max: 11, min: 3, medio: 6 },
      'La línea media está en $\\tfrac{11 + 3}{2} = 7$ m y la amplitud es $11 - 7 = 4$. De alta a baja hay medio periodo: el periodo es 12 h, y desde el nivel medio hasta la primera alta pasa un cuarto, 3 h.', 'La línea media queda a mitad de camino entre alta y baja. De alta a baja hay medio periodo; del nivel medio a la alta, un cuarto.'),
    x('vueltas-de-mas', 'La rueda de la feria tarda **36 s** en dar una vuelta y una cabina sale del punto de partida. Gira durante **102 s**. Desliza el punto por la onda de **una sola vuelta** hasta donde queda la cabina.', { T: 36, gira: 102 },
      '$102 = 2 \\cdot 36 + 30$: las dos vueltas completas la dejan donde salió y solo cuentan los 30 s que sobran.', 'Las vueltas completas no cambian dónde queda la cabina: quita todas las que quepan y mira cuánto tiempo sobra.'),
    x('boya-tiempo', 'Pon la bandera a la altura que tendrá la boya en el momento pedido y suéltala: el mar corre ese tiempo. Puedes fallar **una** vez.', { tiros: [
      { q: 'La boya sube y baja entre **2 m** y **8 m**, sale del **centro subiendo** y tarda **8 s** en cada oscilación. ¿A qué altura está a los **2 s**?', lo: 2, hi: 8, T: 8, sale: 'centro', t: 2 },
      { q: 'La misma boya (entre **2 m** y **8 m**, sale del centro subiendo, **8 s** por oscilación). ¿A qué altura está a los **14 s**?', lo: 2, hi: 8, T: 8, sale: 'centro', t: 14 },
      { q: 'Otra boya va entre **1 m** y **7 m**, sale de **lo más alto** y tarda **12 s** por oscilación. ¿A qué altura está a los **18 s**?', lo: 1, hi: 7, T: 12, sale: 'arriba', t: 18 }] },
      'A los 2 s lleva un cuarto de oscilación y está arriba: 8 m. 14 = 8 + 6: sobran tres cuartos y está abajo: 2 m. 18 = 12 + 6: sobra media oscilación desde arriba y está abajo: 1 m.', 'Quita las oscilaciones completas y mira qué parte de una oscilación sobra: un cuarto, la mitad o tres cuartos.'),
    sol('El nivel de un tanque va de 4 m a 16 m y se repite cada 6 h. Escribe sus medidas.', ['La línea media es [[10]] m', 'La amplitud es [[6]] m', 'En un día se repite [[4 veces]]'], ['12', '20', '3 veces'], '$\\tfrac{4 + 16}{2} = 10$, $16 - 10 = 6$ y $24 \\div 6 = 4$.', 'Busca primero el centro.'),
    err('Alguien lee una onda que va de 2 a 8 con periodo 5.', ['La línea media es 5', 'La amplitud es $8 - 2 = 6$', 'Un máximo se repite cada 5'], 1, ['La amplitud es $8 - 5 = 3$', 'La amplitud es 8', 'La amplitud es 5'], 'La amplitud va de la línea media al máximo: 3.', '¿Desde dónde se mide la amplitud?'),
    opc('El seno de un ángulo puede valer:', ['2', '0.8', '−1.5', '10'], 1, 'El seno va de $-1$ a 1: solo 0.8 está ahí.', 'Piensa en la altura de un punto en un círculo de radio 1.'),
  ]);

  const l4 = leccion('icf-ma-curvas-4', 'Dominio, rango y cortes', guion(
    ['Función', 'A cada entrada le toca una sola salida.'],
    ['Dominio', 'Las entradas que se pueden usar: no se divide entre 0 ni se saca raíz cuadrada de un negativo.'],
    ['Rango', 'Las salidas que sí aparecen.'],
    ['Cortes', 'Con el eje y, $x = 0$; con el eje x, $y = 0$.']), [
    x('maquina-atasca', 'La máquina calcula $\\dfrac{\\sqrt{3x - 12}}{x - 5}$ y se atasca si le toca sacar la raíz de un negativo o dividir entre 0. Pon la ficha **verde** en la **menor entrada entera** que sí sale, y la **roja** en la **primera entrada entera mayor que la verde** que la atasca. Tienes tres intentos.', {},
      'Dentro de la raíz, $3x - 12 \\geq 0$ pide $x \\geq 4$: la menor entrada es 4 (sale 0). Después, solo $x = 5$ hace 0 el denominador: ahí se atasca.', 'Mira primero qué pide la raíz para no quedar negativa; después, qué entrada deja el denominador en cero.'),
    x('tijera-grafica', 'La gráfica es $y = (x - 1)^2 - 4$. Corre las tijeras para quedarte con un pedazo cuyo **dominio** tenga solo x **positivas** y cuyo **rango** vaya **de −3 a 5**.', {},
      'Si el pedazo incluye el vértice, baja hasta −4: hay que dejarlo afuera. A la derecha del vértice la curva sube: $f(2) = -3$ y $f(4) = 5$. El dominio va de 2 a 4.', 'Si el pedazo pasa por el vértice, su rango baja hasta el vértice. Busca de qué lado del vértice se puede cortar.'),
    x('vertice-condiciones', 'La curva es $y = (x - h)^2 + k$. Arrastra su vértice para que cumpla las **tres** cosas: su rango empieza en **1**, corta el eje y en **5** y el vértice queda a la **derecha** del eje y.', {},
      'El rango empieza en la altura del vértice: $k = 1$. En $x = 0$ vale $h^2 + 1 = 5$: $h^2 = 4$, $h = 2$ o $h = -2$; a la derecha, $h = 2$.', 'El rango de esta curva empieza en la altura del vértice. Para el corte con el eje y, reemplaza x por 0.'),
    x('lampara-rango', 'La curva es $y = (x - 2)^2 + 1$ desde **x = 0**. La lámpara proyecta su sombra en la pared: la sombra es el **rango**. Arrastra el final de la curva para que la sombra mida **9**. Tienes tres intentos.', { mide: 9 },
      'La sombra empieza en el vértice, a altura 1 (no en $f(0) = 5$). Para medir 9 debe llegar hasta 10: $(x - 2)^2 + 1 = 10$ da $x = 5$.', 'La sombra empieza en el punto más bajo de la curva, que no es el del principio. Termina en el más alto.'),
    x('repara-raiz', 'Alguien dibujó $y = \\sqrt{x - 2}$ y se equivocó. Arrastra el **punto donde empieza** la curva y el punto que está en **x = 6** hasta repararla.', {},
      'Lo de adentro no puede ser negativo: $x - 2 \\geq 0$, la curva empieza en $x = 2$ y ahí vale $\\sqrt 0 = 0$. En $x = 6$ vale $\\sqrt 4 = 2$.', 'La curva empieza donde lo de adentro de la raíz vale 0. Después reemplaza x = 6 y saca la raíz.'),
    x('barreras-division', 'La carretera es la gráfica de $y = \\dfrac{6}{x^2 - 2x - 8}$ y la niebla la tapa. Pon las dos barreras en los valores de x donde el camino **se rompe** porque no se puede dividir. Al comprobar, la niebla se va y pasa el carro.', {},
      '$x^2 - 2x - 8 = (x - 4)(x + 2)$ vale 0 en $x = 4$ y en $x = -2$: ahí se dividiría entre 0 y no están en el dominio.', 'Factoriza el denominador: busca dos números que multiplicados den el término independiente y sumados den el coeficiente de x.'),
    x('canica-ejes', 'Lleva la canica al corte pedido y suéltala: la curva se dibuja. Puedes fallar **una** vez.', { tiros: [
      { q: '¿En qué número corta el **eje y** la curva $y = x^2 - 4x + 6$?', eje: 'y', f: [1, -4, 6], cu: 'y(0) = 0 - 0 + 6 = 6' },
      { q: '¿En qué número corta el **eje x**, del lado **derecho**, la curva $y = x^2 - 2x - 8$?', eje: 'x', f: [1, -2, -8], cu: 'x^2 - 2x - 8 = (x - 4)(x + 2) = 0' },
      { q: '¿En qué número corta el **eje y** la curva $y = 3(x - 2)^2 - 5$?', eje: 'y', f: [3, -12, 7], cu: '3(0 - 2)^2 - 5 = 12 - 5 = 7' }] },
      'Con $x = 0$ queda el 6; la altura vale 0 en 4 y en −2, y a la derecha está el 4; y $3 \\cdot 4 - 5 = 7$.', 'En el eje y, la x vale 0; en el eje x, la altura vale 0.'),
    sol('Analiza $f(x) = \\dfrac{12}{x - 4}$.', ['No se puede usar $x =$ [[4]]', 'Corta el eje y en [[−3]]', 'Con el eje x: [[no corta]]'], ['0', '3', 'corta en 12'], '$12 \\div (-4) = -3$; y 12 entre algo nunca da 0.', 'Reemplaza 0 para el eje y; para el eje x pregunta si puede dar 0.'),
    err('Alguien busca el dominio de $\\sqrt{10 - x}$.', ['La raíz cuadrada necesita un número que no sea negativo', 'Entonces $10 - x \\geq 0$', 'Por eso $x \\geq 10$'], 2, ['Por eso $x \\leq 10$', 'Por eso $x = 10$', 'Por eso x puede ser cualquiera'], 'Con 11 la raíz sería de $-1$: sirven los números hasta 10.', 'Prueba con 11 y con 9.'),
    opc('El rango de $y = x^2 + 3$, con x cualquier número real, es:', ['Todos los reales', 'Los reales mayores que 0', 'Los reales mayores o iguales a 3', 'Los reales menores o iguales a 3'], 2, 'El cuadrado es por lo menos 0: y es por lo menos 3, y llega a 3 con $x = 0$.', '¿Cuál es el menor valor que puede tomar el cuadrado?'),
  ]);

  return mundo('icf-ma-curvas', 'Funciones que Curvan', 'matematicas', [l1, l2, l3, l4], [
    ['icf-ma-curvas-1', 'El vértice y la abertura dan la parábola.', play('mueve-parabola', 'Pon el **vértice** y la **abertura** de la ecuación', { rounds: [{ a: -1, b: 4, c: -1 }] }, 'El eje está en 2 y la altura es $-4 + 8 - 1 = 3$; abre hacia abajo.', { hint: 'Busca el eje y reemplaza para hallar la altura.' })],
    ['icf-ma-curvas-1', 'El vértice es donde da la vuelta.', play('apunta-chorro', 'Toca el punto donde el chorro **da la vuelta** y lánzalo', { rounds: [{ title: 'El chorro', items: [{ a: -1, h: 2, k: 5, std: true }] }] }, 'El eje está en 2 y ahí la altura es 5.', { hint: 'Halla el eje y reemplaza en la ecuación.' })],
    ['icf-ma-curvas-1', 'El máximo está a mitad de camino entre los ceros.', opc('El área de un rectángulo de perímetro 40 y lado $x$ es $x(20 - x)$. El área máxima es:', ['20', '400', '10', '100'], 3, 'Los ceros son 0 y 20; en 10 hay $10 \\cdot 10 = 100$.', 'Busca el lado que está entre los dos que dan área 0.')],
    ['icf-ma-curvas-2', 'Duplicar hacia adelante es partir hacia atrás.', play('lirios-laguna', 'Los lirios se duplican cada día. Retrocede hasta el día que te piden', { rounds: [{ title: 'La laguna', items: [{ full: 10, ask: 'eighth' }] }] }, 'Un octavo son tres mitades: 3 días antes, el 7.', { hint: 'Cada día hacia atrás es la mitad.' })],
    ['icf-ma-curvas-2', 'Multiplicar potencias es sumar exponentes.', play('regla-de-calculo', 'Multiplica **sumando distancias** en la regla', { rounds: [{ title: 'Potencias de 3', items: [{ base: 3, a: 9, b: 27 }] }] }, '$3^2 \\cdot 3^3 = 3^5 = 243$.', { hint: 'Escribe cada número como potencia de 3.' })],
    ['icf-ma-curvas-2', 'El logaritmo es un exponente.', opc('Si $\\log_2 x = 5$, entonces $x$ vale:', ['10', '32', '25', '7'], 1, '$2^5 = 32$. El logaritmo es el exponente.', 'Escríbelo como potencia.')],
    ['icf-ma-curvas-3', 'Amplitud, repeticiones y línea media.', play('sintoniza-onda', 'Sintoniza tu onda con la onda fantasma', { rounds: [{ fn: 'sen', target: { a: 2, b: 2, cq: 0, d: 1 }, knobs: ['a', 'b', 'd'] }] }, 'Amplitud 2, dos repeticiones y línea media 1.', { hint: 'Empieza por la línea media y sigue con la altura.' })],
    ['icf-ma-curvas-3', 'El seno es la altura; el coseno, el avance.', play('noria', 'Gira la noria hasta un ángulo que cumpla la condición', { rounds: [{ prompt: 'Seno positivo y coseno negativo', sen: '+', cos: '-' }] }, 'Arriba y a la izquierda: entre 90° y 180°.', { hint: 'El seno es la altura y el coseno, qué tan a la derecha está.' })],
    ['icf-ma-curvas-3', 'De mínimo a máximo hay dos amplitudes.', opc('Una onda tiene línea media 30 y amplitud 12. Sus valores van:', ['De 18 a 42', 'De 12 a 30', 'De 0 a 42', 'De 24 a 36'], 0, '$30 - 12 = 18$ y $30 + 12 = 42$.', 'La amplitud se suma y se resta al centro.')],
    ['icf-ma-curvas-4', 'En el eje x la función vale 0.', play('donde-cae', 'Pon un balde donde **cae el agua** (solo adelante de la boquilla) y abre la llave', { rounds: [{ title: 'El corte', items: [{ eq: '-x^2 + 3x + 10 = 0', roots: [5, -2] }] }] }, '$-x^2 + 3x + 10 = -(x - 5)(x + 2)$: cae en 5.', { hint: 'Busca dos números con producto −10 y suma 3.' })],
    ['icf-ma-curvas-4', 'En un corte, las dos funciones valen lo mismo.', play('corte-parabola-recta', 'Arrastra la recta hasta que pase por el corte marcado', { rounds: [{ a: 1, m: 2, x0: 3 }] }, 'En $x = 3$ la parábola vale 9: $9 = 6 + n$ y $n = 3$.', { hint: 'En el corte, la recta y la parábola tienen la misma altura.' })],
    ['icf-ma-curvas-4', 'No se divide entre 0.', opc('El dominio de $f(x) = \\dfrac{x + 1}{x^2 - 16}$ son todos los reales, excepto:', ['$-1$', '16', '4 y $-4$', 'Solo 4'], 2, '$x^2 = 16$ con 4 y con $-4$: ahí se divide entre 0.', 'Busca todos los valores que hacen 0 el denominador.')],
  ]);
})());
