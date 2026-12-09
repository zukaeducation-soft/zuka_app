// Clase con tutor de icf-cn-indaga-2 (leer datos: influye o no, tendencias, conclusiones, repetir, aislar, causa y predicción).
// Antes de cada explicación va una predicción cotidiana; los errores son los típicos al concluir con datos.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-indaga-2'] = {
    saludo: 'Hoy vas a leer datos como lo hace un científico: qué influye, hacia dónde van y qué se puede decir sin inventar. Primero predices, luego miramos.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Llenas un balde con baldes de tres colores y tarda 40, 40 y 40 segundos. ¿Qué te dice eso del color?', [
        no('Que influye mucho', 'Si influyera, al cambiar el color cambiaría el tiempo. ¿Cambió?'),
        si('Que no influye en el llenado'),
        no('Que hay que repetir con más colores para saber algo', 'Repetir nunca sobra, pero con estos datos ya se ve algo claro. ¿Se movió el tiempo?'),
      ], 'Ahora mira qué pasa con la llave.'),
      2: { antes: [{ solo: 'cero', di: 'Lee cada lista de izquierda a derecha, como una historia: ¿los números van creciendo, bajando o se quedan quietos?' }] },
      3: q('Un amigo anota: «el agua al sol estaba fresca». ¿Eso es un dato con el que se pueda comparar?', [
        no('Sí, dice cómo estaba el agua', '«Fresca» para ti puede ser «tibia» para otro. ¿Con qué número la comparas después?'),
        si('No: le falta un número con su unidad, como 18 °C'),
        no('Sí, si lo dice un experto', 'Aunque lo diga un experto, sin número no puedes saber cuánto cambió a los cinco minutos.'),
      ], 'Mira cómo nacen los datos en una tabla.'),
      5: q('Una torre de 3 bloques pasa a tener 12. ¿Cuántas veces creció?', [
        no('9 veces', 'Restar dice cuántos bloques más hay, no cuántas veces cabe la torre vieja en la nueva.'),
        si('4 veces'),
        no('3 veces', 'Prueba: 3 torres de 3 bloques, ¿cuántos bloques dan? Compara con 12.'),
      ], 'Para eso hay palabras: duplicar, triplicar, cuadruplicar.'),
      7: q('Con 1, 2, 3 y 4 cucharadas de sal, el hielo tarda 40, 34, 28 y 22 minutos. ¿Cuánto tardaría con 5?', [
        no('Cero: ya no se forma hielo', 'La lista baja de a poco, no se desploma. ¿Cuánto baja en cada cucharada?'),
        si('Unos 16 minutos'),
        no('22 minutos: ya no baja más', 'Nada en los datos dice que se detenga. ¿Qué ha pasado en cada paso hasta ahora?'),
      ], 'Mira la tendencia y cuánto baja en cada paso.'),
      8: { pistas: ['Mira cuánto baja de 48 a 40 y de 40 a 32.', 'Si baja lo mismo una vez más, resta ese mismo número a 32.'] },
      9: {
        antes: [{ elige: 'En un reloj de arena, con 50, 100 y 150 g tarda 15, 30 y 45 s. ¿Cuántas veces creció el tiempo de la primera a la última?', opciones: [
          no('30 veces', 'Restar 45 − 15 dice cuántos segundos más, no cuántas veces. Divide el nuevo entre el viejo.'),
          no('100 veces', 'Esos 100 son gramos de diferencia en la arena. Aquí preguntamos por el tiempo.'),
          si('El triple'),
        ], bien: 'Cada serie se lee por separado. Mira.' }],
        despues: [{ vamos: 9, otra: 'Es como dos termómetros en dos cuartos: cada uno te cuenta su historia. No mezclas las lecturas de uno con las del otro.' }],
      },
      10: { pistas: ['Divide 600 entre 200 para el agua, y aparte 8 entre 4 para el tiempo.', 'Si las dos divisiones dan distinto, el tiempo crece, pero no al mismo ritmo que el agua.'] },
      11: q('Probaron veinte pilas de una marca y duraron 9 horas. ¿Qué conclusión no dice de más?', [
        no('Todas las pilas del mundo duran 9 horas', '¿Probaron pilas de otras marcas? Cuidado con «todas».'),
        si('Esas pilas de esa marca duraron 9 horas'),
        no('Duran 9 horas porque tienen buen material', 'Nadie investigó el material. Esa causa salió de la imaginación, no de los datos.'),
      ], 'Ojo con «todos», «siempre» y «porque».'),
      13: q('Antes de medir, alguien dice: «la arena gruesa tardará más». ¿Qué clase de oración es?', [
        no('Un dato', 'Un dato se lee en el cronómetro después de medir. ¿Ya midieron?'),
        no('Una conclusión', 'La conclusión llega al final, mirando lo medido. Esta se dijo antes.'),
        si('Una hipótesis'),
      ], 'Se distinguen por cuándo se dijo cada una.'),
      14: { antes: [{ solo: 'cero', di: 'Pista de palabras: «debería» o «tardará» suenan a hipótesis; un número con unidad es dato; una idea general que junta todo es conclusión.' }] },
      15: q('Quieres saber si la hora cambia la sombra de un palo. ¿Qué va justo antes de medir?', [
        no('Concluir', 'No puedes concluir sobre medidas que aún no tienes.'),
        si('Diseñar: mismo palo, mismo sitio, varias horas'),
        no('Escribir la pregunta otra vez', 'La pregunta ya está. Ahora falta decidir cómo vas a medir sin que nada estorbe.'),
      ], 'Cada paso necesita lo que dejó el anterior. Mira el orden.'),
      17: q('Mateo dice: «en el reloj de arena nada influye». ¿Qué frase lo desmiente?', [
        no('«Con 50 g tardó 15 s»', 'Un dato suelto no compara nada. ¿Contra qué lo pones para ver un cambio?'),
        si('«Con más arena, siempre tardó más»'),
        no('«Nada influye en el reloj»', 'Eso repite lo de Mateo. Necesitas algo que muestre lo contrario.'),
      ], 'Basta una variable que mueva el resultado. Mira.'),
      19: q('Cronometras cuatro veces lo mismo: 5.1, 4.9, 5.0 y 9.2 segundos. ¿Qué haces con el 9.2?', [
        no('Lo uso, porque también lo medí', 'Medirlo no lo hace confiable. ¿Se parece a los otros tres?'),
        si('Lo reviso o repito: algo pasó al medirlo'),
        no('Me quedo solo con él: es el más grande', 'Lo grande no es lo correcto. Tres medidas cuentan otra historia.'),
      ], 'Repetir destapa los errores. Mira.'),
      21: {
        antes: [{ elige: 'Quieres probar solo si el grosor de la arena cambia el tiempo. Un par usa arena fina con hueco chico y gruesa con hueco grande. ¿Sirve?', opciones: [
          no('Sí: la arena es distinta', 'También es distinto el hueco. Si cambia el tiempo, ¿a cuál de las dos le echas la culpa?'),
          si('No: cambian dos cosas'),
          no('Sí, si se repite muchas veces', 'Repetir no arregla una prueba que mezcla dos causas. Repetirías la misma confusión.'),
        ], bien: 'Mira cómo se cuenta lo que cambia en cada par.' }],
        despues: [{ vamos: 21, otra: 'Es como saber si unos zapatos nuevos te hacen correr más rápido: si además cambias de pista, ya no sabes si fueron los zapatos.' }],
      },
      22: { pistas: ['En cada prueba, haz una lista corta de lo que cambia además de la hora.', 'Sirven las que solo tienen una cosa en esa lista.'] },
      23: q('En invierno se venden más botas y también hay más gripas. ¿Las botas causan la gripa?', [
        no('Sí: suben juntas', 'Subir juntas no prueba que una empuje a la otra. ¿Hay algo que mueva a las dos?'),
        si('No: el invierno mueve a las dos'),
        no('Sí, si se repite cada año', 'Aunque pase cada año, sigue faltando el experimento que cambie solo las botas.'),
      ], 'Ir juntos no es causar. Mira.'),
      24: { antes: [{ solo: 'cero', di: 'Cuando dos cosas van juntas, lo único seguro es justo eso: que van juntas. Decir «causa» pide un experimento donde cambie una sola cosa.' }] },
      25: {
        antes: [{ elige: 'Un tanque tenía 15 L y sube a 19, 23 y 27 en los minutos 1, 2 y 3. ¿Cuántos litros tendrá en el minuto 6?', opciones: [
          no('54 litros: el doble de 27', 'Doblar sirve si lo de antes también se dobló. ¿15 a 27 es el doble?'),
          si('39 litros'),
          no('33 litros', 'Solo sumaste 6 a 27. Pero sube 4 por minuto, y faltan tres minutos más.'),
        ], bien: 'Míralo paso a paso, y ojo con el límite.' }],
        despues: [{ vamos: 25, otra: 'Piensa en una alcancía donde metes la misma moneda cada día: lo que tienes es lo del principio más los días por la moneda. Hasta que se llena.' }],
      },
      26: { pistas: ['Primero mira cuánto pierde en 4 horas: 4 veces lo de una hora.', 'Para saber cuánto dura, pregunta cuántas veces caben 2 cm en 18 cm.'] },
      27: q('Una máquina llena 3 botellas en 6 s, 6 en 12 s y 9 en 18 s. ¿Cuánto tarda con 15 botellas?', [
        no('24 s: de 9 a 15 sumo 6', 'Sumar 6 segundos sería como si cada botella tardara 1 s. ¿Cuánto tarda cada botella aquí?'),
        si('30 s'),
        no('21 s', 'Sumaste 3 a 18 como si siempre subiera de a 3. Fíjate cuántas botellas más hay y cuánto pide cada una.'),
      ], 'Proporcional quiere decir que todo crece las mismas veces.'),
      28: { pistas: ['¿Cuántas veces cabe 5 L en 20 L? Haz crecer los minutos igual.'] },
      29: q('Dos cuadernos valen 6 000 pesos. ¿Cuánto valen 8?', [
        no('12 000 pesos', 'Así pagarías 4 cuadernos, no 8. ¿Cuántas veces creció la cantidad?'),
        si('24 000 pesos'),
        no('14 000 pesos', 'Sumar 8 000 no cuadra con el precio de cada cuaderno. Mira cuánto vale uno.'),
      ], 'Ese es uno de tres errores frecuentes. Míralos.'),
      31: q('Vasos con 50, 100 y 150 mL al sol bajaron 4, 4 y 4 mL en una hora. ¿Qué conclusión apoyan los datos?', [
        no('El vaso con más agua pierde más', 'Suena lógico, pero mira los datos: ¿alguno perdió más?'),
        no('Siempre se pierden 4 mL por hora', '¿Se midió más de una hora, o en otros días? Ojo con «siempre».'),
        si('En esa hora, los tres vasos perdieron lo mismo'),
      ], 'Así se cazan las trampas del examen.'),
      32: { antes: [{ solo: 'cero', di: 'Antes de leer las opciones, describe la tabla con tus palabras. Después busca la opción que diga eso y nada más.' }] },
    },
    final: { elige: 'Para cerrar: con 1, 2 y 3 vasos de agua por día, un frijol creció 2, 4 y 6 cm en una semana. ¿Qué se puede decir?', opciones: [
      no('Con 10 vasos crecerá 20 cm', 'Nadie probó 10 vasos, y las plantas también se ahogan. ¿Hasta dónde vale la tendencia?'),
      si('En esa semana, con más agua creció más'),
      no('El agua es lo único que hace crecer al frijol', 'La luz y la tierra no se probaron. «Lo único» dice mucho más de lo medido.'),
    ], bien: 'Leer la serie, ver la tendencia y no decir más que los datos: así se concluye.' },
    nota: 'Los datos de las figuras son redondos y parejos para que la idea se vea. En la vida real las medidas bailan un poco y por eso se repiten y promedian.',
  };
})();
