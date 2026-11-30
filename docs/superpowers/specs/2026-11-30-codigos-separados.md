# Códigos separados en el panel (2026-11-30)

Pedido: separar en «Códigos» los de cada institución (aparte gestor, docentes y estudiantes) de los de clientes que compraron un curso
por su cuenta, y filtrar estos por curso y fecha, con el más reciente primero.

## Regla (pura, `admin/codigos.js`)

- **Institución**: el código figura en su equipo (`institucion_admin 'lista'`) o en sus estudiantes (`institucion 'panel'`, el mismo
  que ve el gestor).
- **Clientes**: los demás con un pago anotado (`admin 'pagos'`) o un curso de tipo pago. Ordena la última compra; sin pago anotado, la
  fecha de creación. Con un curso elegido manda la fecha de la compra de ese curso.
- **Otros**: pruebas y códigos sin curso. Cada código cae en un solo lugar.

La consulta del portal no entrega el código de un estudiante retirado, en pausa o con cuenta propia. La migración
`20261130000002_codigos_de_institucion.sql` (solo lectura, solo administradores) lo resuelve: con ella la pantalla pone cada código en
su institución con una sola consulta. **Aplicada en producción el 2026-11-30** (comprobado: el administrador recibe los 20 códigos de
las 3 instituciones; un estudiante recibe «Solo administradores» y sin sesión no se puede llamar). Si fallara, la pantalla usa el
panel de cada institución y lo avisa.

## Pruebas

`tests/admin-codigos.test.js`.
