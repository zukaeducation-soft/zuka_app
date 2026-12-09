// Clase con tutor de icf-sc-bases-1 (el tiempo en la historia: fechas, romanos, décadas, siglos, restas y épocas de Colombia).
// Antes de cada explicación va una predicción con cosas de la vida diaria (la edad, el barrio, los cumpleaños).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-bases-1'] = {
    saludo: 'Hoy vas a ubicar cualquier hecho en el tiempo: su siglo, cuánto pasó y en qué época de Colombia cae. Yo pregunto y tú adivinas antes de ver.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('¿Cuál de estas cosas es un **hecho** histórico?', [
        no('El año 1991', 'Un año es solo una marca en el calendario. ¿Qué pasó en ese año?'),
        si('Que se estrenó una Constitución'),
        no('Lo que crees que pasará mañana', 'Un hecho ya ocurrió. ¿Lo de mañana ya pasó?'),
      ], 'Hecho y fecha van juntos. Mira.'),
      2: q('La tienda abrió en 1912 y el colegio en 1968. ¿Cuál es más antiguo?', [
        no('El colegio, porque su número es más grande', 'Un número más grande quiere decir más tarde. ¿Quién llegó primero al pueblo?'),
        si('La tienda'),
        no('Son igual de antiguos', 'Entre los dos hay más de cincuenta años. ¿Abrieron el mismo año?'),
      ], 'El número del año lo delata.'),
      4: q('En números romanos, I vale 1 y V vale 5. ¿Cuánto vale **IV**?', [
        no('6', 'Eso pasaría si la I fuera detrás, como en VI. Fíjate de qué lado está la I.'),
        si('4'),
        no('15', 'No se ponen las cifras una al lado de la otra como en nuestros números. Las letras se suman o se restan.'),
      ], 'Veamos cómo se leen.'),
      6: q('¿Cuántos años tiene una **década**?', [
        no('Cien', 'Cien años es otra medida, más larga. Piensa en «decena».'),
        si('Diez'),
        no('Mil', 'Mil años es un milenio. La década se parece a la palabra «decena».'),
      ], 'Año, década y siglo: tres medidas.'),
      8: {
        antes: [{ elige: '¿En qué año **empieza** el siglo XIII?', opciones: [
          no('1200', 'Ese año cierra el siglo anterior. Recuerda: el primer siglo empezó en el año 1, no en el 0.'),
          si('1201'),
          no('1300', 'Ese es el último año del siglo XIII, no el primero.'),
        ], bien: 'Siglo y década no empiezan igual. Mira.' }],
        despues: [{ vamos: 8, otra: 'Piensa en contar cien monedas empezando en 1: la moneda cien cierra la bolsa y la 101 abre la siguiente. Los siglos se cuentan igual.' }],
      },
      10: {
        antes: [{ elige: 'En el año 250, ¿cuántos siglos completos ya pasaron?', opciones: [
          no('Tres', 'Para tres completos habría que llegar al año 300. ¿Ya llegó?'),
          si('Dos'),
          no('Dos y medio, así que vas en el II', 'Ojo: aquí te preguntan cuántos ya terminaron, no en cuál vas. ¿Cuántos tramos de cien caben enteros hasta el 250?'),
        ], bien: 'De ahí sale el truco de sumar uno.' }],
        despues: [{ vamos: 10, otra: 'Es como los pisos de un edificio de cien escalones cada uno: si ya subiste dos pisos completos, estás caminando en el tercero.' }],
      },
      11: { antes: [{ solo: 'cero', di: 'Recuerda la edad: con 15 años cumplidos vas en tu año 16. Con los siglos es igual: la primera cifra son los que ya pasaron.' }] },
      12: q('¿De qué siglo es 1492?', [
        no('Siglo XIV', 'Te quedaste con las dos primeras cifras. Con 14 siglos completos, ¿en cuál vas?'),
        si('Siglo XV'),
        no('Siglo XIX', 'Mira solo las dos primeras cifras del año. El 9 y el 2 no cuentan para el siglo.'),
      ], 'Así funciona el truco.'),
      14: q('Los años 1645 y 1688, ¿caen en el mismo siglo?', [
        no('No, porque son años distintos', 'Un siglo guarda cien años. ¿Caben dos años distintos en él?'),
        si('Sí, los dos son del XVII'),
        no('Sí, los dos son del XVI', 'Tapa las dos últimas cifras: quedan 16. Falta un paso.'),
      ], 'Hagamos el truco con calma.'),
      16: q('La radio llegó en 1940 y la televisión en 1975. ¿Cómo sabes cuántos años pasaron?', [
        no('Sumo 1940 más 1975', 'Sumar dos años da un número enorme. ¿Pasaron casi cuatro mil años?'),
        si('Resto 1975 menos 1940'),
        no('Resto 1940 menos 1975', 'Así sale un número negativo. ¿Cuál año debe ir primero en la resta?'),
      ], 'Mira la llave entre los dos años.'),
      18: q('Un puente es de 1876 y el tren llegó en 1913. Si saltas primero hasta 1900, ¿cuánto llevas?', [
        no('76 años', 'Esas son las dos últimas cifras de 1876. ¿Cuánto falta de 76 para llegar a 100?'),
        si('24 años'),
        no('13 años', 'Ese es el segundo salto, de 1900 a 1913. ¿Y el primero?'),
      ], 'Por saltos no te enredas.'),
      19: { pistas: ['Primero salta hasta el año terminado en 00 más cercano.', 'Luego suma lo que falta desde ese año redondo hasta el final.'] },
      20: q('En una línea de tiempo, ¿dónde va la fundación de Bogotá (1538) frente a la Constitución de 1991?', [
        no('A la derecha, porque es muy importante', 'La importancia no decide el lugar. ¿Qué decide el lado en una línea de tiempo?'),
        si('A la izquierda'),
        no('En el mismo punto', 'Hay más de cuatrocientos años entre las dos. Cada año tiene su lugar.'),
      ], 'Mira la línea.'),
      22: q('La escuela es «de la década de 1820» y la imprenta de 1847. ¿Cuál va primero?', [
        no('La imprenta: tiene año exacto', 'Tener año exacto no la hace más antigua. ¿En qué tramo de años cae la década de 1820?'),
        si('La escuela'),
        no('No se puede saber sin el año exacto', 'La década da un tramo: de 1820 a 1829. ¿Ese tramo está antes o después de 1847?'),
      ], 'Ordenemos varios hechos.'),
      23: { antes: [{ solo: 'cero', di: 'Escribe al lado de cada hecho su número de año. Si es una década, piensa en su primer año. Luego ordena del menor al mayor.' }] },
      24: {
        antes: [{ elige: '¿En qué orden van estas épocas de Colombia?', opciones: [
          no('Colonia, Conquista, Independencia, República', 'Para gobernar una tierra, España primero tuvo que tomarla. ¿Qué va antes?'),
          si('Conquista, Colonia, Independencia, República'),
          no('Independencia, Conquista, Colonia, República', 'Para independizarse de España, antes hubo que depender de ella. ¿Cuándo empezó esa dependencia?'),
        ], bien: 'Veamos cada época.' }],
        despues: [{ vamos: 24, otra: 'Piensa en una casa: alguien la toma a la fuerza, después vive en ella mandando, luego los de adentro pelean para echarlo y al final se administran solos.' }],
      },
      26: q('¿De qué siglo es el año 1700?', [
        no('Siglo XVIII', 'El truco de sumar uno falla aquí. ¿1700 abre un siglo o cierra uno?'),
        si('Siglo XVII'),
        no('Siglo XVI', 'Ese siglo terminó en 1600. Te fuiste uno de más hacia atrás.'),
      ], 'Ojo con los años que terminan en 00.'),
      27: { pistas: ['Un año terminado en 00 cierra su siglo: no le sumes uno.', 'El año siguiente, el terminado en 01, sí abre el siglo nuevo.'] },
      28: q('Alguien dice: «1900 fue el primer año del siglo XX». ¿Qué oración lo desmiente?', [
        no('«En 1900 se abrió una escuela»', 'Habla del mismo año, pero ¿dice algo de cuándo empieza el siglo?'),
        si('«1900 fue el último año del siglo XIX»'),
        no('«El siglo XX fue muy largo»', 'Todos los siglos duran cien años. ¿Esa frase choca con la apuesta?'),
      ], 'Desmentir es mostrar que no pueden ser ciertas las dos.'),
      30: q('Texto: «La biblioteca abrió en 1904 y el teatro en 1932». Frase: «la biblioteca es más antigua que el teatro». ¿Cómo lo sabes?', [
        no('El texto lo dice tal cual', 'Busca esa frase en el texto. ¿Aparece «más antigua»?'),
        si('Se deduce comparando los años'),
        no('No está: habría que inventarlo', 'Sí hay de dónde sacarlo. Compara 1904 con 1932.'),
      ], 'Escrito, deducido o sin dónde salir.'),
      32: q('Pregunta: «Todo esto pasó en el siglo XIX, EXCEPTO…». ¿Qué opción buscas?', [
        no('La que sí es del siglo XIX', 'Excepto quiere decir «menos». ¿Buscas las que cumplen o la que sobra?'),
        si('La única que no es del siglo XIX'),
        no('La más antigua de todas', 'La edad no importa aquí. Importa si cumple o no la condición.'),
      ], 'Mira cómo se cazan las intrusas.'),
      34: q('¿Cuál es el último año de la década de 1870?', [
        no('1880', 'Ese año abre la década siguiente. ¿Con qué cifra termina una década?'),
        si('1879'),
        no('1870', 'Ese es el primero. Cuenta diez años desde ahí.'),
      ], 'Cuatro errores que quitan puntos.'),
      36: q('Un hecho pasó entre 1810 y 1819. ¿En qué siglo fue?', [
        no('Siglo XVIII', 'Te quedaste con 18 sin sumar uno. Es el error más común.'),
        si('Siglo XIX'),
        no('Siglo XX', 'Ese empieza en 1901. Te fuiste un siglo hacia adelante.'),
      ], 'Así lo pregunta el examen.'),
      38: { antes: [{ solo: 'cero', di: 'Cumplir 50 años es ir hacia adelante desde el nacimiento: al año de nacer se le suman los años.' }] },
    },
    final: { elige: 'Para cerrar: un fuerte se construyó en 1600 y otro en 1650. ¿Qué es cierto?', opciones: [
      no('Los dos son del siglo XVII', '1600 termina en 00. ¿Abre un siglo o cierra el anterior?'),
      si('El primero es del XVI, el segundo del XVII y entre ellos pasaron 50 años'),
      no('Los dos son del XVI y pasaron 50 años', 'La resta está bien, pero revisa el siglo de 1650: 16 más uno.'),
    ], bien: 'Siglos, el truco del 00 y la resta: ya ubicas cualquier fecha.' },
    nota: 'Las fechas de las épocas son aproximadas: la Conquista, la Colonia y la Independencia no empezaron ni terminaron en un solo día.',
  };
})();
