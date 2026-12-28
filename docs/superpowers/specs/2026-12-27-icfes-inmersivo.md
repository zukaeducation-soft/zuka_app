# Preicfes inmersivo: laboratorios y escenas en 3D dentro de la explicación

Pedido del 2026-12-27: «quiero que las clases del Icfes sean muy inmersivas e interactivas, con gráficas tanto en 2D como en 3D […]
animaciones y todo lo que consideres necesario para explicar bien un concepto dado y que el estudiante realmente aprenda». Llegó con
dos páginas de referencia (una sobre la parábola y otra sobre los choques entre moléculas). De ellas se toma la forma de enseñar, no
el aspecto, el código ni los textos: una escena grande, un mando que cambia algo real, la gráfica enlazada y una pregunta antes.

## Qué cambia

1. **Laboratorios inmersivos** (paso `inmersa`, `js/explora-inmersa.js`): escena 3D + gráfica 2D + mandos, las tres cosas unidas al
   mismo valor. Se mueve cualquiera y responden las otras. Primero se predice, luego se busca una meta y al final se explica por qué
   la predicción era o no cierta. Una predicción equivocada no impide seguir.
2. **Las 589 maquetas 3D vuelven** (paso `maqueta`, `js/explora-maqueta.js`): estaban hechas para la clase con tutor, que se retiró por
   parecer un chat. Ahora son pasos normales de Explora, sin conversación, justo después de la explicación con la que hacen pareja.
   No se escriben en `EXPLORA`: `xpMaquetas(id)` las mete al abrir la lección, solo si el equipo puede con 3D.
3. **Mejor acabado de TRES** (`js/tres.js`): luz de estudio con reflejos, vidrio, metal pulido.

Sigue la regla: **3D donde el espacio es la idea o donde se ve lo que no se ve a simple vista**; lo que es un dibujo va en plano
(`TRES.vistaDe`), y la relación entre dos cantidades va en la gráfica 2D.

## Los laboratorios (16 pasos, 14 mundos)

| Mundo | Lección | Qué se busca | Idea que se rompe |
|---|---|---|---|
| `gas` (tres modos) | `icf-cn-gases-1` | 3 atm; 18 L; media presión | menos espacio no son «menos choques» |
| `hielo` | `icf-cn-materia-1` | la mitad hecha vapor | hirviendo el termómetro no sube |
| `choque` | `icf-cn-reacciones-1` | que un oxígeno cambie de molécula | no todo choque reacciona |
| `limite` | `icf-cn-reacciones-2` | 8 de agua sin sobras | limita la receta, no el que tiene menos |
| `pista` | `icf-cn-energia-1` | la menor altura que pasa la loma | la bajada no crea energía |
| `ola` | `icf-cn-ondas-1` | λ = 6 m y T = 2 s | la ola no se lleva el corcho |
| `ohm` | `icf-cn-electrico-1` | doble voltaje y doble resistencia | la corriente queda igual |
| `tubo` | `icf-cn-movimiento-3` | que lleguen juntas | no cae primero lo pesado |
| `viaje` | `icf-cn-movimiento-1` | dibujar un viaje | horizontal es quieto; la gráfica no es la carretera |
| `tiro` | `icf-ma-curvas-1` | encestar con el vértice | qué son h y k |
| `arriba` | `icf-ma-curvas-1` | subir 20 m | la gráfica no es el camino |
| `caja` | `icf-ma-medida-3` | la caja que más guarda | ni la más alta ni la más ancha |
| `clavos` | `icf-ma-dispersion-1` | desviación 1 | cuatro veces más varianza es el doble de desviación |
| `relieve` | `icf-sc-geografia-1` | el valle del Magdalena | un valle entre montañas es caliente |

Datos: agua con calores 2.1, 334, 4.18 y 2 260 J/g; g = 10 m/s²; relieve con `brand/mapas/colombia-altura.webp` (alturas reales, alto
exagerado unas 45 veces) y temperatura 28 − 6 °C por km. La barrera de `choque` va de 0 a 10: es un dibujo, no una medida. En `tubo`
el freno del aire es proporcional a la rapidez (modelo sencillo) y se ve a menos de la mitad de la rapidez.

## Ciencias completa: las 44 lecciones tienen laboratorio

