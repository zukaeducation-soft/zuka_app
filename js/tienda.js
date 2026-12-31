// Tienda: pestaña con el catálogo (cursos, paquetes, libros, asesorías) y mis pedidos (spec 2026-11-24-tienda-libros). El
// pedido (dirección, total y pago) se hace en una capa propia (#tienda) sobre la app.
// El precio lo pone la base al crear el pedido (crear_pedido); aquí solo se muestra. Se paga por fuera y el administrador
// confirma en el panel.

// ---------- lógica pura ----------
// Los libros no se venden sueltos, solo el paquete (spec 2026-11-25-paquete-libros).
const libroSuelto = a => ['fisico', 'digital'].includes(a.tipo) && ((a.da || {}).fisicos || (a.da || {}).libros || []).length === 1;
const tiendaPrecio = (a, conPlan) => (conPlan && a.precio_plan != null ? a.precio_plan : a.precio);
const tiendaFisicos = (items, arts) => items.reduce((t, x) => t + ((arts.find(a => a.id === x.id) || { da: {} }).da.fisicos || []).length * x.cantidad, 0);
// Cuentas del carrito: { subtotal, fisicos, envio, total }. `items`: [{ id, cantidad }].
function tiendaCuenta(items, arts, conPlan, zona) {
  const subtotal = items.reduce((t, x) => { const a = arts.find(y => y.id === x.id); return t + (a ? tiendaPrecio(a, conPlan) || 0 : 0) * x.cantidad; }, 0);
  const fisicos = tiendaFisicos(items, arts), envio = fisicos && zona ? zona.precio * Math.ceil(fisicos / 8) : 0;
  return { subtotal, fisicos, envio, total: subtotal + envio };
}
const PEDIDO_ESTADO = { pendiente: ['warn', 'Por pagar'], pagado: ['ok', 'Pagado'], preparando: ['ok', 'En preparación'], enviado: ['ok', 'Enviado'], entregado: ['ok', 'Entregado'], cancelado: ['', 'Cancelado'] };
const pedidoTexto = p => `Hola, hice el pedido ${p.id} en Zuka: ${p.items.map(x => `${x.cantidad > 1 ? `${x.cantidad} × ` : ''}${x.nombre}`).join(', ')}. Total: ${cop(p.total)}${p.envio ? ` (incluye envío a ${p.direccion.ciudad})` : ''}.${p.codigo ? ` Mi código es ${muestraCodigo(p.codigo)}.` : ''}`;
const direccionError = d => [['nombre', 'Escribe quién recibe.'], ['telefono', 'Escribe el celular de quien recibe.'], ['departamento', 'Escribe el departamento.'], ['ciudad', 'Escribe la ciudad o el municipio.'], ['direccion', 'Escribe la dirección.']]
  .map(([campo, texto]) => (String(d[campo] || '').trim() ? null : { campo, texto })).find(Boolean) || null;

// ---------- datos ----------
// Tienda.* se llena al entrar (artículos, envíos y libros son públicos; lo demás es de la cuenta).
// Libros a la vista (pedido del 2026-12-04: por ahora no). `venta`: la tienda ofrece libros (paquetes, pestaña y sección);
// `ocultos`: cursos cuyos libros no salen dentro del curso ni en «Mis libros». La portada tiene su propio interruptor (PZ_VER en js/presentacion.js).
const LIBROS_VER = { venta: false, ocultos: ['preicfes', 'preuda'] };
const artConLibros = a => ((a.da || {}).fisicos || (a.da || {}).libros || []).length > 0;
const Tienda = { arts: [], envios: [], libros: [], mios: [], propios: [], saldo: { general: 0, universidad: 0, grupo: 0 }, pedidos: [], carro: {}, vista: 'todo', cargada: false };
async function tiendaCarga() {
  if (!Cuenta.sb) return false;
  const [a, e, l] = await Promise.all([Cuenta.sb.from('articulos').select('*'), Cuenta.sb.from('envios').select('*'), Cuenta.sb.from('libros').select('*')]);
  if (a.error || e.error || l.error) return false;
  const orden = (x, y) => x.orden - y.orden;
  Tienda.libros = l.data.sort((x, y) => x.id - y.id);
  // Lo digital no se vende hasta que sus libros estén subidos y publicados.
  const listo = x => (x.da.libros || []).every(id => Tienda.libros.some(b => b.id === id && libroListo(b)));
  Tienda.arts = a.data.filter(x => x.activo && x.precio != null && !libroSuelto(x) && listo(x) && (LIBROS_VER.venta || !artConLibros(x))).sort(orden);
  Tienda.envios = e.data.filter(x => x.activo).sort(orden);
  Tienda.cargada = true;
  return tiendaMios();
}
async function tiendaMios() {
  if (!Cuenta.sb || !Cuenta.user) { Tienda.mios = []; Tienda.propios = []; Tienda.pedidos = []; return true; }
  const uid = Cuenta.user.id;
  const [m, s, p, a] = await Promise.all([Cuenta.sb.from('libros_acceso').select('libro,hasta').eq('usuario', uid), Cuenta.sb.rpc('mi_saldo'), Cuenta.sb.from('pedidos').select('*').eq('usuario', uid),
    Cuenta.sb.from('accesos').select('curso,tipo,hasta').eq('usuario', uid)]);   // lo propio, sin mezclar con lo de la institución
  if (!Cuenta.user || Cuenta.user.id !== uid) return false;
  if (m.data) Tienda.mios = m.data.filter(x => vigente(x.hasta, Date.now()));
  if (a.data) Tienda.propios = a.data;
  if (s.data) Tienda.saldo = s.data;
  if (p.data) Tienda.pedidos = p.data.sort((x, y) => y.id - x.id);
  return true;
}
// Los libros de un curso vienen con él (pedido del 2026-11-30): con un pago propio y vigente (no la prueba ni el contrato de una
// institución) se leen sin activarlos aparte. El servidor lo comprueba igual (privado.puede_leer). Pura.
const librosDeCurso = (libros, propios, ahora) => (libros || []).filter(l => l.curso && (propios || []).some(a => a.curso === l.curso && a.tipo === 'pago' && !!a.hasta && vigente(a.hasta, ahora)));
const libroTengo = id => Tienda.mios.some(x => x.libro === id) || librosDeCurso(Tienda.libros, Tienda.propios, Date.now()).some(l => l.id === id);
const libroMio = id => cuentaEsAdmin() || libroTengo(id);
const cursoLibro = l => l.curso || 'preuda';   // antes de la migración, los cuatro del Preuniversitario
// ¿El curso trae libros que ya se pueden leer?
const cursoTraeLibros = id => Tienda.libros.some(l => l.curso === id && libroListo(l));
const libroListo = l => l.publicado && l.version > 0 && l.paginas > 0;
const conPlan = () => tienePago((Cuenta.accesos || []).filter(a => !a.institucion));   // lo que da una institución no es una compra
const carroItems = () => Object.entries(Tienda.carro).filter(([id]) => Tienda.arts.some(a => a.id === id)).map(([id, cantidad]) => ({ id, cantidad }));

