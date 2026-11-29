# Conteo y Probabilidad (icf-ma-azar) · componente matematicas

## Lección 1: Sumar o multiplicar casos (icf-ma-azar-1)

### Explicación interactiva de la app (ruta)

Capítulos: Desde cero: contar parejas en una tabla · Y multiplica · O suma · Lo que se cuenta dos veces · Más difícil: al menos uno · Así lo pregunta el examen · Ahora sí, un problema

- [Desde cero: contar parejas en una tabla · muestra] Contar combinaciones es contar **casillas**: cada fila es una opción de una cosa y cada columna, una opción de la otra. → IDEA: Cada pareja posible es una casilla: filas por columnas.
- [Desde cero: contar parejas en una tabla · rejilla] **Tu turno.** Hay 4 jugos y 3 empanadas. Marca **todas** las combinaciones de un jugo con una empanada. → IDEA: $4 \cdot 3 = 12$ combinaciones.
- [Y multiplica · muestra] Empecemos por la idea: si haces una cosa **y además** otra, los casos se multiplican. → IDEA: Una cosa y además otra: se multiplica.
- [Y multiplica · dibujo] **Tu turno.** Hay 3 sopas. Mueve los jugos hasta que haya **15** almuerzos de sopa y jugo. → IDEA: $3 \cdot 5 = 15$.
- [O suma · muestra] Segunda idea: si escoges **una sola** cosa, los casos se suman. → IDEA: Dos decisiones se multiplican; una sola elección entre grupos se suma.
- [O suma · fichas] **Tu turno.** 6 libros y 3 revistas. Pon cuántas maneras hay de llevar un libro **y** una revista, y de llevar **una sola** cosa. → IDEA: $6 \cdot 3 = 18$ y $6 + 3 = 9$.
- [Lo que se cuenta dos veces · muestra] Tercera idea: lo que está en **los dos** grupos se cuenta una sola vez. → IDEA: Alguno = suma de los dos grupos − los que están en ambos.
- [Lo que se cuenta dos veces · fichas] **Tu turno.** 10 cantan, 7 bailan y 3 hacen las dos. Pon cuántos solo cantan y cuántos hacen alguna. → IDEA: $10 - 3 = 7$ y $10 + 7 - 3 = 14$.
- [Más difícil: al menos uno · muestra] Cuando piden «**al menos uno**», casi siempre es más fácil contar **todo** y quitar lo que **no** sirve. → IDEA: Al menos uno = todos los casos − los que no tienen ninguno.
- [Más difícil: al menos uno · fichas] **Tu turno.** Una placa lleva 2 letras de entre A, B, C, D y E, que se pueden repetir. Pon cuántas hay en total y cuántas tienen **al menos una A**. → IDEA: $5 \cdot 5 = 25$, sin A $4 \cdot 4 = 16$, y $25 - 16 = 9$.
- [Así lo pregunta el examen · muestra] Un restaurante ofrece 3 sopas, 5 platos fuertes y 2 postres. Un almuerzo lleva sopa, plato y postre. ¿Cuántos almuerzos distintos hay? → IDEA: Cuenta las decisiones: si son varias seguidas, multiplica todas.
- [Así lo pregunta el examen · hoja] **Tu turno.** Para ir al colegio, Ana puede ir a pie por 3 caminos o en bus por 2 rutas. Subraya de cuántas maneras puede ir. → IDEA: Una sola elección entre los dos grupos: $3 + 2 = 5$.
- [Ahora sí, un problema · fichas] Una clave lleva una vocal y luego dos dígitos que pueden repetirse. Pon las opciones de cada casilla y el total. → IDEA: $5 \cdot 10 \cdot 10 = 500$.
- [Ahora sí, un problema · cierre] Eso es todo lo que construiste. Con estas ideas ya puedes con los ejercicios. → IDEA: Varias decisiones se multiplican, una sola elección suma, y al menos uno es todo menos ninguno.

### Ejercicios de la lección en la app (no repetir sus datos ni ejemplos en el libro)

1. (arbol-ramas) Un menú se arma con **2** entradas, varios **platos** y **3** bebidas. ¿Cuántos platos debe haber para que existan **24** menús?
   - explicación: $2 \cdot n \cdot 3 = 24$: hacen falta 4 platos.
2. (se-multiplica) Hay 4 camisas, 3 gorras y 5 medias. Toca **todas** las situaciones en que los números se **multiplican**.
   - datos: ponerse una camisa y una gorra | regalar una gorra o unas medias, solo una cosa | una camisa, una gorra y unas medias | comprar una sola prenda de la tienda | ponerse una gorra hoy y unas medias mañana | En una de esas se escoge una sola cosa: ahí se suma. | Falta otra en la que se hacen las dos cosas. | Una cosa y además otra: se multiplica.
   - explicación: Cuando se hacen varias elecciones se multiplica; cuando se escoge una sola cosa entre todas, se suma.
