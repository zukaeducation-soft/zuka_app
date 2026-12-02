# Un solo panel para el gestor del colegio (2026-12-01)

Pedido: «mejora el diseño y la experiencia del usuario gestor del colegio para que tenga el inicio y use un solo panel
principal de gestión, con toda la información de los servicios adquiridos por el colegio». El usuario mostró dos capturas:
la app con «Inicio / Mis cursos / Portal» y, dentro del portal, otro menú con «Inicio / Mis cursos / Portal > Resumen».

## Antes

El gestor tenía tres niveles: el Inicio de la app (un saludo y los cursos), «Mis cursos» y «Portal»; y al entrar al portal,
un segundo menú que repetía «Inicio» y «Mis cursos» y escondía lo suyo bajo «Portal > Resumen».

## Ahora

- **El Inicio del gestor es su panel de gestión.** En la app, `go('home')` lo lleva al portal (`panelGestor()` en
  `js/equipo.js`); el botón «Inicio» de la app se esconde y el del panel toma ese nombre (`portalMarca`). El docente no
  cambia: conserva su Inicio de la app y su menú.
- **Un solo menú** (`menu()` en `instituciones/portal/vivo.js`): «Inicio» (el panel, antes «Resumen»), las secciones de
  siempre sin sangría (Personas, Aprendizaje, Preicfes, Institución), «Ver los cursos» (los cursos como los ve un
  estudiante) y «Tú». En el celular, la primera pestaña es «Inicio» y lleva al panel; en «Más» ya no sale el Inicio de la
  app. El logo lleva al panel.
- **Servicios adquiridos, arriba del panel** (`serviciosH()` en `instituciones/portal/gestor.js`, con la cuenta pura
  `instServicios(D)` de `js/instituciones.js`): estado del contrato, cuatro fichas que llevan a su sección (cupos en uso y
  libres, días de vigencia con su fecha, cursos contratados, equipo activo), aviso cuando quedan 30 días o menos y, debajo,
  cada curso contratado con sus estudiantes y lecciones. Después siguen las cifras de seguimiento de siempre.
- El título pasa de «Seguimiento de la plataforma» a «Panel de gestión» (para el docente sigue igual).

## Pruebas

`tests/gestor-panel.test.js`: la cuenta de servicios (cupos, vigencia, por vencer, vencido, sin datos), el Inicio del gestor
en la app, el menú único del portal y el bloque de servicios antes de las cifras.

## Sin probar en vivo

El panel se revisó con el portal de demostración (`/instituciones/portal/?demo`), en computador y celular. El paso de la app
al panel al entrar con una cuenta real de gestor (el marco dentro de la app) solo está cubierto por las pruebas del código.
