if ('currentCSSZoom' in Element.prototype) document.documentElement.dataset.compacta = '';   // interfaz compacta (css/styles.css)
// Panel de administración de Zuka (/admin). Todo lo que muestra o cambia pasa por la función admin(p_accion, p) de la base,
// que comprueba es_admin() y deja rastro: esta página no guarda nada y sin rol admin no recibe datos.
// Vistas por ancla: #inicio, #estudiantes, #estudiante/<id>, #codigos, #solicitudes, #ventas, #aprendizaje, #cursos, #ajustes.
// Spec: docs/superpowers/specs/2026-11-24-acceso-por-codigo.md

const sb = window.supabase ? window.supabase.createClient(SUPA_URL, SUPA_KEY) : null;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const view = $('#pn-view');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const APP = location.origin + location.pathname.replace(/admin\/?(index\.html)?$/, '');
const METODOS = ['Nequi', 'Bancolombia', 'Daviplata', 'Efectivo', 'Otro'];
const ACCIONES = { generar: 'Generó códigos', activar: 'Activó cursos', acceso_fecha: 'Cambió una fecha', acceso_quitar: 'Quitó un curso', usuario_editar: 'Editó un estudiante',
  usuario_bloquear: 'Pausó o reanudó una cuenta', usuario_borrar: 'Eliminó una cuenta', usuario_unir: 'Unió dos cuentas', dispositivos_borrar: 'Liberó dispositivos', codigo_editar: 'Editó un código',
  codigo_borrar: 'Eliminó un código', codigo_renovar: 'Cambió un código', solicitud_estado: 'Atendió una solicitud', pago_borrar: 'Borró un pago', producto_guardar: 'Cambió un plan', producto_borrar: 'Borró un plan', pedido_pagar: 'Confirmó un pedido', pedido_estado: 'Cambió un pedido', articulo_guardar: 'Cambió un artículo', envio_guardar: 'Cambió un envío', libro_guardar: 'Cambió un libro', libros_dar: 'Dio libros', libro_quitar: 'Quitó un libro', horas_ajustar: 'Ajustó horas', asesoria_estado: 'Cambió una asesoría', ajustes_guardar: 'Cambió ajustes' };
let CURSOS = [], PRODUCTOS = [], AJUSTES = {}, lecciones = null, token = 0;

