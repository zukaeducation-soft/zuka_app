// Códigos del panel separados (spec 2026-11-30-codigos-separados): los de cada institución (gestor, docentes y estudiantes), los de
// clientes que compraron un curso por su cuenta y los demás. Solo cuentas puras: la pantalla está en panel.js (vCodigos).
// Va antes de panel.js. Se prueba en Node: tests/admin-codigos.test.js.
const codMasNuevo = (a, b) => (a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : a.k.codigo.localeCompare(b.k.codigo));
const codDia = iso => (iso ? new Date(iso).toLocaleDateString('en-CA', { timeZone: 'America/Bogota' }) : '');
// Las instituciones con sus personas, desde la consulta codigos_de_institucion (lista: institucion_admin 'lista').
const codInstituciones = (lista, filas) => (lista || []).map(i => { const suyas = (filas || []).filter(x => x.institucion === i.id); return { id: i.id, nombre: i.nombre, ciudad: i.ciudad, gestores: suyas.filter(x => x.papel !== 'estudiante'), estudiantes: suyas.filter(x => x.papel === 'estudiante') }; });
// ks: lo de admin('codigos'). insts: [{ id, nombre, ciudad, gestores, estudiantes }]. pagos: lo de admin('pagos').
// Cada código cae en un solo lugar. En una fila, `fecha` es la que ordena: la última compra o, si no hay pago anotado, la de creación.
function codSeparar(ks, insts, pagos) {
  const por = new Map(ks.map(k => [k.codigo, k])), suyos = new Set();
  const inst = (insts || []).map(i => {
    const g = { id: i.id, nombre: i.nombre, ciudad: i.ciudad || '', sinEstudiantes: !i.estudiantes, gestor: [], docente: [], estudiante: [] };
    const pon = (donde, q) => { const k = por.get(q.codigo); if (!k || suyos.has(k.codigo)) return; suyos.add(k.codigo); g[donde].push({ k, persona: q.nombre || k.usado_nombre || k.nombre || '', grupo: q.grupo || (q.grupos || []).join(', '), fecha: k.creado_en }); };
    (i.gestores || []).forEach(q => pon(q.papel === 'docente' ? 'docente' : 'gestor', q));
    (i.estudiantes || []).forEach(q => pon('estudiante', q));
    ['gestor', 'docente', 'estudiante'].forEach(r => g[r].sort(codMasNuevo));
    g.ultimo = [...g.gestor, ...g.docente, ...g.estudiante].reduce((t, x) => (x.fecha > t ? x.fecha : t), '');
    return g;
  }).sort((a, b) => (a.ultimo < b.ultimo ? 1 : a.ultimo > b.ultimo ? -1 : a.nombre.localeCompare(b.nombre, 'es')));
  const clientes = [], otros = [], libres = ks.filter(k => !suyos.has(k.codigo));
  // Cada pago va a un solo código: el que dice; si no dice, al primero que usó esa persona.
  const primero = new Map(); [...libres].filter(k => k.usado_por).sort((a, b) => String(a.usado_en || a.creado_en).localeCompare(String(b.usado_en || b.creado_en))).forEach(k => { if (!primero.has(k.usado_por)) primero.set(k.usado_por, k.codigo); });
  const deCodigo = new Map(); (pagos || []).forEach(p => { const c = p.codigo && por.has(p.codigo) ? p.codigo : primero.get(p.usuario); if (c) (deCodigo.get(c) || deCodigo.set(c, []).get(c)).push({ curso: p.curso, fecha: p.creado_en }); });
  libres.forEach(k => {
    const compras = deCodigo.get(k.codigo) || [];
    const cursos = [...new Set([...compras.map(c => c.curso), ...[...(k.concede || []), ...(k.accesos || [])].filter(a => a.tipo === 'pago').map(a => a.curso)])].filter(Boolean);
    const fila = { k, persona: k.usado_nombre || k.nombre || '', grupo: '', cursos, compras, fecha: compras.reduce((t, c) => (c.fecha > t ? c.fecha : t), '') || k.creado_en };
    (cursos.length || compras.length ? clientes : otros).push(fila);
  });
  return { inst, clientes: clientes.sort(codMasNuevo), otros: otros.sort(codMasNuevo) };
}
// Clientes de un curso y entre dos días (hora de Colombia), del más reciente al más viejo. Con un curso elegido manda la fecha de la
// compra de ESE curso.
function codClientes(filas, { curso = '', desde = '', hasta = '' } = {}) {
  return filas.filter(x => !curso || x.cursos.includes(curso))
    .map(x => { if (!curso) return x; const f = x.compras.filter(c => c.curso === curso).reduce((t, c) => (c.fecha > t ? c.fecha : t), ''); return { ...x, fecha: f || x.k.creado_en }; })
    .filter(x => { const d = codDia(x.fecha); return (!desde || d >= desde) && (!hasta || d <= hasta); }).sort(codMasNuevo);
}
// Atajos de fecha: «7» y «30» cuentan hoy; «mes» es desde el día 1.
function codRango(atajo, hoy) {
  if (atajo === 'todo') return { desde: '', hasta: '' };
  const desde = atajo === 'mes' ? `${hoy.slice(0, 8)}01` : new Date(Date.parse(`${hoy}T00:00:00Z`) - (Number(atajo) - 1) * 864e5).toISOString().slice(0, 10);
  return { desde, hasta: hoy };
}