3. (placa-casillas) Una clave lleva **una letra** de la A a la E y después **dos dígitos distintos**. Pon las opciones de cada casilla y cuántas claves hay.
   - datos: dígito 1 | dígito 2 | De la A a la E hay cinco letras. | Los dígitos van del 0 al 9. | El segundo no puede repetir el primero. | Se multiplican las opciones de las tres casillas. | El segundo dígito no puede repetir el primero. | Así el segundo dígito podría repetirse. | Las opciones se multiplican, no se suman. | Una casilla por decisión.
   - explicación: Cinco letras, diez dígitos y, sin repetir, nueve: $5 \cdot 10 \cdot 9 = 450$ claves.
4. (rutas-tramos) De A a C se va **pasando por B** (4 caminos y luego 2) o **directo** (3 caminos). ¿Cuántas maneras hay por cada lado y en total?
   - datos: por B | en total | Por B se hacen los dos tramos: se multiplica. | Directo hay tantas maneras como caminos. | Se va por un lado o por el otro: se suma. | Se va por un lado o por el otro, no por los dos. | Tramos seguidos se multiplican; lados distintos se suman.
   - explicación: Por B, $4 \cdot 2 = 8$; directo, 3; en total, $8 + 3 = 11$.
5. (interruptores) Un panel con luces de **prender o apagar** puede quedar de **32** maneras. ¿Cuántas luces tiene?
   - explicación: Cada luz duplica las maneras: $2^5 = 32$.
6. (rejilla-permitida) Se combinan 3 panes con 4 rellenos, pero el **integral** no va con **queso** ni con **huevo**. Toca **todas** las que se pueden.
   - datos: maíz | atún
   - explicación: Son $3 \cdot 4 = 12$ combinaciones menos las 2 prohibidas: 10.
7. (cruce-barras) En un grupo de **30**, **20** hablan inglés y **16** francés, y todos hablan **alguno**. ¿Cuántos hablan los **dos**?
   - datos: inglés | francés
   - explicación: $20 + 16 = 36$, y solo hay 30: sobran 6, que se contaron dos veces.
8. (sube-arbol) Sube al número que responde. Puedes fallar **una** vez.
   - datos: 3 sopas y 6 jugos: una sopa **y** un jugo | Se llevan las dos cosas: se multiplica. | 8 rutas en bus **o** 3 en tren: un solo viaje | Se toma uno o el otro: se suma. | Dos letras **distintas** de A, B, C, D, en orden | Son dos decisiones seguidas: se multiplica. | Las dos letras no pueden ser iguales.
   - explicación: $3 \cdot 6 = 18$; $8 + 3 = 11$; $4 \cdot 3 = 12$.
9. (completa-solucion) Completa la solución: arrastra cada ficha a su hueco.
   - datos: Un candado tiene 3 ruedas con los dígitos del 0 al 9. ¿Cuántas claves se pueden formar si la primera no puede ser 0 y se permite repetir? | La primera rueda tiene [[9]] opciones | La segunda y la tercera, [[10]] cada una | En total: $9 \cdot 10 \cdot 10 =$ [[900]]
   - explicación: Solo la primera pierde el 0: $9 \cdot 10 \cdot 10 = 900$.
10. (caza-error) Encuentra el paso equivocado y corrígelo.
   - datos: De 50 estudiantes, 30 practican natación y 25 atletismo; 12 hacen las dos. ¿Cuántos hacen alguna? | Natación o atletismo: se suman los grupos | $30 + 25 = 55$ | Hacen alguna 55 estudiantes
   - explicación: Los 12 se contaron dos veces: se quitan una vez y quedan 43.
11. (opcion-examen) Así sale en el examen.
   - datos: Una heladería ofrece 5 sabores, 3 tamaños y la opción de agregar o no salsa. ¿Cuántos helados distintos de un solo sabor se pueden pedir?
   - explicación: $5 \cdot 3 \cdot 2 = 30$: la salsa tiene dos opciones, llevarla o no.

## Lección 2: Permutaciones y combinaciones (icf-ma-azar-2)

### Explicación interactiva de la app (ruta)

Capítulos: Desde cero: ordenar en fila · ¿Importa el orden? · Con orden · Sin orden se divide · Más difícil: filas con condiciones · Así lo pregunta el examen · Ahora sí, un problema

