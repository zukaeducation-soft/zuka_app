# Preicfes · Sociales y Ciudadanas · mundo base «Derechos y Diversidad»

Segundo mundo de base de Sociales (spec `2026-11-30-preicfes-formato-unico`). Va entre Constitución y Estado y Participación y
Control. En el temario se llamaba «Derechos, Deberes y Diversidad»; el mapa admite hasta 26 letras, por eso el nombre es más
corto. Mundo `icf-sc-ciudadania`, tres lecciones con el formato único:
- tres tramos;
- siete ejercicios repartidos 2-3-2;
- el octavo juego, al calentamiento del gimnasio.

## Lecciones

| Lección | Texto de los ejercicios | Tramo 1 | Tramo 2 | Tramo 3 |
|---|---|---|---|---|
| `icf-sc-ciudadania-1` Derecho, deber o favor | «Derecho, deber o favor» (Camila y su certificado) | qué es un derecho; derecho, deber o favor | un derecho se exige; derechos y deberes van juntos | los derechos tienen límites; examen: responder una petición no es un favor |
| `icf-sc-ciudadania-2` El Estado completo: niveles, cortes y Registraduría | «Quién decide qué en Colombia» | un Estado por niveles; quién gobierna y qué norma expide cada corporación | las altas cortes; la organización electoral | cada nivel en su asunto; examen: dónde se saca la cédula |
| `icf-sc-ciudadania-3` Un país diverso | «Un país de muchas voces» (la sala de diversidad de un museo) | pluriétnico y multicultural; los grupos étnicos | las lenguas; resguardos, títulos colectivos y consulta previa | igualdad sin discriminación; examen: consulta previa |

Las explicaciones están en `js/explora-icf-sc-ciudadania.js`, con ilustraciones XLAB:
- la ventanilla, con la petición;
- los niveles del Estado, con sus autoridades y sus normas;
- la pared de saludos en varias lenguas.

Los «Tu turno» se hacen con fichas y notas al margen revueltas. Solo la práctica del examen trae opciones A–D.

## Ejercicios

Ocho juegos de lectura por lección sobre su texto:
- **ciudadania-1:** `genero-o-cita`, `pinta-tipos`, `comprueba-apuesta`, `pilares`, `pasos-del-proceso`, `dice-deduce`, `sella-parrafo` · gimnasio `tacha-resumen`.
- **ciudadania-2:** `genero-o-cita` (nivel de cada autoridad), `ajusta-alcance` (acuerdos, ordenanzas, cuatro años), `pinta-tipos` (altas cortes), `comprueba-apuesta` (Registraduría frente al Consejo Nacional Electoral), `donde-mirar`, `dice-deduce`, `sella-parrafo` · gimnasio `tacha-resumen`.
- **ciudadania-3:** `genero-o-cita` (grupos étnicos), `ajusta-alcance` (lenguas oficiales), `comprueba-apuesta` (el resguardo no se vende), `pinta-tipos` (resguardo, título colectivo, consulta previa), `pilares`, `dice-deduce` (no discriminación), `sella-parrafo` · gimnasio `todo-o-parte`.

## Evaluación, gimnasio y ruta

- **Evaluación:** otro texto, «La jornada de documentos en el resguardo», con tres preguntas A–D por lección y las respuestas repartidas.
- **Gimnasio:** `js/gimnasio-icf-ciudadania.js`, con dos retos:
  - de Fuerza: «La ruta escolar de la vereda»;
  - de Élite: «La feria de las lenguas».
- **Ruta:**
  - `icf-sc-ciudadania-1` recuerda `icf-sc-constitucion-2`, la lección de los mecanismos;
  - `icf-sc-participacion-1` ahora recuerda `icf-sc-ciudadania-2`: la Registraduría y las elecciones.

## Datos que se usan

- **Constitución de 1991:**
  - artículo 7: diversidad étnica y cultural;
  - artículo 10: lenguas oficiales en sus territorios;
  - artículo 13: igualdad;
  - artículo 95: deberes.
- **Grupos étnicos reconocidos:** indígenas, comunidades negras o afrocolombianas, raizales, palenqueros y Rrom.
- **Lenguas:** más de sesenta lenguas indígenas.
- **Niveles del Estado:**
  - el Congreso expide leyes, la asamblea ordenanzas y el concejo acuerdos;
  - presidente, gobernadores y alcaldes se eligen para cuatro años.
- **Altas cortes:**
  - la Corte Constitucional, guarda de la Constitución;
  - la Corte Suprema, en lo penal, civil y laboral;
  - el Consejo de Estado, en los conflictos con el Estado.
- **Organización electoral:**
  - la Registraduría organiza las elecciones y expide la tarjeta de identidad y la cédula;
  - el Consejo Nacional Electoral vigila a los partidos y las campañas.

## Peso del arranque

El tope de `tests/paquetes.test.js` subió a 6 050 KB, con una nota: cada mundo de Sociales agrega unos 45 KB de datos al arranque.
Sigue pendiente cargar los datos de las lecciones por curso, como ya se hace con los juegos.

## Revisión independiente (aplicada)

Sin errores críticos. Se corrigió:
- «tres altas cortes» (hay cuatro: ahora son tres de las altas cortes);
- un ejercicio de la lección 3 pedía las lenguas antes de enseñarlas;
- «responder la petición» salía como derecho y como deber: ahora la explicación enseña el punto de vista (lo que te deben es tu
  derecho; lo que te toca, tu deber);
- respuestas buenas que se marcaban mal (la Corte Constitucional y la cédula también están en el último párrafo);
- «demanda al gobernador» (ahora «una decisión de la gobernación»);
- pistas que regalaban la respuesta;
- el inglés, que es oficial en San Andrés (ahora la ficha es portugués);
- la tutela solo protege derechos fundamentales;
- ejemplos de la explicación demasiado parecidos a los ejercicios.