Pedido del mismo día: «aplica esta estructura inmersiva para todas las clases, comienza con las de ciencias». Se suman 35 laboratorios
(`js/explora-inmersa-cn2.js` a `-cn5.js`). `-cn2.js` va primero: ahí está `INM.util` (`va` valor que se acerca suave, `vaso` con nivel,
`gente`, `planta`, `mezcla` de colores), que usan los otros tres. La prueba exige laboratorio en toda lección de Ciencias.

| Mundo | Lección | Qué se pide | Qué queda |
|---|---|---|---|
| `materas` | `icf-cn-indaga-1` | A recibe 100 mL de agua, 6 h de luz y nada de abono. Ajusta B para probar solo el abono. | Prueba justa: el control y la prueba son iguales en todo, menos en lo que se quiere averiguar. |
| `repetir` | `icf-cn-indaga-2` | Cronometra la bola más veces hasta que el promedio ya casi no se mueva: que no cambie en más de 0.03 s. | Repetir no borra los errores: los reparte a los dos lados y el promedio se asienta. |
| `regla` | `icf-cn-medir-1` | Corre el lápiz hasta que la punta marque 12 cm y mira qué pasa con su largo. | $12 - 4.5 = 7.5$: la marca de la punta sube, el largo no cambia. |
| `pesar` | `icf-cn-medir-2` | La roca es de 10 kg. Llévala a otro lugar o cambia su masa hasta que pese 37 N. | Cada recta es un lugar: la inclinación es su gravedad. La masa no cambió. |
| `tanques` | `icf-cn-medir-3` | A ya tiene 12 L y sube 2 L por minuto. B empieza vacío: abre su llave hasta que alcance a A justo a los 4 minutos. | Donde se cruzan las líneas hay la misma agua: $12 + 2 \\cdot 4 = 5 \\cdot 4 = 20$ litros. |
| `linterna` | `icf-cn-medir-4` | A 2 m la luz cubre 4 baldosas. Aleja la linterna hasta que cubra 9 veces más. | El triple de distancia, $3^2 = 9$ veces el área: de 4 a 36. La curva sube cada vez más rápido. |
| `bolsas` | `icf-cn-particulas-1` | Pon moléculas de agua y de CO₂ hasta reunir 10 átomos de hidrógeno y 11 de oxígeno. | El hidrógeno solo viene en el agua: 5 moléculas. Dan 5 oxígenos y los otros 6 vienen de 3 de CO₂. |
| `filtro` | `icf-cn-particulas-2` | El agua trae arena, barro y sal disuelta. Cierra los poros hasta que no se cuele nada de arena ni de barro. | Filtrar separa por tamaño. Para sacar lo disuelto hay que evaporar el agua. |
| `empate` | `icf-cn-particulas-3` | Los bloques son iguales. Cambia sus temperaturas para que terminen a 50 °C y el calor pase de B hacia A. | Las dos curvas se acercan rápido al principio y lento al final. Cuando se juntan, ya no pasa calor. |
| `microscopio` | `icf-cn-organelos-1` | Acércate paso a paso hasta que el virus, de 100 nm, ocupe al menos la cuarta parte del campo. | Célula, bacteria y virus no son «igual de chiquitos»: entre la célula de cebolla y el virus hay unas 500 veces. |
| `mitocondria` | `icf-cn-organelos-2` | En reposo se gastan 0.2 L de oxígeno por minuto. Sube la rapidez hasta que el gasto sea 10 veces mayor. | De caminar a correr la línea se empina: el músculo pide ATP y la mitocondria responde. |
| `burbujas` | `icf-cn-organelos-3` | Consigue 36 burbujas por minuto o más. Prueba primero solo con la luz. | La parte inclinada la manda la luz; la parte plana, el CO₂. Para subir hay que dar lo que falta. |
| `enzima` | `icf-cn-organelos-4` | Busca la temperatura y el pH en que esta enzima de la saliva trabaja al 90 % o más. | Cerca de 37 °C y pH 7, como en la boca. En el ácido del estómago esta enzima deja de cortar. |
| `cubocelula` | `icf-cn-celula-1` | El alimento entra por la membrana y avanza 1.5 µm. Busca la célula más grande en la que llega a todo el interior. | Al crecer, el interior le gana a la membrana. Por eso las células son pequeñas y se dividen. |
| `rinon` | `icf-cn-celula-2` | Hoy sudaste 1.5 L. Toma agua hasta que la orina tenga 20 g de urea por litro o menos. | La urea es la misma, 25 g. Lo que el riñón ajusta es el agua, y así la sangre se mantiene estable. |
| `helice` | `icf-cn-celula-3` | Mueve la adenina hasta que la guanina sea el 20 % de las bases, casi como en el ADN humano. | A con T y G con C: basta con saber una para conocer las cuatro. $30 + 30 + 20 + 20 = 100$. |
| `guisantes` | `icf-cn-herencia-1` | El cuadro de Aa × Aa dice 25 % de verdes. Cuenta más guisantes hasta que el porcentaje ya no se aleje más de 3 puntos. | El cuadro da la probabilidad de cada hijo. Con muchos, el porcentaje se acerca a ella. |
| `baraja` | `icf-cn-herencia-2` | Cada par se acomoda al azar. Pon los pares que hacen falta para tener 64 gametos distintos. | Cada par duplica las combinaciones: $2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 64$. Por eso los hermanos no son iguales. |
| `pinzones` | `icf-cn-herencia-3` | Una sequía deja semillas grandes. Cambia las semillas y deja pasar generaciones hasta que el pico medio sea de 11 mm o más. | La curva entera se corrió: cambió la población, no cada pinzón. |
| `cuerdas` | `icf-cn-movimiento-2` | Una cuerda hala con 3 N y otra con 4 N. Abre el ángulo hasta que entre las dos hagan 5 N. | Entre 7 N y 1 N cabe todo: la fuerza total depende del ángulo, no solo de los números. |
| `destila` | `icf-cn-materia-2` | Hay 40 mL de alcohol y 60 mL de agua revueltos. Ajusta la columna para que al vaso llegue solo el alcohol. | Los separa una diferencia: su punto de ebullición. En la vida real siempre se cuela un poco de agua. |
| `cristales` | `icf-cn-materia-3` | En 100 g de agua a 60 °C hay 110 g de nitrato de potasio disueltos. Enfría hasta que aparezcan 78 g de cristales. | A 20 °C solo caben 32 g: $110 - 32 = 78$. La distancia entre el punto y la curva son los cristales. |
| `cascada` | `icf-cn-ecosistemas-1` | Sin pumas el pasto casi desapareció. Devuelve pumas hasta que el pasto cubra al menos el 70 % del suelo. | Mover un eslabón mueve toda la cadena, también a los que no se comen entre sí. |
| `balance` | `icf-cn-ecosistemas-2` | Cada año se emiten 40 gigatoneladas de CO₂ y salen 20. Mueve los mandos hasta que la cantidad en el aire deje de subir o bajar. | Para que no suba no basta con emitir menos que antes: lo que entra debe igualar a lo que sale. |
| `isla` | `icf-cn-ecosistemas-3` | Cada conejo come 0.2 kg al día. Haz que la población baje hasta quedarse en unos 300. | Desde abajo o desde arriba, la curva termina en el mismo número: el que la comida sostiene. |
| `calienta3` | `icf-cn-energia-2` | Hay 100 g de cada uno, a 20 °C. Dales la misma energía hasta que el aceite llegue a 40 °C. | Recta más acostada, más energía por grado. Por eso el mar tarda en calentarse y en enfriarse. |
| `niveles` | `icf-cn-atomo-1` | Cambia los niveles hasta que el hidrógeno suelte una luz azul verdosa, de 486 nm. | Cada salto da un solo color. Por eso la luz de cada elemento es como su huella. |
| `redsal` | `icf-cn-atomo-2` | Un golpe corre la capa de arriba. Muévela hasta que queden frente a frente cargas iguales. | La misma red que la hace dura la hace frágil: basta correr un ion para que la atracción sea repulsión. |
| `titula` | `icf-cn-reacciones-3` | Hay 50 mL de ácido con jugo de repollo. Agrega base, igual de concentrada, hasta dejarlo neutro, con pH 7. | Casi plana, un salto cerca de 7 y casi plana otra vez. Por eso, al final, se agrega gota a gota. |
| `pecera` | `icf-cn-ondas-2` | El rayo sale del agua al aire. Inclínalo grado a grado y busca el primer ángulo en que ya no sale luz del agua. | La curva llega a 90° y se acaba: ese es el ángulo límite. Así viaja la luz por la fibra óptica. |
| `jarras` | `icf-cn-gases-2` | Una jarra tiene agua de panela de 60 g/L y otra, de 10 g/L. Mézclalas para tener 5 L de 30 g/L. | Gramos con gramos y litros con litros: $120 + 30 = 150$ g en 5 L. La mezcla siempre queda entre las dos. |
| `electroiman` | `icf-cn-electrico-2` | El cable se calienta con más de 3 A. Sin pasar de ahí, levanta 12 clips o más. | Más vueltas, recta más inclinada: se consigue el mismo imán con menos corriente. Y se apaga con un botón. |
| `pueblo` | `icf-cn-cts-1` | El hospital tiene 10 camas. Vacuna a los que hagan falta para que nunca haya más de 10 enfermos el mismo día. | La curva no solo baja: se aplana. Con menos caminos, el virus se demora y encuentra a menos personas. |
| `invernadero` | `icf-cn-cts-2` | Antes de las fábricas había 280 ppm de CO₂ y 14 °C de media. Sube el CO₂ hasta que el planeta quede 3 °C más caliente. | Cada vez que el CO₂ se duplica, el planeta gana unos 3 °C. El efecto es necesario; el exceso calienta. |
| `placebo` | `icf-cn-cts-3` | Un anuncio dice: «mejoran 60 de cada 100». Mueve el grupo control hasta que ese remedio no sirva de nada. | El mismo 60 puede ser un gran remedio o ninguno: lo decide el grupo control. |