// ---------- pestaña ----------
function tiendaAtras() {   // botón atrás (js/back.js): cierra el libro o el pedido
  if (sheetIsOpen || dialogOpen()) return false;
  if (lectorAtras()) return true;
  const el = $('#tienda');
  if (!el) return false;
  if (el.dataset.paso !== 'enviando') { tiendaCerrar(); if (tab === 'tienda') tiendaPinta(); }   // enviando: se está creando el pedido
  return true;
}
function tiendaCerrar() { const el = $('#tienda'); if (!el) return; el.remove(); tiendaInerte(false); }
function tiendaInerte(on) { ['#topbar', '#view', '#tabbar'].forEach(s => { const x = $(s); if (x) x.inert = on; }); }
function openTienda(vista = 'todo') {
  if (cuentaDeColegio()) return colegioAvisa();
  closeSheet(false); tiendaCerrar();
  Tienda.vista = vista === 'cursos' ? 'todo' : vista;
  go('tienda'); view.scrollTop = 0;
}
// La pinta go('tienda'); los datos se ponen al día cada vez que se entra.
function renderTienda() {
  Tienda.fallo = false; tiendaPinta('', false);
  tiendaCarga().catch(() => false).then(ok => {
    if (tab !== 'tienda' || lector || $('#tienda')) return;
    Tienda.fallo = !ok && !Tienda.cargada; tiendaPinta('', false);
  });
}
const tiendaPortada = (id, cls = '') => `<img class="td-portada ${cls}" src="brand/libros/${id}.webp" alt="" width="180" height="255" loading="lazy">`;
// Las horas son para cursos comprados: se venden a quien tiene uno o lo lleva en el mismo pedido.
const tiendaHorasOk = () => conPlan() || cuentaEsAdmin() || carroItems().some(x => (Tienda.arts.find(a => a.id === x.id).da.cursos || []).length);
// `suave`: botón con borde, para lo que no es lo principal de la pantalla (una sola acción en azul).
const tiendaBoton = (a, suave = false) => `<span class="td-ctl" data-ctl="${esc(a.id)}"${suave ? ' data-suave' : ''}>${tiendaBotonIn(a, suave)}</span>`;
function tiendaBotonIn(a, suave = false) {
  const n = Tienda.carro[a.id] || 0;
  // quien ya los lee por su curso no tiene por qué pagar el paquete digital
  if (a.tipo === 'digital' && !n && ((a.da || {}).libros || []).length) {
    const delCurso = librosDeCurso(Tienda.libros, Tienda.propios, Date.now()).map(l => l.id);
    if (a.da.libros.every(id => delCurso.includes(id))) return '<small class="td-plan td-solo">Ya los tienes con tu curso</small>';
  }
  if (a.tipo === 'asesoria' && !n && !tiendaHorasOk()) return '<small class="td-plan td-solo">Se separan con un curso comprado</small>';
  if (!n) return `<button class="btn sm ${suave ? 'ghost' : 'main brand'} td-add" type="button" data-mas="${a.id}">${TD_CARRITO}<span>Añadir</span><span class="td-sr"> ${esc(a.nombre)} al carrito</span></button>`;
  return a.tipo === 'fisico' || a.tipo === 'asesoria'
    ? `<span class="td-cant" role="group" aria-label="Cantidad de ${esc(a.nombre)}"><button type="button" data-menos="${a.id}" aria-label="Quitar uno">−</button><b>${n}</b><button type="button" data-mas="${a.id}" aria-label="Añadir uno"${n >= 10 ? ' disabled' : ''}>+</button></span>`
    : `<span class="td-enc">${ICON.check}<span>En el carrito</span></span><button class="td-quita" type="button" data-menos="${a.id}" aria-label="Quitar ${esc(a.nombre)} del carrito">Quitar</button>`;
}
function tiendaPrecioHTML(a) {
  const p = tiendaPrecio(a, conPlan());
  return `<strong class="td-precio">${p !== a.precio ? `<s>${cop(a.precio)}</s> ` : ''}${cop(p)}</strong>${a.precio_plan != null && !conPlan() ? `<small class="td-plan">${cop(a.precio_plan)} si ya tienes plan</small>` : ''}`;
}
const tiendaDe = tipo => Tienda.arts.filter(a => a.tipo === tipo);
// Lo que costaría por separado lo que trae un paquete (0 si algo no se vende aparte): el ahorro es de verdad. Los libros cuentan como su paquete.
function tiendaSuelto(a, arts, productos, plan = false) {
  const d = a.da || {}, vale = x => (x ? tiendaPrecio(x, plan) : NaN), juego = (tipo, k, ids) => vale(arts.find(x => x.id !== a.id && x.tipo === tipo && !((x.da || {}).cursos || []).length && ((x.da || {})[k] || []).join() === ids.join()));
  const partes = [...(d.cursos || []).map(c => (productos || []).filter(p => p.curso === c && p.activo && p.dias === d.dias).map(p => p.precio)[0]),
    // Los digitales que acompañan a los mismos impresos van de regalo: no se cuentan.
    ...((d.fisicos || []).length ? [juego('fisico', 'fisicos', d.fisicos)] : (d.libros || []).length ? [juego('digital', 'libros', d.libros)] : []),
    ...(d.horas ? [vale(arts.find(x => x.id !== a.id && x.tipo === 'asesoria' && x.da.horas === 1 && x.da.horas_tipo === d.horas_tipo)) * d.horas] : [])];
  return partes.length > 1 || (d.horas > 1) ? (partes.every(Number.isFinite) ? partes.reduce((x, y) => x + y, 0) : 0) : 0;
}
const tiendaAhorro = a => Math.max(0, tiendaSuelto(a, Tienda.arts, Cuenta.productos, conPlan()) - tiendaPrecio(a, conPlan()));
const tiendaAhorroHTML = a => { const n = tiendaAhorro(a); return n >= 1000 ? `<span class="td-ahorro">Ahorras ${cop(n)}</span>` : ''; };
const tiendaCheck = xs => `<ul class="td-check">${xs.filter(Boolean).map(x => `<li>${ICON.check}<span>${x}</span></li>`).join('')}</ul>`;
// Pila de libros en perspectiva.
const tiendaPila = ids => `<span class="td-pila" aria-hidden="true">${ids.map((id, i) => `<span class="td-tomo" style="--i:${i - (ids.length - 1) / 2}">${tiendaPortada(id)}</span>`).join('')}</span>`;