- [Desde cero: ordenar en fila · muestra] Ordenar cosas en fila es tomar **decisiones seguidas**, y en cada puesto queda **una opción menos**. → IDEA: n cosas en fila: n · (n − 1) · … · 1, que se escribe n!.
- [Desde cero: ordenar en fila · fichas] **Tu turno.** Cinco fotos van en una fila de 5 marcos. Pon las opciones del **primer** marco y el **total** de órdenes. → IDEA: $5! = 5 \cdot 4 \cdot 3 \cdot 2 \cdot 1 = 120$.
- [¿Importa el orden? · muestra] Empecemos por la idea: cambia dos de lugar y mira si el resultado **es otro**. → IDEA: Cambia el orden: si sale otra cosa, importa.
- [¿Importa el orden? · hoja] **Tu turno.** Subraya los **dos** casos en que el orden **no** importa. → IDEA: Las cartas y los amigos son los mismos.
- [Con orden · muestra] Segunda idea: con orden, cada puesto **gasta** una opción. → IDEA: Con orden: n por (n − 1) por… tantas veces como puestos.
- [Con orden · fichas] **Tu turno.** 9 personas, capitán y portero. Pon las opciones de cada puesto y el total. → IDEA: $9 \cdot 8 = 72$.
- [Sin orden se divide · muestra] Tercera idea: sin orden, cada grupo se contó **varias veces**. → IDEA: Sin orden: cuenta con orden y divide entre los órdenes del grupo.
- [Sin orden se divide · fichas] **Tu turno.** De 6 personas se escogen 2 sin orden. Pon las parejas con orden y sin orden. → IDEA: $6 \cdot 5 = 30$ y $30 \div 2 = 15$.
- [Más difícil: filas con condiciones · muestra] Si alguien tiene un puesto **obligado**, se fija primero. Si dos deben ir **juntos**, se amarran como un bloque. → IDEA: Fija lo obligado, amarra lo que va junto y cuenta lo demás.
- [Más difícil: filas con condiciones · fichas] **Tu turno.** Cuatro libros van en un estante. Pon cuántos órdenes hay si el de arte va **al final**, y cuántos si en cambio dos libros deben ir **juntos**. → IDEA: $3! = 6$ y $3! \cdot 2 = 12$.
- [Así lo pregunta el examen · muestra] De 8 estudiantes se escogen 2 para representar al curso, con los mismos deberes. Camilo dice que hay 56 maneras. ¿Tiene razón? → IDEA: Decide si importa el orden antes de leer las razones de cada opción.
- [Así lo pregunta el examen · hoja] **Tu turno.** De 6 canciones, una emisora escoge 3 para un concurso, sin orden. Rita dice que hay 120 maneras. ¿Tiene razón? Subraya. → IDEA: Un grupo de 3 se ordena de $3! = 6$ maneras: $120 \div 6 = 20$.
- [Ahora sí, un problema · fichas] 4 médicas y 3 enfermeros; se escogen 2 médicas y 1 enfermero. Pon cada elección y el total. → IDEA: $6 \cdot 3 = 18$.
- [Ahora sí, un problema · cierre] Eso es todo lo que construiste. Con estas ideas ya puedes con los ejercicios. → IDEA: En fila, n factorial; con condiciones, fija y amarra; sin orden, divide entre los órdenes del grupo.

### Ejercicios de la lección en la app (no repetir sus datos ni ejemplos en el libro)

1. (fila-factorial) Cuatro cuadros distintos van en fila. Pon cuántas opciones quedan en cada puesto y el total.
   - datos: Para el primer puesto sirven los cuatro. | Ya se puso uno: quedan tres. | Ya se pusieron dos cuadros. | Solo queda uno por poner. | Se multiplican las opciones de los puestos. | Las opciones se multiplican, no se suman. | Cada puesto gasta uno: 4!.
   - explicación: Cada puesto gasta un cuadro: $4 \cdot 3 \cdot 2 \cdot 1 = 24$ filas.
2. (podio-puestos) Ocho ciclistas compiten por **oro, plata y bronce**. Completa las opciones y el total de podios.
   - datos: Para el oro sirve cualquiera de los ocho. | Quien ganó el oro ya no puede ganar la plata. | Ya hay dos medallas entregadas. | Se multiplican las opciones de las tres medallas. | Nadie gana dos medallas. | Aquí el orden importa: no se divide. | Las opciones se multiplican, no se suman. | Tres puestos: ahí se para.
   - explicación: Las medallas son distintas, así que no se divide: $8 \cdot 7 \cdot 6 = 336$ podios.
3. (cuantos-candidatos) En un consejo se puede elegir **personero y contralor** de **30** maneras. ¿Cuántos candidatos hay?
   - explicación: Seis candidatos: $6 \cdot 5 = 30$. Los cargos son distintos.
4. (orden-no-importa) Toca **todas** las situaciones en que el orden **no** importa.
   - datos: escoger 2 frutas para una ensalada | repartir primer y segundo premio | formar un equipo de 4 sin cargos | hacer una contraseña de 3 letras | escoger 5 preguntas para responder | En una de esas, cambiar el orden cambia el resultado. | Falta otra: si cambias el orden, queda lo mismo. | Si al cambiar el orden queda lo mismo, es combinación.
   - explicación: Frutas, equipo y preguntas quedan igual al cambiar el orden; los premios y la contraseña, no.
