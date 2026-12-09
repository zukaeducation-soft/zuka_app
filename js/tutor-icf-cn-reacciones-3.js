// Clase con tutor de icf-cn-reacciones-3 (ácidos, bases, indicadores, escala de pH, neutralizar y diluir). Las predicciones
// salen de la cocina y el baño; los errores son las ideas previas típicas: «pH alto es más ácido», «pH 3 es el doble de 6»,
// «con mucha agua un ácido se vuelve base» y «toda base es segura».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-reacciones-3'] = {
    saludo: 'Hoy vas a saber por qué el limón es agrio, por qué el jabón resbala y cómo un número dice qué tan ácido es algo. Yo pregunto, tú pruebas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('El limón y el vinagre saben agrios. El jabón se siente resbaloso. ¿Cómo sabes si algo es ácido sin probarlo?', [
        no('Oliéndolo de cerca', 'Hay ácidos sin olor y otros que irritan la nariz. ¿Qué herramienta avisa sin tocarte?'),
        si('Con un papel que cambia de color'),
        no('Por el color de la sustancia', 'El vinagre blanco y el agua se ven iguales. ¿Puede el ojo solo distinguirlos?'),
      ], 'Ese papel tiene nombre. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Para recordar el tornasol: **r**ojo como el limón, que es ácido; azul como el agua del mar, que es un poco básica.' }] },
      3: q('Un ácido, puesto en agua, suelta iones H⁺. Si un H⁺ se encuentra con un OH⁻, ¿qué forman?', [
        no('Un ácido más fuerte', 'Uno es positivo y el otro negativo: se atraen y se cancelan. ¿Eso da más acidez o menos?'),
        si('Agua'),
        no('Nada: se repelen', 'Cargas opuestas se atraen, como los polos de dos imanes. ¿Qué molécula suma H y OH?'),
      ], 'Con esos dos iones se explica todo lo demás.'),
      4: { pistas: ['Cada OH⁻ que agregas se gasta con un H⁺ mientras haya H⁺.', 'Primero se acaban los 3 H⁺; después, ¿cuántos OH⁻ más necesitas que sobren?'] },
      5: q('La soda cáustica del destapacañerías es una base. ¿Qué crees de ella?', [
        no('Es inofensiva: las bases no queman', 'El jabón es suave, pero no todas las bases son jabón. ¿Por qué traen guantes en la etiqueta?'),
        si('Puede quemar, como un ácido fuerte'),
        no('No es base: todo lo peligroso es ácido', 'Destapa cañerías porque disuelve grasa, como el jabón pero mucho más fuerte. ¿De qué lado queda?'),
      ], 'Mira qué hay en tu cocina y en tu baño.'),
      7: q('El jugo de repollo morado es un indicador. Con agua pura queda morado. ¿Qué color crees que toma con limón?', [
        no('Verde', 'El limón es agrio. El papel tornasol con algo agrio, ¿se pone de un color cálido o frío?'),
        si('Rojo'),
        no('Sigue morado', 'Si no cambiara, no serviría como indicador. El limón no es neutro.'),
      ], 'Y con jabón hace otra cosa.'),
      9: q('La escala de pH va de 0 a 14. ¿Dónde crees que queda el agua pura?', [
        no('En 0: no tiene nada', 'El 0 es el extremo más ácido. ¿El agua pura arde como un ácido de batería?'),
        si('En 7, la mitad'),
        no('En 14: es lo más limpio', 'El 14 es el extremo más básico, como el destapacañerías. ¿Así es el agua?'),
      ]),
      11: {
        antes: [{ elige: 'Una sustancia tiene pH 6 y otra pH 4. ¿Cuántas veces más H⁺ tiene la de pH 4?', opciones: [
          no('2 veces: la diferencia es 2', 'El pH no se resta como una regla. Cada paso multiplica. ¿Por cuánto?'),
          no('1.5 veces: 6 entre 4', 'Dividir los pH no sirve: el número cuenta pasos, no cantidades.'),
          si('100 veces'),
        ], bien: 'Cada paso es un salto grande. Mira.' }],
        despues: [{ vamos: 11, otra: 'Es como los billetes: de 100 a 1 000 a 10 000. Dos pasos no son el doble: son cien veces más plata.' }],
      },
      13: { pistas: ['¿Cuántos dieces multiplicados dan 1 000?', 'Más ácida es hacia abajo del 7.'] },
      14: q('De pH 9 a pH 11, ¿qué pasa?', [
        no('Se vuelve 100 veces más ácida', 'Subir el pH va hacia el lado del jabón. ¿Ese lado es el ácido?'),
        si('Se vuelve 100 veces más básica'),
        no('Casi nada: son solo 2 puntos', 'Recuerda que cada punto multiplica por diez. ¿Dos dieces seguidos son poca cosa?'),
      ]),
      15: { antes: [{ solo: 'cero', di: 'Cien es diez por diez: dos pasos. Y «más básica» es hacia arriba del 7.' }] },
      16: {
        antes: [{ elige: 'Tienes un vaso de ácido. ¿Qué podría volverlo básico?', opciones: [
          no('Echarle muchísima agua', 'El agua solo reparte los H⁺ en más espacio. ¿De dónde saldrían los OH⁻ para cambiar de lado?'),
          si('Echarle base de más'),
          no('Nada: un ácido siempre es ácido', 'Recuerda los H⁺ con los OH⁻: se vuelven agua. ¿Y si sobran OH⁻?'),
        ], bien: 'Diluir y neutralizar no son lo mismo. Mira.' }],
        despues: [{ vamos: 16, otra: 'Diluir es como echarle agua a un jugo muy dulce: sabe menos dulce, pero nunca salado. Para salarlo hay que echarle sal.' }],
      },
      18: { pistas: ['Seis H⁺ necesitan su pareja exacta.'] },
      19: q('Ácido clorhídrico más soda cáustica. Además de agua, ¿qué más sale?', [
        no('Un gas', 'Aquí nada burbujea. Piensa en los iones que no se volvieron agua: Na⁺ y Cl⁻.'),
        si('Una sal'),
        no('Nada más: solo agua', 'El H⁺ y el OH⁻ hacen el agua, pero el sodio y el cloruro siguen ahí. ¿Juntos qué forman?'),
      ], 'Y esa sal te suena de la cocina.'),
      21: q('A un ácido de pH 2 le echas base gota a gota. ¿Cómo sube el pH?', [
        no('Parejo, de a poquito todo el tiempo', 'Recuerda que cada paso de pH es por diez. ¿Cuesta lo mismo pasar de 2 a 3 que de 6 a 7?'),
        si('Casi nada al inicio y de golpe cerca de 7'),
        no('Salta a 7 con la primera gota', 'Al principio hay muchísimos H⁺. ¿Una gota alcanza para todos?'),
      ]),
      23: q('Una piscina está en pH 9. ¿Qué le agregas para bajarla a 7?', [
        no('Cal, que es una base', 'Ya está básica. Una base la empuja aún más lejos de 7.'),
        si('Un poco de ácido'),
        no('Agua, hasta que baje a 5', 'El agua sola acerca a 7, pero nunca lo cruza. Y la piscina no debe quedar en 5.'),
      ]),
      25: q('¿Cuál de estas es una idea equivocada muy común?', [
        si('Que un pH más alto es más ácido'),
        no('Que un ácido fuerte quema', 'Eso es cierto: por algo traen guantes y avisos. Busca la que está al revés.'),
        no('Que el 7 es neutro', 'Eso es justo lo que dice la escala. Busca la que confunde el lado.'),
      ], 'Mira esa y otras dos.'),
      27: q('Te pica una hormiga y deja ácido. ¿Qué te conviene: leche de magnesia, vinagre, agua o limpiador de pH 13?', [
        no('Vinagre', 'El vinagre es ácido. ¿Le echas más ácido a un ácido?'),
        no('Limpiador de pH 13', 'Sí es base, pero tan fuerte que quema la piel. Busca una suave.'),
        si('Leche de magnesia'),
        no('Agua', 'El agua solo diluye: el ácido sigue ahí. Lo que gasta un ácido es lo contrario.'),
      ]),
      28: { antes: [{ solo: 'cero', di: 'Un pH 8 está un poquito del lado del jabón. Para bajarlo se usa lo contrario, en poca cantidad y midiendo.' }] },
      30: { pistas: ['1 000 son tres dieces: tres pasos.', 'Diluir acerca al 7. Desde pH 1, ¿hacia dónde caminas tres pasos?'] },
    },
    final: { elige: 'Para cerrar: el suelo de una huerta tiene pH 4.5 y las plantas quieren 6.5. ¿Qué haces?', opciones: [
      no('Regar con vinagre', 'El vinagre es ácido. El suelo ya está por debajo de 7: ¿lo acercas o lo alejas?'),
      si('Agregar cal de a poco, midiendo'),
      no('Regar con muchísima agua hasta que llegue', 'El agua acerca a 7, pero haría falta un mar. ¿Qué lo mueve de verdad hacia arriba?'),
    ], bien: 'Ácido y base, pasos de a diez y neutralizar con cuidado: ya lees el pH.' },
    nota: 'El pH «de 0 a 14» es lo común en agua a 25 °C; existen casos fuera de ese rango. Los colores del repollo morado varían un poco según la mezcla.',
  };
})();