// Paquete: lo que trae y su precio. `top`: el recomendado, el único con el botón en azul.
function tiendaPaqHTML(a, top) {
  const d = a.da || {}, cs = (d.cursos || []).map(id => COURSES.find(c => c.id === id)).filter(Boolean), meses = Math.round((d.dias || 0) / 30), ls = d.libros || d.fisicos || [];
  return `<article class="td-paq${top ? ' top' : ''}${Tienda.carro[a.id] ? ' on' : ''}" data-art="${esc(a.id)}">
    <span class="td-figs" aria-hidden="true">${ls.length ? tiendaPila(ls) : cs.map(c => courseArt(c, 'xl')).join('')}</span>
    <div class="td-cont">${top && a.destacado ? '<p class="td-rec">Recomendado</p>' : ''}<h3>${esc(a.nombre)}</h3>
      ${tiendaCheck([...cs.map(c => `${esc(c.name)}${tiendaTrae(c.id) ? ` y ${esc(tiendaTrae(c.id))}` : ''}${meses ? `, ${mesesTexto(meses)}` : ''}`), (d.fisicos || []).length && `${d.fisicos.length} ${d.fisicos.length === 1 ? 'libro impreso' : 'libros impresos'} a color, en tu casa`,
    (d.libros || []).length && `${d.libros.length} ${d.libros.length === 1 ? 'libro digital' : 'libros digitales'} para leer en la app`, d.horas && `${d.horas === 1 ? '1 hora' : `${d.horas} horas`} de asesoría`])}
      <div class="td-pie"><span>${tiendaPrecioHTML(a)}${tiendaAhorroHTML(a)}</span>${tiendaBoton(a, !top)}</div></div></article>`;
}
function tiendaPaquetesHTML() {
  const ps = tiendaDe('paquete'), top = ps.find(a => a.destacado) || ps[0];
  return top ? `<div class="td-paqs">${[top, ...ps.filter(a => a !== top)].map(a => tiendaPaqHTML(a, a === top)).join('')}</div>` : '';
}
// Curso: una fila (tarjeta en computador) que se toca entera y abre su ficha.
function tiendaCursoHTML(c) {
  const a = accesoCurso(Cuenta.accesos, c.id), pr = productosDe(c.id).filter(p => p.precio != null).sort((x, y) => x.precio / x.meses - y.precio / y.meses)[0];
  return `<li><button type="button" class="td-curso" data-ficha="${esc(c.id)}">${courseArt(c, 'lg')}<span class="td-cn"><b>${esc(c.name)}</b><small>${esc(c.tagline || '')}</small></span>
    <span class="td-cp">${accesoPill(a) || (pr ? `<small>Desde</small> <b>${cop(pr.precio / pr.meses)}</b> <small>al mes</small>` : '<small>Consultar precio</small>')}</span>${ICON.right}</button></li>`;
}
// Ficha de un curso: qué trae, sus mundos por nombre y, en la misma hoja, cuánto tiempo y cómo pagarlo (openComprar, js/cuenta.js).
function tiendaFicha(id) {
  const c = courseById(id); if (!c) return;
  const n = lessonsOf(c).length, ex = c.units.reduce((t, u) => t + u.lessons.reduce((k, l) => k + l.ex.length, 0), 0), cuantos = `${c.units.length} ${c.units.length === 1 ? 'mundo' : 'mundos'}`;
  const ficha = `<div class="td-ficha"><p class="td-fd">${courseArt(c, 'lg')}<span>${esc(c.tagline || '')}</span></p>
    ${tiendaCheck([`${cuantos}, ${n} lecciones y ${ex} ejercicios`, 'Gimnasio, evaluaciones y tu avance guardado', LIBROS_VER.venta && cursoTraeLibros(c.id) && 'Sus libros digitales mientras dure el curso'])}
    <details><summary>Ver los ${cuantos}</summary><ol>${c.units.map(u => `<li>${esc((WORLDS[u.world] || { name: u.title }).name)}</li>`).join('')}</ol></details></div>`;
  if (Cuenta.user) return openComprar(id, null, ficha);
  openSheet(`<div class="acct-form compra"><h3 class="sheet-title">${esc(c.name)}</h3>${ficha}<button class="btn main" type="button" data-entra>Entrar para comprarlo</button></div>`, sh => { $('[data-entra]', sh).onclick = openEntrar; });
}
const TIENDA_EXAMEN = ['preuda', 'preicfes'];
// Los cursos en dos grupos; un grupo vacío no sale. Pura.
const tiendaGrupos = cs => [['Para tu examen', cs.filter(c => TIENDA_EXAMEN.includes(c.id))], ['Para la universidad', cs.filter(c => !TIENDA_EXAMEN.includes(c.id))]].filter(g => g[1].length).map(([t, cs]) => ({ t, cs }));
const tiendaJuegos = tipo => tiendaDe(tipo).filter(a => ((tipo === 'fisico' ? a.da.fisicos : a.da.libros) || []).length > 1);
const librosPaginas = ls => ls.reduce((s, l) => s + (l.paginas || 0), 0);
// Paquete de libros: banda ancha con los tomos abiertos en abanico y lo que trae.
const tiendaJuegoHTML = a => { const ids = a.da.fisicos || a.da.libros || [], ls = Tienda.libros.filter(l => ids.includes(l.id)), pags = librosPaginas(ls); return `<article class="td-banda${Tienda.carro[a.id] ? ' on' : ''}" data-art="${esc(a.id)}"><div class="td-cont"><span class="td-tipo">${a.tipo === 'fisico' ? 'Impresos, con envío' : 'Digitales, en la app'}</span><h3>${esc(a.nombre)}</h3><p>${esc(a.detalle)}</p>${tiendaCheck(ls.map(l => `${esc(l.titulo)}${l.paginas ? `, ${l.paginas} páginas` : ''}`))}${pags ? `<p class="td-pags"><b>${pags}</b> páginas a color en total</p>` : ''}
  <div class="td-pie"><span>${tiendaPrecioHTML(a)}</span>${tiendaBoton(a, true)}</div></div><div class="td-escena">${tiendaPila(ids)}</div></article>`; };
