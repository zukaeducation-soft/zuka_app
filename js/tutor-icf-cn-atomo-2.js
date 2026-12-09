// Clase con tutor de icf-cn-atomo-2 (enlaces iónico, covalente y metálico; electronegatividad; pruebas de fundir,
// disolver y conducir; cargas que suman cero). Errores previos reales: «todo lo que se disuelve conduce», «la sal sólida no tiene iones».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-atomo-2'] = {
    saludo: 'Hoy vas a entender por qué la sal se parte, el cobre se dobla y el agua con azúcar no prende un bombillo. Todo depende de cómo se pegan los átomos. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Dos átomos de hidrógeno y uno de oxígeno forman agua. ¿Qué crees que hacen con sus electrones para quedar unidos?', [
        no('Nada: se pegan como con goma', 'Los átomos no traen pegante. Lo único que pueden mover entre ellos son sus electrones.'),
        si('Los comparten'),
        no('El oxígeno se los roba del todo', 'Si se los robara, quedarían iones sueltos y el agua pura conduciría muy bien. ¿Lo hace?'),
      ], 'Hay tres maneras de unirse. Mira.'),
      3: q('Le acercas un bombillo con pila a un poco de sal en grano. ¿Prende?', [
        no('Sí, la sal tiene cargas', 'Tener cargas no basta: tienen que poder moverse. ¿Se mueven en un grano duro?'),
        si('No prende'),
        no('Sí, pero muy poquito', 'No es cuestión de cantidad: pregúntate si algo puede correr dentro del grano.'),
      ], 'Tres pruebas delatan el enlace.'),
      4: { pistas: ['Mira los tres puntos de fusión.', 'Busca una temperatura que pase dos de ellos y no el tercero.'] },
      5: q('El cloro tiene 7 electrones externos. ¿Qué le resulta más fácil para llegar a ocho?', [
        no('Soltar los siete', 'Quedaría con la capa de abajo, sí, pero son siete. ¿Hay un camino más corto?'),
        si('Conseguir uno'),
        no('Quedarse así: siete ya es estable', 'La regla pide ocho en la última capa. Con siete, ¿está completo?'),
      ], 'Ninguno lo logra solo.'),
      7: q('El sodio le entrega un electrón al cloro. ¿Qué los mantiene juntos después?', [
        no('Que comparten el electrón', 'Aquí el electrón pasó del todo al cloro. Ya no es de los dos.'),
        si('Que quedan con cargas opuestas y se atraen'),
        no('Nada: se separan', 'Uno quedó positivo y el otro negativo. ¿Qué pasa con cargas opuestas?'),
      ], 'Mira cómo forman una red.'),
      9: q('Dos átomos de cloro comparten un par de electrones. ¿Dónde queda el par?', [
        no('Más cerca de uno de los dos', 'Son el mismo átomo: jalan con la misma fuerza. ¿Por qué ganaría uno?'),
        si('Justo en el medio'),
        no('Se va con uno de ellos', 'Eso pasaría si uno jalara muchísimo más. Aquí son iguales.'),
      ], 'Y si uno jala más, cambia la historia.'),
      11: {
        antes: [{ elige: 'El cloro jala los electrones con 3.2 y el sodio con 0.9. ¿Qué pasa con el electrón que los une?', opciones: [
          no('Queda en el medio', 'El medio es para quienes jalan igual. Aquí la diferencia es enorme.'),
          no('Se corre un poco hacia el cloro', 'Eso pasa con una diferencia mediana, como hidrógeno y cloro. Esta es mucho mayor.'),
          si('Pasa completo al cloro'),
        ], bien: 'Mira las tres parejas.' }],
        despues: [{ vamos: 11, otra: 'Es como jugar a la cuerda: entre iguales queda en el centro; si uno es más fuerte, se corre hacia él; y si es mucho más fuerte, se la lleva.' }],
      },
      12: { antes: [{ solo: 'cero', di: 'Compara los dos números de electronegatividad: no son iguales, pero tampoco tan distintos como sodio y cloro.' }] },
      14: q('Un cable de cobre conduce aunque esté sólido. ¿Qué crees que lleva la corriente adentro?', [
        no('Iones que se mueven por el cable', 'Los átomos del metal están fijos en su lugar. Algo más pequeño es lo que corre.'),
        si('Electrones sueltos'),
        no('El cobre derretido por dentro', 'El cable está frío y sólido, y aun así conduce. Algo corre sin fundirlo.'),
      ], 'Por eso también se dobla.'),
      16: q('Agua con azúcar: el azúcar se disolvió del todo. ¿Prende el bombillo?', [
        no('Sí, todo lo disuelto conduce', 'Disolverse es repartirse. Pero ¿las partículas del azúcar tienen carga?'),
        si('No'),
        no('Sí, porque el agua siempre conduce', 'El agua pura casi no conduce. Lo que hace la diferencia es lo que tiene disuelto.'),
      ], 'Mira los tres por dentro.'),
      18: { pistas: ['Disolverse no basta: hace falta que haya cargas.', 'Busca lo que se disuelve en moléculas sin carga.'] },
      20: q('Una sustancia funde a 900 °C. ¿Con eso ya sabes su enlace?', [
        no('Sí: es iónica', 'Muchas iónicas funden alto, pero ¿solo ellas?'),
        si('No: hace falta otra pista'),
        no('Sí: es metálica', 'Algunos metales funden alto, pero no son los únicos.'),
      ], 'Mira cómo se combinan las pistas.'),
      21: { antes: [{ solo: 'cero', di: 'Recuerda el bombillo: el metal conduce sólido, lo iónico solo cuando sus iones se sueltan y lo covalente casi nunca.' }] },
      22: {
        antes: [{ elige: 'Una planta pasa de 20 a 30 cm y luego de 30 a 42. ¿En qué tramo creció más en porcentaje?', opciones: [
          no('En el segundo: creció 12', 'Doce es más centímetros, sí. Pero 12 frente a 30, ¿es más que 10 frente a 20?'),
          si('En el primero'),
          no('Igual en los dos', 'Compara lo que creció con lo que medía al empezar cada tramo. ¿Da lo mismo?'),
        ], bien: 'Hazlo paso a paso.' }],
        despues: [{ vamos: 22, otra: 'Es como subir el precio de un dulce y el de un carro en mil pesos: es lo mismo en plata, pero para el dulce es muchísimo.' }],
      },
      23: { pistas: ['El 10 % de 25 es 2.5.', 'Repítelo cuatro veces y súmalo a la barra.'] },
      24: q('El bario queda con carga 2+ y cada yodo con 1−. ¿Cuántos yodos hacen falta?', [
        no('Uno', 'Con un yodo, la cuenta queda en 2 − 1. ¿Da cero?'),
        si('Dos'),
        no('Tres', 'Con tres, sobran cargas negativas. ¿Cuántos reciben justo lo que el bario entrega?'),
      ], 'Mira cómo se cuadran las cargas.'),
      25: { pistas: ['El oxígeno necesita dos electrones y cada sodio da uno.'] },
      26: q('La sal disuelta en agua prende el bombillo. ¿Qué lleva la corriente ahí?', [
        no('Electrones libres, como en un metal', 'Los electrones libres son de los metales. En la sal, ¿qué partículas quedaron sueltas?'),
        si('Iones sueltos'),
        no('El agua misma', 'El agua pura casi no conduce. Algo de la sal es lo que se mueve.'),
      ], 'Hay cuatro errores muy comunes. Mira.'),
      27: { pistas: ['En cada frase busca si hay cargas.', 'Y luego si esas cargas se pueden mover.'] },
      28: q('Agua con bicarbonato prende el bombillo; agua con alcohol y aceite no. ¿Qué se puede concluir con esos datos?', [
        no('Que el bicarbonato es un metal', 'Conducir disuelto no es ser metal. ¿Un metal se disuelve así en agua?'),
        si('Que el bicarbonato suelta iones en el agua'),
        no('Que el agua sola conduce', 'Nadie probó el agua sola. Una conclusión solo puede salir de lo que se midió.'),
      ], 'Mira cómo caen las demás.'),
      29: { pistas: ['El color no dice nada del enlace.', 'Mira quién conduce sólido y quién se parte.'] },
    },
    final: { elige: 'Para cerrar: un sólido blanco no conduce, pero fundido sí. ¿Qué tipo de enlace tiene?', opciones: [
      no('Metálico', 'Un metal conduce también sólido. ¿Qué pasó aquí con el sólido?'),
      no('Covalente', 'Lo covalente casi nunca conduce, ni sólido ni fundido. Aquí fundido sí conduce.'),
      si('Iónico'),
    ], bien: 'Entregar, compartir o soltar electrones, y preguntar si hay cargas que se mueven: ya deduces un enlace.' },
    nota: 'Los límites entre polar e iónico no son tajantes: son una escala. Las cifras de electronegatividad están redondeadas.',
  };
})();