5. (divide-ordenes) De **8** voluntarias se eligen **3** para una brigada sin cargos. Completa la cuenta.
   - datos: con orden | órdenes | Con orden serían 8 · 7 · 6. | Tres personas se ordenan de 3! maneras. | Divide entre las veces que se repite cada brigada. | Tres personas se ordenan de 3 · 2 · 1 maneras, no de 3. | Dividiste entre 3; cada brigada se repite 6 veces. | Cada brigada se contó 6 veces.
   - explicación: Cada brigada se contó seis veces: $336 \div 6 = 56$ brigadas.
6. (comite-mixto) De **5** profesoras (arriba) y **4** profesores (abajo) se forma un jurado con **2** y **2**. Completa la cuenta.
   - datos: Escoger 2 de 5, sin orden. | Escoger 2 de 4, sin orden. | Se escogen unas y otros: se multiplica. | Sin orden: se divide entre 2. | Se hacen las dos elecciones: se multiplica. | Así se escogen 4 de los 9 sin cuidar cuántos hay de cada uno. | Dos elecciones juntas: se multiplican.
   - explicación: Se hacen las dos elecciones, así que se multiplica: $10 \cdot 6 = 60$ jurados.
7. (repetidas-divide) ¿De cuántas maneras se ordenan las letras de **CASACA**? Completa la cuenta.
   - datos: CASACA | seis letras | se divide entre | órdenes | Si las seis fueran distintas serían 6!. | La A está tres veces y la C dos: 3! por 2!. | Divide los órdenes entre los que se ven iguales. | También se repite la C. | Se multiplican 3! y 2!, no se suman letras. | Cada orden se contó 12 veces.
   - explicación: La A se repite tres veces y la C dos: $720 \div (6 \cdot 2) = 60$.
8. (sube-grupo) Sube al número de grupos. Puedes fallar **una** vez.
   - datos: De 8 libros, escoger **2** para leer | No es 8 por 2: cada uno va con cada otro. | De 6 sillas, escoger **4** para ocupar | No es 6 por 4: escoger 4 es dejar 2. | Sin orden: divide entre 2. | De 4 rojas y 3 azules: **2** rojas y **2** azules | Se hacen las dos elecciones: se multiplica.
   - explicación: Sin orden se divide entre 2: $28$ y $15$; en el último, $6 \cdot 3 = 18$.
9. (completa-solucion) Completa la solución: arrastra cada ficha a su hueco.
   - datos: Entre 10 canciones se escogen 3 para un concurso y se decide en qué orden suenan. ¿De cuántas maneras se puede hacer? | Para la primera hay [[10]] opciones | Para la segunda, [[9]], y para la tercera, [[8]] | Como el orden importa, son $10 \cdot 9 \cdot 8 =$ [[720]]
   - explicación: Importa el orden: no se divide. $10 \cdot 9 \cdot 8 = 720$.
10. (caza-error) Encuentra el paso equivocado y corrígelo.
   - datos: ¿Cuántas parejas distintas se forman con 7 personas para bailar, sin importar el orden? | Para la primera persona hay 7 opciones | Para la segunda, 6 | $7 \cdot 6 = 42$ | Hay 42 parejas
   - explicación: Ana con Beto y Beto con Ana son la misma pareja: se divide entre 2.
11. (opcion-examen) Así sale en el examen.
   - datos: En un torneo, cada uno de 6 equipos juega una vez contra cada uno de los demás. El número de partidos es:
   - explicación: Son parejas sin orden: $\tfrac{6 \cdot 5}{2} = 15$.

## Lección 3: Probabilidad simple (icf-ma-azar-3)

### Explicación interactiva de la app (ruta)

Capítulos: Desde cero: qué es la probabilidad · Favorables entre posibles · De 0 a 1 · Lo contrario y dos dados · Más difícil: casos igual de probables · Así lo pregunta el examen · Ahora sí, un problema