const tiendaBandas = () => tiendaLista('td-bandas', [...tiendaJuegos('fisico'), ...tiendaJuegos('digital')].map(tiendaJuegoHTML).join(''));
// Cada tomo se mira y se gira; se compra el paquete.
function tiendaLibroHTML(l) {
  const ver = libroListo(l) || cuentaEsAdmin();
  return `<article class="td-libro" data-libro="${l.id}"><div class="td-escena">${tiendaTomo3D(l)}<small class="td-gira" aria-hidden="true">Arrastra para girarlo</small></div><div class="td-cont"><span class="td-tipo">${esc(l.subtitulo)}</span><h3>${esc(l.titulo)}</h3><p>${l.paginas ? `${l.paginas} páginas a color` : ''}</p>
    ${ver ? `<button class="btn sm ${libroMio(l.id) ? 'main brand' : 'ghost'}" type="button" data-leer="${l.id}"${l.version ? '' : ' disabled'}>${libroMio(l.id) ? 'Leer' : 'Ver muestra'}</button>` : ''}</div></article>`;
}
// Libro en tres dimensiones: tapa, lomo, hojas y contratapa; gira con --g.
const tiendaTomo3D = l => `<span class="lb3" data-gira aria-hidden="true"><span class="lb3-in"><span class="lb3-t">${tiendaPortada(l.id)}</span><span class="lb3-l"><i>${esc(l.titulo)}</i></span><span class="lb3-h"></span><span class="lb3-c"><i>ZUKA</i></span></span></span>`;
// Asesorías: se elige cuántas horas en una lista y hay un solo botón. Tienda.horas: la elegida.
function tiendaHorasHTML() {
  const ops = tiendaDe('asesoria').slice().sort((x, y) => (x.da.horas_tipo || '').localeCompare(y.da.horas_tipo || '') || x.da.horas - y.da.horas);
  if (!ops.length) return '';
  const a = ops.find(x => x.id === Tienda.horas) || ops.find(x => x.destacado) || ops[0];
  return `<div class="td-horas" data-art="${esc(a.id)}"><div class="compra-lista td-ops" role="radiogroup" aria-label="Cuántas horas">${ops.map(o => { const h = o.da.horas || 1, p = tiendaPrecio(o, conPlan()), n = tiendaAhorro(o);
    return `<button type="button" class="compra-op" role="radio" aria-checked="${o === a}" tabindex="${o === a ? 0 : -1}" data-hora="${esc(o.id)}"><span><b>${esc(o.nombre)}</b><small>${h > 1 ? `${cop(p / h)} cada hora${n >= 1000 ? `, ahorras ${cop(n)}` : ''}` : 'Una hora virtual'}</small></span><strong>${cop(p)}</strong></button>`; }).join('')}</div>
    <div class="td-pie"><p>${esc((a.detalle || '').replace(/\$ /g, '$\u00a0'))}</p>${tiendaBoton(a)}</div></div>`;
}
const tiendaSec = (t, html, v = '', sub = '') => (html ? `<section><div class="td-tit"><div><h2>${t}</h2>${sub ? `<p>${sub}</p>` : ''}</div>${v ? `<button class="link-btn" type="button" data-v="${v}">Ver todo</button>` : ''}</div>${html}</section>` : '');
const tiendaLista = (cls, html) => (html ? `<div class="${cls}">${html}</div>` : '');
// Los cursos que se venden: uno que viene dentro de otro (Aritmética en Álgebra) no tiene tarjeta mientras no tenga precio propio.
const tiendaCursos = () => cursosVisibles().filter(c => cursoQueSeCompra(c.id, Cuenta.productos) === c.id);
const tiendaTrae = id => cursosIncluidosEn(id).filter(h => cursoQueSeCompra(h, Cuenta.productos) === id).map(h => COURSES.find(c => c.id === h)?.name).filter(Boolean).join(' y ');
const tiendaCursosHTML = () => tiendaGrupos(tiendaCursos()).map(g => tiendaSec(g.t, `<ul class="td-cursos">${g.cs.map(tiendaCursoHTML).join('')}</ul>`)).join('');
// Lo demás que hay para explorar: asesorías y curiosidades (la entrada a los clips).
function tiendaMasHTML() {
  const h = tiendaDe('asesoria').filter(a => a.da.horas === 1).map(a => tiendaPrecio(a, conPlan())).sort((x, y) => x - y)[0];
  return `<ul class="pr-lista">${tiendaDe('asesoria').length ? `<li><button type="button" data-v="asesorias"><i class="pr-i" aria-hidden="true">${ICON.calendar}</i><span><b>Asesorías con un profe</b><small>Una hora virtual, solo para ti${h ? `, desde ${cop(h)}` : ''}</small></span>${ICON.right}</button></li>` : ''}
    <li><button type="button" data-td="clips"><i class="pr-i" aria-hidden="true">${ICON.clips}</i><span><b>Curiosidades</b><small>Videos cortos sobre matemáticas y ciencia</small></span>${ICON.right}</button></li></ul>`;
}

