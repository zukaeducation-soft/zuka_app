# Cada docente gestiona solo los simulacros de su componente (2026-12-01)

Pedido: «cada docente asignado en una institución gestiona solo los simulacros de su componente asignado».

Lo que ya había: la base (`privado.docencia`) solo le entrega a un docente los simulacros, resultados, observaciones y avisos de los componentes y grupos que tiene asignados; no abre ni borra los de otro componente (pruebas en `supabase/tests/docentes.test.sql`).

Lo que faltaba:
- **Gestionar todos los de su componente.** Editar, borrar y dar otro intento exigían ser el autor; si el gestor (u otro docente que antes tuvo el componente) creaba uno, el responsable no podía manejarlo. Migración `20261201000008_simulacros_por_componente.sql`: lo gestiona quien responde por ese componente en todos los grupos del simulacro. Si otro docente responde por alguno de esos grupos, solo el gestor. `mio` en `datos` dice lo mismo.
- **La pantalla también lo aplica** (`instituciones/portal/docente.js`): `simPuede(s)` = lo que dice la base (`mio`) y la regla pura `instSimPuede(s, asignaciones, todo)` de `js/instituciones.js`. La lista solo muestra sus componentes y el detalle de otro componente no se abre, aunque llegue por enlace.
- El portal de ejemplo calcula `mio` como la base.

Pruebas: `tests/simulacros-componente.test.js` y 4 nuevas en `supabase/tests/docentes.test.sql` (pgTAP 220 de 220 con pglite).

**Pendiente:** correr la migración en Supabase (proyecto `zuka`). Hasta entonces la pantalla se guía por `mio`, así que el docente sigue sin ver «Editar» en los que no creó, pero nada falla.