- [Desde cero: qué es la probabilidad · muestra] La **probabilidad** mide qué tan fácil es que algo pase cuando no sabes qué va a salir. Se calcula **contando**. → IDEA: Probabilidad = casos favorables ÷ casos posibles.
- [Desde cero: qué es la probabilidad · fichas] **Tu turno.** Se lanza un dado normal. Pon los casos posibles, los favorables a «sale un número mayor que 4» y la probabilidad. → IDEA: Sirven el 5 y el 6: $\tfrac26 = \tfrac13$.
- [Favorables entre posibles · muestra] Empecemos por la idea: la probabilidad es **qué parte** de los casos sirve. → IDEA: Favorables entre posibles; y se compara la parte, no la cantidad.
- [Favorables entre posibles · dibujo] **Tu turno.** Hay 12 bolas. Mueve las del color hasta que su probabilidad sea $\tfrac13$. → IDEA: $\tfrac{4}{12} = \tfrac13$.
- [De 0 a 1 · muestra] Segunda idea: va de **0** (imposible) a **1** (seguro). → IDEA: Nunca es negativa ni pasa de 1.
- [De 0 a 1 · fichas] **Tu turno.** Una tarjeta del 1 al 5. Pon la probabilidad de que sea mayor que 3 y de que sea mayor que 5. → IDEA: Sirven el 4 y el 5; mayor que 5 no hay.
- [Lo contrario y dos dados · muestra] Tercera idea: lo que pasa y lo que no **completan 1**; con dos dados se cuentan **parejas**. → IDEA: Contrario: 1 menos. Dos dados: 36 parejas ordenadas.
- [Lo contrario y dos dados · fichas] **Tu turno.** Pon en cuántas parejas la suma es 4 y la probabilidad de que **no** sea 4. → IDEA: Tres parejas; las otras 33 no.
- [Más difícil: casos igual de probables · muestra] Para dividir favorables entre posibles, los casos tienen que ser **igual de probables**. Si no, la cuenta engaña. → IDEA: Los casos deben ser igual de probables: separa la primera de la segunda.
- [Más difícil: casos igual de probables · fichas] **Tu turno.** Se lanzan tres monedas. Pon cuántos casos hay en total y la probabilidad de que salgan **exactamente dos caras**. → IDEA: $2 \cdot 2 \cdot 2 = 8$ casos, y 3 tienen dos caras.
- [Así lo pregunta el examen · muestra] Una ruleta tiene 8 casillas iguales: 3 azules, 4 rojas y 1 verde. ¿Cuál afirmación es **correcta**? → IDEA: Divide siempre entre el total de casos igual de probables.
- [Así lo pregunta el examen · hoja] **Tu turno.** Una caja tiene 5 lápices negros, 3 rojos y 2 azules. Se saca uno sin mirar. Subraya la afirmación **correcta**. → IDEA: Hay 10 lápices y 5 son negros: $\tfrac{5}{10} = \tfrac12$.
- [Ahora sí, un problema · fichas] Urna A: 3 rojas de 6. Urna B: 4 rojas de 10. Pon la probabilidad de roja en cada una. → IDEA: B tiene más rojas, pero A es más probable.
- [Ahora sí, un problema · cierre] Eso es todo lo que construiste. Con estas ideas ya puedes con los ejercicios. → IDEA: Favorables entre posibles, con casos igual de probables; y el azar no tiene memoria.

### Ejercicios de la lección en la app (no repetir sus datos ni ejemplos en el libro)

1. (punto-escala) En una bolsa hay **15** bolas y **6** son naranjas. Pon en la escala la probabilidad de sacar **naranja**.
   - explicación: $\tfrac{6}{15} = 0.4$: un poco menos de la mitad de la escala.
2. (iguala-urnas) La urna A tiene **3** naranjas de **9** bolas. La B tiene **5** naranjas: échale verdes hasta que sacar naranja sea **igual de probable** en las dos.
   - explicación: En A es $\tfrac13$: en B las 5 deben ser un tercio de 15, así que van 10 verdes.
3. (cero-a-uno) Se saca al azar una tarjeta numerada del **1 al 10**. Pon la probabilidad de cada cosa.
   - datos: mayor que 10 | menor que 11 | múltiplo de 3 | 3/10 | ¿Hay alguna tarjeta que sirva? | ¿Hay alguna que no sirva? | ¿Cuántas de las diez sirven? | Cuenta las que sirven y compáralas con las diez. | Esas son las que sirven: falta dividir entre 10. | Esas son las que sirven: falta dividir. | Son 3 tarjetas, pero de 10. | 0 es imposible y 1, seguro.
   - explicación: 0, 1, $\tfrac{5}{10}$ y $\tfrac{3}{10}$ (el 3, el 6 y el 9).
4. (cuantas-parejas) Se lanzan dos dados. Pon la probabilidad de cada cosa.
   - datos: la suma es 5 | la suma es 10 | los dos son impares | la suma es 12 | 4/36 | 3/36 | 9/36 | 1/36 | Cuenta las parejas ordenadas que suman 5. | Cuenta las parejas ordenadas que suman 10. | Tres opciones en cada dado. | ¿Cuántas parejas dan doce?
   - explicación: Suma 5: 4 parejas; suma 10: 3; dos impares: $3 \cdot 3 = 9$; suma 12: 1.
5. (lo-que-falta) Pon en cada renglón la probabilidad que **completa** el total.
   - datos: llueve 2/5: no llueve | acierta el 85 %: falla | todas 1/6: alguna no | ninguna 2/9: al menos una | 15 % | Las dos juntas deben dar 5/5. | Las dos juntas deben dar 100 %. | Si no son todas, hay alguna que no. | Al menos una es todo lo que no es «ninguna». | Una probabilidad no pasa de 1. | El total es 100 %. | Esa es la de ninguna.
   - explicación: Se resta de 1 o de 100 %: $\tfrac35$, 15 %, $\tfrac56$ y $\tfrac79$.
