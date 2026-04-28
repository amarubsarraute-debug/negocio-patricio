import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Modal, FormField } from '../components/UI';
import { DollarSign, CreditCard, AlertCircle, UserPlus, Flame, Clock, Film, TrendingUp, CheckCircle, Plus, Zap, Pencil, Save } from 'lucide-react';

function CircleProgress({ value, max, label, color = '#8B1A1A', size = 80 }) {
  const pct = max > 0 ? Math.min(Math.round((value / max) * 100), 100) : 0;
  const r = (size - 10) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  const fill = pct >= 75 ? '#059669' : pct >= 40 ? '#D97706' : color;
  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#E5E7EB" strokeWidth="6" />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={fill} strokeWidth="6" strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round" className="transition-all duration-500" />
      </svg>
      <span className="text-lg font-bold -mt-[52px] mb-[28px]">{pct}%</span>
      <p className="text-xs text-text-muted text-center mt-1">{label}</p>
    </div>
  );
}

export default function Dashboard() {
  const { data, addItem, updateItem, updateDashboardConfig, currentRole } = useApp();
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [editingConfig, setEditingConfig] = useState(false);
  const [configForm, setConfigForm] = useState({});

  const ingresosMes = (data.ingresos || []).filter(i => i.estado === 'Cobrado').reduce((s, i) => s + (i.montoBruto || 0), 0);
  const porCobrar = (data.ingresos || []).filter(i => i.estado === 'Pendiente' || i.estado === 'Parcial').reduce((s, i) => s + (i.montoBruto || 0), 0);
  const clientesNuevos = (data.clientes || []).length;
  const leadsCalientes = (data.leads || []).filter(l => l.temperatura === 'Caliente' || l.temperatura === 'Muy caliente').length;
  const ventasPendientes = (data.leads || []).filter(l => l.estado === 'Pendiente de pago' || l.estado === 'Oferta enviada').length;
  const ideasPendientes = (data.ideas || []).filter(i => i.estado === 'Nueva').length;
  const enProduccion = (data.produccion || []).filter(p => !['Publicado', 'Reciclar'].includes(p.estado)).length;
  const esperandoPatricio = (data.produccion || []).filter(p => p.estado === 'Esperando a Patricio').length;
  const publicados = (data.produccion || []).filter(p => p.estado === 'Publicado').length;
  const leadsNuevos = (data.leads || []).filter(l => l.estado === 'Nuevo').length;
  const ofertasEnviadas = (data.leads || []).filter(l => l.estado === 'Oferta enviada').length;
  const ventasCerradas = (data.cierres || []).length;
  const tareasCriticas = (data.tareas || []).filter(t => t.prioridad === 'Alta' && t.estado !== 'Hecha').length;
  const tareasAtrasadas = (data.tareas || []).filter(t => t.estado !== 'Hecha' && t.fechaLimite && new Date(t.fechaLimite) < new Date()).length;
  const tareasPatricioCount = (data.tareasPatricio || []).filter(t => t.estado !== 'Hecha').length;

  const cfg = data.dashboardConfig || {};
  const proy = data.proyecciones?.[0] || {};
  const objFact = proy.objetivoFacturacion || 500000;
  const objVentas = proy.ventasNecesarias || 4;
  const objLeads = proy.leadsNecesarios || 20;
  const objClientes = proy.clientesObjetivo || objVentas;

  const saveCircleObj = () => {
    const keyMap = { objFact: 'objetivoFacturacion', objVentas: 'ventasNecesarias', objLeads: 'leadsNecesarios', objClientes: 'clientesObjetivo' };
    if (proy.id) {
      updateItem('proyecciones', proy.id, { [keyMap[form.key]]: Number(form.value) || 0 });
    }
    setModal(null);
  };

  const configFields = [
    { label: 'Oferta activa', key: 'ofertaActiva' },
    { label: 'Campaña activa', key: 'campañaActiva' },
    { label: 'Objetivo del mes', key: 'objetivoMes' },
    { label: 'Prioridad de la semana', key: 'prioridadSemana' },
    { label: 'Próximo paso importante', key: 'proximoPaso' },
  ];

  const fmt = (n) => `$${(n || 0).toLocaleString('es-AR')}`;

  const openQuickModal = (type) => { setForm({}); setModal(type); };
  const handleQuickAdd = () => {
    if (modal === 'idea') addItem('ideas', { idea: form.idea || '', dolor: '', avatar: '', formato: '', prioridad: 'Media', estado: 'Nueva', deseo: '', categoria: '', etapaEmbudo: '', fuente: '', notas: '' });
    if (modal === 'lead') addItem('leads', { nombre: form.nombre || '', contacto: form.contacto || '', canal: 'Instagram', fechaEntrada: new Date().toISOString().split('T')[0], dolor: '', deseo: '', temperatura: 'Tibio', estado: 'Nuevo', ofertaInteres: '', ultimoMensaje: '', proximoPaso: '', fechaSeguimiento: '', responsable: 'Amaru', notas: '' });
    if (modal === 'tarea') addItem('tareas', { nombre: form.nombre || '', area: form.area || '', proyecto: '', responsable: 'Amaru', prioridad: 'Media', importancia: 'Media', urgencia: 'Media', estado: 'Pendiente', fechaLimite: '', proximoPaso: '', notas: '' });
    if (modal === 'venta') addItem('cierres', { cliente: form.cliente || '', producto: form.producto || '', fechaCompra: new Date().toISOString().split('T')[0], monto: Number(form.monto) || 0, metodoPago: 'Transferencia', estadoPago: 'Pendiente', responsable: 'Amaru', origen: '', notas: '' });
    if (modal === 'cliente') addItem('clientes', { nombre: form.nombre || '', contacto: form.contacto || '', producto: '', fechaCompra: new Date().toISOString().split('T')[0], dolor: '', estado: 'Activo', participacion: '', feedback: '', resultadoPercibido: '', potencialNuevaOferta: 'Medio', proximoPaso: '', notas: '' });
    if (modal === 'proyecto') addItem('proyectos', { nombre: form.nombre || '', area: form.area || '', objetivo: '', prioridad: 'Media', responsable: 'Amaru', fechaInicio: new Date().toISOString().split('T')[0], fechaLimite: '', estado: 'Idea', resultadoEsperado: '', resultadoReal: '', notas: '', hitos: [] });
    setModal(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Vista Global del Negocio</h1>
          <p className="text-sm text-text-secondary mt-1">Bienvenido, {currentRole === 'amaru' ? 'Amaru' : 'Patricio'} · {new Date().toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        </div>
      </div>

      {/* Círculos de progreso - clickeables */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { key: 'objFact', label: 'Facturación', value: ingresosMes, max: objFact, color: '#059669', sub: `${fmt(ingresosMes)} / ${fmt(objFact)}` },
          { key: 'objVentas', label: 'Ventas cerradas', value: ventasCerradas, max: objVentas, color: '#8B1A1A', sub: `${ventasCerradas} / ${objVentas}` },
          { key: 'objLeads', label: 'Leads totales', value: (data.leads || []).length, max: objLeads, color: '#2563EB', sub: `${(data.leads || []).length} / ${objLeads}` },
          { key: 'objClientes', label: 'Clientes nuevos', value: clientesNuevos, max: objClientes, color: '#059669', sub: `${clientesNuevos} / ${objClientes}` },
        ].map(c => (
          <div key={c.key} className="metric-card flex flex-col items-center py-4 cursor-pointer hover:border-brand transition"
            onClick={() => { setForm({ key: c.key, label: c.label, value: c.max }); setModal('editCircle'); }}>
            <CircleProgress value={c.value} max={c.max} label={c.label} color={c.color} />
            <p className="text-xs text-text-muted mt-1">{c.sub}</p>
            <p className="text-xs text-brand mt-1 opacity-60">Click para editar objetivo</p>
          </div>
        ))}
      </div>

      {/* Métricas numéricas rápidas */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-6">
        {[
          { l: 'Por cobrar', v: fmt(porCobrar), c: 'text-warning' },
          { l: 'Leads calientes', v: leadsCalientes, c: 'text-danger' },
          { l: 'Ventas pendientes', v: ventasPendientes, c: 'text-warning' },
          { l: 'Tareas críticas', v: tareasCriticas, c: 'text-danger' },
          { l: 'Atrasadas', v: tareasAtrasadas, c: 'text-danger' },
          { l: 'Patricio', v: tareasPatricioCount, c: 'text-warning' },
        ].map(m => (
          <div key={m.l} className="bg-white rounded-lg border border-border-light p-3 text-center">
            <p className={`text-xl font-bold ${m.c}`}>{m.v}</p>
            <p className="text-xs text-text-muted">{m.l}</p>
          </div>
        ))}
      </div>

      {/* Estado actual - EDITABLE */}
      <div className="bg-white rounded-xl border border-border-light p-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold flex items-center gap-2"><Zap size={18} className="text-brand" /> Estado actual</h2>
          {!editingConfig ? (
            <button onClick={() => { setConfigForm({ ...cfg }); setEditingConfig(true); }} className="btn-secondary text-xs"><Pencil size={14} /> Editar</button>
          ) : (
            <button onClick={() => { updateDashboardConfig(configForm); setEditingConfig(false); }} className="btn-primary text-xs"><Save size={14} /> Guardar</button>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {configFields.map(f => (
            <div key={f.key} className="bg-surface-alt rounded-lg p-3">
              <p className="text-xs text-text-muted mb-1">{f.label}</p>
              {editingConfig ? <input className="input-field text-sm" value={configForm[f.key] || ''} onChange={e => setConfigForm({ ...configForm, [f.key]: e.target.value })} /> : <p className="text-sm font-medium">{cfg[f.key] || '-'}</p>}
            </div>
          ))}
        </div>
      </div>

      {/* Contenido + Ventas + Tareas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-xl border border-border-light p-5">
          <h2 className="text-base font-semibold mb-4 flex items-center gap-2"><Film size={18} className="text-brand" /> Contenido</h2>
          {[{ l: 'Ideas pendientes', v: ideasPendientes, c: 'text-info' }, { l: 'En producción', v: enProduccion, c: 'text-warning' }, { l: 'Esperando Patricio', v: esperandoPatricio, c: 'text-danger' }, { l: 'Publicados', v: publicados, c: 'text-success' }].map(r => (
            <div key={r.l} className="flex justify-between items-center py-1"><span className="text-sm text-text-secondary">{r.l}</span><span className={`text-lg font-bold ${r.c}`}>{r.v}</span></div>
          ))}
        </div>
        <div className="bg-white rounded-xl border border-border-light p-5">
          <h2 className="text-base font-semibold mb-4 flex items-center gap-2"><TrendingUp size={18} className="text-brand" /> Ventas</h2>
          {[{ l: 'Leads nuevos', v: leadsNuevos, c: 'text-info' }, { l: 'Leads calientes', v: leadsCalientes, c: 'text-danger' }, { l: 'Ofertas enviadas', v: ofertasEnviadas, c: 'text-warning' }, { l: 'Ventas cerradas', v: ventasCerradas, c: 'text-success' }].map(r => (
            <div key={r.l} className="flex justify-between items-center py-1"><span className="text-sm text-text-secondary">{r.l}</span><span className={`text-lg font-bold ${r.c}`}>{r.v}</span></div>
          ))}
        </div>
        <div className="bg-white rounded-xl border border-border-light p-5">
          <h2 className="text-base font-semibold mb-4 flex items-center gap-2"><CheckCircle size={18} className="text-brand" /> Tareas</h2>
          {[{ l: 'Tareas críticas', v: tareasCriticas, c: 'text-danger' }, { l: 'Atrasadas', v: tareasAtrasadas, c: 'text-danger' }, { l: 'Tareas de Patricio', v: tareasPatricioCount, c: 'text-warning' }].map(r => (
            <div key={r.l} className="flex justify-between items-center py-1"><span className="text-sm text-text-secondary">{r.l}</span><span className={`text-lg font-bold ${r.c}`}>{r.v}</span></div>
          ))}
        </div>
      </div>

      {/* Acciones rápidas */}
      <div className="bg-white rounded-xl border border-border-light p-5">
        <h2 className="text-base font-semibold mb-4">Acciones rápidas</h2>
        <div className="flex flex-wrap gap-2">
          {[{ l: '+ Nueva idea', t: 'idea' }, { l: '+ Nuevo lead', t: 'lead' }, { l: '+ Nueva tarea', t: 'tarea' }, { l: '+ Nueva venta', t: 'venta' }, { l: '+ Nuevo cliente', t: 'cliente' }, { l: '+ Nuevo proyecto', t: 'proyecto' }].map(a => (
            <button key={a.t} onClick={() => openQuickModal(a.t)} className="btn-primary text-sm">{a.l}</button>
          ))}
        </div>
      </div>

      {/* Modal editar objetivo circular */}
      <Modal isOpen={modal === 'editCircle'} onClose={() => setModal(null)} title={`Editar objetivo: ${form.label || ''}`}>
        <p className="text-sm text-text-secondary mb-3">Modificá el objetivo mensual para este indicador.</p>
        <FormField label={`Objetivo de ${form.label || ''}`}>
          <input className="input-field" type="number" value={form.value || ''} onChange={e => setForm({ ...form, value: e.target.value })} />
        </FormField>
        <div className="flex justify-end gap-2 mt-4"><button onClick={() => setModal(null)} className="btn-secondary">Cancelar</button><button onClick={saveCircleObj} className="btn-primary">Guardar</button></div>
      </Modal>

      <Modal isOpen={!!modal && modal !== 'editCircle'} onClose={() => setModal(null)} title={`Agregar ${modal || ''}`}>
        {modal === 'idea' && <FormField label="Idea"><input className="input-field" value={form.idea || ''} onChange={e => setForm({ ...form, idea: e.target.value })} /></FormField>}
        {modal === 'lead' && (<><FormField label="Nombre"><input className="input-field" value={form.nombre || ''} onChange={e => setForm({ ...form, nombre: e.target.value })} /></FormField><FormField label="Contacto"><input className="input-field" value={form.contacto || ''} onChange={e => setForm({ ...form, contacto: e.target.value })} /></FormField></>)}
        {modal === 'tarea' && (<><FormField label="Tarea"><input className="input-field" value={form.nombre || ''} onChange={e => setForm({ ...form, nombre: e.target.value })} /></FormField><FormField label="Área"><input className="input-field" value={form.area || ''} onChange={e => setForm({ ...form, area: e.target.value })} /></FormField></>)}
        {modal === 'venta' && (<><FormField label="Cliente"><input className="input-field" value={form.cliente || ''} onChange={e => setForm({ ...form, cliente: e.target.value })} /></FormField><FormField label="Producto"><input className="input-field" value={form.producto || ''} onChange={e => setForm({ ...form, producto: e.target.value })} /></FormField><FormField label="Monto"><input className="input-field" type="number" value={form.monto || ''} onChange={e => setForm({ ...form, monto: e.target.value })} /></FormField></>)}
        {modal === 'cliente' && (<><FormField label="Nombre"><input className="input-field" value={form.nombre || ''} onChange={e => setForm({ ...form, nombre: e.target.value })} /></FormField><FormField label="Contacto"><input className="input-field" value={form.contacto || ''} onChange={e => setForm({ ...form, contacto: e.target.value })} /></FormField></>)}
        {modal === 'proyecto' && (<><FormField label="Nombre"><input className="input-field" value={form.nombre || ''} onChange={e => setForm({ ...form, nombre: e.target.value })} /></FormField><FormField label="Área"><input className="input-field" value={form.area || ''} onChange={e => setForm({ ...form, area: e.target.value })} /></FormField></>)}
        <div className="flex justify-end gap-2 mt-4"><button onClick={() => setModal(null)} className="btn-secondary">Cancelar</button><button onClick={handleQuickAdd} className="btn-primary">Guardar</button></div>
      </Modal>
    </div>
  );
}
