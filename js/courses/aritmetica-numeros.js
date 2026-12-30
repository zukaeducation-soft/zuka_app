// Aritmética · «Sistemas numéricos y axiomas» rehecho (spec 2026-12-03-aritmetica-revision): no vuelve a enseñar a operar;
// mira el sistema completo y por qué crece (ℕ → ℤ → ℚ → ℝ), las propiedades como atajos de cálculo mental, por qué no se divide
// entre cero, menos por menos con la distributiva y el orden con intervalos y tolerancias. Ocho ejercicios dibujados por lección;
// el último, en movimiento. Conserva ids, títulos, videos y la evaluación exam-alg-1.
(() => {
  const { leccion, x, guion } = ARI;

  const l1 = leccion('alg-11', 'Los números naturales y los enteros', guion(
    ['Los números de contar', 'Los naturales son $\\mathbb{N} = \\{1, 2, 3, \\ldots\\}$: sirven para contar y nunca se acaban, porque después de cada uno viene otro.'],
    ['Sumar y multiplicar no se salen', 'Si sumas o multiplicas dos naturales, el resultado vuelve a ser natural. Se dice que $\\mathbb{N}$ es cerrado para esas operaciones.'],
    ['Restar a veces se sale', '$3 - 5$ no tiene respuesta en $\\mathbb{N}$. Para que restar siempre funcione se agregan el 0 y los negativos.'],
    ['Los enteros', '$\\mathbb{Z} = \\{\\ldots, -2, -1, 0, 1, 2, \\ldots\\}$ contiene a $\\mathbb{N}$. En $\\mathbb{Z}$ se suma, se resta y se multiplica sin salir; dividir todavía se sale.'],
    ['Vecinos sin nada en medio', 'Cada entero tiene un anterior y un siguiente, y entre dos enteros seguidos no cabe ningún otro entero.']), [
    x('rr-hasta-donde', 'Daniela tiene **6 láminas** del álbum y va a regalar algunas. ¿Cuál es el **menor** número que puede regalar para que lo que le queda, $6 - b$, **ya no** sea un número natural?', { tiene: 6, quien: 'Daniela', cosa: 'láminas', max: 12 },
      '$6 - 6 = 0$ y el 0 no es natural: aquí $\\mathbb{N} = \\{1, 2, 3, \\ldots\\}$. Si regala 5, todavía le queda 1, que sí es natural.',
      'Prueba regalando de una en una y mira qué número queda. Recuerda con qué número empiezan los naturales.'),
    x('rr-contraejemplos', 'Toca **todas** las restas que muestran que «restar dos naturales siempre da un natural» es **falso**.', {
      casos: [{ t: '9 − 4', v: 5 }, { t: '4 − 9', v: -5 }, { t: '7 − 7', v: 0 }, { t: '10 − 3', v: 7 }, { t: '2 − 8', v: -6 }, { t: '15 − 6', v: 9 }] },
      '$4 - 9 = -5$, $7 - 7 = 0$ y $2 - 8 = -6$: ninguno es natural. Basta un solo ejemplo así, un contraejemplo, para tumbar la regla.',
      'Una resta desmiente la regla si su resultado no está en $\\{1, 2, 3, \\ldots\\}$. Fíjate qué pasa cuando el número que se quita es igual o mayor.'),
    x('rr-tabla-posiciones', 'En la tabla de un torneo cada equipo lleva su **diferencia de gol**: goles a favor menos goles en contra. Arrastra la de cada equipo.', {
      eq: [['Cóndores', 9, 4], ['Toros', 3, 8], ['Pumas', 5, 5], ['Águilas', 2, 3]], metas: ['5', '−5', '0', '−1'], fichas: ['5', '−5', '0', '−1', '1', '13'],
      mira: ['Resta los goles en contra a los goles a favor.', 'Hizo menos goles de los que recibió: el resultado queda bajo cero.', 'Hizo los mismos goles que recibió.', 'Le hicieron un gol más de los que hizo.'],
      trampas: { '0:13': 'Sumaste los goles: la diferencia es a favor menos en contra.', '3:1': 'Restaste al revés: es a favor menos en contra.', '1:5': 'Restaste al revés: con más goles en contra la diferencia queda negativa.' }, ok: 'Sin el 0 y los negativos, esta tabla no se podría llenar.' },
      '$9 - 4 = 5$, $3 - 8 = -5$, $5 - 5 = 0$ y $2 - 3 = -1$. Tres de los cuatro resultados no son naturales: por eso hace falta $\\mathbb{Z}$.',
      'A favor menos en contra. Si un equipo recibió más goles de los que hizo, el resultado queda por debajo de cero.'),
    x('rr-borde-recta', 'Tres restas caen en la recta. Arrastra el **borde izquierdo** de la recta hasta el resultado **más pequeño**, para que ninguno se caiga.', { ops: [[5, 8], [2, 9], [6, 4]] },
      '$5 - 8 = -3$, $2 - 9 = -7$ y $6 - 4 = 2$. El menor es $-7$: la recta de los naturales se tuvo que alargar hacia la izquierda.',
      'Calcula cada resta. Cuando el número que se quita es el mayor, el resultado queda a la izquierda del cero.'),
    x('rr-donde-cae', 'Arrastra a cada operación **dónde cae** su resultado: en ℕ, en ℤ pero no en ℕ, o **ni siquiera** en ℤ.', {
      ops: ['8 − 3', '3 − 8', '7 ÷ 2', '0 − 6'], res: ['5', '−5', '3.5', '−6'], metas: ['ℕ', 'ℤ, no ℕ', 'ni en ℤ', 'ℤ, no ℕ'], fichas: ['ℕ', 'ℤ, no ℕ', 'ℤ, no ℕ', 'ni en ℤ', 'ℕ'],
      mira: ['El resultado es entero y mayor que cero.', 'El resultado es entero, pero queda bajo cero.', '7 no se reparte exacto entre 2: queda una mitad.', 'Cero menos seis queda bajo cero.'],
      trampas: { '2:ℤ, no ℕ': '7 ÷ 2 = 3.5 no es entero: queda por fuera de ℤ.', '1:ℕ': '3 − 8 queda bajo cero: no es natural.', '3:ℕ': '0 − 6 queda bajo cero: no es natural.' }, ok: 'ℕ y ℤ no alcanzan para dividir: en la próxima lección llega ℚ.' },
      '$8 - 3 = 5$ está en ℕ; $3 - 8 = -5$ y $0 - 6 = -6$ están en ℤ pero no en ℕ; $7 \\div 2 = 3.5$ no es entero.',
      'Primero haz la cuenta. Después pregúntate: ¿es entero? ¿es mayor que cero?'),
    x('rr-cerradura', 'Llena la tabla: ¿la operación entre dos números del conjunto **siempre** da otro número del mismo conjunto? Pon **sí** o **no**.', {
      metas: ['sí', 'no', 'sí', 'no', 'sí', 'sí', 'sí', 'no'], contra: ['', '2 − 5', '', '3 ÷ 2', '', '', '', '1 ÷ 4'], fichas: ['sí', 'sí', 'sí', 'sí', 'sí', 'sí', 'no', 'no', 'no', 'no'],
      mira: ['Dos naturales sumados dan otro natural.', '¿Siempre se puede restar sin bajar de 1?', 'Dos naturales multiplicados dan otro natural.', '¿Siempre se reparte exacto?', 'Dos enteros sumados dan otro entero.', 'En ℤ ya existen el 0 y los negativos.', 'Con signos, el producto sigue siendo entero.', '¿Dividir dos enteros da siempre un entero?'],
      trampas: { '1:sí': '2 − 5 = −3 no es natural: la resta se sale de ℕ.', '5:no': 'En ℤ cualquier resta tiene respuesta: para eso se crearon los negativos.', '7:sí': '1 ÷ 4 = 0.25 no es entero.', '3:sí': '3 ÷ 2 = 1.5 no es natural.' }, ok: 'ℤ arregla la resta, pero la división sigue saliéndose.' },
      'En ℕ se salen la resta ($2 - 5$) y la división ($3 \\div 2$). En ℤ ya se puede restar, pero la división sigue saliéndose ($1 \\div 4$).',
      'Para decir «no» basta un ejemplo que se salga. Para decir «sí» tiene que funcionar con cualquier pareja.'),
    x('rr-entre-enteros', '¿Cuántos números **enteros** hay **entre** −3 y 4, sin contar el −3 ni el 4?', { a: -3, b: 4, max: 12 },
      'Son −2, −1, 0, 1, 2 y 3: seis enteros. Entre dos enteros seguidos, como 2 y 3, no cabe ningún otro entero.',
      'Cuenta de uno en uno, saltando de entero en entero. No te olvides del cero.'),
    x('rr-tiro-frontera', 'La bola rueda por la recta de los enteros. Estira hasta el entero que pide cada tiro. Puedes fallar **una** vez.', { tiros: [
      { q: 'El **mayor** número que se le puede restar a 9 sin salir de ℕ', m: 8, mas: 'Se pasó: 9 menos ese número ya no es natural.', menos: 'Todavía puedes restar más sin salir de ℕ.', c: '$9 - 8 = 1$, el menor natural' },
      { q: 'El entero que está **justo antes** de −6', m: -7, mas: 'Ese queda a la derecha de −6: «antes» es a la izquierda.', menos: 'Te alejaste de más: es el vecino de −6, a un solo paso.', c: '$-7 < -6$ y no hay enteros entre ellos' },
      { q: 'El **mayor** entero negativo', m: -1, mas: 'Ese ya no es negativo.', menos: 'Hay negativos más grandes, más cerca del cero.', c: '$-1$: entre él y el 0 no hay enteros' }] },
      '$9 - 8 = 1$ todavía es natural, pero $9 - 9 = 0$ ya no. El vecino izquierdo de $-6$ es $-7$, y el mayor entero negativo es $-1$.',
      'En la recta, más a la derecha es más grande. Recuerda que ℕ empieza en 1.'),
  ]);

  const l2 = leccion('alg-11b', 'Los números racionales: fracciones y decimales', guion(
    ['Dividir se sale de ℤ', '$5 \\div 3$ no es entero. Para que dividir funcione (menos entre cero) se crean los racionales.'],
    ['Cocientes de enteros', '$\\mathbb{Q}$ son los números $\\tfrac{a}{b}$ con $a$ y $b$ enteros y $b \\neq 0$. Todo entero es racional: $-4 = \\tfrac{-4}{1}$.'],
    ['Siempre cabe otro', 'Entre dos racionales distintos hay otro: la mitad de los dos. Por eso entre dos fracciones hay infinitas.'],
    ['Termina o se repite', 'Ya simplificada, si abajo solo hay factores 2 y 5, el decimal termina; si aparece otro primo, se repite un período.'],
    ['De periódico a fracción', 'Si $x = 0.\\overline{45}$, entonces $100x - x = 45$ y $x = \\tfrac{45}{99} = \\tfrac{5}{11}$. Con período mixto se resta $10x$.']), [
    x('rr-reparte-panelas', '**3 hermanos** se reparten **5 panelas** por partes iguales. Lleva el punto hasta lo que le toca a cada uno.', { n: 5, d: 3, cosa: 'panelas', quien: 'hermanos' },
      'Cada panela se parte en 3: hay 15 tercios y a cada uno le tocan 5. Le toca $\\tfrac{5}{3}$, que no es entero: $5 \\div 3$ no tiene respuesta en ℤ, pero sí en ℚ.',
      'Parte cada panela en tantos pedazos como hermanos. Cuenta cuántos pedazos le tocan a cada uno.'),
    x('rr-cazar-racionales', 'Toca **todos** los números **racionales**: los que se pueden escribir como un entero sobre otro entero, sin 0 abajo.', { casos: [
      { t: '0.75', q: 1, r: '0.75 = 3/4: es racional.' }, { t: '−5', q: 1, r: '−5 = −5/1: todo entero es racional.' },
      { t: '0.333…', q: 1, r: '0.333… = 1/3: un decimal periódico es racional.' }, { t: '8 ÷ 0', q: 0, r: '8 ÷ 0 no existe: abajo nunca puede ir 0.' },
      { t: '3 ÷ (−4)', q: 1, r: '3 ÷ (−4) = −3/4: es un cociente de enteros.' }, { t: '0.1234567891011…', q: 0, r: '0.1234567891011… sigue sin fin y sin repetir un bloque: no es racional.' }] },
      '$0.75 = \\tfrac{3}{4}$, $-5 = \\tfrac{-5}{1}$, $0.333\\ldots = \\tfrac{1}{3}$ y $3 \\div (-4) = -\\tfrac{3}{4}$ son racionales. $8 \\div 0$ no existe y $0.1234567891011\\ldots$ nunca repite un bloque.',
      'Un decimal que termina o que repite un bloque sí es fracción. Fíjate también si hay un cero abajo.'),
    x('rr-lupa-mitad', 'Entre $\\tfrac{2}{5}$ y $\\tfrac{3}{5}$ parece no haber nada. Con la lupa, pon el punto **justo en la mitad** de los dos.', { a: 2, b: 3, q: 5, c: 8 },
      '$\\tfrac{2}{5} = \\tfrac{16}{40}$ y $\\tfrac{3}{5} = \\tfrac{24}{40}$. La mitad es $\\tfrac{20}{40} = \\tfrac{1}{2}$: entre dos fracciones siempre cabe otra.',
      'La mitad queda a la misma cantidad de rayitas de cada borde. Cuenta las rayitas de la lupa.'),
    x('rr-entre-dos', 'Toca **todas** las fracciones que quedan **entre** $\\tfrac{1}{3}$ y $\\tfrac{1}{2}$.', { lo: [1, 3], hi: [1, 2], fichas: ['2/5', '3/8', '5/12', '4/7', '1/4', '3/7'] },
      'Como decimales, $\\tfrac13 \\approx 0.333$ y $\\tfrac12 = 0.5$. Quedan entre: $\\tfrac25 = 0.4$, $\\tfrac38 = 0.375$, $\\tfrac{5}{12} \\approx 0.417$ y $\\tfrac37 \\approx 0.429$. Fuera: $\\tfrac47 \\approx 0.571$ y $\\tfrac14 = 0.25$.',
      'Pasa cada una a decimal dividiendo arriba entre abajo, o compárala con los bordes usando un mismo denominador.'),
    x('rr-acaba-repite', 'Sin dividir: arrastra **termina** o **se repite** a cada fracción. Mira los primos del número de abajo, ya simplificada.', {
      fr: [[7, 40], [5, 12], [6, 15], [9, 22]], fx: ['40 = 2·2·2·5', '12 = 2·2·3', '6/15 = 2/5', '22 = 2·11'], dec: ['0.175', '0.41666…', '0.4', '0.40909…'],
      metas: ['termina', 'se repite', 'termina', 'se repite'], fichas: ['termina', 'termina', 'se repite', 'se repite', 'termina'],
      mira: ['Descompón el 40 en primos: ¿aparece algo distinto de 2 y 5?', 'En el 12 aparece un 3.', 'Simplifica primero: 6 y 15 se dividen entre 3.', 'En el 22 aparece un 11.'],
      trampas: { '2:se repite': 'Simplificada, 6/15 = 2/5: abajo solo queda un 5, así que termina.', '0:se repite': 'El 40 solo tiene doses y cincos: el decimal termina.', '3:termina': 'El 11 no es 2 ni 5: el decimal se repite.' }, ok: 'Ya simplificada, si abajo solo hay doses y cincos, el decimal termina.' },
      '$40 = 2^3 \\cdot 5$: termina en $0.175$. $12 = 2^2 \\cdot 3$: se repite. $\\tfrac{6}{15} = \\tfrac{2}{5}$: termina en $0.4$. $22 = 2 \\cdot 11$: se repite.',
      'Primero simplifica. Después descompón el de abajo: si solo aparecen 2 y 5, se puede llevar a 10, 100 o 1 000.'),
    x('rr-generatriz-pura', 'Escribe $0.\\overline{27}$ como fracción. Si $x = 0.2727\\ldots$, entonces $100x = 27.2727\\ldots$: réstalas y completa.', {
      cien: '27.2727…', x: '0.2727…', metas: ['99', '27', '3/11'], fichas: ['99', '27', '3/11', '100', '27/100', '9/11'],
      mira: ['Cien x menos una x: ¿cuántas x quedan?', 'Resta las partes enteras: las colas iguales se cancelan.', 'Divide y simplifica: 27 y 99 se dividen entre 9.'],
      trampas: { '0:100': '100x − x no es 100x: quedan 99x.', '2:27/100': '27/100 = 0.27 termina; el número que buscas sigue sin fin.', '2:9/11': '9/11 = 0.8181…, no 0.2727…' }, ok: 'Al restar, las colas infinitas se cancelan y queda una fracción.' },
      '$100x - x = 99x$ y $27.2727\\ldots - 0.2727\\ldots = 27$. Entonces $x = \\tfrac{27}{99} = \\tfrac{3}{11}$.',
      'Se multiplica por 100 porque el período tiene dos cifras: así las colas quedan alineadas y al restar desaparecen.'),
    x('rr-generatriz-mixta', 'Ahora $0.4\\overline{3} = 0.4333\\ldots$: el 4 no se repite. Con $100x$ y $10x$ las colas quedan iguales. Réstalas y completa.', {
      cien: '43.333…', diez: '4.333…', metas: ['90', '39', '13/30'], fichas: ['90', '39', '13/30', '99', '43', '43/90'],
      mira: ['Cien x menos diez x.', 'Resta 43.333… − 4.333…: las colas de tres se cancelan.', 'Divide 39 entre 90 y simplifica entre 3.'],
      trampas: { '0:99': '100x − 10x = 90x, no 99x.', '1:43': 'Falta restar la parte de 10x: 43 − 4.', '2:43/90': '43/90 = 0.4777…, no 0.4333…' }, ok: 'Con un período que empieza tarde, se resta 10x en vez de x.' },
      '$100x - 10x = 90x$ y $43.333\\ldots - 4.333\\ldots = 39$. Entonces $x = \\tfrac{39}{90} = \\tfrac{13}{30}$.',
      'Primero corre el punto para que solo quede el período detrás (10x) y después una vuelta más del período (100x).'),
    x('rr-tiro-restos', 'Al dividir, los restos dan vueltas. Estira hasta **cuántas cifras** tiene el período: la ronda se cierra cuando vuelve el primer resto. Puedes fallar **una** vez.', { tiros: [
      { q: '¿Cuántas cifras tiene el período de $\\tfrac{4}{11}$?', n: 4, d: 11, c: '$\\tfrac{4}{11} = 0.\\overline{36}$' },
      { q: '¿Y el de $\\tfrac{1}{7}$?', n: 1, d: 7, c: '$\\tfrac{1}{7} = 0.\\overline{142857}$' },
      { q: '¿Y el de $\\tfrac{2}{27}$?', n: 2, d: 27, c: '$\\tfrac{2}{27} = 0.\\overline{074}$' }] },
      '$\\tfrac{4}{11}$: restos 4, 7 y vuelve el 4, período de 2 cifras (36). $\\tfrac17$: restos 1, 3, 2, 6, 4, 5, período de 6. $\\tfrac{2}{27}$: restos 2, 20, 11, período de 3 (074).',
      'Multiplica el resto por 10 y divide otra vez. Cuenta los pasos hasta que reaparece el resto del comienzo.'),
  ]);

  const l3 = leccion('alg-11c', 'Los irracionales y los números reales', guion(
    ['La diagonal', 'El cuadrado dibujado sobre la diagonal de una baldosa de 1 × 1 tiene área 2: la diagonal mide $\\sqrt{2}$.'],
    ['No es fracción', 'Ninguna fracción al cuadrado da 2. Los números así, con decimales sin fin y sin período, son los irracionales $\\mathbb{I}$.'],
    ['Acorralar una raíz', '$1.4^2 = 1.96$ y $1.5^2 = 2.25$: $\\sqrt{2}$ está entre 1.4 y 1.5. Con más cifras, $\\sqrt{2} \\approx 1.414$.'],
    ['π', 'Una rueda avanza en una vuelta $\\pi$ veces su diámetro, y $\\pi = 3.14159\\ldots$ también es irracional.'],
    ['La recta llena', '$\\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{I}$: con racionales e irracionales la recta queda sin huecos. Cada número tiene su casa más pequeña.']), [
    x('rr-baldosa-diagonal', 'En el piso las baldosas miden 1 × 1. Uniendo los puntos medios de los lados del cuadro de 4 × 4 sale un cuadrado inclinado. ¿Cuántas **baldosas** cubre?', { s: 2, max: 16 },
      'El inclinado está hecho de 4 mitades de cuadrados de 2 × 2: $4 \\cdot 2 = 8$ baldosas. Su lado mide $\\sqrt{8}$, porque un lado al cuadrado da el área.',
      'Dentro hay baldosas enteras y medias baldosas. Junta las medias de a dos.'),
    x('rr-irracionales', 'Toca **todos** los números **irracionales**.', { casos: [
      { t: '√3', q: 1, r: '√3 no es fracción: 3 no es el cuadrado de ninguna fracción.' }, { t: '0.121212…', q: 0, r: '0.121212… repite el bloque 12: es 12/99, racional.' },
      { t: '√49', q: 0, r: '√49 = 7: es entero.' }, { t: 'π', q: 1, r: 'π = 3.14159… no termina ni se repite.' },
      { t: '1.0100100010…', q: 1, r: '1.0100100010… agrega un cero más cada vez: nunca repite un bloque.' }, { t: '22/7', q: 0, r: '22/7 es fracción: se parece a π, pero es racional.' }] },
      '$\\sqrt{3}$, $\\pi$ y $1.0100100010\\ldots$ son irracionales. $0.\\overline{12} = \\tfrac{12}{99}$, $\\sqrt{49} = 7$ y $\\tfrac{22}{7}$ son racionales.',
      'Pregúntate si se puede escribir como fracción. Una raíz exacta no es irracional, y un decimal con período tampoco.'),
    x('rr-acota-raiz', 'Encierra $\\sqrt{7}$ entre **dos décimas seguidas**: arriba la que se queda corta y abajo la que se pasa.', { n: 7, lo: 2 },
      '$2.6^2 = 6.76$ no llega a 7 y $2.7^2 = 7.29$ se pasa. Entonces $2.6 < \\sqrt{7} < 2.7$.',
      'Eleva al cuadrado las décimas entre 2 y 3, y busca entre cuáles dos queda el 7.'),
    x('rr-regla-carpintero', 'Un carpintero arma un mueble **cuadrado** de **60 cm** de lado y lo refuerza con una tabla en diagonal. Pon en la cinta, **al centímetro**, cuánto mide la diagonal.', { lado: 60, lo: 78, hi: 92 },
      'La diagonal de un cuadrado es el lado por $\\sqrt{2} \\approx 1.4142$: $60 \\cdot 1.4142 \\approx 84.85$, unos 85 cm.',
      'La diagonal de un cuadrado de lado 1 mide $\\sqrt{2}$. Para un lado de 60, multiplica por 60 usando tres decimales de $\\sqrt2$.'),
    x('rr-rueda-pi', 'Una rueda de **2** unidades de diámetro da **una vuelta** sin resbalar. Pon la bandera, a la **décima** más cercana, donde cae la marca de la rueda.', { d: 2, max: 8 },
      'Una vuelta mide $\\pi$ veces el diámetro: $2\\pi \\approx 6.28$, que a la décima es $6.3$.',
      'La vuelta mide un poco más de tres diámetros: $\\pi = 3.14159\\ldots$'),
    x('rr-clasifica', 'Lleva a cada número el **conjunto más pequeño** donde vive: ℕ, ℤ, ℚ o 𝕀 (los irracionales).', {
      nums: ['−12', '0.777…', '√10', '√36', '2π'], por: ['negativo', '= 7/9', 'sin fin', '= 6', '2 · π'], metas: ['ℤ', 'ℚ', '𝕀', 'ℕ', '𝕀'], fichas: ['ℕ', 'ℤ', 'ℚ', '𝕀', '𝕀', 'ℝ'],
      mira: ['Es entero, pero negativo.', 'Tiene período: se puede escribir como fracción.', '10 no es el cuadrado de un entero: la raíz no es exacta.', 'Calcula la raíz primero.', 'El doble de un irracional sigue siendo irracional.'],
      trampas: { '3:𝕀': '√36 = 6: la raíz es exacta.', '1:𝕀': '0.777… = 7/9: el período lo hace racional.', '0:ℕ': '−12 es negativo: no es natural.', '2:ℝ': 'Todos son reales: se pide el conjunto más pequeño.', '4:ℝ': 'Todos son reales: se pide el conjunto más pequeño.' }, ok: 'Cada número tiene su casa: la más pequeña de la familia que lo contiene.' },
      '$-12$ es entero negativo (ℤ); $0.777\\ldots = \\tfrac{7}{9}$ (ℚ); $\\sqrt{10}$ no es exacta (𝕀); $\\sqrt{36} = 6$ (ℕ); y $2\\pi$ es irracional (𝕀).',
      'Primero simplifica lo que se pueda: raíces exactas y períodos. Después busca la caja más pequeña.'),
    x('rr-casa-numero', '¿Dónde vive $\\sqrt{2} \\cdot \\sqrt{2}$? Arrastra la ficha a la casa **más pequeña** que le corresponde.', { n: '√2 · √2', zona: 'N', por: '√2 · √2 = 2' },
      '$\\sqrt{2} \\cdot \\sqrt{2} = 2$, porque $\\sqrt2$ es justo el número que al cuadrado da 2. Dos irracionales multiplicados pueden dar un natural.',
      'No te dejes llevar por las raíces: primero haz la multiplicación.'),
    x('rr-tiro-raiz', 'El dardo cae en la recta. Estira hasta el **entero de abajo** de cada raíz. Puedes fallar **una** vez.', { tiros: [
      { q: '¿Entre qué enteros cae $\\sqrt{50}$? Estira hasta el de **abajo**.', n: 50, c: '$7^2 = 49 < 50 < 64 = 8^2$' },
      { q: 'Ahora $\\sqrt{90}$', n: 90, c: '$9^2 = 81 < 90 < 100 = 10^2$' },
      { q: 'Ahora $\\sqrt{20}$', n: 20, c: '$4^2 = 16 < 20 < 25 = 5^2$' }] },
      '$\\sqrt{50}$ está entre 7 y 8 porque $49 < 50 < 64$; $\\sqrt{90}$, entre 9 y 10; $\\sqrt{20}$, entre 4 y 5.',
      'Busca el cuadrado perfecto más grande que no se pase del número.'),
  ]);

  const l4 = leccion('alg-12b', 'Axiomas de campo: las reglas de la suma y el producto', guion(
    ['Reglas que ahorran trabajo', 'Las propiedades de la suma y el producto no son para memorizar: son los atajos del cálculo mental.'],
    ['Conmutativa y asociativa', 'El orden y los grupos no cambian una suma ni un producto: $4 \\cdot 13 \\cdot 25 = (4 \\cdot 25) \\cdot 13 = 1\\,300$.'],
    ['Distributiva', '$7 \\cdot 34 = 7 \\cdot 30 + 7 \\cdot 4 = 238$: se reparte la multiplicación entre las partes.'],
    ['Neutros e inversos', 'Sumar 0 y multiplicar por 1 no cambian nada. El opuesto deshace una suma y el recíproco deshace un producto.'],
    ['Lo que no se cumple', 'La resta y la división no son conmutativas ni asociativas: $10 - 4 \\neq 4 - 10$.']), [
    x('rr-pareja-redonda', 'Para calcular $25 \\cdot 7 \\cdot 4 \\cdot 3$ de cabeza, toca los **dos** números que conviene multiplicar **primero**.', { nums: [25, 7, 4, 3], op: '×', cuantos: 2 },
      '$25 \\cdot 4 = 100$, y $100 \\cdot 7 \\cdot 3 = 100 \\cdot 21 = 2\\,100$. Se puede cambiar el orden y agrupar porque el producto es conmutativo y asociativo.',
      'Busca la pareja que da un número terminado en ceros.'),
    x('rr-cambia-orden', 'Toca las tarjetas donde la cuenta y su versión reordenada dan **lo mismo**.', { casos: [
      { a: '7 + 15', b: '15 + 7', va: 22, vb: 22 }, { a: '20 − 8', b: '8 − 20', va: 12, vb: -12 }, { a: '9 · 4', b: '4 · 9', va: 36, vb: 36 },
      { a: '18 ÷ 6', b: '6 ÷ 18', va: 3, vb: '1/3' }, { a: '(2 + 5) + 4', b: '2 + (5 + 4)', va: 11, vb: 11 }, { a: '(16 ÷ 4) ÷ 2', b: '16 ÷ (4 ÷ 2)', va: 2, vb: 8 }] },
      'La suma y el producto aguantan cambios de orden (conmutativa) y de grupos (asociativa): dan 22, 36 y 11. La resta y la división no: $20 - 8 = 12$ pero $8 - 20 = -12$; $(16 \\div 4) \\div 2 = 2$ pero $16 \\div (4 \\div 2) = 8$.',
      'Calcula los dos renglones de cada tarjeta. Desconfía de la resta y de la división.'),
    x('rr-rectangulo-parte', 'Para calcular $6 \\cdot 47$ de cabeza, **corta** el rectángulo de 6 por 47 en dos pedazos con cuentas fáciles: uno de largo **redondo** y otro **pequeño**.', { a: 6, b: 47 },
      '$6 \\cdot 47 = 6 \\cdot 40 + 6 \\cdot 7 = 240 + 42 = 282$. Es la propiedad distributiva: multiplicar el total es multiplicar cada pedazo y sumar.',
      'El corte debe dejar a un lado una decena exacta y al otro un pedazo de menos de 10.'),
    x('rr-combo-tienda', 'En la tienda, un combo trae una **empanada de 1 800** y un **jugo de 2 200** pesos. Para **3** combos, completa la cuenta más corta.', {
      n: 3, a: '1 800', b: '2 200', c1: 'empanada', c2: 'jugo', metas: ['4 000', '12 000'], fichas: ['4 000', '12 000', '7 600', '5 400', '3 600'],
      mira: ['Suma primero el precio de un combo.', 'Multiplica un combo completo por 3.'],
      trampas: { '1:7 600': 'Multiplicaste solo la empanada: el 3 multiplica a los dos precios.', '1:5 400': 'Eso es solo lo de las empanadas.', '0:3 600': 'Sumaste dos empanadas: el combo es empanada más jugo.' }, ok: '3 × (1 800 + 2 200) = 3 × 1 800 + 3 × 2 200: da lo mismo.' },
      '$3 \\cdot (1\\,800 + 2\\,200) = 3 \\cdot 4\\,000 = 12\\,000$. Por la distributiva da lo mismo que $5\\,400 + 6\\,600$, pero es más rápido.',
      'Primero arma un combo completo; después cuenta cuántos combos son.'),
    x('rr-casi-cien', 'Calcula $98 \\cdot 6$ como si fuera $100 \\cdot 6$ y quita lo que sobra. ¿Cuánto hay que **quitar**?', { a: 98, b: 6, max: 30 },
      '$100 \\cdot 6 = 600$ tiene 2 columnas de 6 de más: $2 \\cdot 6 = 12$. Entonces $98 \\cdot 6 = 600 - 12 = 588$.',
      'De 98 a 100 faltan 2. Esas son columnas completas, cada una con 6 cuadritos.'),
    x('rr-foto-deshace', 'Una foto se amplió **× 4**. ¿Por cuánto hay que multiplicar el zoom para que vuelva a su **tamaño original**?', { fac: 4 },
      '$4 \\cdot \\tfrac{1}{4} = 1$, y multiplicar por 1 deja todo igual. $\\tfrac14$ es el inverso multiplicativo, o recíproco, de 4.',
      'Busca el número que multiplicado por 4 da 1, el neutro de la multiplicación.'),
    x('rr-nombra-propiedad', 'Cada renglón es un paso de una cuenta mental. Arrastra la **propiedad** que se usó en cada uno.', {
      pasos: ['25 + 48 + 75 = 25 + 75 + 48', '25 + 75 + 48 = (25 + 75) + 48', '8 · 103 = 8 · 100 + 8 · 3', '57 · 1 = 57', '−9 + 9 = 0'],
      metas: ['conmutativa', 'asociativa', 'distributiva', 'neutro', 'inverso'], fichas: ['conmutativa', 'asociativa', 'distributiva', 'neutro', 'inverso', 'cancelativa'],
      mira: ['Solo cambió el orden de los números.', 'Aparecieron paréntesis: cambió cómo se agrupa.', 'El 8 multiplica a cada parte del 103.', 'Multiplicar por 1 no cambia nada.', 'Un número más su opuesto da 0.'],
      trampas: { '0:asociativa': 'No hay paréntesis nuevos: solo cambió el orden.', '1:conmutativa': 'El orden es el mismo; lo nuevo son los paréntesis.', '4:neutro': 'El 0 es el resultado; −9 es el opuesto de 9, su inverso para la suma.', '3:inverso': 'El 1 no deshace nada: es el número que no cambia lo que multiplica.' }, ok: 'Cada atajo de cálculo mental usa una de las reglas del campo.' },
      'Cambiar el orden es la conmutativa; poner paréntesis, la asociativa; repartir el 8, la distributiva; $57 \\cdot 1$ usa el neutro del producto y $-9 + 9 = 0$, el inverso de la suma.',
      'Compara los dos lados de cada renglón: ¿cambió el orden, los paréntesis, o se repartió una multiplicación?'),
    x('rr-tiro-hueco', 'La balanza queda derecha cuando los dos lados valen lo mismo. Estira hasta el número del **cuadro**. Puedes fallar **una** vez.', { tiros: [
      { q: '$37 \\cdot 8 + 37 \\cdot 2 = 37 \\cdot \\square$', L: 370, base: 0, k: 37, c: '$37 \\cdot (8 + 2) = 37 \\cdot 10$' },
      { q: '$6 \\cdot 99 = 6 \\cdot 100 - \\square$', L: 594, base: 600, k: -1, c: '$600 - 6 = 594$' },
      { q: '$48 + 27 + 52 = 100 + \\square$', L: 127, base: 100, k: 1, c: '$(48 + 52) + 27 = 100 + 27$' }] },
      '$37 \\cdot 8 + 37 \\cdot 2 = 37 \\cdot 10$ (distributiva); $6 \\cdot 99 = 600 - 6$; y $48 + 52 = 100$, así que falta $27$ (asociativa).',
      'Busca la propiedad que convierte un lado en el otro sin hacer toda la cuenta.'),
  ]);

  const l5 = leccion('alg-12c', 'Consecuencias de los axiomas: restar, dividir y los signos', guion(
    ['Dividir es multiplicar al revés', '$20 \\div 4 = 5$ porque $5 \\cdot 4 = 20$. Toda división se comprueba con una multiplicación.'],
    ['Entre cero no se divide', '$6 \\div 0$ pediría un número que por 0 dé 6, y no existe. $0 \\div 0$ tampoco tiene un solo resultado.'],
    ['Por cero da cero', '$a \\cdot 0 = a \\cdot (0 + 0) = a \\cdot 0 + a \\cdot 0$, y por eso $a \\cdot 0 = 0$.'],
    ['Menos por menos', '$(-1) \\cdot [1 + (-1)] = 0$; al repartir, $-1 + (-1)(-1) = 0$, así que $(-1)(-1) = 1$.'],
    ['Cancelar con cuidado', 'Un sumando se cancela siempre; un factor, solo si no es cero.']), [
    x('rr-viajes', 'Hay **12 bultos** de cemento para llevar a la obra en **4 viajes** iguales. ¿Cuántos bultos van en cada viaje? Mira también qué pasa con **0**.', { total: 12, viajes: 4, cosa: 'bultos' },
      '$12 \\div 4 = 3$ porque $3 \\cdot 4 = 12$. Con 0 por viaje la carretilla nunca acaba: ningún número multiplicado por 0 da 12, y por eso $12 \\div 0$ no existe.',
      'Dividir pregunta qué número multiplicado por 4 da 12.'),
    x('rr-tiene-sentido', 'Toca **todas** las divisiones que **tienen** resultado.', { casos: [
      { t: '0 ÷ 5', q: 1, r: '0 ÷ 5 = 0, porque 0 · 5 = 0.' }, { t: '5 ÷ 0', q: 0, r: '5 ÷ 0 no existe: ningún número por 0 da 5.' },
      { t: '0 ÷ 0', q: 0, r: '0 ÷ 0 no tiene un solo resultado: cualquier número por 0 da 0.' }, { t: '7 ÷ 7', q: 1, r: '7 ÷ 7 = 1.' },
      { t: '(3 − 3) ÷ 4', q: 1, r: '(3 − 3) ÷ 4 = 0 ÷ 4 = 0.' }, { t: '8 ÷ (2 − 2)', q: 0, r: '8 ÷ (2 − 2) = 8 ÷ 0: no existe.' }] },
      '$0 \\div 5 = 0$, $7 \\div 7 = 1$ y $(3 - 3) \\div 4 = 0$. En cambio $5 \\div 0$, $0 \\div 0$ y $8 \\div (2 - 2)$ dividen entre cero: no tienen resultado.',
      'Para cada una, busca el número que multiplicado por el de abajo da el de arriba. Haz primero lo que está entre paréntesis.'),
    x('rr-prueba-cero', 'Esta es la prueba de que **cualquier número por 0 da 0**. Arrastra la razón de cada renglón.', {
      pasos: ['a · 0 = a · (0 + 0)', '= a · 0 + a · 0', 'entonces a · 0 = 0'], notas: ['0 + 0 = 0', 'a(b + c) = ab + ac', 'quitar a · 0 de los dos lados'],
      metas: ['neutro de +', 'distributiva', 'cancelar a · 0'], fichas: ['neutro de +', 'distributiva', 'cancelar a · 0', 'conmutativa', 'neutro de ×'],
      mira: ['¿Por qué se puede cambiar el 0 por 0 + 0?', 'El a se repartió entre los dos ceros.', 'Hay a · 0 en los dos lados de la igualdad.'],
      trampas: { '0:neutro de ×': 'El neutro del producto es el 1; aquí se usó que sumar 0 no cambia nada.', '1:conmutativa': 'No cambió el orden: el a se repartió.', '2:distributiva': 'En el último paso no se reparte nada: se quita lo mismo de los dos lados.' }, ok: 'Así, a · 0 = 0 no es una regla más: sale de las otras.' },
      'Como $0 = 0 + 0$ (neutro), $a \\cdot 0 = a \\cdot (0 + 0) = a \\cdot 0 + a \\cdot 0$ (distributiva). Si a algo le sumas $a \\cdot 0$ y queda igual, $a \\cdot 0$ es 0 (cancelar).',
      'Mira qué cambió de un renglón al siguiente: un 0 que se partió, un número que se repartió, algo que se quitó de los dos lados.'),
    x('rr-prueba-menos', 'Prueba de que $(-1)(-1) = 1$, sin patrones: completa los números que faltan.', {
      pasos: ['1 + (−1) =', '(−1) · [1 + (−1)] =', '(−1) + (−1)(−1) = 0', '(−1)(−1) ='], huecos: [0, 1, 3],
      notas: ['un número más su opuesto', 'cualquier número por 0', 'se repartió el (−1)', 'suma 1 a los dos lados'],
      metas: ['0', '0', '1'], fichas: ['0', '0', '1', '−1', '2'],
      mira: ['Un número más su opuesto.', 'Lo de adentro del corchete vale 0, y cualquier número por 0 da 0.', 'Si −1 más algo da 0, ese algo es el opuesto de −1.'],
      trampas: { '2:−1': 'Si diera −1, la suma (−1) + (−1) sería −2, no 0.', '1:−1': 'Adentro del corchete hay 0: el producto es 0.', '0:2': 'Un número más su opuesto da 0.' }, ok: 'Menos por menos da más porque lo exige la distributiva.' },
      '$1 + (-1) = 0$, así que $(-1) \\cdot [1 + (-1)] = 0$. Repartiendo: $(-1) + (-1)(-1) = 0$. El único número que sumado a $-1$ da 0 es $1$: $(-1)(-1) = 1$.',
      'Usa dos cosas que ya sabes: un número más su opuesto da 0, y cualquier número por 0 da 0.'),
    x('rr-esquina-doble', 'Calcula $8 \\cdot 8$ como $(10 - 2)(10 - 2)$: al cuadro de 100 se le quitan dos tiras de 20. ¿Qué pasa con la **esquina**?', { r: 10, d: 2, rango: 6 },
      'La esquina de $2 \\cdot 2$ está en las dos tiras: se quitó dos veces. Se devuelve una: $100 - 20 - 20 + 4 = 64$. Ese $+4$ es $(-2)(-2)$.',
      'Cuenta cuántas veces se quitó la esquina con las dos tiras y cuántas veces debería quitarse.'),
    x('rr-balanza-cancela', 'Dos bolsas, A y B, están en una balanza derecha, cada una con **4 pesas** iguales al lado. Quita **lo mismo** de los dos platos hasta que solo queden las bolsas.', { pesas: 4, izq: 'A', der: 'B', max: 8 },
      '$A + 4 = B + 4$. Al quitar 4 de cada lado la balanza sigue derecha: $A = B$. Es la ley de cancelación de la suma.',
      'Lo que se quita de un plato se quita también del otro. Quita hasta que no quede ninguna pesa.'),
    x('rr-cancela-mal', 'Toca los razonamientos que **NO** valen.', { casos: [
      { a: '3 · x = 3 · 5', b: 'entonces x = 5', q: 1, r: 'Ese vale: se cancela el 3, que no es cero.' },
      { a: '0 · a = 0 · b', b: 'entonces a = b', q: 0, r: '0 · a = 0 · b es cierto con cualquier a y b: no se puede cancelar el 0.' },
      { a: 'a + 2 = b + 2', b: 'entonces a = b', q: 1, r: 'Ese vale: un sumando se puede cancelar siempre.' },
      { a: 'x(4 − 4) = 7(4 − 4)', b: 'entonces x = 7', q: 0, r: '4 − 4 = 0: se estaría cancelando un cero.' },
      { a: '−a = −b', b: 'entonces a = b', q: 1, r: 'Ese vale: si los opuestos son iguales, los números también.' },
      { a: '5 · a = 5 · b', b: 'entonces a = b', q: 1, r: 'Ese vale: 5 no es cero.' }] },
      'No vale cancelar un factor que es cero: $0 \\cdot a = 0 \\cdot b$ y $x(4 - 4) = 7(4 - 4)$ son ciertas con cualquier número. Los demás sí valen.',
      'Cancelar un factor es dividir entre él. ¿En cuáles se estaría dividiendo entre cero?'),
    x('rr-tiro-prohibido', 'El carrito avanza hasta el valor de x. Estira hasta el x que deja **cero abajo**: ahí la división no existe. Puedes fallar **una** vez.', { tiros: [
      { q: '¿Qué x deja sin resultado $18 \\div (x - 5)$?', a: 1, b: -5, c: '$x = 5$: abajo $5 - 5 = 0$' },
      { q: '¿Y $7 \\div (2x - 8)$?', a: 2, b: -8, c: '$x = 4$: abajo $8 - 8 = 0$' },
      { q: '¿Y $5 \\div (3x - 21)$?', a: 3, b: -21, c: '$x = 7$: abajo $21 - 21 = 0$' }] },
      'Con $x = 5$, $x - 5 = 0$; con $x = 4$, $2 \\cdot 4 - 8 = 0$; con $x = 7$, $3 \\cdot 7 - 21 = 0$. Dividir entre cero no tiene resultado.',
      'Busca el número que hace que lo de abajo valga exactamente 0.'),
  ]);

  const l6 = leccion('alg-12d', 'Axiomas de orden y valor absoluto', guion(
    ['Mayor y menor', '$a < b$ quiere decir que $a$ queda a la izquierda de $b$ en la recta: $b - a$ es positivo.'],
    ['La balanza que se voltea', 'Sumar lo mismo o multiplicar por un positivo no cambia el orden; multiplicar por un negativo lo voltea.'],
    ['Intervalos', 'Un tramo de la recta se escribe con corchetes si el extremo cuenta y con paréntesis si no: $[3, 8)$.'],
    ['Distancia', '$|a - b|$ es la distancia entre $a$ y $b$: $|7 - 10| = 3$.'],
    ['Tolerancia', '$|x - 50| \\le 2$ son las medidas a lo sumo a 2 de 50: de 48 a 52.']), [
    x('rr-signo-tras', 'A los dos lados de cada desigualdad se les hizo lo mismo. Arrastra el signo que queda: **<**, **>** o **=**.', {
      fil: [['2 < 9', 'sumar −5', '−3', '4'], ['−4 < 1', 'por 3', '−12', '3'], ['6 > 2', 'por −1', '−6', '−2'], ['−8 < −2', 'entre −2', '4', '1']],
      metas: ['<', '<', '<', '>'], fichas: ['<', '<', '<', '>', '>', '='],
      mira: ['Sumar lo mismo a los dos lados no cambia el orden.', 'Por un positivo el orden se queda.', 'Por un negativo el orden se voltea.', 'Entre un negativo el orden también se voltea.'],
      trampas: { '2:>': 'Por −1 el orden se voltea: el > pasa a <.', '3:<': 'Al dividir entre −2 el < se voltea: 4 es mayor que 1.', '0:>': 'Sumar −5 a los dos lados no voltea nada.' }, ok: 'Solo multiplicar o dividir por un negativo voltea la desigualdad.' },
      '$-3 < 4$ y $-12 < 3$: el orden se mantiene. Por $-1$: $6 > 2$ se vuelve $-6 < -2$. Entre $-2$: $-8 < -2$ se vuelve $4 > 1$.',
      'Sumar o multiplicar por un positivo deja el signo igual. Por un negativo, se voltea.'),
    x('rr-balanza-voltea', 'En la balanza, $-3 < 2$. Multiplica los **dos** platos por el mismo número para que el de la izquierda quede **15 unidades por encima** del otro.', { a: -3, b: 2, dif: 15, max: 4 },
      'Por $-3$: $(-3)(-3) = 9$ y $2 \\cdot (-3) = -6$. Ahora $9 > -6$ y $9 - (-6) = 15$. Multiplicar por un negativo voltea el orden.',
      'Para que el menor pase a ser el mayor, el número tiene que ser negativo. Después ajusta cuánto se separan.'),
    x('rr-cumplen', 'Toca **todos** los valores de x que cumplen $-2x + 1 < 7$.', { a: -2, b: 1, op: '<', c: 7, vals: [-5, -3, -1, 0, 2, -4] },
      'Se quita 1: $-2x < 6$. Al dividir entre $-2$ el signo se voltea: $x > -3$. Cumplen $-1$, $0$ y $2$; el $-3$ no, porque $7 < 7$ es falso.',
      'Despeja con cuidado: cuando dividas entre un negativo, voltea el signo. Revisa el borde por separado.'),
    x('rr-tramo-carretera', 'En la vía hay obras **desde el km 12 (incluido)** hasta **antes del km 20**. Arma el tramo: arrastra los extremos y decide si cada uno cuenta.', { a: 12, ca: 1, b: 20, cb: 0, max: 30, que: 'Obra' },
      'El km 12 cuenta (corchete) y el 20 no (paréntesis): $[12, 20)$. Son todos los $x$ con $12 \\le x < 20$.',
      'Corchete cuando el extremo está incluido; paréntesis cuando no.'),
    x('rr-intervalo-lee', 'Escribe cada tramo dibujado como **intervalo**.', {
      tr: [{ a: -2, ca: 1, b: 3, cb: 0 }, { a: 1, ca: 0, b: null }, { a: null, b: 4, cb: 1 }], metas: ['[−2, 3)', '(1, ∞)', '(−∞, 4]'], fichas: ['[−2, 3)', '(1, ∞)', '(−∞, 4]', '(−2, 3]', '[1, ∞)', '(−∞, 4)'],
      mira: ['Mira cada bolita: rellena va con corchete, vacía con paréntesis.', 'La flecha sigue sin fin hacia la derecha; la bolita del 1 está vacía.', 'La flecha sigue sin fin hacia la izquierda; la bolita del 4 está rellena.'],
      trampas: { '0:(−2, 3]': 'Está al revés: el −2 sí cuenta y el 3 no.', '1:[1, ∞)': 'La bolita del 1 está vacía: el 1 no cuenta.', '2:(−∞, 4)': 'La bolita del 4 está rellena: el 4 sí cuenta.' }, ok: 'Al infinito siempre va paréntesis: no es un número que se alcance.' },
      'El primero es $[-2, 3)$; el segundo empieza después del 1 y no acaba: $(1, \\infty)$; el tercero llega hasta el 4 incluido: $(-\\infty, 4]$.',
      'Bolita rellena: corchete. Bolita vacía o flecha al infinito: paréntesis.'),
    x('rr-calibrador', 'Un tornillo debe medir **40 mm** con un error de **0.5 mm** como máximo. Marca en la regla la medida **menor** y la **mayor** que se aceptan.', { c: 40, t: 0.5, lo: 38, hi: 42, cosa: 'tornillo' },
      '$40 - 0.5 = 39.5$ y $40 + 0.5 = 40.5$. Se aceptan los $x$ con $|x - 40| \\le 0.5$: los que están a lo sumo a 0.5 de 40.',
      'El error se cuenta para los dos lados: hacia abajo y hacia arriba de 40.'),
    x('rr-centro-radio', 'Un termostato acepta temperaturas de **17** a **23** grados. Escríbelo como distancia: $|x - c| \\le t$.', {
      a: 17, b: 23, metas: ['20', '3'], fichas: ['20', '3', '6', '17', '23'],
      mira: ['El centro está en la mitad de los dos bordes.', 'Mide del centro a uno de los bordes.'],
      trampas: { '1:6': '6 es el largo de todo el tramo; se pide la distancia del centro a un borde.', '0:17': '17 es un borde, no el centro.', '0:23': '23 es un borde, no el centro.' }, ok: 'Un tramo es «estar cerca de su centro»: |x − centro| ≤ la mitad del largo.' },
      'El centro es $\\tfrac{17 + 23}{2} = 20$ y cada borde está a 3: $|x - 20| \\le 3$.',
      'Busca el punto que está en la mitad de 17 y 23; después cuenta cuánto hay de ahí a un borde.'),
    x('rr-tiro-bascula', 'La bola rueda hasta el entero. Estira hasta el **mayor entero** que cumple cada condición. Puedes fallar **una** vez.', { tiros: [
      { q: 'Mayor entero con $x + 4 < 10$', m: 5, lo: -10, c: '$x < 6$: el mayor entero es 5' },
      { q: 'Mayor entero con $-3x \\ge 12$', m: -4, lo: -10, c: '$x \\le -4$: se voltea al dividir entre $-3$' },
      { q: 'Mayor entero con $|x - 3| \\le 4$', m: 7, lo: -1, c: '$-1 \\le x \\le 7$' }] },
      '$x + 4 < 10$ da $x < 6$: el mayor es 5. $-3x \\ge 12$ da $x \\le -4$ (se voltea). $|x - 3| \\le 4$ son los $x$ a lo sumo a 4 del 3: de $-1$ a $7$.',
      'Despeja x en cada una. Con un negativo, voltea el signo; con valor absoluto, piensa en distancia al centro.'),
  ]);

  ARI.rehace('numeros', [l1, l2, l3, l4, l5, l6], [
    ['alg-11', 'Entre dos enteros no se cuentan los extremos.', x('rr-entre-enteros', '¿Cuántos enteros hay **entre** −6 y 3, sin contar los extremos?', { a: -6, b: 3, max: 12 },
      'Son −5, −4, −3, −2, −1, 0, 1 y 2: ocho enteros.', 'Cuenta de uno en uno y no olvides el cero; los extremos no van.')],
    ['alg-11', 'Un contraejemplo basta para tumbar una regla.', x('rr-contraejemplos', 'Toca **todas** las restas que desmienten «restar naturales da un natural».', {
      casos: [{ t: '12 − 7', v: 5 }, { t: '7 − 12', v: -5 }, { t: '20 − 20', v: 0 }, { t: '15 − 9', v: 6 }, { t: '3 − 11', v: -8 }, { t: '30 − 1', v: 29 }] },
      '$7 - 12 = -5$, $20 - 20 = 0$ y $3 - 11 = -8$ no son naturales.', 'Busca las que dan cero o menos.')],
    ['alg-11b', 'Entre dos fracciones siempre cabe otra: la mitad.', x('rr-lupa-mitad', 'Con la lupa, pon el punto justo en la **mitad** de $\\tfrac{1}{4}$ y $\\tfrac{2}{4}$.', { a: 1, b: 2, q: 4, c: 6 },
      '$\\tfrac14 = \\tfrac{6}{24}$ y $\\tfrac24 = \\tfrac{12}{24}$; la mitad es $\\tfrac{9}{24} = \\tfrac{3}{8}$.', 'Cuenta las rayitas de la lupa y quédate en la del medio.')],
    ['alg-11b', 'Período mixto: se resta 10x en vez de x.', x('rr-generatriz-mixta', 'Escribe $0.2\\overline{7} = 0.2777\\ldots$ como fracción con $100x$ y $10x$.', {
      cien: '27.777…', diez: '2.777…', metas: ['90', '25', '5/18'], fichas: ['90', '25', '5/18', '99', '27', '27/90'],
      mira: ['Cien x menos diez x.', 'Resta 27.777… − 2.777…: las colas de sietes se cancelan.', 'Divide 25 entre 90 y simplifica entre 5.'],
      trampas: { '0:99': '100x − 10x = 90x, no 99x.', '1:27': 'Falta restar la parte de 10x: 27 − 2.', '2:27/90': '27/90 = 0.3, no 0.2777…' }, ok: 'Con un período que empieza tarde, se resta 10x.' },
      '$90x = 27.777\\ldots - 2.777\\ldots = 25$, así que $x = \\tfrac{25}{90} = \\tfrac{5}{18}$.', 'Resta las dos líneas: las colas de sietes se cancelan.')],
    ['alg-11c', 'Para acotar una raíz se elevan al cuadrado las décimas.', x('rr-acota-raiz', 'Encierra $\\sqrt{13}$ entre dos décimas seguidas.', { n: 13, lo: 3 },
      '$3.6^2 = 12.96 < 13 < 13.69 = 3.7^2$.', 'Eleva al cuadrado las décimas entre 3 y 4.')],
    ['alg-11c', 'Operar irracionales puede dar un racional.', x('rr-casa-numero', '¿Dónde vive $\\pi - \\pi$? Llévalo a su casa más pequeña.', { n: 'π − π', zona: 'Z', por: 'π − π = 0, entero pero no natural' },
      '$\\pi - \\pi = 0$: el 0 es entero, pero no es natural.', 'Haz la resta antes de mirar el π.')],
    ['alg-12b', 'Distributiva: partir en una decena y lo que sobra.', x('rr-rectangulo-parte', 'Corta el rectángulo de 8 por 36 para calcular $8 \\cdot 36$ de cabeza.', { a: 8, b: 36 },
      '$8 \\cdot 30 + 8 \\cdot 6 = 240 + 48 = 288$.', 'Deja a un lado una decena exacta y al otro menos de 10.')],
    ['alg-12b', 'El inverso multiplicativo devuelve al 1.', x('rr-foto-deshace', 'La foto se amplió **× 3**. ¿Por cuánto se multiplica para volver al tamaño original?', { fac: 3 },
      '$3 \\cdot \\tfrac13 = 1$: el recíproco de 3 deshace la ampliación.', 'Busca el número que por 3 da 1.')],
    ['alg-12c', 'Menos por menos: la esquina se devuelve.', x('rr-esquina-doble', 'Calcula $7 \\cdot 7 = (10 - 3)(10 - 3)$. ¿Qué pasa con la **esquina**?', { r: 10, d: 3, rango: 10 },
      '$100 - 30 - 30 + 9 = 49$: la esquina es $(-3)(-3) = +9$.', 'La esquina de 3 por 3 quedó dentro de las dos tiras.')],
    ['alg-12c', 'Entre cero no se divide.', x('rr-tiene-sentido', 'Toca las divisiones que **tienen** resultado.', { casos: [
      { t: '0 ÷ 9', q: 1, r: '0 ÷ 9 = 0.' }, { t: '9 ÷ 0', q: 0, r: '9 ÷ 0 no existe: nada por 0 da 9.' },
      { t: '(6 − 6) ÷ (6 − 6)', q: 0, r: 'Es 0 ÷ 0: no tiene un solo resultado.' }, { t: '12 ÷ (5 − 1)', q: 1, r: '12 ÷ (5 − 1) = 12 ÷ 4 = 3.' }] },
      '$0 \\div 9 = 0$ y $12 \\div 4 = 3$; las otras dos dividen entre cero.', 'Calcula primero lo de abajo de cada división.')],
    ['alg-12d', 'Tolerancia: el centro menos y más el error.', x('rr-calibrador', 'Una pieza mide **25 mm** con un error máximo de **0.3 mm**. Marca la menor y la mayor medida aceptada.', { c: 25, t: 0.3, lo: 23, hi: 27, cosa: 'pieza' },
      '$25 - 0.3 = 24.7$ y $25 + 0.3 = 25.3$: $|x - 25| \\le 0.3$.', 'El error va para los dos lados de 25.')],
    ['alg-12d', 'Un tramo es un centro y una distancia.', x('rr-centro-radio', 'Un tramo va de **−9** a **−1**. Escríbelo como $|x - c| \\le t$.', {
      a: -9, b: -1, metas: ['−5', '4'], fichas: ['−5', '4', '8', '5', '−9'],
      mira: ['El centro está en la mitad de −9 y −1.', 'Cuenta del centro a uno de los bordes.'],
      trampas: { '0:5': 'El centro está entre −9 y −1: es negativo.', '1:8': '8 es el largo de todo el tramo.', '0:−9': '−9 es un borde, no el centro.' }, ok: 'Centro y mitad del largo.' },
      'El centro es $\\tfrac{-9 + (-1)}{2} = -5$ y cada borde está a 4: $|x + 5| \\le 4$.', 'Promedia los bordes y cuenta hasta uno de ellos.')],
  ]);
})();