6. (misma-proporcion) En **20** lanzamientos, una chinche cayó con la punta arriba **14** veces. Con la misma proporción, ¿cuántas veces caería así en **30**?
   - explicación: $\tfrac{14}{20} = 0.7$, y $0.7 \cdot 30 = 21$ veces.
7. (sube-favorables) Sube al número que responde. Puedes fallar **una** vez.
   - datos: De las 36 parejas de dos dados, ¿en cuántas los dos números son **iguales**? | Hay una pareja igual por cada número. | En una urna de **30** bolas, la probabilidad de azul es $\tfrac25$. ¿Cuántas **azules** hay? | Son 2 de cada 5. | Esas son las que no son azules. | Hay **8** rojas y la probabilidad de roja es $\tfrac14$. ¿Cuántas bolas hay **en total**? | Dividiste: el total es mayor que las rojas. | Esas son las que no son rojas.
   - explicación: 6 parejas iguales; $\tfrac25 \cdot 30 = 12$; $8 \cdot 4 = 32$.
8. (completa-solucion) Completa la solución: arrastra cada ficha a su hueco.
   - datos: En una caja hay 5 chocolates de leche, 3 blancos y 4 amargos. Se saca uno al azar. ¿Cuál es la probabilidad de que no sea amargo? | En total hay [[12]] chocolates | No amargos hay $5 + 3 =$ [[8]] | La probabilidad es $\tfrac{8}{12}$, que simplificada es [[2/3]]
   - explicación: Favorables entre posibles: $\tfrac{8}{12} = \tfrac23$. También es 1 menos $\tfrac{4}{12}$.
9. (caza-error) Encuentra el paso equivocado y corrígelo.
   - datos: La urna A tiene 4 rojas de 10 bolas y la B, 6 rojas de 20. ¿De cuál conviene sacar para obtener roja? | En A la probabilidad es $\tfrac{4}{10}$ | En B es $\tfrac{6}{20} = \tfrac{3}{10}$ | Conviene B, porque tiene más rojas
   - explicación: Más rojas no es más probable: se compara la parte del total. Gana A.
10. (opcion-examen) Así sale en el examen.
   - datos: Al lanzar una moneda equilibrada 5 veces salió cara en todas. La probabilidad de que en el sexto lanzamiento salga cara es: | Mayor que $\tfrac12$, porque viene en racha | Menor que $\tfrac12$, porque ya toca sello | $\tfrac12$, porque los anteriores no cambian la moneda | $\tfrac{1}{64}$, por ser el sexto
   - explicación: La moneda no tiene memoria: en cada lanzamiento hay dos casos igual de fáciles.

## Lección 4: Tablas y eventos dependientes (icf-ma-azar-4)

### Explicación interactiva de la app (ruta)

Capítulos: Desde cero: una tabla con totales · ¿Sobre quiénes? · Con o sin devolver · Al menos uno · Más difícil: completar la tabla · Así lo pregunta el examen · Ahora sí, un problema