## Ciencias completa: las 44 lecciones tienen laboratorio

Pedido del mismo día: «aplica esta estructura inmersiva para todas las clases, comienza con las de ciencias». Se suman 35 laboratorios
(`js/explora-inmersa-cn2.js` a `-cn5.js`). `-cn2.js` va primero: ahí está `INM.util` (`va` valor que se acerca suave, `vaso` con nivel,
`gente`, `planta`, `mezcla` de colores), que usan los otros tres. La prueba exige laboratorio en toda lección de Ciencias.

| Mundo | Lección | Qué se pide | Qué queda |
|---|---|---|---|
| `materas` | `icf-cn-indaga-1` | A recibe 100 mL de agua, 6 h de luz y nada de abono. Ajusta B para probar solo el abono. | Prueba justa: el control y la prueba son iguales en todo, menos en lo que se quiere averiguar. |
| `repetir` | `icf-cn-indaga-2` | Cronometra la bola más veces hasta que el promedio se asiente: que, aunque midas más, no se aleje más de 0.03 s. | Repetir no borra los errores: los reparte a los dos lados y el promedio se asienta. |
| `regla` | `icf-cn-medir-1` | Corre el lápiz hasta que la punta marque 12 cm y mira qué pasa con su largo. | $12 - 4.5 = 7.5$: la marca de la punta sube, el largo no cambia. |
| `pesar` | `icf-cn-medir-2` | La roca es de 10 kg. Llévala a otro lugar o cambia su masa hasta que pese 37 N. | Cada recta es un lugar: la inclinación es su gravedad. La masa no cambió. |
| `tanques` | `icf-cn-medir-3` | A ya tiene 12 L y sube 2 L por minuto. B empieza vacío: abre su llave hasta que alcance a A justo a los 4 minutos. | Donde se cruzan las líneas hay la misma agua: $12 + 2 \\cdot 4 = 5 \\cdot 4 = 20$ litros. |
| `linterna` | `icf-cn-medir-4` | A 2 m la luz cubre 4 baldosas. Aleja la linterna hasta que cubra 9 veces más. | El triple de distancia, $3^2 = 9$ veces el área: de 4 a 36. La curva sube cada vez más rápido. |
| `bolsas` | `icf-cn-particulas-1` | Pon moléculas de agua y de CO₂ hasta reunir 10 átomos de hidrógeno y 11 de oxígeno. | El hidrógeno solo viene en el agua: 5 moléculas. Dan 5 oxígenos y los otros 6 vienen de 3 de CO₂. |
| `filtro` | `icf-cn-particulas-2` | El agua trae arena, barro y sal disuelta. Cierra los poros hasta que no se cuele nada de arena ni de barro. | Filtrar separa por tamaño. Para sacar lo disuelto hay que evaporar el agua. |
| `empate` | `icf-cn-particulas-3` | Los bloques son iguales. Cambia sus temperaturas para que terminen a 50 °C y el calor pase de B hacia A. | Las dos curvas se acercan rápido al principio y lento al final. Cuando se juntan, ya no pasa calor. |
| `microscopio` | `icf-cn-organelos-1` | Acércate paso a paso hasta que el virus, de 0.1 µm, ocupe al menos la cuarta parte del campo. | Célula, bacteria y virus no son «igual de chiquitos»: entre la célula de cebolla y el virus hay unas 500 veces. |
| `mitocondria` | `icf-cn-organelos-2` | En reposo se gastan 0.2 L de oxígeno por minuto. Sube la rapidez hasta que el gasto sea 10 veces mayor. | De caminar a correr la línea se empina: el músculo pide ATP y la mitocondria responde. |
| `burbujas` | `icf-cn-organelos-3` | Consigue 36 burbujas por minuto o más. Prueba primero solo con la luz. | La parte inclinada la manda la luz; la parte plana, el CO₂. Para subir hay que dar lo que falta. |
| `enzima` | `icf-cn-organelos-4` | Busca la temperatura y el pH en que esta enzima de la saliva trabaja al 90 % o más. | Cerca de 37 °C y pH 7, como en la boca. En el ácido del estómago esta enzima deja de cortar. |
| `cubocelula` | `icf-cn-celula-1` | En este modelo, el alimento se difunde solo 1.5 µm hacia adentro. Busca la célula más grande en la que llega a todo el interior. | Al crecer, el interior le gana a la membrana. Por eso las células son pequeñas y se dividen. |
| `rinon` | `icf-cn-celula-2` | Hoy sudaste 1.5 L. Toma agua hasta que la orina tenga 20 g de urea por litro o menos. | La urea es la misma, 25 g. Lo que el riñón ajusta es el agua, y así la sangre se mantiene estable. |
| `helice` | `icf-cn-celula-3` | Mueve la adenina hasta que la guanina sea el 20 % de las bases, casi como en el ADN humano. | A con T y G con C: basta con saber una para conocer las cuatro. $30 + 30 + 20 + 20 = 100$. |
| `guisantes` | `icf-cn-herencia-1` | El cuadro de Aa × Aa dice 25 % de verdes. Cuenta más guisantes hasta que el porcentaje ya no se aleje más de 3 puntos. | El cuadro da la probabilidad de cada hijo. Con muchos, el porcentaje se acerca a ella. |
| `baraja` | `icf-cn-herencia-2` | Cada par se acomoda al azar. Pon los pares que hacen falta para tener 64 gametos distintos. | Cada par duplica las combinaciones: $2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 64$. Por eso los hermanos no son iguales. |
| `pinzones` | `icf-cn-herencia-3` | Una sequía deja semillas grandes. Cambia las semillas y deja pasar generaciones hasta que el pico medio sea de 11 mm o más. | La curva entera se corrió: cambió la población, no cada pinzón. |
| `cuerdas` | `icf-cn-movimiento-2` | Una cuerda hala con 3 N y otra con 4 N. Abre el ángulo hasta que entre las dos hagan 5 N. | Entre 7 N y 1 N cabe todo: la fuerza neta depende del ángulo, no solo de los números. |
| `destila` | `icf-cn-materia-2` | Hay 40 mL de alcohol y 60 mL de agua revueltos. Ajusta la columna para que al vaso llegue solo el alcohol. | Los separa una diferencia: su punto de ebullición. En la vida real siempre se cuela un poco de agua. |
| `cristales` | `icf-cn-materia-3` | En 100 g de agua a 60 °C hay 110 g de nitrato de potasio disueltos. Enfría hasta que aparezcan 78 g de cristales. | A 20 °C solo caben 32 g: $110 - 32 = 78$. La distancia entre el punto y la curva son los cristales. |
| `cascada` | `icf-cn-ecosistemas-1` | En este páramo ya no hay pumas. Devuélvelos uno a uno hasta que el pasto cubra al menos el 70 % del suelo. | Mover un eslabón mueve toda la cadena, también a los que no se comen entre sí. |
| `balance` | `icf-cn-ecosistemas-2` | Cada año se emiten 40 gigatoneladas (miles de millones de toneladas) de CO₂ y salen 20. Mueve los mandos hasta que lo que hay en el aire quede igual. | Para que no suba no basta con emitir menos que antes: lo que entra debe igualar a lo que sale. |
| `isla` | `icf-cn-ecosistemas-3` | Cada conejo come 0.2 kg al día. Haz que la población baje hasta quedarse en unos 300. | Desde abajo o desde arriba, la curva termina en el mismo número: el que la comida sostiene. |
| `calienta3` | `icf-cn-energia-2` | Hay 100 g de cada uno, a 20 °C. Dales la misma energía hasta que el aceite llegue a 40 °C. | Recta más acostada, más energía por grado. Por eso el mar tarda en calentarse y en enfriarse. |
| `niveles` | `icf-cn-atomo-1` | Cambia los niveles hasta que el hidrógeno suelte luz azul verdosa, de 486 nm. El eV mide energía; un nm es la millonésima parte de un milímetro. | Cada salto da un solo color. Por eso la luz de cada elemento es como su huella. |
| `redsal` | `icf-cn-atomo-2` | Un golpe corre la capa de arriba. Muévela hasta que queden frente a frente cargas iguales. | La misma red que la hace dura la hace frágil: basta correr un ion para que la atracción sea repulsión. |
| `titula` | `icf-cn-reacciones-3` | Hay 50 mL de ácido con jugo de repollo. Agrega base, igual de concentrada, hasta dejarlo neutro, con pH 7. | Casi plana, un salto cerca de 7 y casi plana otra vez. Por eso, al final, se agrega gota a gota. |
| `pecera` | `icf-cn-ondas-2` | El rayo sale del agua al aire. Inclínalo grado a grado y busca el primer ángulo en que ya no sale luz del agua. | La curva llega a 90° y se acaba: ese es el ángulo límite. Así viaja la luz por la fibra óptica. |
| `jarras` | `icf-cn-gases-2` | Una jarra tiene agua de panela de 60 g/L y otra, de 10 g/L. Mézclalas para tener 5 L de 30 g/L. | Gramos con gramos y litros con litros: $120 + 30 = 150$ g en 5 L. La mezcla siempre queda entre las dos. |
| `electroiman` | `icf-cn-electrico-2` | El cable se calienta con más de 3 A. Sin pasar de ahí, levanta 12 clips o más. | Más vueltas, recta más inclinada: se consigue el mismo imán con menos corriente. Y se apaga con un botón. |
| `pueblo` | `icf-cn-cts-1` | El hospital tiene 10 camas. Vacuna a los que hagan falta para que nunca haya más de 10 enfermos el mismo día. | La curva no solo baja: se aplana. Con menos caminos, el virus se demora y encuentra a menos personas. |
| `invernadero` | `icf-cn-cts-2` | Antes de las fábricas había 280 ppm de CO₂ y 14 °C de media. Sube el CO₂ hasta que el planeta quede 3 °C más caliente. | Cada vez que el CO₂ se duplica, el planeta gana unos 3 °C. El efecto es necesario; el exceso calienta. |
| `placebo` | `icf-cn-cts-3` | Un anuncio dice: «mejoran 60 de cada 100». Mueve el grupo control hasta que ese remedio no sirva de nada. | El mismo 60 puede ser un gran remedio o ninguno: lo decide el grupo control. |