// ---------- carrito: lo que se lleva (spec 2026-12-01-tienda-carrito) ----------
const tiendaMini = a => { const d = a.da || {}, id = (d.fisicos || d.libros || [])[0], c = (d.cursos || [])[0]; return id ? tiendaPortada(id) : c && typeof courseArt === 'function' ? courseArt({ id: c }, 'md') : `<b>${d.horas || 1} h</b>`; };
const TD_CARRITO = '<svg class="td-carrito" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 3.5h2.6l2.3 11.2a1.6 1.6 0 0 0 1.6 1.3h8.1a1.6 1.6 0 0 0 1.6-1.2L20.5 7H6"/><circle cx="9.5" cy="19.6" r="1.4"/><circle cx="17.5" cy="19.6" r="1.4"/></svg>';
// Lo guardado se limpia contra el catálogo: lo que ya no se vende se va, lo digital va de a uno, impresos y horas hasta diez. Pura.
function carroLimpio(guardado, arts) {
  const out = {};
  if (!guardado || typeof guardado !== 'object') return out;
  for (const a of arts || []) {
    const n = Math.floor(+guardado[a.id]);
    if (n >= 1) out[a.id] = Math.min(a.tipo === 'fisico' || a.tipo === 'asesoria' ? 10 : 1, n);
  }
  return out;
}
// El carrito se conserva en este dispositivo: si la página se recarga, sigue ahí.
function carroGuarda() { if (typeof S === 'undefined') return; S.carro = { ...Tienda.carro }; save(); }
const carroN = items => items.reduce((t, x) => t + x.cantidad, 0);
// El carrito de arriba: siempre a la vista, con cuántas cosas lleva y cuánto suman.
function tiendaCarritoBtn() {
  if (!Tienda.cargada || Tienda.vista === 'pedidos') return '';
  const items = carroItems(), n = carroN(items), k = tiendaCuenta(items, Tienda.arts, conPlan());
  return `<button class="td-carritob${n ? '' : ' vacio'}" type="button" data-carrito aria-expanded="${!!(n && Tienda.abierto)}" aria-label="${n ? `Ver tu carrito: ${n} ${n === 1 ? 'artículo' : 'artículos'}, ${cop(k.subtotal)}` : 'Tu carrito está vacío'}">${TD_CARRITO}${n ? `<b class="td-n">${n}</b><span class="td-ct">${cop(k.subtotal)}</span>` : '<span class="td-ct">Carrito</span>'}</button>`;
}
function tiendaCarroHTML() {
  const items = carroItems(), n = carroN(items), k = tiendaCuenta(items, Tienda.arts, conPlan()), ver = Tienda.vista !== 'pedidos';
  if (!ver || !Tienda.cargada) return '';
  const abierto = n && Tienda.abierto, cuantos = `${n} ${n === 1 ? 'artículo' : 'artículos'}`;
  const fila = x => { const a = Tienda.arts.find(y => y.id === x.id), u = tiendaPrecio(a, conPlan()); return `<li><span class="td-mi">${tiendaMini(a)}</span><span class="td-mn">${esc(a.nombre)}<small>${x.cantidad > 1 ? `${cop(u)} cada uno` : cop(u)}</small></span>${tiendaBoton(a)}<b class="td-lt">${cop(u * x.cantidad)}</b></li>`; };
  // Abierto: panel a la derecha (computador) u hoja desde abajo (celular), con un velo que lo cierra al tocar afuera.
  if (abierto) return `<footer class="td-carro abierto"><button class="td-fondo" data-carrito type="button" tabindex="-1" aria-label="Cerrar el carrito"></button>
    <div class="td-panel" role="dialog" aria-label="Tu carrito">
      <div class="td-dcab"><h2>Tu carrito</h2><small>${cuantos}</small><button class="icon-btn" type="button" data-carrito aria-label="Cerrar el carrito">${ICON.x}</button></div>
      <ul class="td-dentro">${items.map(fila).join('')}</ul>
      <div class="td-dpie"><p class="td-sub"><span>Subtotal</span><b>${cop(k.subtotal)}</b></p>${k.fisicos ? '<small>El envío se calcula en el siguiente paso.</small>' : ''}
        <button class="btn main brand" type="button" data-td="pedir">Ir a pagar</button>
        <div class="td-dlinks"><button class="link-btn" type="button" data-carrito>Seguir comprando</button><button class="link-btn td-vacia" type="button" data-vaciar>Vaciar carrito</button></div></div>
    </div></footer>`;
  // Cerrado: una barra abajo con el total y el botón de pagar. Vacío no ocupa la pantalla (queda el carrito de arriba).
  return `<footer class="td-carro${n ? '' : ' vacio'}">
    <button class="td-bolsa" type="button" data-carrito aria-expanded="false"${n ? '' : ' disabled'} aria-label="${n ? `Ver tu carrito, ${cuantos}` : 'Tu carrito está vacío'}">${TD_CARRITO}${n ? `<b class="td-n">${n}</b>` : ''}</button>
    <span class="td-tot">${n ? `<small>${cuantos}${k.fisicos ? ' · envío aparte' : ''}</small><b>${cop(k.subtotal)}</b>` : '<small>Tu carrito está vacío</small>'}</span>
    ${n ? '<button class="btn main brand" type="button" data-td="pedir">Ir a pagar</button>' : ''}</footer>`;
}
// Suma o resta sin redibujar la página: cambia los huecos de ese artículo, las horas y el carrito.
function tiendaCambia(id, delta, desde) {
  const a = Tienda.arts.find(x => x.id === id); if (!a) return;
  if (delta > 0 && a.tipo === 'asesoria' && !Tienda.carro[id] && !tiendaHorasOk()) return toast('Las asesorías son para cursos comprados. Añade primero un curso o un paquete.');
  const n = Math.max(0, Math.min(a.tipo === 'fisico' || a.tipo === 'asesoria' ? 10 : 1, (Tienda.carro[id] || 0) + delta));
  if (n === (Tienda.carro[id] || 0)) return;
  if (n) Tienda.carro[id] = n; else delete Tienda.carro[id];
  if (!carroItems().length) Tienda.abierto = false;
  carroGuarda();
  if (delta > 0) tiendaVuela(a, desde);
  tiendaRefresca(delta > 0);
}
function tiendaRefresca(suma = false) {
  const act = document.activeElement, hueco0 = act?.closest?.('[data-ctl]'), foco = act?.dataset && (act.dataset.mas || act.dataset.menos), enCarro = act?.closest?.('.td-carro'), bolsa = act?.hasAttribute?.('data-carrito');
  view.querySelectorAll('[data-art]').forEach(x => x.classList.toggle('on', !!Tienda.carro[x.dataset.art]));
  const hueco = $('.td-carrohueco', view); hueco.innerHTML = tiendaCarroHTML();
  const arriba = $('.td-carritohueco', view); if (arriba) arriba.innerHTML = tiendaCarritoBtn();
  view.querySelectorAll('[data-ctl]').forEach(x => { const a = Tienda.arts.find(y => y.id === x.dataset.ctl); if (a) x.innerHTML = tiendaBotonIn(a, 'suave' in x.dataset); });
  if (suma) { $('.td-carritob', view)?.classList.add('salta'); $('.td-bolsa', hueco)?.classList.add('salta'); }
  if (foco) { (enCarro ? hueco.querySelector(`[data-ctl="${CSS.escape(foco)}"] button:not(:disabled)`) : hueco0?.querySelector('button:not(:disabled)') || $('[data-carrito]:not(:disabled)', hueco) || $('.td-carritob', view) || $('.td-tabs [aria-current]', view))?.focus({ preventScroll: true }); } else if (bolsa) (Tienda.abierto ? $('.td-panel .icon-btn', hueco) : $('.td-carritob', view) || $('[data-carrito]', hueco))?.focus({ preventScroll: true });
}
// La figura del artículo vuela al carrito de arriba.
function tiendaVuela(a, desde) {
  const dest = $('.td-carritob', view) || $('.td-bolsa', view);
  if (!desde || !dest || !dest.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = desde.getBoundingClientRect(), d = dest.getBoundingClientRect(), f = document.createElement('span');
  f.className = 'td-vuela'; f.innerHTML = tiendaMini(a); f.style.left = `${(r.left + r.width / 2) / zk()}px`; f.style.top = `${(r.top + r.height / 2) / zk()}px`;
  document.body.append(f);
  const dx = (d.left + d.width / 2 - r.left - r.width / 2) / zk(), dy = (d.top + d.height / 2 - r.top - r.height / 2) / zk();
  f.animate([{ transform: 'translate(-50%, -50%) scale(1)' }, { transform: `translate(calc(-50% + ${dx * .45}px), calc(-50% + ${dy * .45 - 110}px)) scale(1.15) rotate(-8deg)`, offset: .45 }, { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.25) rotate(14deg)`, opacity: .6 }], { duration: 720, easing: 'cubic-bezier(.4, 0, .3, 1)' }).onfinish = () => f.remove();
  setTimeout(() => f.remove(), 1200);
}
// Los libros giran con el dedo; se quedan donde se sueltan.
function tiendaGira(el) {
  el.querySelectorAll('[data-gira]').forEach(b => {
    const caja = b.closest('.td-escena'); let id = null, x0 = 0, g0 = 0, g = -24;
    caja.onpointerdown = e => { if (e.button) return; id = e.pointerId; x0 = e.clientX; g0 = g; caja.setPointerCapture(id); b.classList.add('mano'); };
    caja.onpointermove = e => { if (e.pointerId !== id) return; g = g0 + (e.clientX - x0) * .7; b.style.setProperty('--g', `${g}deg`); if (Math.abs(e.clientX - x0) > 20) caja.classList.add('giro'); };
    caja.onpointerup = caja.onpointercancel = e => { if (e.pointerId === id) { id = null; b.classList.remove('mano'); } };
  });
}
// Radios en fila: flechas para cambiar.
function tiendaLigaRadios(el) {
  el.querySelectorAll('.td-ops').forEach(d => { d.onkeydown = e => { const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!k) return; e.preventDefault(); const bs = [...d.querySelectorAll('button')], i = bs.findIndex(b => b.getAttribute('aria-checked') === 'true'); bs[(i + k + bs.length) % bs.length].click(); }; });
}
const tiendaConfiaHTML = () => '<p class="td-nota">Pagas con el QR de Bre-B, se activa en tu mismo código y conservas todo tu avance.</p>';

function tiendaVistaHTML() {
  if (Tienda.fallo && !Tienda.cargada) return '<p class="td-vacio">No se pudo cargar la tienda. Revisa tu conexión.</p><button class="btn ghost td-otra" type="button" data-td="otra">Reintentar</button>';
  if (Tienda.vista === 'todo') {
    return `${Tienda.cargada ? '' : silueta('tarjetas', 3)}${tiendaPaquetesHTML()}${tiendaCursosHTML()}${LIBROS_VER.venta ? tiendaSec('Libros', tiendaBandas(), 'libros') : ''}${tiendaMasHTML()}${tiendaConfiaHTML()}`;
  }
  if (Tienda.vista === 'libros') {
    return `${tiendaBandas() || (Tienda.cargada ? '<p class="td-vacio">El paquete no está disponible por ahora. Escríbenos por WhatsApp y te avisamos.</p>' : '')}
      ${tiendaSec('Lo que trae el paquete', tiendaLista('td-libros', Tienda.libros.filter(l => cursoLibro(l) === 'preuda').map(tiendaLibroHTML).join('')), '', 'Gíralos y mira la muestra de cada uno.')}
      <p class="td-nota">Si compras el curso, sus libros digitales ya vienen. Aparte, los libros se venden solo en el paquete de los cuatro. Los digitales se leen dentro de la app por 12 meses, con conexión; no se descargan. Los impresos se envían a todo el país.</p>`;
  }
  if (Tienda.vista === 'asesorias') {
    const s = Tienda.saldo, hay = s.general + s.universidad;
    return `<section class="td-saldo"><div><h2>${hay ? `Tienes ${hay} ${hay === 1 ? 'hora' : 'horas'}` : 'Aún no tienes horas'}</h2><p>${hay ? [s.general && `${s.general} ${s.general === 1 ? 'general' : 'generales'}`, s.universidad && `${s.universidad} de universidad`, s.grupo && `${s.grupo} en grupo`].filter(Boolean).join(' · ') : 'Elige cuántas quieres y sepáralas cuando las necesites.'}</p></div>
      ${hay && conPlan() ? '<button class="btn ghost td-ir" type="button" data-td="separar">Separar una asesoría</button>' : ''}</section>
      <div class="td-horashueco">${tiendaHorasHTML()}</div>
      <p class="td-nota">Las asesorías son de los cursos que tienes comprados. Cada una es virtual y dura 1 hora. Si cancelas con 12 horas o más de anticipación, la hora vuelve a tu saldo.</p>`;
  }
  return `<section>${Tienda.pedidos.length ? `<div class="td-lista">${Tienda.pedidos.map(p => `<article class="td-pedido"><div class="acct-head"><b>Pedido ${p.id}</b><span class="pill ${PEDIDO_ESTADO[p.estado][0]}">${PEDIDO_ESTADO[p.estado][1]}</span></div>
    <p>${p.items.map(x => `${x.cantidad > 1 ? `${x.cantidad} × ` : ''}${esc(x.nombre)}`).join(', ')}</p><p class="muted">${fechaCorta(p.creado_en)} · ${cop(p.total)}${p.envio ? ` (envío ${cop(p.envio)})` : ''}</p>
    ${p.guia ? `<p class="td-guia">${esc(p.transportadora)} · guía <b>${esc(p.guia)}</b></p>` : ''}
    ${p.estado === 'pendiente' ? `<div class="acct-actions"><button class="btn main brand" type="button" data-pago="${p.id}">Pagar</button><button class="btn ghost" type="button" data-cancela="${p.id}">Cancelar pedido</button></div>` : ''}</article>`).join('')}</div>` : '<div class="td-vacio"><h2>Aún no tienes pedidos</h2><p>Cuando compres un paquete o unas horas, aquí verás en qué va y cómo pagarlo.</p><button class="btn" type="button" data-v="todo">Ver los cursos</button></div>'}</section>`;
}
function tiendaPinta(foco = '', mueve = true) {
  if (tab !== 'tienda') return;
  // Con el catálogo ya cargado se recupera el carrito guardado (una sola vez por cuenta).
  if (Tienda.cargada && !Tienda.leido && typeof S !== 'undefined') { Tienda.leido = true; if (!carroItems().length) Tienda.carro = carroLimpio(S.carro, Tienda.arts); }
  const el = view, y = $('.tienda', el) ? el.scrollTop : 0;
  const porPagar = Tienda.pedidos.filter(p => p.estado === 'pendiente').length;
  const V = [['todo', 'Cursos'], ['libros', 'Libros'], ['asesorias', 'Asesorías'], ['pedidos', `Mis pedidos${porPagar ? ` (${porPagar})` : ''}`]].filter(v => LIBROS_VER.venta || v[0] !== 'libros');
  if (!LIBROS_VER.venta && Tienda.vista === 'libros') Tienda.vista = 'todo';
  const tabs = $('.td-tabs', el)?.scrollLeft || 0;
  el.innerHTML = `<div class="tienda"><header class="td-head"><h1 tabindex="-1">Explorar</h1><span class="td-carritohueco">${tiendaCarritoBtn()}</span></header>
    <nav class="td-tabs" aria-label="Secciones">${V.map(([id, t]) => `<button type="button" data-v="${id}"${id === Tienda.vista ? ' aria-current="page"' : ''}>${t}</button>`).join('')}</nav>
    <div class="td-in">${tiendaVistaHTML()}</div>
    <div class="td-carrohueco">${tiendaCarroHTML()}</div></div>`;
  el.scrollTop = y; $('.td-tabs', el).scrollLeft = tabs;
  const A = { otra: renderTienda, pedir: tiendaPedir, separar: () => go('tutorias'), clips: () => { feedFilter = 'all'; go('clips'); } };
  // Un solo manejador: los huecos cambian sin volver a ligar nada.
  $('.tienda', el).onclick = e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    const d = b.dataset, esc1 = () => b.closest('article')?.querySelector('.td-figs, .td-escena') || b;
    if (d.td) return A[d.td]();
    if (d.mas) return tiendaCambia(d.mas, 1, esc1());
    if (d.menos) return tiendaCambia(d.menos, -1);
    if (d.leer) return openLector(+d.leer);
    if (d.ficha) return tiendaFicha(d.ficha);
    if (d.hora) { Tienda.horas = d.hora; const c = $('.td-horashueco', el); c.innerHTML = tiendaHorasHTML(); tiendaLigaRadios(c); return $('[data-hora][aria-checked="true"]', c).focus({ preventScroll: true }); }
    if ('carrito' in d) { Tienda.abierto = !Tienda.abierto && carroItems().length > 0; return tiendaRefresca(); }
    if ('vaciar' in d) { Tienda.carro = {}; Tienda.abierto = false; carroGuarda(); tiendaRefresca(); toast('Carrito vacío.'); return $('.td-carritob', el)?.focus({ preventScroll: true }); }
  };
  $('.tienda', el).onkeydown = e => { if (e.key === 'Escape' && Tienda.abierto) { e.stopPropagation(); Tienda.abierto = false; tiendaRefresca(); $('.td-carritob', el)?.focus({ preventScroll: true }); } };
  tiendaGira(el); tiendaLigaRadios(el);
  el.querySelectorAll('[data-v]').forEach(b => { b.onclick = () => { Tienda.vista = b.dataset.v; tiendaPinta(`.td-tabs [data-v="${b.dataset.v}"]`); el.scrollTop = 0; }; });
  el.querySelectorAll('[data-pago]').forEach(b => { b.onclick = () => { const p = Tienda.pedidos.find(x => x.id === +b.dataset.pago); if (p) openPago(p.total, pedidoTexto(p)); }; });
  el.querySelectorAll('[data-cancela]').forEach(b => { b.onclick = () => ask({ title: '¿Cancelar este pedido?', text: 'Si ya pagaste, no lo canceles: envíanos el comprobante.', ok: 'Sí, cancelar', cancel: 'Conservarlo', danger: true }).then(async si => {
    if (!si) return;
    const r = await Cuenta.sb.rpc('cancelar_pedido', { p_id: +b.dataset.cancela });
    toast(r.error ? 'No se pudo cancelar. Inténtalo de nuevo.' : 'Pedido cancelado.'); await tiendaMios(); tiendaPinta();
  }); });
  if (mueve) (foco && el.querySelector(foco) || $('h1', el)).focus({ preventScroll: true });
}

// ---------- pedido: dirección (si hay impresos) → confirmar ----------
const DIR = [['nombre', 'Quién recibe', 'autocomplete="name" maxlength="80"'], ['telefono', 'Celular', 'type="tel" inputmode="tel" autocomplete="tel" maxlength="30"'], ['documento', 'Cédula o documento (opcional)', 'inputmode="numeric" maxlength="20"'],
  ['departamento', 'Departamento', 'autocomplete="address-level1" maxlength="60"'], ['ciudad', 'Ciudad o municipio', 'autocomplete="address-level2" maxlength="80"'], ['direccion', 'Dirección', 'autocomplete="street-address" maxlength="120"'], ['detalle', 'Barrio, apartamento o indicaciones (opcional)', 'maxlength="120"']];
// Pasos de la compra, arriba del pedido: Carrito, Entrega (solo si hay impresos) y Pago. `en`: 1, 2 o 3.
const tiendaPasos = (en, conEntrega) => `<ol class="td-pasos" aria-label="Pasos de la compra">${['Carrito', 'Entrega', 'Pago'].map((t, i) => (i === 1 && !conEntrega ? '' : `<li class="${i + 1 < en ? 'hecho' : i + 1 === en ? 'aqui' : ''}"${i + 1 === en ? ' aria-current="step"' : ''}><i>${i + 1 < en ? ICON.check : (conEntrega ? i + 1 : i === 2 ? 2 : 1)}</i><span>${t}</span></li>`)).join('')}</ol>`;
function tiendaCapa(paso) {
  let el = $('#tienda');
  if (!el) {
    el = document.createElement('div'); el.id = 'tienda';
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Tu pedido');
    document.body.appendChild(el);
  }
  el.dataset.paso = paso;
  tiendaInerte(true);
  return el;
}
function tiendaPedir() {
  const items = carroItems();
  if (!items.length) return;
  if (!Cuenta.user) return openEntrar();
  if (!tiendaHorasOk() && items.some(x => Tienda.arts.find(a => a.id === x.id).tipo === 'asesoria')) return toast('Las asesorías son para cursos comprados. Añade un curso o quita las horas.');
  const el = tiendaCapa('pedir');
  const p = Cuenta.perfil || {}, d = { nombre: p.nombre || '', telefono: p.telefono || '', ciudad: p.ciudad || '', ...(S.envio || {}) };
  const fis = tiendaFisicos(items, Tienda.arts);
  const clave = [...crypto.getRandomValues(new Uint8Array(12))].map(x => x.toString(16).padStart(2, '0')).join('');   // si se reintenta, es el mismo pedido
  let zona = Tienda.envios.find(z => z.id === (S.envio || {}).zona) || null;
  el.innerHTML = `<header class="td-bar"><button class="icon-btn" type="button" data-td="volver" aria-label="Volver a Explorar">${ICON.back}</button><h1 tabindex="-1">Tu pedido</h1></header>
    <div class="td-cuerpo"><form class="td-in td-form acct-form" novalidate>
      ${tiendaPasos(fis ? 2 : 3, !!fis)}
      <section><div class="td-rcab"><h2>Resumen</h2><button class="link-btn" type="button" data-td="volver">Editar carrito</button></div><ul class="td-res">${items.map(x => { const a = Tienda.arts.find(y => y.id === x.id); return `<li><span>${x.cantidad > 1 ? `${x.cantidad} × ` : ''}${esc(a.nombre)}</span><b>${cop(tiendaPrecio(a, conPlan()) * x.cantidad)}</b></li>`; }).join('')}</ul></section>
      ${fis ? `<section><h2>¿A dónde lo enviamos?</h2><div class="compra-lista" role="radiogroup" aria-label="Zona de envío">${Tienda.envios.map(z => `<button type="button" role="radio" class="compra-op" data-z="${esc(z.id)}" aria-checked="${zona === z}"><span><b>${esc(z.nombre)}</b><small>${esc(z.detalle)}</small></span><strong>${cop(z.precio * Math.ceil(fis / 8))}</strong></button>`).join('')}</div>
        <div class="td-dir">${DIR.map(([k, t, x]) => `<label class="fld"><span>${t}</span><input name="${k}" value="${esc(d[k] || '')}" ${x}></label>`).join('')}</div></section>` : ''}
      <section class="td-total"></section>
      <p class="form-msg bad" role="alert" hidden></p><button class="btn main brand td-confirma" type="submit">Confirmar pedido</button></form></div>`;
  const f = $('form', el), msg = $('.form-msg', el), b = $('[type=submit]', el);
  const cuenta = () => { const k = tiendaCuenta(items, Tienda.arts, conPlan(), zona); $('.td-total', el).innerHTML = `<ul class="td-res">${fis ? `<li><span>Envío</span><b>${zona ? cop(k.envio) : 'Elige la zona'}</b></li>` : ''}<li class="t"><span>Total</span><b>${cop(k.total)}</b></li></ul>`; };
  const guarda = () => { if (!fis) return; DIR.forEach(([k]) => { d[k] = f[k].value; }); S.envio = { ...d, zona: zona ? zona.id : '' }; save(); };
  el.querySelectorAll('[data-td="volver"]').forEach(x => { x.onclick = () => { if (b.disabled) return; guarda(); tiendaCerrar(); tiendaPinta(); }; });
  const zs = [...el.querySelectorAll('[data-z]')];
  const elige = i => { zona = Tienda.envios[i]; zs.forEach((x, k) => x.setAttribute('aria-checked', k === i)); cuenta(); };
  zs.forEach((x, i) => { x.onclick = () => elige(i); });
  const error = (texto, campo) => { msg.textContent = texto; msg.hidden = false; (campo && f[campo] ? f[campo] : msg).focus?.(); msg.scrollIntoView({ block: 'nearest' }); };
  f.onsubmit = async e => {
    e.preventDefault();
    if (b.disabled) return;
    msg.hidden = true; guarda();
    if (fis && !zona) return error('Elige a dónde enviamos.');
    const mal = fis && direccionError(d);
    if (mal) return error(mal.texto, mal.campo);
    if (sinRed()) return error(sinRed());
    b.disabled = true; b.textContent = 'Un momento…'; el.dataset.paso = 'enviando';
    let r;
    try { r = await Cuenta.sb.rpc('crear_pedido', { p: { clave, items, zona: zona ? zona.id : '', direccion: fis ? d : {} } }); } catch (x) { r = { error: x }; }
    if (!r.error) { Tienda.carro = {}; carroGuarda(); tiendaMios().catch(() => {}); }
    if (!f.isConnected) return;
    el.dataset.paso = 'pedir'; b.disabled = false; b.textContent = 'Confirmar pedido';
    if (r.error) return error(/fetch|network/i.test(r.error.message || '') ? canjeError('red') : r.error.message || 'No se pudo hacer el pedido.');
    tiendaListo(r.data);
  };
  cuenta(); $('h1', el).focus({ preventScroll: true });
}
function tiendaListo(p) {
  const el = tiendaCapa('listo');
  el.innerHTML = `<header class="td-bar"><button class="icon-btn" type="button" data-td="cerrar" aria-label="Cerrar">${ICON.x}</button><h1 tabindex="-1">Pedido ${p.id}</h1></header>
    <div class="td-cuerpo"><div class="td-in td-listo">${tiendaPasos(3, !!p.envio)}<span class="canje-check">${ICON.check}</span><h2>Pedido recibido</h2>
      <p class="muted">Paga y envíanos el comprobante por WhatsApp. Al confirmarlo, lo digital se abre aquí mismo${p.envio ? ' y te avisamos el envío' : ''}.</p>
      ${Cuenta.ajustes.pago_info ? `<p class="td-info">${esc(Cuenta.ajustes.pago_info)}</p>` : ''}
      ${pagoHTML(p.total)}
      ${waBoton(pedidoTexto(p), 'Enviar comprobante', 'main brand')}<button class="btn ghost" type="button" data-td="pedidos">Ver mis pedidos</button></div></div>`;
  $('[data-td=cerrar]', el).onclick = () => { tiendaCerrar(); tiendaPinta(); };
  $('[data-td=pedidos]', el).onclick = () => openTienda('pedidos');
  $('h1', el).focus({ preventScroll: true });
}

// ---------- libros dentro de la app ----------
// «Mis libros» en «Tú». Dentro del curso, cada componente muestra los suyos (libroBloqueHTML).
function librosHTML() {
  const ls = Tienda.libros.filter(l => libroListo(l) && libroTengo(l.id) && !LIBROS_VER.ocultos.includes(cursoLibro(l)));
  if (!ls.length) return '';
  return `<section class="td-estante"><div class="acct-head"><h2>Mis libros</h2></div>
    <div class="td-fila-libros">${ls.map(l => `<button type="button" class="td-lomo" data-leer="${l.id}" aria-label="${esc(l.titulo)}: leer">${tiendaPortada(l.id)}<b>${esc(l.titulo)}</b><small>Leer</small></button>`).join('')}</div></section>`;
}
// Los libros de un componente: arriba de sus mundos y, en versión corta, en su tarjeta. Se leen de un toque, o se ve la muestra.
function libroBloqueHTML(block, corto = false) {
  if (!block || !block.libros || cuentaDeColegio()) return '';
  const cartas = block.libros.map(id => Tienda.libros.find(x => x.id === id)).filter(l => l && libroListo(l) && !LIBROS_VER.ocultos.includes(cursoLibro(l))).map(l => {
    const mio = libroMio(l.id), nota = mio ? `${l.paginas} páginas` : corto ? 'Muestra gratis' : 'Completo al comprar el curso';
    return `<button type="button" class="td-del-bloque" data-leer="${l.id}">${tiendaPortada(l.id)}
      <span>${corto ? '' : `<small>Libro de ${esc(block.name)}</small>`}<b>${esc(l.titulo)}</b><small>${nota}</small><em>${mio ? 'Leer' : 'Ver muestra'}</em></span></button>`;
  });
  return cartas.length ? `<div class="td-del-bloques${corto ? ' corto' : ''}">${corto ? `<p>${cartas.length === 1 ? 'Libro' : 'Libros'}</p>` : ''}${cartas.join('')}</div>` : '';
}
function bindLibros(root) {
  root.querySelectorAll('[data-leer]').forEach(b => { b.onclick = () => openLector(+b.dataset.leer); });
}
// Al cerrar sesión no queda nada de la cuenta.
function tiendaFuera(cambia = true) {   // cambia: había otra cuenta (sin sesión desde el inicio, el carrito se queda)
  if (lector) lectorCerrar();
  tiendaCerrar();
  Object.assign(Tienda, { mios: [], propios: [], pedidos: [], carro: {}, abierto: false, leido: cambia, saldo: { general: 0, universidad: 0, grupo: 0 } });
  if (cambia && typeof S !== 'undefined') S.carro = {};
  delete S.envio;
}