- [Desde cero: una tabla con totales · muestra] Las preguntas de este tema casi siempre traen una **tabla de doble entrada con totales**. Antes de calcular, hay que saber leerla. → IDEA: Adentro, los cruces; en los bordes, los totales; en la esquina, todos.
- [Desde cero: una tabla con totales · rejilla] **Tu turno.** Toca la casilla que dice cuántos estudiantes de la **tarde** **no** usan bus. → IDEA: Fila «no usa», columna «tarde»: son 22.
- [¿Sobre quiénes? · muestra] Empecemos por la idea: la pregunta dice **entre quiénes** se escoge. → IDEA: Primero di entre quiénes se escoge: ese es el total.
- [¿Sobre quiénes? · fichas] **Tu turno.** De 30 trabajan 12 de noche; de esos, 3 en moto. Pon la de moto **entre los de la noche** y la de noche **entre todos**. → IDEA: $\tfrac{3}{12} = \tfrac14$ y $\tfrac{12}{30} = \tfrac25$.
- [Con o sin devolver · muestra] Segunda idea: si no se devuelve, la **segunda vez** cambia. → IDEA: Sin devolver hay una menos en el total, y quizá una menos que sirve.
- [Con o sin devolver · fichas] **Tu turno.** 4 rojas y 4 blancas. Sale una roja y **no** se devuelve. Pon la probabilidad de otra roja y de blanca. → IDEA: Quedan 3 rojas y 4 blancas de 7.
- [Al menos uno · muestra] Tercera idea: «al menos uno» es **todo menos ninguno**. → IDEA: Alguno = 1 − ninguno.
- [Al menos uno · fichas] **Tu turno.** Dos focos fallan con 1/3 cada uno, sin afectarse. Pon la de que fallen ambos y la de que alguno sirva. → IDEA: $\tfrac13 \cdot \tfrac13 = \tfrac19$ y $1 - \tfrac19$.
- [Más difícil: completar la tabla · muestra] A veces la tabla llega **incompleta**. Con los totales se llenan los huecos restando, y después se calcula. → IDEA: Llena los huecos restando de los totales y revisa que todo cuadre.
- [Más difícil: completar la tabla · fichas] **Tu turno.** De 50 clientes, 30 pagan con tarjeta. Compraron ropa 25, y 18 de ellos con tarjeta. Pon los de ropa en efectivo y la de tarjeta **entre** los de ropa. → IDEA: $25 - 18 = 7$ y $\tfrac{18}{25}$.
- [Así lo pregunta el examen · muestra] Se encuestó a 80 personas: 30 viven en el campo, y de ellas 12 tienen moto. Si se escoge al azar una persona **del campo**, ¿qué probabilidad hay de que tenga moto? → IDEA: Busca la frase que dice entre quiénes se escoge: ese es el total.
- [Así lo pregunta el examen · hoja] **Tu turno.** En una caja hay 4 jugos de mora y 2 de lulo. Se sacan dos **sin devolver**. Subraya la probabilidad de que los dos sean de mora. → IDEA: Quedan 5 jugos y 3 de mora: $\tfrac46 \cdot \tfrac35 = \tfrac25$.
- [Ahora sí, un problema · fichas] 2 verdes y 4 azules; se sacan dos **sin devolver**. Pon la de azul primero y la de dos azules. → IDEA: $\tfrac46 \cdot \tfrac35 = \tfrac25$.
- [Ahora sí, un problema · cierre] Eso es todo lo que construiste. Con estas ideas ya puedes con los ejercicios. → IDEA: Lee entre quiénes se escoge, llena la tabla con los totales y, sin devolver, cambia el total.

### Ejercicios de la lección en la app (no repetir sus datos ni ejemplos en el libro)

1. (grupo-gafas) En un grupo hay **20** mujeres y **10** hombres. Usan gafas **8** mujeres y **4** hombres. Se escoge a una persona al azar (la raya son las gafas). Pon la probabilidad de cada cosa.
   - datos: usa gafas | hombre sin gafas | Mujeres sobre todas las personas. | Junta a los que usan gafas, de los dos grupos. | Quita de los hombres los que usan gafas; abajo van todas las personas. | Eso es mujeres sobre hombres: pasa de 1. | Esas son solo las mujeres con gafas. | Eso es sobre los 10 hombres, y se escoge entre todos. | Siempre sobre las 30 personas.
   - explicación: $\tfrac{20}{30}$, $\tfrac{12}{30}$ y $\tfrac{6}{30}$, simplificadas.
2. (arbol-bolsa) Una bolsa tiene **5** naranjas y **2** verdes. Se sacan dos **sin devolver**. Pon la probabilidad de cada segunda rama.
   - datos: Salió naranja: ¿cuántas naranjas quedan, de cuántas bolas? | Salió naranja: ¿cuántas verdes quedan, de cuántas bolas? | Salió verde: ¿cuántas naranjas quedan, de cuántas bolas? | Salió verde: ¿cuántas verdes quedan, de cuántas bolas? | Esa es la primera rama: ahora hay una bola menos. | También hay una bola menos en total. | En total hay una bola menos. | La verde que salió ya no está. | Una bola menos, y del color que salió.
   - explicación: Tras naranja quedan 4 y 2 de 6; tras verde, 5 y 1 de 6.
3. (devuelve-o-no) Una bolsa tiene **2** rojas y **3** blancas. Se sacan dos, una y luego otra. Pon la probabilidad de cada cosa.
   - datos: 2.ª roja tras roja, devolviendo | 2.ª roja tras roja, sin devolver | dos rojas, devolviendo | dos rojas, sin devolver | 4/25 | 1/10 | Si se devuelve, la bolsa queda igual que al comienzo. | Hay una roja menos y una bola menos. | Multiplica dos veces la misma probabilidad. | Multiplica la primera por la segunda, que ya cambió, y simplifica. | Quitaste la roja, pero no bajaste el total. | Se multiplican, no se suman.
   - explicación: $\tfrac25$; $\tfrac14$; $\tfrac25 \cdot \tfrac25 = \tfrac{4}{25}$; $\tfrac25 \cdot \tfrac14 = \tfrac{1}{10}$.
4. (no-se-afectan) ¿En cuáles lo primero **no cambia** la probabilidad de lo segundo? Toca todas.
   - datos: lanzar una moneda tres veces | sortear dos premios sin repetir boleta | Para el segundo premio hay una boleta menos. | girar dos ruletas distintas | sacar dos medias del cajón, una tras otra | Al sacar la segunda, el cajón ya tiene una media menos. | sacar una carta, devolverla y barajar | Falta otra: mira si lo segundo tiene los mismos casos. | En esas se multiplica sin cambiar nada.
   - explicación: La moneda, las ruletas y la carta devuelta no cambian; las boletas y las medias, sí.
