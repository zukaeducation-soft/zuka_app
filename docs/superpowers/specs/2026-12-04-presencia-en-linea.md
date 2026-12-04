# Presencia: quién usa la app ahora (2026-12-04)

Pedido del usuario: que el administrador de Zuka vea en «Administrar» a los usuarios que están usando la app en ese momento,
con tres estados parecidos a los de Teams: **en línea** (usando la app), **en pausa** y **no conectado**.

## Cómo funciona

- **La app manda un latido** (`js/presencia.js`, después de `cuenta.js`; solo con sesión y nunca en `localhost`, salvo
  `?presencia`): cada 45 s, y de inmediato al cambiar de estado. Dice `activo` si la app está a la vista y hay alguien
  (la misma regla del tiempo de uso, `usoHayAlguien`: un toque en los últimos 3 min o un video corriendo), `pausa` si quedó
  quieta o en segundo plano, y `fuera` al cerrar sesión (`presenciaFuera`, desde `cuentaSalir`). También dice dónde está:
  `leccion:<id>`, `prueba` (evaluación, reto o simulacro) o la pestaña.
- **La base guarda una fila por cuenta** (tabla `presencia`: `usuario`, `visto`, `estado`, `donde`; migración
  `20261204000003_presencia.sql`). Se escribe solo con `presencia_marca(p_estado, p_donde)`, que pone la hora del servidor;
  cada quien lee solo su fila y el administrador todas. `admin_presencia()` (solo administrador) devuelve todas las cuentas
  con su último latido y la hora del servidor.
- **El panel decide el estado** con `presenciaEstado(fila, ahora)` y la hora del servidor:

  | Estado | Regla |
  |---|---|
  | En línea | último latido `activo` de hace 100 s o menos |
  | En pausa | latido `pausa`, o `activo` que se enfrió, de hace 3 min o menos |
  | No conectado | más viejo, `fuera`, o nunca latió |

  Así, quien cierra la app sin cerrar sesión pasa a pausa y a los 3 min sale; quien deja la pestaña abierta en segundo plano
  sigue en pausa (el navegador deja correr el latido una vez por minuto).
- **Pantalla `/admin#enlinea`** (`vEnLinea` en `admin/panel.js`, menú «En línea» bajo Personas, con el número de personas en
  línea junto al nombre): tres cifras, filtro por estado, búsqueda y la lista con un punto de estado sobre las iniciales
  (verde lleno, ámbar, aro gris) más la píldora con el texto, qué hace («En la lección «…»», «En el inicio»…) y la última
  señal. Se refresca sola cada 20 s mientras se mira. De los no conectados se listan los 100 más recientes; buscando salen todos.

## Lo que no hace

- No avisa en tiempo real (no usa Realtime): el retraso máximo es de unos 20 s en el panel más el del latido.
- El portal de instituciones (`/instituciones/portal/`) no manda latido: un gestor o docente aparece solo cuando usa la app.
- No guarda historial: es una sola fila por cuenta. Las horas de uso siguen en `uso_diario`.

## Pruebas

`tests/presencia.test.js` (reglas puras, registro en la app, forma de la migración y del panel). Maqueta con datos inventados:
`/tests/admin-maqueta.html#enlinea`.

## Estado

Código subido el 2026-12-04 y **migración aplicada en Supabase ese mismo día** (con permiso del usuario; se comprobó RLS,
que solo se escribe por la función y que la lista se niega a quien no es administrador).
