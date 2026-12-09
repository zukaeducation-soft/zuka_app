// Clase con tutor de icf-cn-electrico-2 (carga eléctrica, frotamiento, Coulomb, imanes, electroimán, inducción y generador). Las
// predicciones salen de la peinilla, el globo, la brújula y la represa; los errores son las ideas previas típicas: «frotar crea
// carga», «al doble de distancia, la mitad», «un imán quieto da corriente» y «el imán atrae todo metal».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-electrico-2'] = {
    saludo: 'Hoy vas a entender por qué una peinilla levanta papelitos, cómo una grúa levanta chatarra y de dónde sale la luz de tu casa. Yo pregunto, tú pruebas.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Un átomo neutro pierde un electrón. ¿Con qué carga queda?', [
        no('Negativa: perdió algo', 'Perdió un negativo, no un positivo. Si te quitan una deuda, ¿quedas debiendo más o menos?'),
        si('Positiva'),
        no('Sigue neutro', 'Antes estaban empatados positivos y negativos. Si se va uno de un solo lado, ¿sigue el empate?'),
      ]),
      2: { antes: [{ solo: 'cero', di: 'Carga es protones menos electrones. Para −2, tiene que haber dos electrones más que protones.' }] },
      3: q('Frotas una peinilla en tu pelo y la acercas a unos papelitos sueltos. ¿Qué pasa?', [
        no('Nada: el papel no tiene carga', 'El papel es neutro, pero tiene cargas adentro que pueden moverse un poquito. ¿Qué harían?'),
        si('Los papelitos saltan hacia la peinilla'),
        no('Los papelitos se alejan', 'Seguro lo has visto: se pegan a la peinilla. Piensa por qué.'),
      ]),
      4: { pistas: ['Las dos quedaron con el mismo signo.'] },
      5: q('Frotas un globo con un paño de lana y el globo queda negativo. ¿Y la lana?', [
        no('Queda neutra', 'Los electrones que llegaron al globo salieron de algún lado. ¿De dónde?'),
        no('También negativa', 'Si las dos ganaran electrones, ¿de dónde salieron? La carga no se fabrica.'),
        si('Positiva, en la misma cantidad'),
      ], 'No se crea carga: cambia de dueño.'),
      6: { pistas: ['Al trapo le faltan los 5 electrones que se fueron.'] },
      7: {
        antes: [{ elige: 'Un globo negativo atrae un papelito neutro. ¿Cómo puede atraer algo que no tiene carga?', opciones: [
          no('Le pasa electrones desde lejos', 'Si le pasara electrones, el papel quedaría negativo y se repelerían. ¿Qué otra cosa puede pasar?'),
          si('Las cargas del papel se acomodan'),
          no('Es magnetismo, no electricidad', 'Un globo de caucho no es imán. Lo que hizo fue frotarse.'),
        ], bien: 'Mira cómo se acomodan.' }],
        despues: [{ vamos: 7, otra: 'Es como un salón donde entra alguien famoso: nadie entra ni sale, pero los fans se corren hacia la puerta y los que no lo quieren ver, al fondo.' }],
      },
      8: { pistas: ['Lo negativo busca a lo positivo.'] },
      9: q('Dos cargas se atraen. Las alejas. ¿Qué pasa con la fuerza?', [
        no('Crece, porque tienen más espacio', 'Piensa en dos imanes: ¿se sienten más cuando los acercas o cuando los alejas?'),
        si('Baja'),
        no('No cambia: las cargas son las mismas', 'Las cargas son las mismas, sí, pero la distancia también cuenta.'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Dos cambios, uno a la vez: la distancia al doble divide entre 2 por 2; la carga al triple multiplica por 3, sin cuadrado.' }] },
      11: {
        antes: [{ elige: 'Dos cargas se atraen con fuerza 720. Las pones al doble de distancia. ¿Qué fuerza queda?', opciones: [
          no('360: la mitad', 'Con la distancia no basta dividir entre 2. La fuerza cae más rápido: ¿entre cuánto?'),
          si('180'),
          no('1 440: el doble', 'Alejarlas no puede aumentar la fuerza. Revisa hacia dónde va la cuenta.'),
        ], bien: 'Mira cómo cae con 3 y con 4 veces la distancia.' }],
        despues: [{ vamos: 11, otra: 'Es como la luz de una linterna en la pared: al doble de distancia, la mancha cubre cuatro veces más área y cada parte queda cuatro veces más oscura.' }],
      },
      12: { pistas: ['La novena parte es dividir entre 3 por 3.'] },
      13: q('Una carga se triplica y la distancia queda igual. ¿Qué le pasa a la fuerza de 720?', [
        no('Se multiplica por 9', 'El cuadrado es solo para la distancia. La carga cuenta tal cual.'),
        si('Se triplica'),
        no('No cambia', 'Más carga es más empuje. Si una de las dos crece, ¿la fuerza se queda quieta?'),
      ], 'Y con dos cambios, uno a la vez.'),
      14: { pistas: ['Al doble de distancia la fuerza queda en la cuarta parte.', '360 es la mitad de 720: combina un cambio de carga con uno de distancia.'] },
      15: q('Partes un imán de barra por la mitad. ¿Qué te queda?', [
        no('Un polo norte suelto y un polo sur suelto', 'Si así fuera, podrías tener un imán de un solo polo. Nadie ha logrado eso. ¿Qué tendría cada trozo?'),
        si('Dos imanes completos, cada uno con dos polos'),
        no('Dos pedazos que ya no son imanes', 'El magnetismo está en todo el material, no en las puntas. ¿Por qué se perdería al partirlo?'),
      ]),
      16: { pistas: ['Las latas de aluminio y las monedas de cobre no se pegan.'] },
      17: q('Pones una brújula cerca de un imán. ¿Qué hace la aguja?', [
        no('Sigue apuntando al norte de la Tierra', 'El imán está mucho más cerca que el polo de la Tierra. ¿A cuál le hará caso?'),
        si('Gira y se alinea con el campo del imán'),
        no('Se queda quieta', 'La aguja también es un imán. ¿Dos imanes cerca se ignoran?'),
      ]),
      18: { pistas: ['Afuera del imán el campo va de N a S: sigue esa dirección por encima del centro.'] },
      19: q('Enrollas un cable en un clavo y le pasas corriente. ¿Qué le pasa al clavo?', [
        no('Se calienta y nada más', 'Algo se calienta, sí, pero acércale unos clips. ¿Qué crees que hacen?'),
        si('Se vuelve imán'),
        no('Nada: el clavo no está en el circuito', 'La corriente no pasa por el clavo, pero el clavo está dentro de algo que la corriente produce.'),
      ]),
      21: q('Un electroimán levanta clips. Abres el interruptor. ¿Qué pasa?', [
        no('Sigue levantándolos: ya quedó imantado', 'El clavo de hierro dulce casi no guarda el magnetismo. ¿Qué lo mantenía como imán?'),
        si('Los clips caen'),
        no('Los lanza lejos', 'Sin corriente no hay fuerza que empuje. Solo deja de atraer.'),
      ], 'Un imán con interruptor. Mira.'),
      22: { antes: [{ solo: 'cero', di: 'Dos cosas: el interruptor cerrado, para que haya corriente, y el número de vueltas, que decide cuántos clips levanta.' }] },
      23: {
        antes: [{ elige: 'Dentro de una bobina con un bombillo, sin pila, dejas un imán muy fuerte quieto. ¿Prende?', opciones: [
          no('Sí, porque el imán es fuerte', 'La fuerza del imán ayuda solo cuando hay algo más. ¿Qué tiene que pasar con el campo?'),
          si('No: hace falta que algo cambie'),
          no('Sí, pero solo un ratico', 'Quieto, el campo no cambia nunca. ¿Por qué empezaría a prender?'),
        ], bien: 'Mira qué pasa al moverlo.' }],
        despues: [{ vamos: 23, otra: 'Es como un columpio: tenerlo quieto en alto no lo mueve; hay que empujarlo una y otra vez. La corriente aparece solo mientras el campo se mueve.' }],
      },
      24: { pistas: ['Fuerte o no, quieto no sirve.'] },
      25: q('En una hidroeléctrica, ¿qué mueve al imán del generador?', [
        no('La electricidad de la represa', 'La electricidad es lo que sale, no lo que entra. ¿Qué se mueve antes?'),
        si('Una turbina que gira con el agua'),
        no('Un motor con pilas gigantes', 'Si usara pilas, gastaría más energía de la que da. ¿Qué tiene de sobra una represa?'),
      ]),
      26: { pistas: ['Más rápido y más fuerte: los dos mandos al tope.'] },
      27: q('El polo norte de una brújula apunta al norte de la Tierra. ¿Qué polo magnético hay cerca del norte geográfico?', [
        no('Un polo norte', 'Polos iguales se rechazan. Si allá hubiera un norte, ¿la aguja se acercaría?'),
        si('Un polo sur'),
        no('Ninguno: la Tierra no es imán', 'Entonces la brújula no tendría por qué apuntar siempre igual. Algo la orienta.'),
      ]),
      28: { pistas: ['N con N se rechazan.'] },
      29: q('Una lata de aluminio, ¿se pega a un imán?', [
        no('Sí: es de metal', 'No todos los metales se comportan igual frente a un imán. ¿Has visto una lata pegada a la nevera?'),
        si('No'),
        no('Solo si el imán es muy fuerte', 'Un imán común ni se inmuta con el aluminio. El asunto no es la fuerza sino el material.'),
      ], 'Esa y otras dos ideas engañan.'),
      31: q('Una peinilla levanta 2 papelitos con 5 frotes, 4 con 10 y 8 con 20. ¿Qué conclusión tiene evidencia?', [
        no('La electricidad de la peinilla nunca se acaba', 'Eso va mucho más allá de lo medido. ¿Se midió cuánto dura?'),
        si('Con más frotes levanta más papelitos'),
        no('Con plástico pasaría igual', 'Solo se probó una peinilla. ¿Se puede hablar de otros materiales?'),
      ]),
      32: { pistas: ['Cambia solo la humedad y deja igual los frotes, la peinilla y el papel.'] },
    },
    final: { elige: 'Para cerrar: el dinamo de una bicicleta prende la luz solo mientras pedaleas. ¿Por qué?', opciones: [
      no('Porque guarda la carga del pedaleo', 'Si la guardara, la luz seguiría prendida al parar. ¿Pasa eso?'),
      no('Porque frota la rueda y la carga', 'Frotar da cargas quietas, no una corriente que siga. Aquí gira un imán.'),
      si('Porque el imán gira y el campo cambia'),
    ], bien: 'Cargas que se mudan, fuerzas que caen con la distancia y campos que cambian: así funciona la electricidad.' },
    nota: 'En la figura las fuerzas van en números sin unidades para ver la proporción. En la Tierra, el polo magnético no coincide exactamente con el polo geográfico.',
  };
})();