5. (fallan-todos) Un arquero ataja con probabilidad $\tfrac13$ y otro con $\tfrac15$, cada uno por su lado. Completa.
   - datos: falla el 1.º | falla el 2.º | fallan ambos | ataja alguno | 8/15 | 7/15 | Lo que le falta a 1/3 para 1. | Lo que le falta a 1/5 para 1. | Multiplica las dos probabilidades de fallar. | Todo lo que no es «fallan ambos». | Se multiplican; sumadas pasan de 1. | Esa es la de que atajen los dos.
   - explicación: $\tfrac23 \cdot \tfrac45 = \tfrac{8}{15}$ y $1 - \tfrac{8}{15} = \tfrac{7}{15}$.
6. (falla-cuadrado) Dos sensores independientes fallan con la **misma** probabilidad. La de que **al menos uno funcione** es **0.64**. Mueve la probabilidad de fallar.
   - explicación: Que fallen los dos es $1 - 0.64 = 0.36 = 0.6^2$: cada uno falla con 0.6.
7. (sube-por-ciento) Sube al porcentaje que responde. Puedes fallar **una** vez.
   - datos: Un bus llega tarde con **20 %** y llueve con **50 %**, sin afectarse. ¿Con qué porcentaje pasan **los dos**? | Se multiplican, no se suman. | Dos alarmas fallan con **10 %** y **20 %**, cada una por su lado. ¿Con qué porcentaje suena **al menos una**? | Así fallan las dos. | Los fallos se multiplican. | Así suenan las dos. | Hay **4** dulces de menta y **2** de coco. Se sacan dos **sin devolver**. ¿Con qué porcentaje los dos son de **menta**? | Así se devolvería el primero.
   - explicación: 10 %, 98 % y $\tfrac46 \cdot \tfrac35 = \tfrac25$: 40 %.
8. (completa-solucion) Completa la solución: arrastra cada ficha a su hueco.
   - datos: En un curso hay 18 mujeres y 12 hombres. Estudian música 9 mujeres y 3 hombres. Se elige una persona entre quienes estudian música. ¿Cuál es la probabilidad de que sea mujer? | Estudian música $9 + 3 =$ [[12]] | De ellas, mujeres son [[9]] | La probabilidad es $\tfrac{9}{12}$, es decir, [[3/4]]
   - explicación: El total no son los 30: solo los 12 de música. $\tfrac{9}{12} = \tfrac34$.
9. (caza-error) Encuentra el paso equivocado y corrígelo.
   - datos: Una bolsa tiene 3 blancas y 2 negras. Se sacan dos sin devolver. ¿Cuál es la probabilidad de que las dos sean negras? | La primera negra: $\tfrac25$ | La segunda negra: $\tfrac15$ | Las dos: $\tfrac25 \cdot \tfrac15 = \tfrac{2}{25}$
   - explicación: Queda una negra de 4 bolas: $\tfrac25 \cdot \tfrac14 = \tfrac{1}{10}$.
10. (opcion-examen) Así sale en el examen.
   - datos: Una prueba médica acierta en 9 de cada 10 personas. En un pueblo se aplica a 100 sanas y 10 enfermas. ¿Cuántas personas sanas recibirán, aproximadamente, un resultado equivocado?
   - explicación: Falla en 1 de cada 10: entre 100 sanas, cerca de 10. Entre las enfermas falla cerca de 1.

## Evaluación del mundo en la app

1. [icf-ma-azar-1] 
2. [icf-ma-azar-1] 
3. [icf-ma-azar-1] De 40 personas, 22 leen y 25 cantan; 10 hacen las dos. ¿Cuántas no hacen ninguna? — 7 / 3 / 13 / 10
4. [icf-ma-azar-2] 
5. [icf-ma-azar-2] 
6. [icf-ma-azar-2] De 5 personas se eligen presidente y tesorero. Las maneras son: — 10 / 25 / 20 / 9
7. [icf-ma-azar-3] 
8. [icf-ma-azar-3] 
9. [icf-ma-azar-3] La probabilidad de que un vuelo salga a tiempo es 0.82. La de que no salga a tiempo es: — 0.18 / 0.82 / 1.82 / 0.28
10. [icf-ma-azar-4] 
11. [icf-ma-azar-4] 
12. [icf-ma-azar-4] De 60 empleados, 24 trabajan de noche; de esos, 6 viven lejos. Si se elige uno de los que trabajan de noche, la probabilidad de que viva lejos es: — $\tfrac{1}{10}$ / $\tfrac{2}{5}$ / $\tfrac{6}{60}$ / $\tfrac{1}{4}$
