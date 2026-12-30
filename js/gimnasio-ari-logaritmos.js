// Gimnasio de Aritmética · mundo ari-logaritmos (spec 2026-12-28-gimnasio-aritmetica): dos retos de Fuerza y dos de Élite.
{
  // ------------------------------------------------------------------------------------------------------------ Fuerza
  ariReto({ id: 'logaritmos-1', level: 2, after: ['ari-logaritmos-1', 'ari-logaritmos-2'], title: 'El torneo en línea', strategy: 'Cuenta rondas, no jugadores',
    problem: 'En un torneo de videojuegos, cada ronda deja fuera a la mitad de los jugadores. Este año hay 256 inscritos: juegan en línea hasta que quedan 16, y esos 16 terminan el torneo en un coliseo. El otro año esperan 8 veces más inscritos y solo tienen 10 días para todo el torneo, a una ronda por día. ¿Cuántas rondas en línea hay este año? ¿Les alcanzarán los 10 días el otro año?',
    steps: [
      { t: 'Las rondas de este año', coach: 'Mira el torneo al revés: del campeón hacia atrás, cada ronda duplica los jugadores. Cuenta cuántas veces hay que duplicar desde 1.', game: 'crece-factor',
        q: 'Desde **1** campeón, cada ronda hacia atrás **duplica** los jugadores. ¿Cuántas rondas hay con **256** inscritos?', p: { base: 2, meta: 256, max: 12 },
        explain: '$1, 2, 4, 8, 16, 32, 64, 128, 256$: se duplica 8 veces, así que $\\log_2 256 = 8$ rondas.',
        hints: ['El número de rondas es el exponente al que hay que elevar el 2 para llegar a los inscritos.', 'Escribe la cadena que empieza en 1 y duplica, y cuenta los pasos, no los números.'],
        note: 'Rondas: $\\log_2 256 = 8$' },
      { t: 'Las que se juegan en línea', coach: 'En línea se pasa de 256 a 16 jugadores. Eso es un cociente: cada 2 de abajo tacha un 2 de arriba, y los exponentes se restan.', game: 'lg-tacha-factores',
        q: 'Halla $\\log_2 (256 \\div 16)$, las rondas **en línea**, sin dividir los números.', p: { b: 2, m: 8, n: 4, max: 16 },
        explain: '$\\log_2 256 - \\log_2 16 = 8 - 4 = 4$: cuatro rondas en línea y otras cuatro en el coliseo.',
        hints: ['Las rondas en línea son todas menos las que juegan los 16 del coliseo.', 'Ya sabes las rondas de 256. Halla a qué exponente va el 2 para dar 16 y resta.'],
        note: 'En línea: $8 - 4 = 4$ rondas' },
      { t: 'El torneo del otro año', coach: 'Multiplicar los inscritos no multiplica las rondas. En el logaritmo de un producto se juntan los factores: los exponentes se suman.', game: 'lg-junta-factores',
        q: 'El otro año habrá $256 \\cdot 8$ inscritos. Halla $\\log_2 (256 \\cdot 8)$ y **compáralo** con los **10 días**.', p: { b: 2, m: 8, n: 3, max: 24 },
        explain: '$\\log_2 256 + \\log_2 8 = 8 + 3 = 11$ rondas. A una por día son 11 días: con 10 no alcanza, falta uno.',
        hints: ['Ocho veces más inscritos son unas pocas duplicaciones más, no ocho veces más rondas.', 'Halla cuántas veces se duplica para llegar de 1 a 8 y agrega esas rondas a las de este año.'],
        note: 'El otro año: $8 + 3 = 11$ rondas' }],
    answer: 'Este año hay 4 rondas en línea. El otro año serán 11 rondas, así que 10 días no alcanzan: falta uno.', wrap: 'Con 8 veces más jugadores apenas hubo 3 rondas más. El logaritmo cambia productos por sumas y cocientes por restas.' });

  ariReto({ id: 'logaritmos-2', level: 2, after: ['ari-logaritmos-1', 'ari-logaritmos-2', 'ari-logaritmos-3'], title: 'Cuatro relojes a la vez', strategy: 'De veces a decibeles',
    problem: 'Los decibeles de un sonido son 10 por el logaritmo, en base 10, de cuántas veces supera al sonido más débil que oímos. El tictac de un reloj lo supera 100 veces; una nevera, 10 000, y una conversación, 1 000 000. Si cuatro relojes suenan a la vez, el sonido es 4 veces el de uno solo. ¿Cuántos decibeles son? ¿También se multiplican por 4? Usa $\\log 2 \\approx 0.3$.',
    steps: [
      { t: 'Los tres sonidos en la regla', coach: 'Empieza por los números fáciles: en base 10, el logaritmo de un 1 seguido de ceros cuenta los ceros. Así sabrás de dónde parte un reloj.', game: 'lg-regla-diez',
        q: 'Cuelga cuántas veces supera cada sonido al más débil en la marca de **su logaritmo**.', p: { marcas: [2, 4, 6], metas: ['100', '10 000', '1 000 000'], fichas: ['100', '10 000', '1 000 000', '20', '600'] },
        explain: '$\\log 100 = 2$, $\\log 10\\,000 = 4$ y $\\log 1\\,000\\,000 = 6$. En decibeles, por 10: reloj 20, nevera 40 y conversación 60.',
        hints: ['Cada marca dice cuántas veces se multiplicó el 10 desde el 1.', 'Cuenta los ceros de cada número y llévalo a la marca con esa cantidad.'],
        note: 'Un reloj: $\\log 100 = 2$, y en decibeles $10 \\cdot 2 = 20$' },
      { t: 'El logaritmo de los cuatro', coach: 'Cuatro relojes superan al sonido más débil 4 · 100 veces. Parte ese número en dieces y doses, que son los que conoces, y suma un salto por cada factor.', game: 'lg-regla-dato',
        q: 'Cuatro relojes son **400** veces el sonido más débil. Con $\\log 2 \\approx 0.3$, pon la marca de $\\log 400$.', p: { x: 400, d: 26, saltos: [[20, '×100'], [3, '×2'], [3, '×2']],
          trampas: { 24: 'Sumaste 0.4 por el 4: el 4 es 2 · 2, y cada 2 suma 0.3.', 23: 'Contaste un solo 2: el 4 tiene dos.' } },
        explain: '$400 = 100 \\cdot 2 \\cdot 2$, así que $\\log 400 \\approx 2 + 0.3 + 0.3 = 2.6$.',
        hints: ['Escribe 400 como 100 por dos doses. En el logaritmo, cada factor se vuelve un salto que se suma.', 'Parte de la marca de un reloj y avanza 0.3 por cada 2 que haya en el 4.'],
        note: '$\\log 400 \\approx 2 + 0.3 + 0.3 = 2.6$' },
      { t: 'Los decibeles', coach: 'Arma toda la cuenta y resuélvela desde adentro: primero el producto, después el logaritmo y al final la multiplicación por 10.', game: 'lg-dentro-primero',
        q: 'Resuelve $10 \\cdot \\log (4 \\cdot 100)$ de adentro hacia afuera, con el logaritmo que acabas de hallar. ¿Cuántos **decibeles** son?', p: { capas: [['10 · ( … )', '26'], ['log ( … )', '2.6'], ['4 · 100', '400']], r: 26, max: 100,
          trampas: { 80: 'Multiplicaste por 4 los decibeles de un reloj: el 4 va dentro del logaritmo.', 24: 'Sumaste 4 decibeles: el 4 multiplica dentro del logaritmo, y ahí aporta otra cantidad.' } },
        explain: '$4 \\cdot 100 = 400$, $\\log 400 \\approx 2.6$ y $10 \\cdot 2.6 = 26$ decibeles. Un reloj son 20: subió 6, no se multiplicó por 4.',
        hints: ['El 10 está afuera: es lo último que se multiplica.', 'Toma el logaritmo del paso anterior, multiplícalo por 10 y compáralo con los decibeles de un solo reloj.'],
        note: 'Cuatro relojes: $10 \\cdot 2.6 = 26$ decibeles' }],
    answer: 'Son unos 26 decibeles, apenas 6 más que los 20 de un reloj: no se multiplican por 4.', wrap: 'Dentro del logaritmo el sonido se multiplicó; afuera solo se sumó un poco. Por eso cuatro relojes siguen lejos de una conversación.' });

  // ------------------------------------------------------------------------------------------------------------- Élite
  ariReto({ id: 'logaritmos-3', level: 3, after: ['ari-logaritmos-1', 'ari-logaritmos-2', 'ari-logaritmos-3'], usa: ['alg-21a'], title: 'Buscar entre miles de nombres', strategy: 'Cuenta los cortes y lo que cuesta cada uno',
    problem: 'Un programa busca un nombre en una lista en orden alfabético: la parte en montones iguales, mira en cuál está y repite con ese montón hasta que queda uno. Para saber en cuál está, mira un nombre menos que el número de montones, a 1 milisegundo por nombre. La lista de un colegio tiene 700 nombres, de hasta 12 letras; la de toda la red, 65 536. ¿Conviene partir en 2, en 4 o en 16 montones?',
    steps: [
      { t: 'La lista del colegio', coach: '¿Cuántas veces se puede partir 700 por la mitad antes de llegar a un solo nombre? ¿Sale exacto? Si no, ¿con qué entero te quedas?', game: 'lg-entre-dos',
        q: 'Parte por la mitad la lista de **700** nombres. Pon la ventana entre los **dos enteros** donde queda $\\log_2 700$.', p: { b: 2, x: 700, max: 10 },
        explain: '$2^9 = 512$ no llega a 700 y $2^{10} = 1\\,024$ sí. Con 9 cortes podría quedar más de un nombre: hacen falta 10, que sirven hasta para 1 024.',
        hints: ['Piensa al revés: ¿cuántos nombres se pueden separar con un corte, con dos, con tres?', 'Busca la potencia de 2 que se queda corta y la que ya cubre la lista. Quedarse corto dejaría nombres sin separar.'],
        note: '$512 < 700 < 1\\,024$, y $\\log_2 1\\,024 = 10$ cortes' },
      { t: 'La lista de la red', coach: 'Ya sabes cuántos cortes pide una lista de 1 024. ¿Cuántas listas de ese tamaño caben en la red? ¿Hay que empezar la cuenta de cero?', game: 'lg-lanza-leyes',
        q: 'La red tiene **65 536** nombres: **64 listas** de **1 024**. Lanza el valor de cada logaritmo. Puedes fallar **una** vez.', p: { max: 18, tiros: [
          { q: '$\\log_2 64$, los cortes para escoger una de las listas', r: 6, c: '\\log_2 (2^6)' }, { q: '$\\log_2 1\\,024$, los cortes **dentro** de esa lista', r: 10, c: '\\log_2 (2^{10})' }, { q: '$\\log_2 (1\\,024 \\cdot 64)$, los cortes de **toda la red**', r: 16, c: '10 + 6' }] },
        explain: '$\\log_2 64 = 6$ y $\\log_2 (1\\,024 \\cdot 64) = 10 + 6 = 16$: con la mitad cada vez, 16 cortes bastan para 65 536 nombres.',
        hints: ['Imagina que primero escoges la lista correcta y después buscas dentro de ella: ¿cuántos cortes gasta cada parte?', 'Lo que se multiplica por dentro del logaritmo, ¿qué hace por fuera?'],
        note: 'Red, de a mitades: $10 + 6 = 16$ cortes' },
      { t: 'Con más montones', coach: 'Si cada corte deja la cuarta parte, ¿serán más o menos cortes? ¿Y si deja la dieciseisava? ¿Cómo se relacionan 4 y 16 con el 2?', game: 'lg-salta-potencias',
        q: 'Desde 1, cada salto deshace un corte. Lanza los saltos que pide cada lista al partir en **4** y en **16** montones. Puedes fallar **una** vez.', p: { max: 10, tiros: [
          { q: 'Una lista de 1 024, de a **4** montones: $\\log_4 1\\,024$', b: 4, x: 1024, r: 5 },
          { q: 'Toda la red, de a **4**: $\\log_4 65\\,536$', b: 4, x: 65536, r: 8 }, { q: 'Toda la red, de a **16**: $\\log_{16} 65\\,536$', b: 16, x: 65536, r: 4 }] },
        explain: '$1\\,024 = 2^{10}$ son 5 grupos de dos doses, y $65\\,536 = 2^{16}$. Como $4 = 2^2$, son 8 grupos de dos doses: $4^8$. Como $16 = 2^4$, son 4 grupos de cuatro doses: $16^4$.',
        hints: ['Tienes 65 536 escrito con puros doses. ¿Cuántos doses gasta un solo salto de 4? ¿Y uno de 16?', 'Agrupa los doses del paso anterior según los que lleva cada base y cuenta los grupos.'],
        note: 'Red: de a 16, $16^4$ y son 4 cortes; de a 4, $4^8$ y cortes $= 8$' },
      { t: 'El tiempo de cada plan', coach: 'El de 16 montones hace menos cortes, pero ¿cuestan todos lo mismo? ¿Cuántos nombres hay que mirar en cada corte?', game: 'lg-lanza-mezcla',
        q: 'Lanza los **milisegundos** de cada plan: nombres que se miran en un corte por número de cortes. Puedes fallar **una** vez.', p: { max: 64, tiros: [
          { q: 'De a 2: $1 \\cdot \\log_2 65\\,536$', r: 16, c: '1 \\cdot 16' }, { q: 'De a 4: $3 \\cdot \\log_4 65\\,536$', r: 24, c: '3 \\cdot 8' }, { q: 'De a 16: $15 \\cdot \\log_{16} 65\\,536$', r: 60, c: '15 \\cdot 4' }] },
        explain: 'De a 2: $1 \\cdot 16 = 16$ ms. De a 4: $3 \\cdot 8 = 24$ ms. De a 16: $15 \\cdot 4 = 60$ ms. Gana partir por la mitad, aunque haga más cortes.',
        hints: ['Con 4 montones, si el nombre no está en los tres primeros, ¿hace falta mirar el cuarto?', 'Cada plan tiene dos números: lo que cuesta un corte y cuántos cortes hace. Ninguno decide solo.'],
        note: 'Milisegundos: de a 2, 16; de a 4, 24; de a 16, $15 \\cdot 4 = 60$' }],
    answer: 'Conviene partir en 2 montones: tarda 16 milisegundos, contra 24 con cuatro montones y 60 con dieciséis.', wrap: 'El logaritmo contó los cortes, pero faltaba ver cuánto cuesta cada uno. Las 12 letras de los nombres no cambiaban nada.' });

  ariReto({ id: 'logaritmos-4', level: 3, after: ['ari-logaritmos-1', 'ari-logaritmos-2'], usa: ['ari-signos-1', 'ari-decimales-2', 'alg-21a'], title: 'El molino y el generador', strategy: 'Cuenta duplicaciones y compra cajas',
    problem: 'Un molino de 3 aspas da $\\tfrac18$ de vuelta por segundo y su generador necesita girar a 64. Entre los dos van cajas de engranajes, que multiplican las vueltas. Hay de × 2 a 30 mil pesos, × 8 a 45, × 16 a 60, × 32 a 72, × 64 a 98 y × 256 a 115 mil. Puestas en fila, sus efectos se multiplican, pero con más de dos se pierde mucha fuerza. Hay 140 mil pesos. ¿Qué cajas se compran?',
    steps: [
      { t: 'El piso del molino', coach: '¿A qué exponente hay que elevar el 2 para que dé menos de una vuelta? ¿Queda por encima o por debajo del piso donde está el 1?', game: 'lg-ascensor',
        q: 'Subir un piso **duplica** las vueltas y bajar las **parte a la mitad**. Lleva la cabina al piso del molino, **1/8**.', p: { b: 2, t: '1/8', e: -3, min: -4, max: 6 },
        explain: 'Desde el 1, bajar tres pisos da $\\tfrac12$, $\\tfrac14$ y $\\tfrac18$: $\\log_2 \\tfrac18 = -3$. El generador, con 64 vueltas, está en el piso $6$.',
        hints: ['Párate en el piso del 1: ¿hacia dónde caminas para que el número se haga más pequeño?', 'Cuenta cuántas veces se parte el 1 por la mitad hasta llegar al molino, y no olvides de qué lado del 0 quedas.'],
        note: 'Generador: $\\log_2 64 = 6$. Molino: $\\log_2 \\tfrac18 = -3$' },
      { t: 'Las duplicaciones que faltan', coach: 'El molino y el generador están a lados distintos del 0. ¿Cuántas duplicaciones separan un piso del otro?', game: 'sg-pasos-entre',
        q: 'El molino está en el piso **−3** y el generador, en el **6**. ¿Cuántas **duplicaciones** hay entre los dos?', p: { a: -3, b: 6, na: 'molino', nb: 'generador', min: -5, max: 8 },
        explain: 'De $-3$ al 0 hay 3 pasos y del 0 al 6, otros 6: $3 + 6 = 9$. Las vueltas deben multiplicarse por $2^9 = 512$.',
        hints: ['Dibuja los dos pisos en una recta. ¿El 0 queda en medio o a un lado?', 'Camina primero hasta el 0 y sigue hasta el generador: los dos tramos cuentan.'],
        note: 'Duplicaciones: $3 + 6 = 9$' },
      { t: 'Cajas que sirven', coach: 'Si las cajas en fila se multiplican, ¿qué pasa con sus logaritmos? ¿Cuáles juntan justo las duplicaciones que faltan?', game: 'lg-valen',
        q: 'Hacen falta **9 duplicaciones**. Toca **todas** las filas de cajas que las dan.', p: { t: 'toca las que valen 9', cartas: [
          ['log₂ 8 + log₂ 64', 1, ''], ['log₂ 8 · log₂ 64', 0, 'Las cajas en fila suman sus logaritmos; esto los multiplica y da 3 · 6 = 18.'],
          ['log₂ 16 + log₂ 32', 1, ''], ['log₂ 32 + log₂ 64', 0, 'Eso da 5 + 6 = 11: el generador giraría demasiado rápido.'],
          ['log₂ 2 + log₂ 256', 1, ''], ['3 · log₂ 8', 1, '']],
          falta: 'Falta otra: calcula las duplicaciones de cada caja y júntalas.', ok: 'Todas multiplican las vueltas por 512.' },
        explain: '$3 + 6$, $4 + 5$, $1 + 8$ y $3 \\cdot 3$ dan 9. La última son tres cajas de × 8, una detrás de otra.',
        hints: ['Cambia cada caja por el número de veces que duplica. ¿Qué se hace con esos números cuando van en fila?', 'Una caja de × 8 duplica tres veces. Halla lo mismo para las demás y busca las filas que completan lo que falta.'],
        note: 'Sirven: 8 con 64, 16 con 32, 2 con 256 y tres de 8. Todas: $2^9 = 512$' },
      { t: 'La compra', coach: 'Ya salió la fila de tres cajas. ¿Para cuál de las que quedan alcanza la plata?', game: 'de-alcanza-plata',
        q: 'Con **dos cajas como máximo** quedan tres compras, en miles y en este orden: **× 8 y × 64**, **× 16 y × 32**, **× 2 y × 256**. Toca lo que se puede pagar con **140 mil**.', p: { tope: 140, casos: [['45', '98'], ['60', '72'], ['30', '115']] },
        explain: '$45 + 98 = 143$ y $30 + 115 = 145$ se pasan. $60 + 72 = 132$ sí alcanza. Tres cajas de × 8 cuestan 135, pero son más de dos.',
        hints: ['¿Hace falta sumar exacto? Redondea cada precio a la decena y mira qué parejas se pasan.', 'Suma cada pareja y compárala con lo que hay para gastar.'],
        note: 'Compra: × 16 y × 32, por $60 + 72 = 132$ mil' }],
    answer: 'Se compran la caja de × 16 y la de × 32: juntas multiplican por 512 y cuestan 132 mil pesos.', wrap: 'En duplicaciones, multiplicar cajas fue sumar números pequeños. Las tres aspas sobraban; el límite de dos cajas y la plata decidieron.' });
}
