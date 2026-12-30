# Gimnasio de Aritmética por niveles (2026-12-28)

Pedido del usuario: «ajusta y mejora también todos los ejercicios del gimnasio de aritmética, que sean adecuados según el nivel».

## Qué fallaba

- Fuerza y Élite se parecían: casi todos los retos tenían dos pasos, y en los dos el entrenador decía qué cuenta hacer.
- Un reto de Élite se abría con **una** sola de sus lecciones hecha.
- Los pasos muchas veces no se necesitaban entre sí, y muchos eran solo poner fichas.
- Razones tenía seis retos con juegos viejos, prestados del Preuniversitario; Conjuntos, Razones y Potencias, retos genéricos.
- El calentamiento repetía los mismos ejercicios de la lección, con los mismos números.

## Los tres niveles

| | Calentamiento | Fuerza | Élite |
|---|---|---|---|
| Para quién | acaba de ver la lección | ya hizo las lecciones del reto | domina el mundo |
| Qué es | dos ejercicios nuevos **por lección**, con sus juegos y números amables | una situación en **3 pasos** que se encadenan | un problema de verdad en **4 pasos**, que también usa ideas de mundos anteriores |
| Números | pequeños o redondos; una sola idea; sale mentalmente | parecidos a los de la lección | más exigentes, pero nunca cuentas largas por sí mismas |
| El enunciado | dice qué hacer | dice qué se busca en cada paso | el problema trae un dato que sobra, uno que hay que deducir o una condición que cambia el final |
| El entrenador | la pista de siempre | **guía**: qué hacer primero y por qué | **pregunta**: hace pensar en el plan, sin nombrar la cuenta |
| Ayudas | — | 1: la idea; 2: el camino, sin el resultado | 1: una pregunta o un dibujo mental; 2: la idea que falta, sin la cuenta hecha |
| Último paso | — | responde lo que pedía el problema | **decide** (cuál conviene, si alcanza, cuál falla) o **comprueba** por otro camino |
| Se abre | con una lección hecha | con **todas** las lecciones de `after` (`todas`) | con todas las de `after` |

Cada mundo: dos retos de Fuerza y dos de Élite (Razones, tres y tres), que entre todos trabajan **todas** las lecciones del mundo en
cada nivel. Lo revisa `tests/gimnasio-aritmetica.test.js`.

## Guía para escribir un mundo

Archivos (solo estos): `js/gimnasio-ari-<mundo>.js` (se reescribe entero) y, **al final** de `js/courses/aritmetica-<mundo>.js`, las
líneas de `ARI.calienta`. No se tocan otros archivos, ni pruebas, ni `sw.js`, ni paquetes; nada de commit ni push.

```js
{
  ariReto({ id: '<m>-1', level: 2, after: ['ari-<m>-1', 'ari-<m>-2'], title: '…', strategy: '…', problem: '…',
    steps: [
      { t: 'Título del paso', coach: '…', game: 'juego', q: 'enunciado', p: { … }, explain: '…', hints: ['…', '…'], note: 'lo que va al cuaderno' },
      …], answer: '…', wrap: '…' });
  // level: 3 lleva además usa: ['ari-operar-3'] (lecciones de mundos ANTERIORES en el curso cuya idea hace falta de verdad)
}
```

```js
ARI.calienta('ari-<m>-1', [ARI.x('juego', 'enunciado', { … }, 'explicación', 'pista'), ARI.x(…)]);
```

(`ARI.x` es el ayudante con el que ya están escritos los ejercicios de ese archivo: mira ahí su firma exacta.)

Orden del curso: conjuntos, ari-operar, ari-divisibilidad, ari-signos, ari-fracciones, ari-decimales, numeros, razones, potencias,
ari-logaritmos, ari-medidas, ari-problemas. En `conjuntos` no hay mundo anterior: `usa` no va.

Reglas:

1. **Una historia de verdad**: situación concreta y creíble (cifras reales o razonables), que atrape en una frase. Distinta de las de
   la explicación, los ejercicios y la evaluación. Nada inventado presentado como dato histórico. Sin «examen», «Icfes», «UdeA».
2. **Pasos encadenados**: lo que sale en uno se usa en el siguiente (el enunciado del siguiente puede decirlo). El último responde la
   pregunta del `problem`. Los datos del problema bastan para resolverlo sin leer los pasos.
3. **Juegos**: los que ya usan las lecciones del curso (este mundo o los anteriores): `node tools/gimnasio-ari.js <mundo> --juegos`
   los muestra con sus datos. No se crean juegos. **Ninguno se repite** entre los pasos de los retos guiados del mundo. Fuerza: al
   menos un paso que no sea poner fichas (`[rotula]`); Élite: al menos dos. Lee el código del juego (`js/games/`) antes de usarlo:
   qué parámetros exige, sus topes y si con tus datos el dibujo cabe y sus avisos siguen siendo ciertos. Datos puros, sin funciones
   dentro de `p` (una función en los datos detiene la publicación).
4. **Los errores típicos se pueden responder**: las fichas que sobran son los resultados de equivocarse de verdad, no números al azar;
   `mira` tiene un aviso útil por hueco y no dice el valor.
5. **Nada regala la respuesta**: ni el título del paso, ni el entrenador, ni las ayudas, ni las etiquetas. En Élite el entrenador
   pregunta (al menos tres de cuatro con «¿…?») y no nombra la operación.
6. **Lo que se usa está enseñado** en las lecciones de `after` o de `usa`. Ni una idea nueva.
7. Textos: `problem` de 90 a 480 letras; `coach` de 40 a 230; `hints` de 30 a 230 y `explain` de más de 40; español de Colombia,
   frases cortas, sin jerga; miles con espacio (`18 700`, en TeX `18\\,700`), decimales con punto; TeX entre `$…$` con barra doble.
   Se trata al estudiante de tú; personas sin suponer su género.
8. **Calentamiento**: dos ejercicios por lección, con dos juegos distintos **de esa lección**, más fáciles que los suyos: números
   pequeños, un paso, la idea central. Con pista y explicación. Datos que no salen en la lección ni en la evaluación.
9. Resuelve cada reto a mano, y con un guion si hay cuentas, antes de darlo por bueno.

Comprobar: `ARI=<mundo> node --test tests/gimnasio-aritmetica.test.js` y `ARI=<mundo> node --test tests/aritmetica-mundos.test.js`;
`node tools/gimnasio-ari.js <mundo>` para releerlo completo como lo verá el estudiante.