// Calentamiento del gimnasio (spec 2026-12-28-gimnasio-aritmetica): dos ejercicios amables por lección.
ARI.calienta('alg-11', [
  ARI.x('rr-hasta-donde', 'Mateo tiene **4 galletas** y va a regalar algunas. ¿Cuál es el **menor** número que puede regalar para que lo que le queda ya **no** sea un número natural?', { tiene: 4, quien: 'Mateo', cosa: 'galletas', max: 8 },
    'Al regalar 4 le quedan $4 - 4 = 0$, y el 0 no está en $\\mathbb{N}$. Con 1, 2 o 3 todavía le queda un natural.', 'Los naturales empiezan en 1: mira cuándo ya no le queda ni una galleta.'),
  ARI.x('rr-entre-enteros', '¿Cuántos **enteros** hay **entre** −2 y 3, sin contar el −2 ni el 3?', { a: -2, b: 3, max: 8 },
    'Son $-1, 0, 1$ y $2$: cuatro enteros. El 0 también se cuenta y los extremos no.', 'Empieza en el que sigue después de −2 y camina de uno en uno. No te saltes el 0.'),
]);
ARI.calienta('alg-11b', [
  ARI.x('rr-reparte-panelas', '**2 amigos** se reparten **3 arepas** por partes iguales. Lleva el punto hasta lo que le toca a cada uno.', { n: 3, d: 2, cosa: 'arepas', quien: 'amigos' },
    'Cada arepa se parte en 2 y cada quien junta 3 mitades: $3 \\div 2 = \\tfrac{3}{2}$, una arepa y media.', 'Primero una entera para cada uno. La que sobra también se parte.'),
  ARI.x('rr-lupa-mitad', 'Con la lupa, pon el punto justo en la **mitad** de $\\tfrac{1}{3}$ y $\\tfrac{2}{3}$.', { a: 1, b: 2, q: 3, c: 4 },
    'La lupa parte el tramo en 4: el punto va a 2 rayitas de cada borde, en $\\tfrac{6}{12} = \\tfrac{1}{2}$.', 'Cuenta las rayitas del tramo y deja la misma cantidad a cada lado.'),
]);
ARI.calienta('alg-11c', [
  ARI.x('rr-acota-raiz', 'Encierra $\\sqrt{5}$ entre **dos décimas seguidas**.', { n: 5, lo: 2 },
    '$2.2^2 = 4.84$ se queda corto y $2.3^2 = 5.29$ se pasa: $\\sqrt{5}$ está entre 2.2 y 2.3.', 'Multiplica cada décima por sí misma hasta que el resultado pase de 5.'),
  ARI.x('rr-tiro-raiz', 'El dardo cae en la recta. Estira hasta el **entero de abajo** de cada raíz. Puedes fallar **una** vez.', { tiros: [
    { q: '¿Entre qué enteros cae $\\sqrt{10}$? Estira hasta el de **abajo**.', n: 10, c: '$3^2 = 9 < 10 < 16 = 4^2$' },
    { q: 'Ahora $\\sqrt{30}$', n: 30, c: '$5^2 = 25 < 30 < 36 = 6^2$' },
    { q: 'Ahora $\\sqrt{8}$', n: 8, c: '$2^2 = 4 < 8 < 9 = 3^2$' }] },
    'Los cuadrados vecinos lo dicen: $9 < 10 < 16$, $25 < 30 < 36$ y $4 < 8 < 9$. Los enteros de abajo son 3, 5 y 2.', 'Recuerda los cuadrados 1, 4, 9, 16, 25, 36 y busca el último que no se pasa.'),
]);
ARI.calienta('alg-12b', [
  ARI.x('rr-rectangulo-parte', 'Corta el rectángulo de 4 por 23 en dos pedazos para calcular $4 \\cdot 23$ de cabeza.', { a: 4, b: 23 },
    'Con el corte en la decena: $4 \\cdot 20 + 4 \\cdot 3 = 80 + 12 = 92$. El 4 multiplica a los dos pedazos.', 'Busca un corte que deje un largo terminado en cero y otro bien pequeño.'),
  ARI.x('rr-pareja-redonda', 'Para calcular $5 \\cdot 9 \\cdot 20$ de cabeza, toca los **dos** números que conviene multiplicar **primero**.', { nums: [5, 9, 20], op: '×', cuantos: 2 },
    '$5 \\cdot 20 = 100$ y luego $100 \\cdot 9 = 900$. El orden de los factores no cambia el producto.', 'Prueba las parejas y mira cuál da un número terminado en dos ceros.'),
]);
ARI.calienta('alg-12c', [
  ARI.x('rr-viajes', 'Hay **10 sacos** de arena para llevar en **5 viajes** iguales. ¿Cuántos sacos van en cada viaje?', { total: 10, viajes: 5, cosa: 'sacos' },
    '$10 \\div 5 = 2$, porque $2 \\cdot 5 = 10$: dividir es la pregunta al revés de multiplicar.', 'Piensa qué carga, repetida en los 5 viajes, completa los 10 sacos.'),
  ARI.x('rr-balanza-cancela', 'Las cajas C y D están en una balanza derecha, cada una con **3 pesas** iguales. Quita **lo mismo** de los dos platos hasta que solo queden las cajas.', { pesas: 3, izq: 'C', der: 'D', max: 6 },
    'De $C + 3 = D + 3$ se quitan 3 a cada lado y queda $C = D$: la balanza sigue derecha.', 'Lo que quites de un plato también se quita del otro. Mira cuántas pesas acompañan a cada caja.'),
]);
ARI.calienta('alg-12d', [
  ARI.x('rr-calibrador', 'Una tapa debe medir **10 cm** con un error de **0.2 cm** como máximo. Marca la medida **menor** y la **mayor** que se aceptan.', { c: 10, t: 0.2, lo: 8, hi: 12, cosa: 'tapa' },
    '$|x - 10| \\le 0.2$: se acepta desde $10 - 0.2 = 9.8$ hasta $10 + 0.2 = 10.2$ cm.', 'El 10 queda en el centro: quita el error para un borde y súmalo para el otro.'),
  ARI.x('rr-tiro-bascula', 'La bola rueda hasta el entero. Estira hasta el **mayor entero** que cumple cada condición. Puedes fallar **una** vez.', { tiros: [
    { q: 'Mayor entero con $x + 1 < 5$', m: 3, lo: -10, c: '$x < 4$: el mayor entero es 3' },
    { q: 'Mayor entero con $|x| \\le 6$', m: 6, lo: -6, c: '$-6 \\le x \\le 6$' },
    { q: 'Mayor entero con $x + 5 \\le 3$', m: -2, lo: -10, c: '$x \\le -2$: el borde sí cuenta' }] },
    'En $x + 1 < 5$ queda $x < 4$ y el 4 no se cuenta: es 3. En $|x| \\le 6$ y en $x \\le -2$ el borde sí se cuenta.', 'Despeja y mira si el borde se incluye: con < no entra y con ≤ sí.'),
]);