// ---------- ayudas ----------
let toastT = null;
function toast(msg, mal = false) {
  const t = $('#pn-toast'); t.textContent = msg; t.classList.toggle('bad', mal); t.hidden = false;
  clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, mal ? 5000 : 2600);
}
async function copiar(texto) {
  try { await navigator.clipboard.writeText(texto); } catch (e) {
    const ta = document.createElement('textarea'); ta.value = texto; document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); ta.remove();
  }
  toast('Copiado');
}
async function admin(accion, p = {}) {
  const { data, error } = await sb.rpc('admin', { p_accion: accion, p });
  if (error) throw error;
  return data;
}
const errTexto = e => (e && e.code === '42501' ? 'Esta cuenta no tiene permiso de administración.' : /fetch|network/i.test((e && e.message) || '') ? 'No hay conexión. Inténtalo de nuevo.' : (e && e.message) || 'No se pudo completar.');
async function ocupado(btn, fn) {
  if (btn.disabled) return;
  const txt = btn.textContent; btn.disabled = true; btn.textContent = 'Un momento…';
  try { await fn(); } catch (e) { toast(errTexto(e), true); }
  btn.disabled = false; btn.textContent = txt;
}
const curso = id => CURSOS.find(c => c.id === id) || { id, nombre: id };
const nombres = ids => ids.map(i => curso(i).nombre).join(', ').replace(/, ([^,]*)$/, ' y $1');
const mensaje = (numero, texto) => { const u = waLink(numero, texto); return u || `https://wa.me/?text=${encodeURIComponent(texto)}`; };
const waA = (numero, texto, rot = 'WhatsApp', cls = 'ghost') => `<a class="btn small ${cls}" target="_blank" rel="noopener" href="${esc(mensaje(numero, texto))}">${rot}</a>`;
const pillAcceso = (a, corto = false) => {
  const e = accesoCurso([a], a.curso), n = esc(curso(a.curso).nombre);
  const t = { pago: ['ok', e.dias != null ? diasTexto(e.dias) : 'activo'], prueba: ['warn', 'prueba'], vencido: ['bad', 'vencido'], prueba_vencida: ['bad', 'prueba terminada'] }[e.estado];
  return `<span class="pill ${t[0]}">${corto ? '' : `${n}: `}${t[1]}</span>`;
};
const estadoDe = u => (u.bloqueado ? 'pausa' : tienePago(u.accesos) ? 'pago' : u.accesos.some(a => accesoCurso([a], a.curso).estado === 'vencido') ? 'vencido' : u.accesos.some(a => accesoCurso([a], a.curso).estado === 'prueba') ? 'prueba' : 'nada');
const ESTADO = { pago: ['ok', 'Con plan'], prueba: ['warn', 'En prueba'], vencido: ['bad', 'Vencido'], pausa: ['bad', 'En pausa'], nada: ['', 'Sin acceso'] };
const pillEstado = e => `<span class="pill ${ESTADO[e][0]}">${ESTADO[e][1]}</span>`;
const diaCorto = d => `${Number(d.slice(8))} ${MESES[Number(d.slice(5, 7)) - 1]}`;
const diaMenos = (d, n) => new Date(Date.parse(`${d}T00:00:00Z`) - n * DIA_MS).toISOString().slice(0, 10);
const fechaInput = iso => (iso ? new Date(iso).toLocaleDateString('en-CA', { timeZone: 'America/Bogota' }) : '');
const mins = seg => Math.round((seg || 0) / 60);
const pct = (a, b) => (b ? `${Math.round((100 * a) / b)}%` : '—');
function hace(iso) {
  if (!iso) return 'Nunca';
  const d = Math.floor((Date.now() - new Date(iso).getTime()) / DIA_MS);
  return d <= 0 ? 'Hoy' : d === 1 ? 'Ayer' : `Hace ${d} días`;
}
const tile = (n, label, cls = '', ir = '') => (ir ? `<a class="pn-tile ${cls}" href="${ir}"><b>${n}</b><span>${label}</span></a>` : `<div class="pn-tile ${cls}"><b>${n}</b><span>${label}</span></div>`);
function barras(serie, unidad) {
  const max = Math.max(1, ...serie.map(x => x.v));
  return `<div class="pn-bars">${serie.map(x => `<div class="pn-bar" title="${x.t}: ${x.v} ${unidad}"><b>${x.m ?? (x.v || '')}</b><i style="height:${Math.round((100 * x.v) / max)}%"></i><small>${x.c}</small><span class="pn-sr">${x.t}: ${x.v} ${unidad}</span></div>`).join('')}</div>`;
}
const tabla = (cols, filas, vacio) => (filas.length ? `<div class="pn-tabla"><table class="pn-table"><thead><tr>${cols.map(c => `<th${c.n ? ' class="pn-num"' : ''}>${c.t}</th>`).join('')}</tr></thead><tbody>${filas.join('')}</tbody></table></div>` : `<p class="pn-state">${vacio}</p>`);
const td = (l, h, cls = '') => `<td data-l="${l}"${cls ? ` class="${cls}"` : ''}>${h}</td>`;
// Excel abre bien el CSV con punto y coma y BOM; lo que empieza como fórmula se protege.
function csv(nombre, cab, filas) {
  const q = v => { const s = String(v ?? ''); return `"${(/^[=+\-@\t]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`; };
  const b = new Blob([`﻿${[cab, ...filas].map(f => f.map(q).join(';')).join('\r\n')}`], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `${nombre}-${fechaInput(new Date().toISOString())}.csv`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
const ICO = {
  tablero: '<path d="M4 4v16h16M8 15l4-5 3 3 5-7"/>', aprendizaje: '<path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3zM9 19h6M10 21.500h4"/>',
  inicio: '<path d="M4 13h6V4H4zM14 20h6V4h-6zM4 20h6v-4H4z"/>', estudiantes: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-3.500 3-5.500 6.500-5.500s6.500 2 6.500 5.500M16 5a3.500 3.500 0 0 1 0 6.500M18 15c2.200.7 3.500 2.500 3.500 5"/>',
  codigos: '<circle cx="8" cy="15" r="4.500"/><path d="M11.500 11.500L20 3M17 6l3 3M14 9l2 2"/>', solicitudes: '<path d="M4 5h16v11H9l-5 4zM9 10h6"/>', pedidos: '<path d="M3.500 8L12 3.500 20.500 8v8L12 20.500 3.500 16zM3.500 8L12 12.500 20.500 8M12 12.500v8"/>',
  asesorias: '<rect x="4" y="5" width="16" height="15" rx="2.500"/><path d="M4 10h16M8 3v4M16 3v4"/>', ventas: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>', cursos: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11"/>',
  tienda: '<path d="M5 8h14l1 12H4zM8.500 11V7a3.500 3.500 0 0 1 7 0v4"/>', ajustes: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>', app: '<path d="M14 5h5v5M19 5l-8 8M11 6H5v13h13v-6"/>',
  instituciones: '<path d="M3 20h18M5 20V9l7-5 7 5v11M9 20v-6h6v6M9 10.500h.01M15 10.500h.01"/>',
  enlinea: '<circle cx="12" cy="12" r="3"/><path d="M6.500 6.500a7.800 7.800 0 0 0 0 11M17.500 6.500a7.800 7.800 0 0 1 0 11"/>',
  plan: '<path d="M5 12l5 5 9-10"/>', prueba: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3 2"/>', vence: '<path d="M12 4l9 16H3zM12 10v4M12 17v.01"/>', uso: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
};
const ico = k => `<svg class="pn-i" viewBox="0 0 24 24" aria-hidden="true">${ICO[k] || ''}</svg>`;
const kpi = (i, n, label, cls = '', ir = '') => `<${ir ? `a href="${ir}"` : 'div'} class="pn-tile pn-kpi ${cls}"><span class="pn-kpi-i">${ico(i)}</span><span><b>${n}</b><span>${label}</span></span></${ir ? 'a' : 'div'}>`;
// Redondel con las iniciales; el color sale del nombre, siempre el mismo.
const iniciales = n => (String(n || '').trim().split(/\s+/).filter(Boolean).slice(0, 2).map(x => x[0]).join('') || '?').toUpperCase();
const avatar = n => `<span class="pn-av" aria-hidden="true" style="--h:${[...String(n || '')].reduce((t, c) => (t * 31 + c.charCodeAt(0)) % 360, 7)}">${esc(iniciales(n))}</span>`;
// Silueta de carga: la forma de la vista que viene (portada, cifras y tarjetas en el inicio; encabezado y filas en las listas).
function silueta(name = (location.hash.slice(1).split(/[?/]/)[0] || 'inicio')) {
  const r = (cls, n) => Array.from({ length: n }, () => `<i class="${cls}"></i>`).join('');
  const tarjeta = (cls, filas) => `<div class="sk-c ${cls}"><i class="sk-t"></i>${r('sk-fila', filas)}</div>`;
  const cuerpo = ['inicio', 'tablero'].includes(name)
    ? `<div class="sk-hero"><i class="sk-t sk-chico"></i><i class="sk-t sk-grande"></i><i class="sk-t"></i></div><div class="sk-ks">${r('sk-k', 6)}</div><div class="bx">${tarjeta('s8', 5)}${tarjeta('s4', 5)}</div>`
    : `<div class="sk-head"><i class="sk-t sk-grande"></i></div>${tarjeta('sk-lista', 8)}`;
  return `<div class="sk" aria-busy="true"><span class="pn-oculto">Cargando…</span>${cuerpo}</div>`;
}
// Carga una vista: muestra la silueta solo si tarda y descarta la respuesta si ya se cambió de vista.
async function carga(fn, pinta) {
  const t = ++token, lento = setTimeout(() => { if (t === token) view.innerHTML = silueta(); }, 150);
  try {
    const d = await fn();
    clearTimeout(lento);
    if (t === token) pinta(d);
  } catch (e) {
    clearTimeout(lento);
    if (t !== token) return;
    view.innerHTML = `<div class="pn-state bad"><p>${esc(errTexto(e))}</p><button class="btn ghost" type="button">Reintentar</button></div>`;
    $('button', view).onclick = ruta;
  }
}
async function base() {
  const [c, p, a] = await Promise.all([sb.from('cursos').select('*').order('orden'), sb.from('productos').select('*'), sb.from('ajustes').select('*')]);
  for (const r of [c, p, a]) if (r.error) throw r.error;
  CURSOS = c.data; PRODUCTOS = p.data; AJUSTES = Object.fromEntries(a.data.map(x => [x.clave, x.valor]));
}

// ---------- ventanas ----------
function ventana(html, bind, fija = false) {
  const d = document.createElement('dialog');
  d.className = 'pn-dialog'; d.innerHTML = html;
  document.body.appendChild(d);
  d.addEventListener('close', () => d.remove());
  if (fija) d.addEventListener('cancel', e => e.preventDefault());   // no se cierra con Escape ni tocando afuera
  else d.addEventListener('click', e => { if (e.target === d) d.close(); });
  $$('[data-cerrar]', d).forEach(b => { b.onclick = () => d.close(); });
  bind?.(d);
  d.showModal();
  return d;
}
// Pide confirmación; con `palabra` hay que escribirla (para lo que no tiene vuelta atrás).
function confirma({ titulo, texto, ok, palabra = '', peligro = false }) {
  return new Promise(res => {
    let si = false;
    const d = ventana(`<form method="dialog" class="pn-form1"><h2>${titulo}</h2><p>${texto}</p>
      ${palabra ? `<label class="fld"><span>Escribe ${palabra} para confirmar</span><input name="w" autocomplete="off"></label>` : ''}
      <div class="pn-pie"><button class="btn ghost" type="button" data-cerrar>Cancelar</button><button class="btn main${peligro ? ' peligro' : ''}" type="submit"${palabra ? ' disabled' : ''}>${ok}</button></div></form>`, x => {
      const b = $('[type=submit]', x), w = $('[name=w]', x);
      if (w) w.oninput = () => { b.disabled = w.value.trim().toUpperCase() !== palabra; };
      $('form', x).onsubmit = () => { si = true; };
    });
    d.addEventListener('close', () => res(si));
  });
}
const checksCursos = (sel = []) => `<fieldset class="pn-checks"><legend>Cursos</legend>${CURSOS.map(c => `<label class="check"><input type="checkbox" name="cursos" value="${c.id}"${sel.includes(c.id) ? ' checked' : ''}><span>${esc(c.nombre)}</span></label>`).join('')}</fieldset>`;
const camposAcceso = (tipo, sel, rotulo = 'Valor por persona (COP)') => `
  <div class="pn-seg" role="radiogroup" aria-label="Tipo de acceso"><label><input type="radio" name="tipo" value="prueba"${tipo === 'prueba' ? ' checked' : ''}><span>Prueba<small>primer mundo</small></span></label>
    <label><input type="radio" name="tipo" value="pago"${tipo === 'pago' ? ' checked' : ''}><span>Pagado<small>curso completo</small></span></label></div>
  ${checksCursos(sel)}
  <div class="pn-planes"></div>
  <div class="pn-dos"><label class="fld"><span data-dias>Días</span><input name="dias" type="number" min="1" max="3650" inputmode="numeric"></label>
    <label class="fld solo-pago"><span>${rotulo}</span><input name="valor" type="number" min="0" step="1000" inputmode="numeric"></label>
    <label class="fld solo-pago"><span>Medio de pago</span><select name="metodo">${METODOS.map(m => `<option>${m}</option>`).join('')}</select></label></div>`;
// Botones de 1, 3, 6 meses según los cursos marcados: llenan los días y el valor.
function bindAcceso(f, { meses = null, precio = null, llena = true } = {}) {
  const marca = () => $$('[name=cursos]:checked', f).map(x => x.value);
  let elegido = meses;
  const pinta = () => {
    const pago = $('[name=tipo]:checked', f).value === 'pago', ids = marca();
    $$('.solo-pago', f).forEach(x => { x.hidden = !pago; });
    $('[data-dias]', f).textContent = pago ? 'Días de acceso' : 'Días de prueba (vacío: sin límite)';
    const com = pago && ids.length ? [...new Set(PRODUCTOS.filter(p => (p.activo || p.meses === meses) && ids.includes(p.curso)).map(p => p.meses))].filter(m => ids.every(i => PRODUCTOS.some(p => p.curso === i && (p.activo || m === meses) && p.meses === m))).sort((a, b) => a - b) : [];
    const box = $('.pn-planes', f);
    box.innerHTML = com.map(m => `<button type="button" class="chip${m === elegido ? ' on' : ''}" data-m="${m}" aria-pressed="${m === elegido}">${mesesTexto(m)}</button>`).join('');
    const pone = m => {
      elegido = m;
      const ps = ids.map(i => PRODUCTOS.find(p => p.curso === i && p.meses === m));
      f.dias.value = Math.max(...ps.map(p => p.dias));
      if (llena) f.valor.value = m === meses && precio != null && ids.length === 1 ? precio : ps.every(p => p.precio != null) ? ps.reduce((t, p) => t + p.precio, 0) : '';
    };
    $$('[data-m]', box).forEach(b => { b.onclick = () => { pone(+b.dataset.m); pinta(); }; });
    if (pago && com.length && (!com.includes(elegido))) { pone(com[com.length - 1]); return pinta(); }
    if (pago && com.includes(elegido) && !f.dias.value) pone(elegido);
    if (!pago || !com.length) elegido = null;
    if (pago && !com.length && llena) f.valor.value = '';
  };
  f.addEventListener('change', e => { if (e.target.name === 'tipo') { f.dias.value = ''; elegido = null; } if (['tipo', 'cursos'].includes(e.target.name)) { if (e.target.name === 'cursos') { const m = elegido; f.dias.value = ''; elegido = m; } pinta(); } });
  pinta();
}
const leeAcceso = f => ({ tipo: $('[name=tipo]:checked', f).value, cursos: $$('[name=cursos]:checked', f).map(x => x.value), dias: f.dias.value ? Number(f.dias.value) : null,
  valor: f.valor && f.valor.value ? Math.round(Number(f.valor.value)) : 0, metodo: f.metodo ? f.metodo.value : '' });
// Activa cursos en un código o en estudiantes, y al terminar deja lista la confirmación por WhatsApp.
function dlgActivar({ codigo = '', usuarios = [], nombre = '', celular = '', sel = [], meses = null, precio = null, titulo = 'Activar cursos', tipo = 'pago' }, hecho) {
  ventana(`<form class="pn-form1" novalidate><h2>${titulo}</h2><p class="pn-count">${usuarios.length > 1 ? `${usuarios.length} estudiantes` : esc(nombre || (codigo ? muestraCodigo(codigo) : ''))}. El avance no cambia; si el curso sigue vigente, los días se suman.</p>
    ${camposAcceso(tipo, sel)}<label class="fld"><span>Nota (opcional)</span><input name="nota" maxlength="200"></label>
    <div class="pn-pie"><button class="btn ghost" type="button" data-cerrar>Cancelar</button><button class="btn main" type="submit">Activar</button></div></form>`, d => {
    const f = $('form', d);
    bindAcceso(f, { meses, precio });
    f.onsubmit = e => {
      e.preventDefault();
      const v = leeAcceso(f);
      if (!v.cursos.length) return toast('Elige al menos un curso', true);
      ocupado($('[type=submit]', f), async () => {
        await admin('activar', { ...v, codigo, usuarios, nota: f.nota.value });
        d.close(); hecho?.();
        if (usuarios.length > 1) return toast('Cursos activados');
        const uid = usuarios[0];
        let acc = [];
        try { if (uid) acc = (await admin('usuario', { usuario: uid })).accesos; } catch (e2) { /* ya quedó activo: solo falta la fecha en el mensaje */ }
        const hasta = acc.filter(a => v.cursos.includes(a.curso)).map(a => a.hasta).sort()[0];
        ventana(`<div class="pn-form1"><h2>Listo</h2><p>${esc(nombres(v.cursos))} ${v.tipo === 'pago' ? 'quedó activo' : 'quedó en prueba'}${hasta ? ` hasta el ${fechaCorta(hasta)}` : ''}.</p>
          <div class="pn-pie"><button class="btn ghost" type="button" data-cerrar>Cerrar</button>${waA(celular, WA.activado({ nombre, codigo, cursos: nombres(v.cursos), hasta, url: APP }), 'Avisar por WhatsApp', 'main')}</div></div>`);
      });
    };
  });
}

// ---------- entrada ----------
async function entrar() {
  if (!sb) { view.innerHTML = '<p class="pn-state bad">No se pudo cargar el panel. Revisa tu conexión y recarga.</p>'; return; }
  const { data: { session } } = await sb.auth.getSession();
  if (!session) return login();
  let es = false;
  try { const r = await sb.rpc('es_admin'); if (r.error) throw r.error; es = r.data; if (es) await base(); } catch (e) {
    view.innerHTML = `<div class="pn-state bad"><p>${esc(errTexto(e))}</p><button class="btn ghost" type="button">Reintentar</button></div>`;
    $('button', view).onclick = entrar; return;
  }
  $('.pn-user').hidden = false; $('.pn-mail').textContent = session.user.email;
  if (!es) { view.innerHTML = '<div class="pn-state bad"><p>Esta cuenta no tiene permiso de administración.</p><button class="btn ghost" type="button">Entrar con otra cuenta</button></div>'; $('button', view).onclick = () => login(true); return; }
  document.body.classList.add('dentro');
  $('.pn-nav').hidden = false;
  if (!ruta.lista) { ruta.lista = true; $$('[data-ico]').forEach(a => a.insertAdjacentHTML('afterbegin', ico(a.dataset.ico))); }
  addEventListener('hashchange', ruta);
  ruta(); tiendaConteo(); instConteo();
  lineaConteo(); setInterval(() => { if (!document.hidden) lineaConteo(); }, 60000);
}
// Sin formulario propio (spec 2026-11-26-entrada-unica): se entra por la entrada única de la app, que trae de vuelta a la administración.
async function login(salir) { if (salir) await sb.auth.signOut({ scope: 'local' }); location.replace('/?admin'); }
$('[data-salir]').onclick = async () => { await sb.auth.signOut({ scope: 'local' }); location.replace('/'); };
function ruta() {
  const [h, qs] = location.hash.slice(1).split('?'), [name, arg] = (h || 'inicio').split('/');
  filtrosDeUrl(name, qs);
  clearInterval(lineaT);   // la lista en vivo solo consulta mientras se mira
  $$('.pn-nav a').forEach(a => { const on = a.getAttribute('href') === `#${name === 'estudiante' ? 'estudiantes' : name}`; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  ({ inicio: vInicio, tablero: vTablero, estudiantes: vEstudiantes, estudiante: () => vEstudiante(arg), codigos: vCodigos, solicitudes: vSolicitudes, pedidos: vPedidos, asesorias: vAsesorias, tienda: vTienda, ventas: vVentas, aprendizaje: vAprendizaje, enlinea: vEnLinea, instituciones: vInstituciones, cursos: vCursos, ajustes: vAjustes }[name] || vInicio)();
  scrollTo(0, 0);
}
// Los filtros viven en la dirección (#estudiantes?estado=pago&q=ana): al recargar o compartir el enlace se ve lo mismo.
const FILTROS = () => ({ estudiantes: [fil, { orden: 'reciente' }], codigos: [filC, { ver: 'inst' }] });
function filtrosDeUrl(name, qs) {
  const [f, def] = FILTROS()[name] || []; if (!f || qs == null) return;
  const p = new URLSearchParams(qs); for (const k of Object.keys(f)) f[k] = p.get(k) ?? def[k] ?? '';
}
function filtrosAUrl(name) {
  const [f, def] = FILTROS()[name] || []; if (!f) return;
  const p = new URLSearchParams(Object.entries(f).filter(([k, v]) => v && v !== def[k])), h = `#${name}${p.toString() ? `?${p}` : ''}`;
  if (location.hash !== h) history.replaceState(null, '', h);
}
function pendientes(n) { const x = $('.pn-nav [data-n="solicitudes"]'); x.textContent = n || ''; x.hidden = !n; }

// ---------- 1. inicio: tablero compacto (spec 2026-11-26-tableros-compactos) ----------
const bxBar = (p, col) => `<span class="bx-bar" role="img" aria-label="${Math.round(p * 100)} %"><i style="width:${Math.round(Math.max(0, Math.min(1, p)) * 100)}%${col ? `;--bc:${col}` : ''}"></i></span>`;
const bxAro = (p, t, col) => `<span class="bx-aro" style="--p:${Math.max(0, Math.min(1, p)).toFixed(3)}${col ? `;--ac:${col}` : ''}" role="img" aria-label="${t}"><b>${t}</b></span>`;
function bxBarras(serie, u) {
  const m = Math.max(1, ...serie.map(x => x.v));
  return `<div class="bx-barras" style="--n:${serie.length}" role="img" aria-label="${serie.map(x => `${x.t}: ${x.v} ${u}`).join('; ')}">${serie.map(x => `<i title="${x.t}: ${x.v} ${u}" style="--h:${(100 * x.v / m).toFixed(1)}%"${x.v ? '' : ' class="cero"'}></i>`).join('')}</div><div class="bx-eje"><span>${serie[0]?.t || ''}</span><span>${serie[serie.length - 1]?.t || ''}</span></div>`;
}
// Inicio sobrio (pedido del 2026-11-26: compacto y que no parezca hecho por IA): un solo acento (--brand), color solo para estados
// (ok, bad, gold), cifras en una franja, «Por atender» como lista junto a la gráfica.
const iniK = (ir, v, t, sub, cls = '', ico2 = '', col = 'var(--z1)') => `<${ir ? `a href="${ir}"` : 'div'} class="ini-k${cls ? ` ${cls}` : ''}" style="--kc:${col}">${ico2 ? `<i class="bi-ico" aria-hidden="true">${biIco(ico2)}</i>` : ''}<span>${t}</span><b>${v}</b><small>${sub}</small></${ir ? 'a' : 'div'}>`;
function vInicio() {
  carga(async () => { const [r, n, s] = await Promise.all([admin('resumen'), tiendaAdm('conteo').catch(() => null), instAdm('lista').catch(() => null)]); return { r, n, s }; }, ({ r, n, s }) => {
    pendientes(r.solicitudes); if (n) tiendaBadges(n);
    const falta = !waNumero(AJUSTES.whatsapp), hoy = new Date().toLocaleDateString('es-CO', { timeZone: 'America/Bogota', weekday: 'long', day: 'numeric', month: 'long' });
    const is = s ? s.instituciones : [], cots = s ? s.cotizaciones.filter(c => c.estado === 'nueva').length : null, vig = is.filter(i => i.vigente), hoyD = r.hoy || new Date().toLocaleDateString('en-CA', { timeZone: 'America/Bogota' });
    const atender = [['solicitudes', r.solicitudes, 'Solicitudes de compra', 'Pagos por confirmar'], ['pedidos', n?.pedidos, 'Pedidos de la tienda', 'Libros por preparar o enviar'], ['asesorias', n?.asesorias, 'Asesorías', 'Horas por confirmar'], ['instituciones', cots, 'Cotizaciones', 'Instituciones que pidieron precio']];
    const hora = +new Date().toLocaleString('en-US', { hour: 'numeric', hour12: false, timeZone: 'America/Bogota' }) % 24, saludo = hora < 12 ? 'Buenos días' : hora < 19 ? 'Buenas tardes' : 'Buenas noches';
    const urgen = atender.filter(x => x[1]).length, conAcceso = r.pago + r.prueba + r.vencidos;
    const tope = Math.max(1, ...r.por_curso.map(c => c.pago + c.prueba)), mesHoy = hoyD.slice(0, 7), meses = Array.from({ length: 6 }, (_, k) => { const d = new Date(Date.UTC(+mesHoy.slice(0, 4), +mesHoy.slice(5) - 6 + k, 1)).toISOString().slice(0, 7); return { mes: d, valor: ((r.ventas_mes || []).find(x => x.mes === d) || {}).valor || 0 }; }), hayVentas = meses.some(x => x.valor), queda = i => Math.max(0, Math.round((Date.parse(`${i.hasta}T00:00:00Z`) - Date.parse(`${hoyD}T00:00:00Z`)) / 864e5));
    const plata = v => (v >= 1e6 ? `$ ${(v / 1e6).toLocaleString('es-CO', { maximumFractionDigits: 1 })} M` : cop(v));
    view.innerHTML = `<section class="ini-hero"><div class="ini-hola"><p>${saludo}, ${hoy}</p><h1>Así va <span class="bi-grad">Zuka</span> hoy</h1><p class="ini-meta"><b>${r.usan_hoy}</b> ${r.usan_hoy === 1 ? 'estudiante entró' : 'estudiantes entraron'} hoy y ${urgen ? `<b>${urgen}</b> ${urgen === 1 ? 'frente' : 'frentes'} por atender` : 'nada por atender'}</p></div>
        <div class="pn-acc"><form class="ini-buscar" data-buscar role="search"><svg class="pn-i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.500"/><path d="m20 20-4.200-4.200"/></svg><input type="search" placeholder="Buscar estudiante" aria-label="Buscar estudiante"></form>
          <a class="btn ghost" href="#tablero">Tablero completo</a><button class="btn main" type="button" data-gen>Crear código</button></div></section>
      ${falta ? '<a class="pn-aviso" href="#ajustes">Falta el número de WhatsApp: sin él, la app no puede ofrecer pedir códigos ni comprar. Ponlo en Ajustes.</a>' : ''}
      <div class="bx">
        <nav class="ini-ks s12" aria-label="Cifras principales">
          ${iniK('#estudiantes', r.pago.toLocaleString('es-CO'), 'Con plan activo', conAcceso ? `${pct(r.pago, conAcceso)} de los que tienen acceso` : 'Aún nadie con acceso', '', 'usuarios', 'var(--z1)')}
          ${iniK('#estudiantes', r.prueba.toLocaleString('es-CO'), 'En prueba', 'Probando sin pagar', '', 'libro', 'var(--z2)')}
          ${iniK('#estudiantes', r.vencidos.toLocaleString('es-CO'), 'Plan vencido', r.vencidos ? 'Para recuperar' : 'Ninguno', r.vencidos ? 'mal' : '', 'alerta', 'var(--gold)')}
          ${iniK('#ventas', plata(r.ventas_30), 'Ventas en 30 días', `${r.pagos_30} ${r.pagos_30 === 1 ? 'pago' : 'pagos'}`, '', 'copa', 'var(--z4)')}
          ${iniK('#codigos', r.codigos_libres.toLocaleString('es-CO'), 'Códigos sin estrenar', 'Listos para vender', '', 'entrar', 'var(--z3)')}
          ${iniK('#tablero', r.usan_hoy.toLocaleString('es-CO'), 'Entraron hoy', `${r.usan_7} en 7 días`, '', 'reloj', 'var(--z2)')}
        </nav>
        <section class="bx-c s8"><header><h2>Minutos de estudio por día</h2><small>Últimos ${r.serie.length} días</small></header>${r.serie.some(x => x.minutos) ? `${biArea(r.serie.map(x => ({ k: diaCorto(x.dia), v: x.minutos, t: `${diaCorto(x.dia)}|${x.minutos.toLocaleString('es-CO')} min` })), { nombres: ['Minutos'] })}<dl class="bi-pie"><div><dt>Lecciones en 7 días</dt><dd>${r.lecciones_7.toLocaleString('es-CO')}</dd></div><div><dt>Aciertos en 7 días</dt><dd>${pct(r.aciertos_7, r.ejercicios_7)}</dd></div><div><dt>Entraron en 7 días</dt><dd>${r.usan_7.toLocaleString('es-CO')}</dd></div></dl>` : '<p class="bx-vacio">Aún no hay tiempo de estudio.</p>'}</section>
        <section class="bx-c s4 ini-pend"><header><h2>Por atender</h2><small>${urgen ? `${urgen} con pendientes` : !n ? 'Sin datos de la tienda' : 'Todo al día'}</small></header>
          <ul>${atender.map(([k, c, t, d]) => `<li><a href="#${k}"${c ? ' class="urge"' : ''}><span class="ini-pi">${ico(k)}</span><span><b>${t}</b><small>${d}</small></span><em>${c ?? '—'}</em></a></li>`).join('')}</ul></section>
        <section class="bx-c s8"><header><h2>Instituciones</h2><a href="#instituciones">${vig.length} vigentes de ${is.length}</a></header>${is.length ? `<table class="bx-t"><thead><tr><th>Institución</th><th>Cupos</th><th>Entraron</th><th>Esta semana</th><th>Contrato</th><th></th></tr></thead><tbody>${is.map(i => `<tr><td class="bx-w"><b>${esc(i.nombre)}</b><small>${esc([i.ciudad, nombres(i.cursos)].filter(Boolean).join(', '))}</small></td><td data-l="Cupos">${bxAro(i.cupos ? i.usados / i.cupos : 0, `${i.usados}`)}<small>de ${i.cupos}</small></td><td data-l="Entraron" class="bx-w">${bxBar(i.usados ? i.entraron / i.usados : 0)}<small>${i.entraron} de ${i.usados}</small></td><td data-l="Esta semana">${i.activos_7}</td><td data-l="Contrato"><span class="bx-pill ${i.estado === 'pausa' || i.desde > hoyD || (i.vigente && queda(i) <= 30) ? 'aviso' : i.vigente ? 'ok' : 'mal'}">${i.estado === 'pausa' ? 'En pausa' : i.desde > hoyD ? `Empieza el ${fechaCorta(`${i.desde}T12:00:00-05:00`)}` : i.vigente ? `${queda(i)} días` : 'Vencido'}</span></td><td><a class="btn small ghost" href="../instituciones/portal/?i=${i.id}" target="_blank" rel="noopener">Portal</a></td></tr>`).join('')}</tbody></table>` : `<p class="bx-vacio">Aún no hay instituciones con contrato.${s ? '' : ' (No se pudo consultar.)'}</p>`}</section>
        <section class="bx-c s4"><header><h2>Vencen en 7 días</h2><a href="#estudiantes">Estudiantes</a></header>${r.vencen_7.length ? `<ul class="bx-filas bx-scroll">${r.vencen_7.map(u => `<li><span class="gs-per">${avatar(u.nombre)}<span><a href="#estudiante/${u.id}"><b>${esc(u.nombre || 'Sin nombre')}</b></a><small>${esc(curso(u.curso).nombre)}, hasta el ${fechaCorta(u.hasta)}</small></span></span>${waA(u.telefono, WA.vence({ nombre: u.nombre, curso: curso(u.curso).nombre, hasta: u.hasta }), 'Recordar')}</li>`).join('')}</ul>` : '<p class="bx-vacio">Ningún plan vence esta semana.</p>'}</section>
        <section class="bx-c s7"><header><h2>Cursos</h2><span class="ini-ley"><span>Con plan</span><span class="p">En prueba</span></span></header><ul class="bx-filas bx-cursos">${r.por_curso.map(c => `<li><span><b>${esc(c.nombre)}</b>${c.publicado ? '' : ' <span class="bx-pill">Solo asignados</span>'}<small>${c.pago} con plan, ${c.prueba} en prueba y ${c.completadas.toLocaleString('es-CO')} lecciones completadas</small></span><span class="bx-v">${c.pago + c.prueba}</span><span class="bx-dos" aria-hidden="true"><i style="width:${(100 * c.pago) / tope}%"></i><i class="p" style="width:${(100 * c.prueba) / tope}%"></i></span></li>`).join('') || '<li class="bx-vacio">No hay cursos.</li>'}</ul><a class="ini-mas" href="#cursos">Cursos y precios</a></section>
        <section class="bx-c s5"><header><h2>Ventas por mes</h2><a href="#ventas">Ver ventas</a></header>${hayVentas ? `<p class="ini-total">${cop(meses[5].valor)}<small>este mes</small></p>${iniMeses(meses)}` : '<p class="bx-vacio">Aún no hay ventas.</p>'}</section>
      </div>
      <p class="pn-count">Las cifras cuentan estudiantes, no cuentas administradoras.</p>`;
    $('[data-gen]', view).onclick = () => dlgCodigo();
    $('[data-buscar]', view).onsubmit = e => { e.preventDefault(); fil.q = $('input', e.target).value.trim(); location.hash = 'estudiantes'; };
    $$('.bx-c', view).filter(x => x.querySelector('[data-tip]')).forEach(x => biWire(x));
  });
}
// Ventas de los últimos seis meses: columnas con su mes; el mes en curso resaltado.
function iniMeses(meses) {
  const m = Math.max(1, ...meses.map(x => x.valor));
  return `<div class="ini-meses" style="--n:${meses.length}" role="img" aria-label="${meses.map(x => `${MESES[Number(x.mes.slice(5)) - 1]}: ${cop(x.valor)}`).join('; ')}">${meses.map((x, k) => `<span${k === meses.length - 1 ? ' class="hoy"' : ''} title="${cop(x.valor)}"><i style="--h:${((100 * x.valor) / m).toFixed(1)}%"></i><small>${MESES[Number(x.mes.slice(5)) - 1]}</small></span>`).join('')}</div>`;
}
const filas = () => $$('tr[data-id]', view).forEach(tr => { tr.onclick = e => { if (!e.target.closest('a, button, input, label')) location.hash = `estudiante/${tr.dataset.id}`; }; });

// ---------- 2. estudiantes ----------
const fil = { q: '', estado: '', curso: '', orden: 'reciente' };
function vEstudiantes() {
  carga(async () => {
    // El punto de estado (en línea, en pausa, no conectado) es el de la carga: si la presencia falla, la lista sale igual, sin puntos.
    const [us, de, pr] = await Promise.all([admin('usuarios'), instAdm('de_estudiantes').catch(() => ({})), lineaLee().catch(() => null)]);
    const est = new Map(pr ? pr.filas.map(f => [f.id, f.e]) : []);
    us.forEach(u => { u.inst = de[u.id] || ''; u.linea = pr ? est.get(u.id) || 'fuera' : ''; }); return us;
  }, us => {
    us.forEach(u => { u.e = estadoDe(u); });
    const el = new Set();
    view.innerHTML = `<div class="pn-head"><h1>Estudiantes</h1><div class="pn-acc"><button class="btn ghost" type="button" data-csv>Descargar Excel</button><button class="btn main" type="button" data-gen>Crear código</button></div></div>
      <div class="pn-chips" role="radiogroup" aria-label="Estado">${[['', 'Todos'], ...Object.entries(ESTADO).map(([k, v]) => [k, v[1]]), ['gestor', 'Gestores'], ['admin', 'Administradores']].map(([k, t]) => `<label><input type="radio" name="estado" value="${k}"${fil.estado === k ? ' checked' : ''}><span>${t} <b>${us.filter(u => (['admin', 'gestor'].includes(k) ? u.rol === k : u.rol === 'estudiante' && (!k || u.e === k))).length}</b></span></label>`).join('')}</div>
      <div class="pn-filters tres"><label class="fld"><span>Buscar</span><input type="search" name="q" placeholder="Nombre, celular, correo o código" value="${esc(fil.q)}"></label>
        <label class="fld"><span>Curso</span><select name="curso"><option value="">Todos</option>${CURSOS.map(c => `<option value="${c.id}"${fil.curso === c.id ? ' selected' : ''}>${esc(c.nombre)}</option>`).join('')}</select></label>
        <label class="fld"><span>Orden</span><select name="orden">${[['reciente', 'Más nuevos'], ['vence', 'Vence antes'], ['uso', 'Entró hace poco']].map(([k, t]) => `<option value="${k}"${fil.orden === k ? ' selected' : ''}>${t}</option>`).join('')}</select></label></div>
      <div class="pn-lote" hidden><b></b><button class="btn small main" type="button" data-lote>Asignar cursos</button><button class="btn small ghost" type="button" data-nada>Quitar selección</button></div>
      <p class="pn-count"></p><div class="pn-list"></div>`;
    const vence = u => Math.min(...u.accesos.filter(a => a.hasta && vigente(a.hasta, Date.now())).map(a => +new Date(a.hasta)), Infinity);
    const visibles = () => {
      const q = fil.q.trim().toLowerCase(), cod = limpiaCodigo(q);
      return us.filter(u => (['admin', 'gestor'].includes(fil.estado) ? u.rol === fil.estado : u.rol === 'estudiante') && (!fil.estado || ['admin', 'gestor'].includes(fil.estado) || u.e === fil.estado) && (!fil.curso || u.accesos.some(a => a.curso === fil.curso))
        && (!q || `${u.nombre} ${u.correo} ${u.telefono} ${u.nota}`.toLowerCase().includes(q) || (cod.length >= 3 && (u.codigo || '').includes(cod))))
        .sort((a, b) => (fil.orden === 'vence' ? vence(a) - vence(b) || 0 : fil.orden === 'uso' ? (b.ultima_vez || '').localeCompare(a.ultima_vez || '') : b.creado_en.localeCompare(a.creado_en)));
    };
    const lote = () => { const l = $('.pn-lote', view); l.hidden = !el.size; $('b', l).textContent = `${el.size} ${el.size === 1 ? 'elegido' : 'elegidos'}`; };
    const pinta = () => {
      const rows = visibles();
      $('.pn-count', view).textContent = `${rows.length} ${rows.length === 1 ? 'resultado' : 'resultados'}`;
      $('.pn-list', view).innerHTML = tabla([{ t: '<input type="checkbox" data-todos aria-label="Elegir todos">' }, { t: 'Estudiante' }, { t: 'Código' }, { t: 'Estado' }, { t: 'Cursos' }, { t: 'Último ingreso' }, { t: 'Lecciones', n: 1 }], rows.map(u => `<tr data-id="${u.id}">
        ${td('Elegir', u.rol === 'admin' ? '' : `<input type="checkbox" data-el="${u.id}" aria-label="Elegir a ${esc(u.nombre || 'sin nombre')}"${el.has(u.id) ? ' checked' : ''}>`, 'pn-check')}
        <td class="pn-main"><span class="pn-per">${lineaPunto(u.nombre, u.linea)}<span><a href="#estudiante/${u.id}">${esc(u.nombre || 'Sin nombre')}</a>${u.rol === 'admin' ? ' <span class="pill">Admin</span>' : u.inst ? ` <span class="pill ok">${esc(u.inst)}</span>` : ''}<span class="pn-sub">${esc([u.telefono, u.correo].filter(Boolean).join(', ') || 'Sin datos de contacto')}</span></span></span></td>
        ${td('Código', u.codigo ? `<span class="pn-code">${muestraCodigo(u.codigo)}</span>` : '—')}${td('Estado', u.rol === 'admin' ? '—' : pillEstado(u.e))}${td('Cursos', u.accesos.length ? `<span class="pn-pills">${u.accesos.slice(0, 3).map(a => pillAcceso(a)).join('')}${u.accesos.length > 3 ? `<span class="pill">+${u.accesos.length - 3}</span>` : ''}</span>` : '—')}
        ${td('Último ingreso', hace(u.ultima_vez))}${td('Lecciones', u.lecciones, 'pn-num')}</tr>`), us.length ? 'Nadie coincide con el filtro.' : 'Aún no hay estudiantes. Crea el primer código.');
      filas();
      $$('[data-el]', view).forEach(c => { c.onchange = () => { c.checked ? el.add(c.dataset.el) : el.delete(c.dataset.el); lote(); }; });
      const t = $('[data-todos]', view); if (t) t.onchange = () => { visibles().filter(u => u.rol !== 'admin').forEach(u => (t.checked ? el.add(u.id) : el.delete(u.id))); pinta(); $('[data-todos]', view).checked = t.checked; };
      lote();
    };
    $$('.pn-filters [name], .pn-chips [name]', view).forEach(x => { x.oninput = () => { fil[x.name] = x.value; filtrosAUrl('estudiantes'); pinta(); }; }); filtrosAUrl('estudiantes');
    $('[data-gen]', view).onclick = () => dlgCodigo({}, vEstudiantes);
    $('[data-nada]', view).onclick = () => { el.clear(); pinta(); };
    $('[data-lote]', view).onclick = () => { const ids = [...el], u = us.find(x => x.id === ids[0]); dlgActivar({ usuarios: ids, nombre: u.nombre, celular: u.telefono, codigo: ids.length === 1 ? '' : '', titulo: 'Asignar cursos' }, vEstudiantes); };
    $('[data-csv]', view).onclick = () => csv('zuka-estudiantes', ['Nombre', 'Celular', 'Correo', 'Código', 'Estado', 'Cursos', 'Género', 'Edad', 'Ciudad', 'Ocupación', 'Institución', 'Meta', 'Presenta examen', 'Horas por semana', 'Le cuesta', 'Cómo nos conoció', 'Acepta mensajes', 'Registro', 'Último ingreso', 'Lecciones', 'Minutos en 7 días', 'Nota'],
      visibles().map(u => [u.nombre, u.telefono, u.correo, u.codigo, ESTADO[u.e][1], u.accesos.map(a => `${curso(a.curso).nombre} (${a.tipo}${a.hasta ? ` hasta ${fechaCorta(a.hasta)}` : ''})`).join(', '), ...['genero', 'edad'].map(k => (u[k] ? datoTexto(k, u[k]) : '')), u.ciudad, u.ocupacion ? datoTexto('ocupacion', u.ocupacion) : '', u.institucion, u.meta, ...['presentacion', 'horas'].map(k => (u[k] ? datoTexto(k, u[k]) : '')), u.dificultad, u.medio ? datoTexto('medio', u.medio) : '', u.acepta_mensajes ? 'Sí' : 'No', fechaCorta(u.creado_en), hace(u.ultima_vez), u.lecciones, u.minutos_7, u.nota]));
    pinta();
  });
}

// ---------- 3. un estudiante ----------
async function cargaLecciones() {
  if (lecciones) return lecciones;
  const r = await sb.from('lecciones').select('id,tipo,curso,titulo');
  if (r.error) throw r.error;
  return (lecciones = r.data);
}
function vEstudiante(id) {
  carga(async () => { const [d] = await Promise.all([admin('usuario', { usuario: id }), cargaLecciones()]); return d; }, d => {
    if (!d || !d.perfil) { view.innerHTML = '<a class="pn-back" href="#estudiantes">← Estudiantes</a><p class="pn-state">No existe esa cuenta.</p>'; return; }
    const p = d.perfil, otra = () => vEstudiante(id), esA = p.rol === 'admin', cod = (d.codigos[0] || {}).codigo || '';
    const correo = d.correo_contacto || (/@codigo\.invalid$/.test(p.correo || '') ? '' : p.correo || '');   // p.correo: el de la sesión
    const u = { accesos: d.accesos, bloqueado: p.bloqueado };
    const hechas = new Set(d.progreso.filter(g => g.completada).map(g => g.leccion)), tocadas = new Map(d.progreso.map(g => [g.leccion, g.actualizado_en]));
    const avance = CURSOS.map(c => { const ls = lecciones.filter(l => l.curso === c.id && l.tipo === 'leccion'); return { c, total: ls.length, n: ls.filter(l => hechas.has(l.id)).length, toca: ls.some(l => tocadas.has(l.id)) }; }).filter(x => x.toca);
    const porDia = new Map(d.uso.map(x => [x.dia, x])), T = d.uso_total;
    const serie = Array.from({ length: 14 }, (_, k) => { const dia = diaMenos(d.hoy, 13 - k); return { t: diaCorto(dia), c: Number(dia.slice(8)), v: mins((porDia.get(dia) || {}).segundos) }; });
    const dato = (l, v) => `<div><dt>${l}</dt><dd>${esc(v || '—')}</dd></div>`, dt = k => (p[k] ? datoTexto(k, p[k]) : '');
    const pend = d.solicitudes.filter(s => s.estado === 'pendiente');
    view.innerHTML = `<a class="pn-back" href="#estudiantes">← Estudiantes</a>
      <div class="pn-head"><div class="pn-quien">${avatar(p.nombre)}<h1>${esc(p.nombre || 'Sin nombre')}</h1>${esA ? '<span class="pill">Administrador</span>' : pillEstado(estadoDe(u))}</div>
        <div class="pn-acc">${waA(p.telefono, `Hola${p.nombre ? ` ${p.nombre}` : ''},`)}${esA ? '' : '<button class="btn main" type="button" data-a="activar">Activar o renovar</button>'}</div></div>
      ${pend.map(s => `<div class="pn-aviso">Pidió comprar <b>${esc(curso(s.curso).nombre)}</b> por ${mesesTexto(s.meses)}. <button class="btn small main" type="button" data-sol="${s.id}">Confirmar pago</button></div>`).join('')}
      <div class="pn-cols"><section class="pn-card"><div class="pn-head"><h2>Cursos</h2>${esA ? '' : '<button class="btn small ghost" type="button" data-a="asignar">Asignar curso</button>'}</div>
        ${tabla([{ t: 'Curso' }, { t: 'Acceso' }, { t: 'Hasta' }, { t: '' }], d.accesos.map(a => `<tr><td class="pn-main">${esc(curso(a.curso).nombre)}<span class="pn-sub">${a.tipo === 'pago' ? `Desde el ${fechaCorta(a.desde)}` : 'Primer mundo'}</span></td>${td('Acceso', pillAcceso(a, true))}
          ${td('Hasta', `<input class="pn-fecha" type="date" min="2024-01-01" max="2100-01-01" data-fecha="${a.curso}" value="${fechaInput(a.hasta)}" aria-label="Fecha de vencimiento de ${esc(curso(a.curso).nombre)}">`)}${td('', `<button class="btn small main" type="button" data-guarda="${a.curso}" hidden>Guardar fecha</button> <button class="btn small ghost" type="button" data-quita="${a.curso}">Quitar</button>`, 'pn-num')}</tr>`), esA ? 'Ve todos los cursos.' : 'No tiene cursos asignados.')}</section>
        <section class="pn-card"><div class="pn-head"><h2>Código y dispositivos</h2></div>
          ${d.codigos.map(k => `<div class="pn-cod"><span class="pn-code">${muestraCodigo(k.codigo)}</span>${k.bloqueado ? '<span class="pill bad">En pausa</span>' : ''}<span class="pn-acc"><button class="btn small ghost" type="button" data-copy="${k.codigo}">Copiar</button>${waA(p.telefono || k.celular, WA.envio({ nombre: p.nombre, codigo: k.codigo, cursos: nombres(d.accesos.map(a => a.curso)) || 'tus cursos', prueba: !tienePago(d.accesos), url: APP }), 'Enviar')}<button class="btn small ghost" type="button" data-renueva="${k.codigo}">Cambiar código</button></span></div>`).join('') || `<p class="pn-state">Entra con correo${correo ? `: ${esc(correo)}` : ''}.</p>`}
          ${d.dispositivos.length ? `<ul class="pn-disp">${d.dispositivos.map(x => `<li><span>${esc(x.nombre || 'Dispositivo')}<small>${hace(x.visto_en)}</small></span><button class="btn small ghost" type="button" data-disp="${esc(x.id)}">Liberar</button></li>`).join('')}</ul>` : ''}</section></div>
      <section class="pn-card"><div class="pn-head"><h2>Datos</h2><button class="btn small ghost" type="button" data-a="editar">Editar</button></div>
        ${p.datos_en ? '' : '<p class="pn-count">Aún no ha completado sus datos: la app se los pide al tener un curso pagado.</p>'}
        <dl class="pn-facts">${dato('Celular', p.telefono)}${dato('Correo', correo)}${dato('Género', dt('genero'))}${dato('Edad', dt('edad'))}${dato('Ciudad', p.ciudad)}${dato('Qué hace', dt('ocupacion'))}${dato('Institución', p.institucion)}${dato('Meta', p.meta)}${dato('Presenta examen', dt('presentacion'))}${dato('Estudia por semana', dt('horas'))}${dato('Le cuesta', p.dificultad)}${dato('Nos conoció por', dt('medio'))}${dato('Acepta mensajes', p.datos_en ? (p.acepta_mensajes ? 'Sí' : 'No') : '')}${dato('Registro', fechaCorta(p.creado_en))}</dl>
        ${d.nota ? `<p class="pn-nota"><b>Nota:</b> ${esc(d.nota)}</p>` : ''}</section>
      <div class="pn-cols"><section class="pn-card"><h2>Uso</h2><div class="pn-tiles chico">${tile(hace(p.ultima_vez), 'Último ingreso')}${tile(hechas.size, 'Lecciones')}${tile(pct(T.aciertos, T.ejercicios), 'Aciertos')}${tile(`${mins(T.segundos)} min`, 'En total')}${tile(p.xp, 'XP')}${tile(diasTexto(p.racha), 'Racha')}</div>
          ${T.dias ? `<h3>Minutos por día</h3>${barras(serie, 'min')}` : '<p class="pn-state">Aún no tiene tiempo de uso.</p>'}</section>
        <section class="pn-card"><h2>Avance</h2>${avance.length ? `<div class="pn-prog">${avance.map(x => `<div><span>${esc(x.c.nombre)}</span><span>${x.n}/${x.total}</span><span class="mini-bar"><i style="width:${(100 * x.n) / x.total}%"></i></span></div>`).join('')}</div>` : '<p class="pn-state">Aún no ha empezado.</p>'}
          <h2>Pagos</h2>${tabla([{ t: 'Fecha' }, { t: 'Curso' }, { t: 'Valor', n: 1 }], d.pagos.map(g => `<tr>${td('Fecha', fechaCorta(g.creado_en))}${td('Curso', `${esc(curso(g.curso).nombre)}${g.dias ? ` por ${diasTexto(g.dias)}` : ''}`)}${td('Valor', `${cop(g.valor)}${g.metodo ? ` <span class="pn-sub">${esc(g.metodo)}</span>` : ''}`, 'pn-num')}</tr>`), 'Sin pagos registrados.')}</section></div>
      ${esA ? '' : '<section class="pn-card" data-tienda><p class="pn-state">Cargando…</p></section>'}
      ${esA ? '' : `<section class="pn-card pn-zona"><h2>Cuenta</h2><div class="pn-acc"><button class="btn ghost" type="button" data-a="unir">Unir con otra cuenta</button><button class="btn ghost" type="button" data-a="pausa">${p.bloqueado ? 'Reanudar acceso' : 'Pausar acceso'}</button><button class="btn ghost danger" type="button" data-a="borrar">Eliminar cuenta</button></div></section>`}`;
    if (!esA) fichaTienda(id, $('[data-tienda]', view));
    const hace1 = (b, fn, msg) => ocupado(b, async () => { await fn(); toast(msg); otra(); });
    const dat = { usuarios: [id], nombre: p.nombre, celular: p.telefono };
    const acts = {
      activar: () => dlgActivar({ ...dat, sel: d.accesos.slice(0, 1).map(a => a.curso), titulo: 'Activar o renovar' }, otra),
      asignar: () => dlgActivar({ ...dat, titulo: 'Asignar curso', tipo: 'prueba' }, otra),
      editar: () => ventana(`<form class="pn-form1"><h2>Editar datos</h2><label class="fld"><span>Nombre</span><input name="nombre" maxlength="80" value="${esc(p.nombre)}"></label><label class="fld"><span>Celular</span><input name="telefono" maxlength="30" value="${esc(p.telefono)}"></label>
        <label class="fld"><span>Correo de contacto</span><input name="correo" type="email" maxlength="120" value="${esc(correo)}"></label><label class="fld"><span>Nota (solo la ve la administración)</span><input name="nota" maxlength="400" value="${esc(d.nota)}"></label>
        <div class="pn-pie"><button class="btn ghost" type="button" data-cerrar>Cancelar</button><button class="btn main" type="submit">Guardar</button></div></form>`, x => {
        $('form', x).onsubmit = e => { e.preventDefault(); ocupado($('[type=submit]', x), async () => { await admin('usuario_editar', { usuario: id, ...Object.fromEntries(new FormData(e.target)) }); x.close(); toast('Guardado'); otra(); }); };
      }),
      pausa: async b => { if (p.bloqueado || await confirma({ titulo: '¿Pausar el acceso?', texto: 'Sale de la app y no podrá entrar hasta que lo reanudes. Su avance y sus días se conservan.', ok: 'Pausar' })) hace1(b, () => admin('usuario_bloquear', { usuario: id, si: !p.bloqueado }), p.bloqueado ? 'Acceso reanudado' : 'Acceso en pausa'); },
      borrar: async b => { if (await confirma({ titulo: `¿Eliminar a ${esc(p.nombre || 'este estudiante')}?`, texto: 'Se borran su cuenta, su código, sus cursos, sus datos y todo su avance. No se puede deshacer. Los pagos quedan en Ventas.', ok: 'Eliminar para siempre', palabra: 'ELIMINAR', peligro: true })) ocupado(b, async () => { await admin('usuario_borrar', { usuario: id }); toast('Cuenta eliminada'); location.hash = 'estudiantes'; }); },
      unir: () => dlgUnir(id, p),
    };
    $$('[data-a]', view).forEach(b => { b.onclick = () => acts[b.dataset.a](b); });
    $$('[data-sol]', view).forEach(b => { b.onclick = () => { const s = pend.find(x => String(x.id) === b.dataset.sol); dlgActivar({ ...dat, sel: [s.curso], meses: s.meses, precio: s.precio, titulo: 'Confirmar pago' }, otra); }; });
    // Se guarda con su botón: al teclear el año, el campo pasa por fechas a medias.
    $$('[data-fecha]', view).forEach(i => {
      const b = $(`[data-guarda="${i.dataset.fecha}"]`, view), ini = i.value;
      i.oninput = () => { b.hidden = !i.value || i.value === ini; };
      b.onclick = () => { if (!i.checkValidity()) return toast('Elige una fecha válida', true); hace1(b, () => admin('acceso_fecha', { usuario: id, curso: i.dataset.fecha, hasta: i.value }), 'Fecha guardada'); };
    });
    $$('[data-quita]', view).forEach(b => { b.onclick = async () => { if (await confirma({ titulo: `¿Quitar ${esc(curso(b.dataset.quita).nombre)}?`, texto: 'Deja de tener ese curso y se pierden los días que le quedan. Su avance se conserva.', ok: 'Quitar', peligro: true })) hace1(b, () => admin('acceso_quitar', { usuario: id, curso: b.dataset.quita }), 'Curso quitado'); }; });
    $$('[data-copy]', view).forEach(b => { b.onclick = () => copiar(muestraCodigo(b.dataset.copy)); });
    $$('[data-renueva]', view).forEach(b => { b.onclick = () => renovar(b, b.dataset.renueva, p, otra); });
    $$('[data-disp]', view).forEach(b => { b.onclick = async () => { if (await confirma({ titulo: '¿Liberar este dispositivo?', texto: 'Ese equipo deja de contar en el límite del código.', ok: 'Liberar' })) hace1(b, () => admin('dispositivos_borrar', { usuario: id, id: b.dataset.disp }), 'Dispositivo liberado: los demás volverán a pedir el código'); }; });
  });
}
async function renovar(b, codigo, p, hecho) {
  if (!await confirma({ titulo: '¿Cambiar el código?', texto: 'Úsalo si el código se filtró. El actual deja de servir y se cierran sus sesiones; la cuenta y el avance siguen igual.', ok: 'Cambiar código' })) return;
  ocupado(b, async () => {
    const k = await admin('codigo_renovar', { codigo });
    hecho?.();
    ventana(`<div class="pn-form1"><h2>Código nuevo</h2><p class="pn-code grande">${muestraCodigo(k.codigo)}</p><div class="pn-pie"><button class="btn ghost" type="button" data-cerrar>Cerrar</button>${waA(p.telefono || k.celular, `Hola${p.nombre ? ` ${p.nombre}` : ''}, este es tu nuevo código de Zuka: *${muestraCodigo(k.codigo)}*. El anterior ya no sirve; tu avance sigue igual.`, 'Enviar por WhatsApp', 'main')}</div></div>`);
  });
}
// Dos códigos de la misma persona: el avance y los cursos de esta cuenta pasan a la otra.
async function dlgUnir(id, p) {
  let us; try { us = (await admin('usuarios')).filter(u => u.rol === 'estudiante' && u.id !== id); } catch (e) { return toast(errTexto(e), true); }
  const rot = u => `${u.nombre || 'Sin nombre'}${[u.codigo ? muestraCodigo(u.codigo) : '', u.telefono].filter(Boolean).length ? ` (${[u.codigo ? muestraCodigo(u.codigo) : '', u.telefono].filter(Boolean).join(', ')})` : ''}`;
  ventana(`<form class="pn-form1"><h2>Unir con otra cuenta</h2><p>El avance, los cursos y el código de <b>${esc(p.nombre || 'esta cuenta')}</b> pasan a la cuenta que elijas, y esta se borra. Sirve si una persona terminó con dos códigos.</p>
    <label class="fld"><span>Cuenta que se conserva</span><select name="hacia" required><option value="">Elige…</option>${us.map(u => `<option value="${u.id}">${esc(rot(u))}</option>`).join('')}</select></label>
    <div class="pn-pie"><button class="btn ghost" type="button" data-cerrar>Cancelar</button><button class="btn main" type="submit">Unir</button></div></form>`, x => {
    $('form', x).onsubmit = async e => {
      e.preventDefault();
      const hacia = e.target.hacia.value; if (!hacia) return;
      if (!await confirma({ titulo: '¿Unir las dos cuentas?', texto: 'Esta cuenta se borra después de pasar todo a la otra. No se puede deshacer.', ok: 'Unir', palabra: 'UNIR', peligro: true })) return;
      ocupado($('[type=submit]', x), async () => { await admin('usuario_unir', { usuario: id, hacia }); x.close(); toast('Cuentas unidas'); location.hash = `estudiante/${hacia}`; });
    };
  });
}

// ---------- 4. códigos ----------
function dlgCodigo(pre = {}, hecho) {
  ventana(`<form class="pn-form1" novalidate><h2>Crear código</h2>
    ${camposAcceso('prueba', CURSOS.some(c => c.id === 'preuda') ? ['preuda'] : [], 'Valor ya pagado por código (vacío: aún no se vende)')}
    <div class="pn-dos"><label class="fld"><span>Nombre</span><input name="nombre" maxlength="80" value="${esc(pre.nombre || '')}" placeholder="A quién se envía"></label><label class="fld"><span>Celular (WhatsApp)</span><input name="celular" type="tel" inputmode="tel" maxlength="30" value="${esc(pre.celular || '')}" placeholder="300 123 4567"></label>
      <label class="fld"><span>Cantidad</span><input name="cantidad" type="number" min="1" max="200" value="1" inputmode="numeric"></label><label class="fld"><span>Nota (opcional)</span><input name="nota" maxlength="200"></label></div>
    <div class="pn-pie"><button class="btn ghost" type="button" data-cerrar>Cancelar</button><button class="btn main" type="submit">Crear</button></div></form>`, d => {
    const f = $('form', d);
    bindAcceso(f, { llena: false });
    f.onsubmit = e => {
      e.preventDefault();
      const v = leeAcceso(f);
      if (!v.cursos.length) return toast('Elige al menos un curso', true);
      ocupado($('[type=submit]', f), async () => {
        const ks = await admin('generar', { ...v, cantidad: Number(f.cantidad.value) || 1, nombre: f.nombre.value.trim(), celular: f.celular.value.trim(), nota: f.nota.value.trim() });
        d.close(); hecho?.();
        const msg = k => WA.envio({ nombre: k.nombre, codigo: k.codigo, cursos: nombres(v.cursos), prueba: v.tipo === 'prueba', dias: v.dias, url: APP });
        ventana(`<div class="pn-form1"><h2>${ks.length === 1 ? 'Código creado' : `${ks.length} códigos creados`}</h2><ul class="pn-nuevos">${ks.map(k => `<li class="pn-code${ks.length === 1 ? ' grande' : ''}">${muestraCodigo(k.codigo)}</li>`).join('')}</ul>
          <div class="pn-pie">${ks.length === 1 ? '<button class="btn ghost" type="button" data-cerrar>Cerrar</button>' : ''}<button class="btn ghost" type="button" data-cp>Copiar ${ks.length === 1 ? 'mensaje' : 'códigos'}</button>${ks.length === 1 ? waA(ks[0].celular, msg(ks[0]), 'Enviar por WhatsApp', 'main') : '<button class="btn main" type="button" data-cerrar>Listo</button>'}</div></div>`, x => {
          $('[data-cp]', x).onclick = () => copiar(ks.length === 1 ? msg(ks[0]) : ks.map(k => muestraCodigo(k.codigo)).join('\n'));
        });
      });
    };
  });
}
const filC = { ver: 'inst', q: '', estado: '', inst: '', curso: '', desde: '', hasta: '' };
// Los códigos van separados (spec 2026-11-30-codigos-separados): por institución, los de clientes y los demás (admin/codigos.js).
async function codCarga() {
  const [ks, lista, pagos, mapa] = await Promise.all([admin('codigos'), instAdm('lista').catch(() => null), admin('pagos').catch(() => null),
    sb.rpc('codigos_de_institucion').then(x => x, error => ({ error })), base()]);
  const is = (lista || {}).instituciones || [], completo = !mapa.error && Array.isArray(mapa.data);
  let insts = completo ? codInstituciones(is, mapa.data) : null;
  // Mientras la consulta nueva no esté en la base: los estudiantes salen del panel que ve el gestor, institución por institución.
  if (!insts) insts = await Promise.all(is.map(async i => { const r = await sb.rpc('institucion', { p_accion: 'panel', p: { institucion: i.id } }).then(x => x, error => ({ error })); return { id: i.id, nombre: i.nombre, ciudad: i.ciudad, gestores: i.gestores, estudiantes: r.error ? null : r.data.estudiantes }; }));
  const sin = insts.filter(i => !i.estudiantes).map(i => i.nombre);
  return { ks, insts, completo, pagos: pagos || [], falta: [!lista && 'las instituciones', !pagos && 'las compras', sin.length && `los estudiantes de ${sin.join(', ')}`].filter(Boolean) };
}
// Al guardar en un diálogo se vuelve a cargar y se queda donde estaba.
let codY = 0;
const codRecarga = () => { codY = scrollY; vCodigos(); };
function vCodigos() {
  carga(codCarga, ({ ks, insts, pagos, falta, completo }) => {
    const est = k => (k.bloqueado || k.usado_bloqueado ? 'pausa' : k.usado_por ? 'usado' : 'libre');
    const E = { libre: ['ok', 'Sin estrenar'], usado: ['', 'En uso'], pausa: ['bad', 'En pausa'] };
    const S = codSeparar(ks, insts, pagos), nInst = S.inst.reduce((t, i) => t + i.gestor.length + i.docente.length + i.estudiante.length, 0), hoy = codDia(new Date().toISOString());
    if (!['inst', 'clientes', 'otros'].includes(filC.ver)) filC.ver = 'inst';
    if (filC.inst && !S.inst.some(i => i.id === filC.inst)) filC.inst = '';
    if (filC.curso && !CURSOS.some(c => c.id === filC.curso)) filC.curso = '';
    const VER = [['inst', 'Instituciones', nInst], ['clientes', 'Clientes', S.clientes.length], ['otros', 'Otros', S.otros.length]];
    const NOTA = { inst: 'Códigos que entregó cada institución, separados por papel.', clientes: 'Quienes compraron un curso por su cuenta. Arriba, lo más reciente.', otros: 'Sin compra y fuera de una institución: pruebas y códigos aún sin curso.' };
    const sel = (nombre, rot, xs, actual) => `<label class="fld"><span>${rot}</span><select name="${nombre}">${xs.map(([v, t]) => `<option value="${esc(v)}"${actual === v ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
    const filtros = () => `<div class="pn-filters ${filC.ver === 'clientes' ? 'cod-5' : filC.ver === 'inst' ? 'tres' : 'dos'}"><label class="fld"><span>Buscar</span><input type="search" name="q" placeholder="Código, nombre, celular o nota" value="${esc(filC.q)}"></label>
      ${filC.ver === 'inst' ? sel('inst', 'Institución', [['', 'Todas'], ...S.inst.map(i => [i.id, i.nombre])], filC.inst) : ''}${filC.ver === 'clientes' ? `${sel('curso', 'Curso', [['', 'Todos los cursos'], ...CURSOS.map(c => [c.id, c.nombre])], filC.curso)}<label class="fld"><span>Desde</span><input type="date" name="desde" value="${esc(filC.desde)}" max="${hoy}"></label><label class="fld"><span>Hasta</span><input type="date" name="hasta" value="${esc(filC.hasta)}" max="${hoy}"></label>` : ''}
      ${sel('estado', 'Estado', [['', 'Todos'], ...Object.entries(E).map(([i, v]) => [i, v[1]])], filC.estado)}</div>
      ${filC.ver === 'clientes' ? `<div class="cod-atajos" role="group" aria-label="Fecha de compra">${[['todo', 'Todo'], ['7', 'Últimos 7 días'], ['30', 'Últimos 30 días'], ['mes', 'Este mes']].map(([a, t]) => { const r = codRango(a, hoy), on = r.desde === filC.desde && r.hasta === filC.hasta; return `<button type="button" data-rango="${a}" aria-pressed="${on}">${t}</button>`; }).join('')}</div>` : ''}`;
    const cumple = x => { const k = x.k, q = filC.q.trim().toLowerCase(), c = limpiaCodigo(q); return (!filC.estado || est(k) === filC.estado) && (!q || `${x.persona} ${x.grupo} ${k.nombre} ${k.usado_nombre || ''} ${k.celular} ${k.nota}`.toLowerCase().includes(q) || (c.length >= 3 && k.codigo.includes(c))); };
    const conc = k => (k.usado_por ? k.accesos.map(a => pillAcceso(a)).join('') : k.concede.map(x => `<span class="pill ${x.tipo === 'pago' ? 'ok' : 'warn'}">${esc(curso(x.curso).nombre)}: ${x.tipo === 'pago' ? diasTexto(x.dias) : `prueba${x.dias ? ` ${diasTexto(x.dias)}` : ''}`}</span>`).join(''));
    // Una fila. inst: de una institución (no se activan cursos sueltos ni se envía el mensaje de venta).
    const fila = (x, { inst = false, grupo = false } = {}) => { const k = x.k; return `<tr><td class="pn-main"><span class="pn-code">${muestraCodigo(k.codigo)}</span></td>${td('Estado', `<span class="pill ${E[est(k)][0]}">${E[est(k)][1]}</span>`)}
        ${td(inst ? 'Persona' : 'Para', `${k.usado_por ? `<a href="#estudiante/${k.usado_por}">${esc(x.persona || 'Sin nombre')}</a>` : esc(x.persona || '—')}${!inst && (k.celular || k.nota) ? `<span class="pn-sub">${esc([k.celular, k.nota].filter(Boolean).join(', '))}</span>` : ''}`)}${grupo ? td('Grupo', esc(x.grupo || '—')) : ''}${inst ? '' : td('Cursos', `<span class="pn-pills">${conc(k) || (x.cursos.map(c => `<span class="pill">${esc(curso(c).nombre)}</span>`).join('') || '—')}</span>`)}${td(filC.ver === 'clientes' ? 'Compra' : 'Creado', fechaCorta(x.fecha))}
        ${td('', `<span class="pn-acc">${inst ? '' : `<button class="btn small ghost" type="button" data-act="${k.codigo}">Activar</button>`}<button class="btn small ghost" type="button" data-copy="${k.codigo}">Copiar</button>${inst || k.usado_por ? '' : waA(k.celular, WA.envio({ nombre: k.nombre, codigo: k.codigo, cursos: nombres(k.concede.map(c => c.curso)), prueba: k.concede.every(c => c.tipo === 'prueba'), dias: (k.concede[0] || {}).dias, url: APP }), 'Enviar')}<button class="btn small ghost" type="button" data-mas="${k.codigo}" aria-label="Más opciones de ${muestraCodigo(k.codigo)}">Más</button></span>`, 'pn-num')}</tr>`; };
    const ROLES = [['gestor', 'Gestor', 'gestor'], ['docente', 'Docentes', 'docentes'], ['estudiante', 'Estudiantes', 'estudiantes']];
    const deInst = () => {
      const hayFiltro = filC.q.trim() || filC.estado;
      const cajas = S.inst.filter(i => !filC.inst || i.id === filC.inst).map(i => {
        const ver = Object.fromEntries(ROLES.map(([r]) => [r, i[r].filter(cumple)])), n = ROLES.reduce((t, [r]) => t + ver[r].length, 0), libres = ROLES.reduce((t, [r]) => t + ver[r].filter(x => est(x.k) === 'libre').length, 0);
        if (hayFiltro && !n) return '';
        return `<details class="cod-inst" data-inst="${esc(i.id)}"${codCerradas.has(i.id) && !hayFiltro ? '' : ' open'}><summary><span><b>${esc(i.nombre)}</b><small>${esc(i.ciudad || 'Sin ciudad')}</small></span><span class="cod-n">${n} ${n === 1 ? 'código' : 'códigos'}${libres ? `, ${libres} sin estrenar` : ''}</span></summary>
          ${ROLES.map(([r, t, plural]) => `<section class="cod-rol"><h3>${t}<span>${ver[r].length}</span></h3>${r === 'estudiante' && i.sinEstudiantes ? '<p class="pn-state bad">No se pudieron cargar sus estudiantes. Vuelve a entrar en un momento.</p>' : tabla([{ t: 'Código' }, { t: 'Estado' }, { t: 'Persona' }, ...(r === 'gestor' ? [] : [{ t: r === 'docente' ? 'Grupos' : 'Grupo' }]), { t: 'Creado' }, { t: '' }], ver[r].map(x => fila(x, { inst: true, grupo: r !== 'gestor' })), `Sin códigos de ${plural}${hayFiltro ? ' con estos filtros' : ''}.`)}</section>`).join('')}</details>`;
      }).join('');
      return cajas || `<p class="pn-state">${S.inst.length ? 'Ningún código coincide.' : 'Aún no hay instituciones.'}</p>`;
    };
    const lista = () => {
      if (filC.ver === 'inst') return deInst();
      const filas = (filC.ver === 'clientes' ? codClientes(S.clientes, filC) : S.otros).filter(cumple);
      return `<p class="pn-count" role="status">${filas.length} ${filas.length === 1 ? 'código' : 'códigos'}</p>${tabla([{ t: 'Código' }, { t: 'Estado' }, { t: 'Para' }, { t: 'Cursos' }, { t: filC.ver === 'clientes' ? 'Compra' : 'Creado' }, { t: '' }], filas.map(x => fila(x)), 'Ningún código coincide.')}`;
    };
    const de = c2 => ks.find(k => k.codigo === c2);
    const pinta = () => {
      $('.pn-list', view).innerHTML = lista();
      $$('[data-copy]', view).forEach(b => { b.onclick = () => copiar(muestraCodigo(b.dataset.copy)); });
      $$('[data-act]', view).forEach(b => { b.onclick = () => { const k = de(b.dataset.act); dlgActivar({ codigo: k.usado_por ? '' : k.codigo, usuarios: k.usado_por ? [k.usado_por] : [], nombre: k.usado_nombre || k.nombre, celular: k.celular, sel: k.concede.map(x => x.curso).slice(0, 1), titulo: 'Activar en este código' }, codRecarga); }; });
      $$('[data-mas]', view).forEach(b => { b.onclick = () => dlgMas(de(b.dataset.mas)); });
      $$('.cod-inst', view).forEach(d => { d.ontoggle = () => codCerradas[d.open ? 'delete' : 'add'](d.dataset.inst); });
    };
    const arma = () => {
      view.innerHTML = `<div class="pn-head"><h1>Códigos</h1><button class="btn main" type="button" data-gen>Crear código</button></div>
        <p class="pn-count">El código es la cuenta: para vender, activa el curso en el código que la persona ya tiene. Así conserva su avance.</p>
        ${falta.length ? `<p class="pn-state bad">No se pudieron cargar ${falta.join(' ni ')}: la separación puede estar incompleta. Vuelve a entrar en un momento.</p>` : ''}
        <div class="cod-ver" role="group" aria-label="Qué códigos ver">${VER.map(([v, t, n]) => `<button type="button" data-ver="${v}" aria-pressed="${filC.ver === v}">${t}<b>${n}</b></button>`).join('')}</div>
        <p class="pn-count">${NOTA[filC.ver]}${filC.ver === 'inst' && !completo ? ' Por ahora, los códigos de estudiantes retirados, en pausa o con cuenta propia salen en «Clientes» u «Otros».' : ''}</p>${filtros()}<div class="pn-list"></div>`;
      $$('[data-ver]', view).forEach(b => { b.onclick = () => { filC.ver = b.dataset.ver; filtrosAUrl('codigos'); arma(); $(`[data-ver="${filC.ver}"]`, view).focus(); }; });
      $$('.pn-filters [name]', view).forEach(x => { x.oninput = () => { filC[x.name] = x.value; filtrosAUrl('codigos'); marcaRango(); pinta(); }; });
      $$('[data-rango]', view).forEach(b => { b.onclick = () => { Object.assign(filC, codRango(b.dataset.rango, hoy)); filtrosAUrl('codigos'); $('[name=desde]', view).value = filC.desde; $('[name=hasta]', view).value = filC.hasta; marcaRango(); pinta(); }; });
      $('[data-gen]', view).onclick = () => dlgCodigo({}, codRecarga);
      pinta();
    };
    const marcaRango = () => $$('[data-rango]', view).forEach(b => { const r = codRango(b.dataset.rango, hoy); b.setAttribute('aria-pressed', r.desde === filC.desde && r.hasta === filC.hasta); });
    filtrosAUrl('codigos'); arma();
    if (codY) { scrollTo(0, codY); codY = 0; }
  });
}
const codCerradas = new Set();   // instituciones que se plegaron: siguen así al repintar
function dlgMas(k) {
  ventana(`<form class="pn-form1"><h2 class="pn-code">${muestraCodigo(k.codigo)}</h2><label class="fld"><span>Nombre</span><input name="nombre" maxlength="80" value="${esc(k.nombre)}"></label><label class="fld"><span>Celular</span><input name="celular" maxlength="30" value="${esc(k.celular)}"></label><label class="fld"><span>Nota</span><input name="nota" maxlength="200" value="${esc(k.nota)}"></label>
    <div class="pn-acc"><button class="btn small ghost" type="button" data-p>${k.bloqueado ? 'Reanudar código' : 'Pausar código'}</button><button class="btn small ghost" type="button" data-r>Cambiar código</button>${k.usado_por ? '' : '<button class="btn small ghost danger" type="button" data-b>Eliminar código</button>'}</div>
    <div class="pn-pie"><button class="btn ghost" type="button" data-cerrar>Cerrar</button><button class="btn main" type="submit">Guardar</button></div></form>`, d => {
    $('form', d).onsubmit = e => { e.preventDefault(); ocupado($('[type=submit]', d), async () => { await admin('codigo_editar', { codigo: k.codigo, ...Object.fromEntries(new FormData(e.target)) }); d.close(); toast('Guardado'); codRecarga(); }); };
    $('[data-p]', d).onclick = e => ocupado(e.currentTarget, async () => { await admin('codigo_editar', { codigo: k.codigo, bloqueado: !k.bloqueado }); d.close(); toast(k.bloqueado ? 'Código reanudado' : 'Código en pausa'); codRecarga(); });
    $('[data-r]', d).onclick = e => { const b = e.currentTarget; renovar(b, k.codigo, { nombre: k.usado_nombre || k.nombre, telefono: k.celular }, () => { d.close(); codRecarga(); }); };
    $('[data-b]', d)?.addEventListener('click', async e => { const b = e.currentTarget; if (await confirma({ titulo: '¿Eliminar este código?', texto: 'Nadie lo ha estrenado. Si ya lo enviaste, dejará de servir.', ok: 'Eliminar', peligro: true })) ocupado(b, async () => { await admin('codigo_borrar', { codigo: k.codigo }); d.close(); toast('Código eliminado'); codRecarga(); }); });
  });
}

// ---------- 5. solicitudes de compra ----------
function vSolicitudes() {
  carga(() => admin('solicitudes'), ss => {
    pendientes(ss.filter(s => s.estado === 'pendiente').length);
    const E = { pendiente: ['warn', 'Por atender'], pagada: ['ok', 'Pagada'], descartada: ['', 'Descartada'] };
    view.innerHTML = `<h1>Solicitudes</h1><p class="pn-count">Llegan cuando un estudiante toca «Comprar» en la app. Al confirmar el pago, el curso se activa en su mismo código.</p>
      ${tabla([{ t: 'Estudiante' }, { t: 'Quiere' }, { t: 'Precio', n: 1 }, { t: 'Cuándo' }, { t: 'Estado' }, { t: '' }], ss.map(s => `<tr data-id="${s.usuario}"><td class="pn-main">${esc(s.nombre || 'Sin nombre')}<span class="pn-sub">${esc(s.telefono || '')} ${s.codigo ? muestraCodigo(s.codigo) : ''}</span></td>${td('Quiere', `${esc(curso(s.curso).nombre)} por ${mesesTexto(s.meses)}`)}${td('Precio', s.precio != null ? cop(s.precio) : '—', 'pn-num')}${td('Cuándo', hace(s.creado_en))}${td('Estado', `<span class="pill ${E[s.estado][0]}">${E[s.estado][1]}</span>`)}
        ${td('', s.estado === 'pendiente' ? `<span class="pn-acc"><button class="btn small main" type="button" data-ok="${s.id}">Confirmar pago</button>${waA(s.telefono, `Hola${s.nombre ? ` ${s.nombre}` : ''}, vimos que quieres ${curso(s.curso).nombre} por ${mesesTexto(s.meses)}.`)}<button class="btn small ghost" type="button" data-no="${s.id}">Descartar</button></span>` : '', 'pn-num')}</tr>`), 'No hay solicitudes.')}`;
    filas();
    $$('[data-ok]', view).forEach(b => { b.onclick = () => { const s = ss.find(x => String(x.id) === b.dataset.ok); dlgActivar({ usuarios: [s.usuario], nombre: s.nombre, celular: s.telefono, sel: [s.curso], meses: s.meses, precio: s.precio, titulo: 'Confirmar pago' }, vSolicitudes); }; });
    $$('[data-no]', view).forEach(b => { b.onclick = async () => { if (await confirma({ titulo: '¿Descartar la solicitud?', texto: 'Sale de la lista de pendientes. Si era una compra real, nadie la va a atender.', ok: 'Descartar', peligro: true })) ocupado(b, async () => { await admin('solicitud_estado', { id: b.dataset.no, estado: 'descartada' }); toast('Solicitud descartada'); vSolicitudes(); }); }; });
  });
}

// ---------- 6. ventas ----------
// ── Aprendizaje (spec 2026-12-04-aprendizaje-activo, fase 0): qué pasa en cada ejercicio. Cuentas de la tabla
// `medida_ejercicios` (js/medida.js), sumadas en los últimos 30 días. Sin nombres: no se guarda de quién es cada cuenta.
// Pura: junta las filas de varios días por lección y juego.
function aprendeJunta(filas) {
  const m = new Map();
  for (const f of filas) {
    const k = `${f.leccion}|${f.juego}`, x = m.get(k) || { leccion: f.leccion, juego: f.juego, vistos: 0, primera: 0, segunda: 0, fallados: 0, pistas: 0, dejados: 0 };
    for (const c of ['vistos', 'primera', 'segunda', 'fallados', 'pistas', 'dejados']) x[c] += f[c] || 0;
    m.set(k, x);
  }
  return [...m.values()];
}
function vAprendizaje() {
  carga(async () => {
    const desde = new Date(Date.now() - 30 * DIA_MS).toISOString().slice(0, 10);
    const [r, lec] = await Promise.all([sb.from('medida_ejercicios').select('*').gte('dia', desde).limit(20000), cargaLecciones()]);
    if (r.error) throw r.error;
    return { filas: aprendeJunta(r.data), lec };
  }, ({ filas, lec }) => {
    const titulo = id => (lec.find(x => x.id === id) || {}).titulo || id;
    const tot = filas.reduce((t, x) => ({ vistos: t.vistos + x.vistos, primera: t.primera + x.primera, segunda: t.segunda + x.segunda, fallados: t.fallados + x.fallados, pistas: t.pistas + x.pistas, dejados: t.dejados + x.dejados }), { vistos: 0, primera: 0, segunda: 0, fallados: 0, pistas: 0, dejados: 0 });
    const n = v => v.toLocaleString('es-CO');
    // Con pocos intentos un porcentaje engaña: los ejercicios con menos de 5 vistos van al final.
    const duros = [...filas].sort((a, b) => (b.vistos >= 5) - (a.vistos >= 5) || (b.fallados + b.dejados) / b.vistos - (a.fallados + a.dejados) / a.vistos || b.vistos - a.vistos);
    view.innerHTML = `<div class="pn-head"><h1>Aprendizaje</h1><button class="btn ghost" type="button" data-csv>Descargar Excel</button></div>
      <p class="pn-state" style="text-align:left">Qué pasa en cada ejercicio de las lecciones, en los últimos 30 días. Son cuentas sumadas: no dicen de quién es cada intento.</p>
      <div class="ini-ks c4" role="group" aria-label="Cifras de aprendizaje">${iniK('', n(tot.vistos), 'Ejercicios vistos', `${n(filas.length)} ejercicios distintos`, '', 'libro', 'var(--z1)')}${iniK('', pct(tot.primera, tot.vistos), 'A la primera', `${n(tot.primera)} veces`, '', 'meta', 'var(--z3)')}${iniK('', pct(tot.segunda, tot.vistos), 'Al segundo intento', `${n(tot.segunda)} veces`, '', 'tendencia', 'var(--z2)')}${iniK('', pct(tot.fallados + tot.dejados, tot.vistos), 'Fallados o dejados', `${n(tot.fallados)} fallados, ${n(tot.dejados)} dejados`, tot.fallados + tot.dejados > tot.vistos / 3 ? 'mal' : '', 'alerta', 'var(--gold)')}</div>
      ${tabla([{ t: 'Lección' }, { t: 'Ejercicio' }, { t: 'Vistos', n: 1 }, { t: 'A la primera', n: 1 }, { t: 'Al segundo', n: 1 }, { t: 'Fallados', n: 1 }, { t: 'Dejados', n: 1 }, { t: 'Con pista', n: 1 }],
        duros.map(x => `<tr><td class="pn-main">${esc(titulo(x.leccion))}<span class="pn-sub">${esc(x.leccion)}</span></td>${td('Ejercicio', esc(x.juego))}${td('Vistos', n(x.vistos), 'pn-num')}${td('A la primera', pct(x.primera, x.vistos), 'pn-num')}${td('Al segundo', pct(x.segunda, x.vistos), 'pn-num')}${td('Fallados', pct(x.fallados, x.vistos), 'pn-num')}${td('Dejados', pct(x.dejados, x.vistos), 'pn-num')}${td('Con pista', pct(x.pistas, x.vistos), 'pn-num')}</tr>`),
        'Aún no hay medidas. Aparecen cuando los estudiantes resuelven ejercicios en la app publicada.')}`;
    $('[data-csv]', view).onclick = () => csv('zuka-aprendizaje', ['Lección', 'Id', 'Ejercicio', 'Vistos', 'A la primera', 'Al segundo', 'Fallados', 'Dejados', 'Con pista'], duros.map(x => [titulo(x.leccion), x.leccion, x.juego, x.vistos, x.primera, x.segunda, x.fallados, x.dejados, x.pistas]));
  });
}
// ---------- en línea (spec 2026-12-04-presencia-en-linea) ----------
// Quién usa la app ahora, como en Teams: en línea, en pausa o no conectado. La app manda un latido (js/presencia.js) y aquí
// se lee cada 20 s; el estado se decide con la hora del servidor.
let lineaT = null;
const filL = { ver: '', q: '' };
const LINEA = { linea: ['En línea', 'ok'], pausa: ['En pausa', 'warn'], fuera: ['No conectado', ''] };
const LINEA_TOPE = 100;   // de los no conectados solo se listan los más recientes (o los que se busquen)
const haceRato = (iso, ahora) => {
  if (!iso) return 'Nunca';
  const s = Math.max(0, Math.round((ahora - Date.parse(iso)) / 1000));
  return s < 60 ? 'Hace un momento' : s < 3600 ? `Hace ${Math.floor(s / 60)} min` : s < 86400 ? `Hace ${Math.floor(s / 3600)} h` : hace(iso);
};
async function lineaLee() {
  const r = await sb.rpc('admin_presencia');
  if (r.error) throw (/PGRST202|42883/.test(r.error.code || '') ? new Error('La presencia aún no está activa en la base: falta aplicar la migración 20261204000003_presencia.sql en Supabase.') : r.error);
  const ahora = Date.parse(r.data.ahora) || Date.now();
  return { ahora, filas: (r.data.filas || []).map(f => ({ ...f, e: presenciaEstado(f, ahora) })) };
}
// Las iniciales con el punto de estado encima; sin dato de presencia (e vacío), las iniciales solas.
const lineaPunto = (nombre, e) => (e ? `<span class="ln-av">${avatar(nombre)}<i class="ln-punto ${e}" aria-hidden="true"></i><span class="pn-oculto">${LINEA[e][0]}. </span></span>` : avatar(nombre));
function lineaInsignia(n) { const x = $('.pn-nav [data-linea]'); if (!x) return; x.textContent = n || ''; x.hidden = !n; x.setAttribute('aria-label', `${n} en línea`); }
async function lineaConteo() {
  const r = await sb.from('presencia').select('usuario', { count: 'exact', head: true }).eq('estado', 'activo').gte('visto', new Date(Date.now() - PRES_LINEA).toISOString());
  if (!r.error) lineaInsignia(r.count || 0);
}
function vEnLinea() {
  carga(async () => { const [d, lec, de] = await Promise.all([lineaLee(), cargaLecciones().catch(() => []), instAdm('de_estudiantes').catch(() => ({}))]); return { d, lec, de }; }, ({ d, lec, de }) => {
    const titulo = id => (lec.find(x => x.id === id) || {}).titulo;
    view.innerHTML = `<div class="pn-head"><h1>En línea</h1><span class="ln-hora" data-hora role="status"></span></div>
      <p class="pn-state" style="text-align:left">Quién está usando la app en este momento. Se actualiza solo cada 20 segundos.</p>
      <div class="ini-ks c3 ln-cifras" role="group" aria-label="Personas por estado"></div>
      <div class="pn-chips" role="radiogroup" aria-label="Estado"></div>
      <div class="pn-filters"><label class="fld"><span>Buscar</span><input type="search" name="q" placeholder="Nombre o celular" value="${esc(filL.q)}"></label></div>
      <p class="pn-count"></p><div class="pn-list"></div>`;
    const pinta = () => {
      const c = presenciaCuenta(d.filas, d.ahora), q = filL.q.trim().toLowerCase();
      lineaInsignia(c.linea);
      $('[data-hora]', view).textContent = `Actualizado a las ${new Date().toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit', second: '2-digit' })}`;
      $('.ln-cifras', view).innerHTML = iniK('', c.linea, 'En línea', 'Usando la app ahora', '', 'usuarios', 'var(--ok)') + iniK('', c.pausa, 'En pausa', 'App abierta, sin actividad', '', 'reloj', 'var(--gold)') + iniK('', c.fuera, 'No conectados', 'Con la app cerrada', '', 'entrar', 'var(--mute)');
      $('.pn-chips', view).innerHTML = [['', 'Todos', d.filas.length], ...Object.entries(LINEA).map(([k, v]) => [k, v[0], c[k]])].map(([k, t, n]) => `<label><input type="radio" name="ver" value="${k}"${filL.ver === k ? ' checked' : ''}><span>${t} <b>${n}</b></span></label>`).join('');
      $$('.pn-chips input', view).forEach(x => { x.onchange = () => { filL.ver = x.value; pinta(); }; });
      const orden = { linea: 0, pausa: 1, fuera: 2 };
      let rows = d.filas.filter(f => (!filL.ver || f.e === filL.ver) && (!q || `${f.nombre} ${f.telefono}`.toLowerCase().includes(q))).sort((a, b) => orden[a.e] - orden[b.e]);
      const total = rows.length, fuera = rows.filter(f => f.e === 'fuera');
      if (!q && fuera.length > LINEA_TOPE) rows = [...rows.filter(f => f.e !== 'fuera'), ...fuera.slice(0, LINEA_TOPE)];
      $('.pn-count', view).textContent = rows.length < total ? `${total} personas. De las no conectadas se muestran las ${LINEA_TOPE} que entraron hace menos; busca por nombre para ver a las demás.` : `${total} ${total === 1 ? 'persona' : 'personas'}`;
      $('.pn-list', view).innerHTML = tabla([{ t: 'Persona' }, { t: 'Estado' }, { t: 'Qué hace' }, { t: 'Última señal' }], rows.map(f => `<tr data-id="${f.id}">
        <td class="pn-main"><span class="pn-per"><span class="ln-av">${avatar(f.nombre)}<i class="ln-punto ${f.e}" aria-hidden="true"></i></span><span><a href="#estudiante/${f.id}">${esc(f.nombre || 'Sin nombre')}</a>${f.rol && f.rol !== 'estudiante' ? ` <span class="pill">${esc(f.rol[0].toUpperCase() + f.rol.slice(1))}</span>` : de[f.id] ? ` <span class="pill ok">${esc(de[f.id])}</span>` : ''}<span class="pn-sub">${esc(f.telefono || 'Sin celular')}</span></span></span></td>
        ${td('Estado', `<span class="pill ${LINEA[f.e][1]} ln-est"><i class="ln-punto ${f.e}" aria-hidden="true"></i>${LINEA[f.e][0]}</span>`)}
        ${td('Qué hace', f.e === 'fuera' ? '—' : esc(presenciaDondeTexto(f.donde, titulo) || (f.e === 'pausa' ? 'Con la app abierta' : 'Usando la app')))}
        ${td('Última señal', f.e === 'linea' ? 'Ahora' : haceRato(f.visto || f.ultima_vez, d.ahora))}</tr>`),
        d.filas.length ? 'Nadie coincide con el filtro.' : 'Aún no hay cuentas.');
      filas();
    };
    $('[name=q]', view).oninput = e => { filL.q = e.target.value; pinta(); };
    pinta();
    clearInterval(lineaT);
    lineaT = setInterval(async () => {
      if (document.hidden || !$('.ln-cifras', view)) return;
      try { d = await lineaLee(); if ($('.ln-cifras', view)) pinta(); } catch (e) { /* se intenta otra vez en 20 s */ }
    }, 20000);
  });
}
function vVentas() {
  carga(async () => { const [g, r] = await Promise.all([admin('pagos'), admin('resumen')]); return { g, r }; }, ({ g, r }) => {
    const mes = fechaInput(new Date().toISOString()).slice(0, 7), tot = r.ventas_mes.find(x => x.mes === mes);
    view.innerHTML = `<div class="pn-head"><h1>Ventas</h1><button class="btn ghost" type="button" data-csv>Descargar Excel</button></div>
      <div class="ini-ks c4" role="group" aria-label="Cifras de ventas">${iniK('', cop(tot ? tot.valor : 0), 'Este mes', `${g.filter(x => x.valor > 0 && fechaInput(x.creado_en).slice(0, 7) === mes).length} pagos`)}${iniK('', cop(r.ventas_30), 'Últimos 30 días', `${r.pagos_30} pagos`)}${iniK('', cop(g.reduce((t, x) => t + x.valor, 0)), 'En total', 'Desde el primer pago')}${iniK('', g.filter(x => x.valor > 0).length.toLocaleString('es-CO'), 'Pagos', 'Registrados')}</div>
      ${r.ventas_mes.length > 1 ? `<section class="bx-c"><header><h2>Por mes</h2><small>Últimos ${Math.min(12, r.ventas_mes.length)} meses</small></header>${iniMeses(r.ventas_mes.slice(-12))}</section>` : ''}
      ${tabla([{ t: 'Fecha' }, { t: 'Estudiante' }, { t: 'Curso' }, { t: 'Medio' }, { t: 'Valor', n: 1 }, { t: '' }], g.map(x => `<tr${x.usuario ? ` data-id="${x.usuario}"` : ''}>${td('Fecha', fechaCorta(x.creado_en))}<td class="pn-main">${esc(x.nombre || 'Sin nombre')}<span class="pn-sub">${x.codigo ? muestraCodigo(x.codigo) : ''}${x.nota ? `, ${esc(x.nota)}` : ''}</span></td>${td('Curso', `${esc(curso(x.curso).nombre)}${x.dias ? ` por ${diasTexto(x.dias)}` : ''}`)}${td('Medio', esc(x.metodo || '—'))}${td('Valor', cop(x.valor), 'pn-num')}${td('', `<button class="btn small ghost" type="button" data-b="${x.id}">Borrar</button>`, 'pn-num')}</tr>`), 'Aún no hay pagos. Se anotan al activar un curso como pagado.')}`;
    filas();
    $('[data-csv]', view).onclick = () => csv('zuka-ventas', ['Fecha', 'Estudiante', 'Código', 'Curso', 'Días', 'Valor', 'Medio', 'Nota'], g.map(x => [fechaCorta(x.creado_en), x.nombre, x.codigo, curso(x.curso).nombre, x.dias, x.valor, x.metodo, x.nota]));
    $$('[data-b]', view).forEach(b => { b.onclick = async () => { if (await confirma({ titulo: '¿Borrar este pago?', texto: 'Solo se quita del registro de ventas; el acceso del estudiante no cambia.', ok: 'Borrar', peligro: true })) ocupado(b, async () => { await admin('pago_borrar', { id: b.dataset.b }); vVentas(); }); }; });
  });
}

// ---------- 7. cursos y precios ----------
function vCursos() {
  carga(base, () => {
    view.innerHTML = `<h1>Cursos y precios</h1><p class="pn-count">Un curso publicado lo ven todos en la app, para comprarlo. Uno sin publicar solo lo ve quien lo tiene asignado. Sin precio, la app dice «Precio por WhatsApp».</p>
      <div class="pn-cursos">${CURSOS.map(c => `<section class="pn-card" data-c="${c.id}"><div class="pn-head"><h2>${esc(c.nombre)}</h2><label class="pn-sw"><input type="checkbox" data-pub${c.publicado ? ' checked' : ''}><span>Publicado</span></label></div>
        <form class="pn-prod">${PRODUCTOS.filter(p => p.curso === c.id).sort((a, b) => a.meses - b.meses).map(p => `<div data-m="${p.meses}"><label class="check"><input type="checkbox" name="activo"${p.activo ? ' checked' : ''}><span>${mesesTexto(p.meses)}</span></label>
          <label class="fld"><span>Días</span><input name="dias" type="number" min="1" max="800" value="${p.dias}"></label><label class="fld"><span>Precio (COP)</span><input name="precio" type="number" min="0" step="1000" value="${p.precio ?? ''}" placeholder="Por WhatsApp"></label><button class="btn small ghost" type="button" data-del="${p.id}" aria-label="Borrar el plan de ${mesesTexto(p.meses)}">Borrar</button></div>`).join('')}
          <div class="pn-pie"><button class="btn small ghost" type="button" data-add>Añadir duración</button><button class="btn small main" type="submit">Guardar</button></div></form></section>`).join('')}</div>`;
    $$('[data-c]', view).forEach(s => {
      const c = s.dataset.c;
      $('[data-pub]', s).onchange = async e => {
        const i = e.target; if (i.checked && !await confirma({ titulo: `¿Publicar ${esc(curso(c).nombre)}?`, texto: 'Lo verán todos en la app, para comprarlo.', ok: 'Publicar' })) { i.checked = false; return; }
        const r = await sb.from('cursos').update({ publicado: i.checked }).eq('id', c).select();
        if (r.error || !r.data.length) { i.checked = !i.checked; return toast('No se pudo cambiar el curso', true); }
        curso(c).publicado = i.checked; toast(i.checked ? 'Publicado: ya lo ven todos' : 'Ahora solo lo ve quien lo tiene asignado');
      };
      $('form', s).onsubmit = e => {
        e.preventDefault();
        ocupado($('[type=submit]', s), async () => {
          for (const row of $$('[data-m]', s)) {
            const v = { meses: Number(row.dataset.m), dias: Number($('[name=dias]', row).value), precio: $('[name=precio]', row).value, activo: $('[name=activo]', row).checked };
            const p = PRODUCTOS.find(x => x.curso === c && x.meses === v.meses) || {};
            if (p.dias === v.dias && String(p.precio ?? '') === v.precio && p.activo === v.activo) continue;
            await admin('producto_guardar', { curso: c, ...v, precio: v.precio === '' ? '' : String(Math.round(Number(v.precio))) });
          }
          toast('Planes guardados'); await base();
        });
      };
      $('[data-add]', s).onclick = () => ventana('<form class="pn-form1"><h2>Añadir duración</h2><label class="fld"><span>Meses</span><input name="meses" type="number" min="1" max="24" value="2" required></label><div class="pn-pie"><button class="btn ghost" type="button" data-cerrar>Cancelar</button><button class="btn main" type="submit">Añadir</button></div></form>', d => {
        $('form', d).onsubmit = ev => { ev.preventDefault(); ocupado($('[type=submit]', d), async () => { const m = Number(ev.target.meses.value); if (PRODUCTOS.some(p => p.curso === c && p.meses === m)) throw new Error('Ese plan ya existe'); await admin('producto_guardar', { curso: c, meses: m, activo: true, precio: '' }); d.close(); vCursos(); }); };
      });
      $$('[data-del]', s).forEach(b => { b.onclick = async () => { if (await confirma({ titulo: '¿Borrar esta duración?', texto: 'Deja de ofrecerse. Quienes ya la compraron no pierden nada.', ok: 'Borrar', peligro: true })) ocupado(b, async () => { await admin('producto_borrar', { id: b.dataset.del }); vCursos(); }); }; });
    });
  });
}

// ---------- 8. ajustes ----------
function vAjustes() {
  carga(async () => { await base(); return admin('auditoria'); }, au => {
    const detalle = d => esc([d.nombre, d.codigo ? muestraCodigo(String(d.codigo)) : '', d.curso ? curso(d.curso).nombre : '', Array.isArray(d.cursos) ? nombres(d.cursos) : '', d.tipo, d.dias ? diasTexto(Number(d.dias)) : '', d.valor ? cop(d.valor) : ''].filter(Boolean).join(', '));
    view.innerHTML = `<h1>Ajustes</h1><form class="pn-card" data-aj><h2>Contacto y pagos</h2>
        <label class="fld"><span>WhatsApp de Zuka (con él se piden códigos y se compra)</span><input name="whatsapp" type="tel" inputmode="tel" maxlength="20" value="${esc(AJUSTES.whatsapp)}" placeholder="300 123 4567"></label>
        <label class="fld"><span>Cómo se paga (sale al comprar en la app)</span><textarea name="pago_info" rows="3" maxlength="600" placeholder="Por ejemplo: pagas por Nequi al número que te enviamos y mandas el comprobante por WhatsApp.">${esc(AJUSTES.pago_info)}</textarea></label>
        <label class="fld"><span>Dispositivos por código (0: sin límite)</span><input name="max_dispositivos" type="number" min="0" max="20" value="${esc(AJUSTES.max_dispositivos)}"></label>
        <div class="pn-pie"><button class="btn main" type="submit">Guardar</button></div></form>
      <section class="pn-card"><h2>Últimos movimientos</h2>${tabla([{ t: 'Cuándo' }, { t: 'Qué' }, { t: 'Detalle' }, { t: 'Quién' }], au.slice(0, 80).map(a => `<tr>${td('Cuándo', `${fechaCorta(a.creado_en)} ${new Date(a.creado_en).toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' })}`)}<td class="pn-main">${ACCIONES[a.accion] || esc(a.accion)}</td>${td('Detalle', detalle(a.detalle) || '—')}${td('Quién', esc(a.quien || '—'))}</tr>`), 'Aún no hay movimientos.')}</section>`;
    const f = $('[data-aj]', view);
    f.onsubmit = e => {
      e.preventDefault();
      const v = Object.fromEntries(new FormData(f)), n = waNumero(v.whatsapp);
      if (v.whatsapp && (n.length < 10 || n.length > 15)) return toast('Revisa el número de WhatsApp', true);
      ocupado($('[type=submit]', f), async () => { await admin('ajustes_guardar', { ...v, whatsapp: n }); await base(); toast('Ajustes guardados'); vAjustes(); });
    };
  });
}

entrar();
