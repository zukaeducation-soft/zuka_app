// Clase con tutor de icf-sc-economia-2 (inflación, salario real, tasa de interés, desempleo, informalidad, pobreza y desigualdad).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-economia-2'] = {
    saludo: 'Hoy vas a entender por qué la plata rinde menos, quién cuenta como desempleado y por qué un promedio puede engañar. Yo pregunto; tú apuestas primero.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Hace un año tu mercado costaba 15 000 pesos y hoy cuesta 18 000 pesos. Tienes el mismo billete de antes. ¿Qué pasa?', [
        no('Alcanza igual: el billete vale lo mismo', 'El billete dice el mismo número, pero el mercado costó más. ¿Te alcanza para todo?'),
        si('Ahora llevas menos cosas'),
        no('Llevas más, porque el billete sube con los precios', 'Los billetes no cambian su número solos. ¿Quién subió: el billete o los precios?'),
      ], 'Eso tiene nombre: inflación.'),
      2: q('Tu sueldo no cambia en un año y los precios suben 8 %. ¿Qué pasa con lo que puedes comprar?', [
        no('Nada: el recibo dice lo mismo', 'El recibo dice los mismos pesos, pero cada cosa cuesta más. ¿Te alcanza para lo mismo?'),
        si('Puedes comprar menos'),
        no('Puedes comprar más', 'Para comprar más, tu sueldo tendría que subir más que los precios. Aquí no subió.'),
      ], 'Pesos en el recibo frente a cosas que compras: mira.'),
      4: { antes: [{ solo: 'cero', di: 'Si los precios subieron 10 %, el salario tiene que subir lo mismo para comprar igual. Mira la cuenta de canastas mientras mueves.' }] },
      6: {
        antes: [{ elige: 'Un producto pasa de 10 000 a 12 000 pesos. ¿Contra qué precio se compara la subida para sacar el porcentaje?', opciones: [
          no('Contra el precio nuevo, 12 000 pesos', 'Si comparas con el nuevo, la subida se ve más pequeña. ¿Desde dónde empezó a subir?'),
          si('Contra el precio de antes, 10 000 pesos'),
          no('Contra la suma de los dos', 'Sumar los dos precios no tiene sentido aquí. La subida se mide desde un punto de partida.'),
        ], bien: 'Esa es la clave. Mira la cuenta.' }],
        despues: [{ vamos: 6, otra: 'Si medías 150 cm y ahora mides 165 cm, creciste 15 cm de los 150 que tenías: un 10 %. Siempre se compara con lo que había al empezar.' }],
      },
      7: { pistas: ['Saca primero cuántos pesos subió.', 'Compara esos pesos con el precio que tenía antes: ¿qué parte son?'] },
      8: {
        antes: [{ elige: 'El Banco de la República sube la tasa de interés. ¿Qué crees que hace la gente con los créditos?', opciones: [
          no('Pide más, porque los bancos ganan más', 'Que el banco gane más no le conviene a quien pide prestado. ¿Le sale más caro o más barato?'),
          si('Aplaza compras a crédito'),
          no('Nada: la tasa no afecta a la gente', 'La tasa es lo que cuesta prestar. Si cambia, cambia la cuota de una moto o una casa.'),
        ], bien: 'Sigue la cadena hasta los precios.' }],
        despues: [{ vamos: 8, otra: 'Es como bajarle el fuego a una olla que hierve: la calma, pero también se cocina más lento todo lo demás, como el empleo.' }],
      },
      10: q('Andrés no trabaja y tampoco está buscando trabajo: estudia. ¿Cuenta como desempleado?', [
        no('Sí: no trabaja', 'No trabajar no basta. ¿Qué tiene que hacer alguien para contar como desempleado?'),
        si('No: no está buscando'),
        no('Sí, pero como informal', 'Informal es quien trabaja sin contrato. Andrés ni trabaja ni busca.'),
      ], 'Mira quién entra en la cuenta.'),
      11: { antes: [{ solo: 'cero', di: 'La tasa de desempleo se saca solo con los que trabajan y los que buscan. Los que no buscan se quedan por fuera de la cuenta.' }], pistas: ['Suma solo los que trabajan y los que buscan.', 'Divide los que buscan entre esa suma.'] },
      12: q('Alguien vende tintos en la calle todos los días, sin contrato. Para la encuesta de empleo, ¿qué es?', [
        no('Desempleado, porque no tiene contrato', 'Tiene un trabajo, aunque sea informal. ¿Busca y no encuentra?'),
        si('Ocupado, en la informalidad'),
        no('No cuenta para nada', 'Sí cuenta: trabaja todos los días. Lo que le falta es protección, no trabajo.'),
      ], 'Informal no es desempleado. Mira por qué igual es un problema.'),
      14: q('Dos pueblos tienen el mismo ingreso promedio. ¿Quiere decir que la gente vive igual en los dos?', [
        no('Sí: el promedio lo dice todo', 'Si una persona gana 91 y nueve ganan 1, el promedio es 10. ¿Viven todos con 10?'),
        si('No: el reparto puede ser muy distinto'),
        no('Sí, si tienen la misma población', 'Igual número de gente no dice cómo se reparte la plata. Mira el reparto.'),
      ], 'Cuánto falta y cómo se reparte son preguntas distintas.'),
      16: q('Un hogar tiene ingreso para comer, pero no tiene agua potable y los niños no van a la escuela. ¿Es pobre?', [
        no('No: si come, no es pobre', 'La comida es una parte. ¿Qué le falta a esa casa y a esos niños?'),
        si('Sí, en otras dimensiones de la vida'),
        no('Solo si gana menos que el promedio', 'Compararse con el promedio no mide el agua ni la escuela. Mira lo que le falta.'),
      ], 'Mira las cinco cosas que se miden.'),
      18: {
        antes: [{ elige: 'Este mes la comida sube mucho más que lo demás. ¿A quién crees que golpea más?', opciones: [
          no('A todos igual: la inflación es una sola cifra', 'La cifra es un promedio. ¿Todos gastan lo mismo en comida?'),
          si('Al hogar que gasta casi todo en comida'),
          no('Al hogar rico, porque compra más cosas', 'Compra más, pero la comida es poquito de su gasto. ¿Para quién es casi todo?'),
        ], bien: 'Mira qué compra cada hogar.' }],
        despues: [{ vamos: 18, otra: 'Si sube la gasolina, le duele más al taxista que a quien casi no sale de casa, aunque la subida sea la misma para los dos.' }],
      },
      20: q('Doña Marta debe una cuota fija de su casa y llega una inflación alta. ¿Qué le pasa a esa deuda?', [
        no('Pesa más, porque todo sube', 'La cuota no cambia, pero los precios y quizá su sueldo sí. ¿Esa cuota pesa más o menos?'),
        si('Pesa un poco menos frente a los precios'),
        no('Desaparece', 'La deuda sigue; tiene que pagarla. Solo cambia cuánto le cuesta en comparación.'),
      ], 'La inflación no le quita a todos igual.'),
      21: { pistas: ['Piensa en alguien cuyo ingreso no se mueve aunque todo suba.', 'Quien puede subir sus propios precios se defiende. ¿Quién no puede?'] },
      22: q('Una vendedora ambulante trabaja todos los días. ¿Cuenta como desempleada?', [
        no('Sí, porque no tiene contrato', 'No tener contrato no es no tener trabajo. ¿Busca trabajo o ya trabaja?'),
        no('Sí, porque gana poco', 'Ganar poco es otro problema. Desempleado es quien busca y no encuentra.'),
        si('No: es informal'),
      ], 'Mira cómo se descartan las demás.'),
      23: { pistas: ['Si alguien deja de buscar, sale de la cuenta del desempleo.', 'Que la tasa no cambie no prueba que haya más empleo.'] },
      24: { pistas: ['Si la tasa baja, ¿los créditos salen más caros o más baratos?', 'Con créditos baratos, la gente compra más. ¿Qué les pasa a los precios?'] },
    },
    final: { elige: 'Para cerrar: el sueldo de Juan sube 4 % y la inflación del año es 7 %. Su papá dice que Juan está mejor. ¿Qué le respondes?', opciones: [
      no('Tiene razón: subió el sueldo', 'Subió en pesos. Pero ¿qué subió más rápido: el sueldo o los precios?'),
      si('Juan puede comprar menos que antes'),
      no('Juan quedó igual', 'Quedaría igual si el sueldo subiera lo mismo que los precios. Aquí no.'),
    ], bien: 'Pesos y compras, quién busca trabajo y cómo se reparte: ya lees la economía de un hogar.' },
    nota: 'Las cifras son ejemplos redondos. La inflación y el desempleo oficiales se miden con encuestas más complejas.',
  };
})();