## Cómo se escribe uno

`INM.mundos[n] = { titulo, v, mandos, calc, lee, dice, datos, aspecto, camara, dura?, monta, cambia?, cuadro, grafs }` y
`inmSuma('<lección>', { 'Capítulo': [inmHaz('<mundo>', texto, { v, mueve, predice, hasta, sol }, idea)] })`.
- `calc(v)` es la física, pura. `cuadro` solo dibuja lo que dice `calc`; los adornos nunca cambian el resultado.
- `aspecto` = ancho entre alto de lo que debe verse; la cámara se aleja hasta que quepa.
- Con `dura`, la escena corre una vez al soltar el mando; sin ella, no para.
- Las piezas van con la gama por nombre (`a b c d n gris blanco oro`). El capítulo no puede ser el último de la lección.
- Una lección con maqueta cuenta sus actos sin los laboratorios (`xpMaquetas`).

## Sin 3D

Sin WebGL, con «reducir movimiento» o si three.js no baja en 9 s: el laboratorio queda con su gráfica y sus mandos (`.sin3d`) y se
puede resolver igual; la maqueta se abre con su idea escrita. three.js (773 KB) solo se baja al llegar a una escena y queda guardado.

## Peso

Todo va en los paquetes del Preicfes (unos 2 MB más, 0.6 comprimidos). El arranque no cambia y los demás cursos no los usan (el
service worker sí los guarda al instalar, como todos los paquetes de juegos, para abrir sin conexión): en
`tools/empaquetar.js` se dice a mano de qué dependen estos archivos.

## Pruebas

`tests/inmersa.test.js` (metas alcanzables y no logradas de entrada, gráficas dentro de sus ejes, física, orden de las maquetas) y
`tests/robot-inmersa.js` en la página: `__inm.todos({ ancho: 320 })`, `__inm.maquetas('icf-')`, `__inm.hoja()`.

## Sigue

El mismo paso en todas las lecciones de los demás componentes y cursos: Matemáticas y Sociales del Preicfes, y luego el resto.
