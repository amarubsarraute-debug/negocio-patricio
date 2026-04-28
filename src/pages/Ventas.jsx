import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TabBar, Modal, FormField, StatusBadge, SearchBar, KanbanBoard, ConfirmDialog } from '../components/UI';
import { Plus } from 'lucide-react';

const TEMPS = ['Frío', 'Tibio', 'Caliente', 'Muy caliente'];
const ESTADOS_LEAD = ['Nuevo', 'Respondió', 'Contó su problema', 'Calificado', 'Interesado', 'Oferta enviada', 'Pendiente de pago', 'Compró', 'No respondió', 'Recontactar después', 'Perdido'];
const PIPELINE_MAIN = ['Nuevo', 'Respondió', 'Contó su problema', 'Calificado', 'Interesado', 'Oferta enviada', 'Pendiente de pago', 'Compró'];
const MOTIVOS_SEG = ['No respondió', 'Duda de precio', 'Pidió info', 'Pendiente de pago', 'Quiere pensarlo', 'Recontacto futuro', 'Postventa'];

export default function Ventas() {
  const { data, addItem, updateItem, deleteItem } = useApp();
  const [tab, setTab] = useState('leads');
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [search, setSearch] = useState('');
  const [filterTemp, setFilterTemp] = useState('');
  const [confirm, setConfirm] = useState({ open: false, col: '', id: '' });

  const tabsList = [
    { key: 'leads', label: 'Leads' },
    { key: 'pipeline', label: 'Pipeline' },
    { key: 'seguimientos', label: 'Seguimientos' },
    { key: 'objeciones', label: 'Objeciones' },
    { key: 'cierres', label: 'Cierres' },
  ];

  const handleSave = (col) => {
    if (modal === 'new') addItem(col, form);
    else updateItem(col, form.id, form);
    setModal(null);
  };

  const doDelete = () => { deleteItem(confirm.col, confirm.id); setConfirm({ open: false, col: '', id: '' }); };

  // LEADS
  if (tab === 'leads') {
    const leads = (data.leads || []).filter(l => {
      if (search && !l.nombre.toLowerCase().includes(search.toLowerCase())) return false;
      if (filterTemp && l.temperatura !== filterTemp) return false;
      return true;
    });
    return (
      <div>
        <h1 className="text-2xl font-bold mb-4">Ventas</h1>
        <TabBar tabs={tabsList} active={tab} onChange={setTab} />
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <div className="flex gap-3">
            <SearchBar value={search} onChange={setSearch} />
            <select className="select-field max-w-[150px]" value={filterTemp} onChange={e => setFilterTemp(e.target.value)}>
              <option value="">Temperatura</option>{TEMPS.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <button onClick={() => { setForm({ temperatura: 'Tibio', estado: 'Nuevo', canal: 'Instagram', responsable: 'Amaru', fechaEntrada: new Date().toISOString().split('T')[0] }); setModal('new'); }} className="btn-primary"><Plus size={16} /> Nuevo lead</button>
        </div>
        <div className="space-y-3">
          {leads.map(l => (
            <div key={l.id} className="bg-white rounded-xl border border-border-light p-4 flex items-center justify-between cursor-pointer hover:shadow-md transition" onClick={() => { setForm({ ...l }); setModal('edit'); }}>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-sm">{l.nombre}</h3>
                  <StatusBadge status={l.temperatura} />
                  <StatusBadge status={l.estado} />
                </div>
                <p className="text-xs text-text-muted">{l.canal} · {l.fechaEntrada} · {l.dolor}</p>
              </div>
              <p className="text-xs text-text-muted">{l.proximoPaso}</p>
            </div>
          ))}
        </div>
        <Modal isOpen={!!modal} onClose={() => setModal(null)} title={modal === 'new' ? 'Nuevo Lead' : 'Editar Lead'}>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Nombre"><input className="input-field" value={form.nombre || ''} onChange={e => setForm({ ...form, nombre: e.target.value })} /></FormField>
            <FormField label="Contacto"><input className="input-field" value={form.contacto || ''} onChange={e => setForm({ ...form, contacto: e.target.value })} /></FormField>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <FormField label="Canal"><select className="select-field" value={form.canal || ''} onChange={e => setForm({ ...form, canal: e.target.value })}><option>Instagram</option><option>WhatsApp</option><option>Email</option><option>YouTube</option><option>Referido</option><option>Otro</option></select></FormField>
            <FormField label="Temperatura"><select className="select-field" value={form.temperatura || ''} onChange={e => setForm({ ...form, temperatura: e.target.value })}>{TEMPS.map(t => <option key={t}>{t}</option>)}</select></FormField>
            <FormField label="Estado"><select className="select-field" value={form.estado || ''} onChange={e => setForm({ ...form, estado: e.target.value })}>{ESTADOS_LEAD.map(e => <option key={e}>{e}</option>)}</select></FormField>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Dolor principal"><input className="input-field" value={form.dolor || ''} onChange={e => setForm({ ...form, dolor: e.target.value })} /></FormField>
            <FormField label="Deseo principal"><input className="input-field" value={form.deseo || ''} onChange={e => setForm({ ...form, deseo: e.target.value })} /></FormField>
          </div>
          <FormField label="Oferta de interés"><input className="input-field" value={form.ofertaInteres || ''} onChange={e => setForm({ ...form, ofertaInteres: e.target.value })} /></FormField>
          <FormField label="Último mensaje"><textarea className="textarea-field" value={form.ultimoMensaje || ''} onChange={e => setForm({ ...form, ultimoMensaje: e.target.value })} /></FormField>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Próximo paso"><input className="input-field" value={form.proximoPaso || ''} onChange={e => setForm({ ...form, proximoPaso: e.target.value })} /></FormField>
            <FormField label="Fecha seguimiento"><input className="input-field" type="date" value={form.fechaSeguimiento || ''} onChange={e => setForm({ ...form, fechaSeguimiento: e.target.value })} /></FormField>
          </div>
          <FormField label="Notas"><textarea className="textarea-field" value={form.notas || ''} onChange={e => setForm({ ...form, notas: e.target.value })} /></FormField>
          <div className="flex justify-between mt-4">
            {modal === 'edit' && <button onClick={() => { setConfirm({ open: true, col: 'leads', id: form.id }); setModal(null); }} className="text-sm text-danger hover:underline">Eliminar</button>}
            <div className="flex gap-2 ml-auto"><button onClick={() => setModal(null)} className="btn-secondary">Cancelar</button><button onClick={() => handleSave('leads')} className="btn-primary">Guardar</button></div>
          </div>
        </Modal>
        <ConfirmDialog isOpen={confirm.open} message="¿Eliminar?" onConfirm={doDelete} onCancel={() => setConfirm({ open: false, col: '', id: '' })} />
      </div>
    );
  }

  // PIPELINE
  if (tab === 'pipeline') {
    const columns = PIPELINE_MAIN.map(e => ({ key: e, title: e, items: (data.leads || []).filter(l => l.estado === e) }));
    return (
      <div>
        <h1 className="text-2xl font-bold mb-4">Ventas</h1>
        <TabBar tabs={tabsList} active={tab} onChange={setTab} />
        <KanbanBoard columns={columns}
          onCardMove={(id, _s, d) => updateItem('leads', id, { estado: d })}
          renderCard={(item) => (
            <div className="kanban-card">
              <h4 className="font-medium text-sm">{item.nombre}</h4>
              <div className="flex items-center gap-1 mt-1"><StatusBadge status={item.temperatura} /></div>
              <p className="text-xs text-text-muted mt-1">{item.dolor}</p>
            </div>
          )}
        />
      </div>
    );
  }

  // SEGUIMIENTOS
  if (tab === 'seguimientos') {
    return (
      <div>
        <h1 className="text-2xl font-bold mb-4">Ventas</h1>
        <TabBar tabs={tabsList} active={tab} onChange={setTab} />
        <div className="flex justify-end mb-4">
          <button onClick={() => { setForm({ estado: 'Pendiente', motivo: 'No respondió' }); setModal('new'); }} className="btn-primary"><Plus size={16} /> Nuevo seguimiento</button>
        </div>
        <div className="space-y-3">
          {(data.seguimientos || []).map(s => (
            <div key={s.id} className="bg-white rounded-xl border border-border-light p-4 cursor-pointer hover:shadow-md transition" onClick={() => { setForm({ ...s }); setModal('edit'); }}>
              <div className="flex justify-between"><h3 className="font-semibold text-sm">{s.lead}</h3><StatusBadge status={s.estado} /></div>
              <p className="text-xs text-text-muted mt-1">{s.motivo} · {s.fecha}</p>
              <p className="text-xs text-text-secondary mt-1">{s.mensajeSugerido}</p>
            </div>
          ))}
        </div>
        <Modal isOpen={!!modal} onClose={() => setModal(null)} title="Seguimiento">
          <FormField label="Lead"><input className="input-field" value={form.lead || ''} onChange={e => setForm({ ...form, lead: e.target.value })} /></FormField>
          <FormField label="Motivo"><select className="select-field" value={form.motivo || ''} onChange={e => setForm({ ...form, motivo: e.target.value })}>{MOTIVOS_SEG.map(m => <option key={m}>{m}</option>)}</select></FormField>
          <FormField label="Fecha"><input className="input-field" type="date" value={form.fecha || ''} onChange={e => setForm({ ...form, fecha: e.target.value })} /></FormField>
          <FormField label="Mensaje sugerido"><textarea className="textarea-field" value={form.mensajeSugerido || ''} onChange={e => setForm({ ...form, mensajeSugerido: e.target.value })} /></FormField>
          <FormField label="Estado"><select className="select-field" value={form.estado || ''} onChange={e => setForm({ ...form, estado: e.target.value })}><option>Pendiente</option><option>Enviado</option><option>Respondió</option><option>Sin respuesta</option></select></FormField>
          <FormField label="Notas"><textarea className="textarea-field" value={form.notas || ''} onChange={e => setForm({ ...form, notas: e.target.value })} /></FormField>
          <div className="flex justify-between mt-4">
            {modal === 'edit' && <button onClick={() => { setConfirm({ open: true, col: 'seguimientos', id: form.id }); setModal(null); }} className="text-sm text-danger hover:underline">Eliminar</button>}
            <div className="flex gap-2 ml-auto"><button onClick={() => setModal(null)} className="btn-secondary">Cancelar</button><button onClick={() => handleSave('seguimientos')} className="btn-primary">Guardar</button></div>
          </div>
        </Modal>
        <ConfirmDialog isOpen={confirm.open} message="¿Eliminar?" onConfirm={doDelete} onCancel={() => setConfirm({ open: false, col: '', id: '' })} />
      </div>
    );
  }

  // OBJECIONES
  if (tab === 'objeciones') {
    return (
      <div>
        <h1 className="text-2xl font-bold mb-4">Ventas</h1>
        <TabBar tabs={tabsList} active={tab} onChange={setTab} />
        <div className="flex justify-end mb-4">
          <button onClick={() => { setForm({ estado: 'Activa' }); setModal('new'); }} className="btn-primary"><Plus size={16} /> Nueva objeción</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(data.objeciones || []).map(o => (
            <div key={o.id} className="bg-white rounded-xl border border-border-light p-4 cursor-pointer hover:shadow-md transition" onClick={() => { setForm({ ...o }); setModal('edit'); }}>
              <h3 className="font-semibold text-sm text-brand mb-1">"{o.objecion}"</h3>
              <p className="text-xs text-text-secondary mb-2"><strong>Significa:</strong> {o.significado}</p>
              <p className="text-xs text-success"><strong>Respuesta:</strong> {o.respuesta}</p>
            </div>
          ))}
        </div>
        <Modal isOpen={!!modal} onClose={() => setModal(null)} title="Objeción">
          <FormField label="Objeción"><input className="input-field" value={form.objecion || ''} onChange={e => setForm({ ...form, objecion: e.target.value })} /></FormField>
          <FormField label="Qué significa realmente"><textarea className="textarea-field" value={form.significado || ''} onChange={e => setForm({ ...form, significado: e.target.value })} /></FormField>
          <FormField label="Respuesta sugerida"><textarea className="textarea-field" value={form.respuesta || ''} onChange={e => setForm({ ...form, respuesta: e.target.value })} /></FormField>
          <FormField label="Oferta relacionada"><input className="input-field" value={form.oferta || ''} onChange={e => setForm({ ...form, oferta: e.target.value })} /></FormField>
          <FormField label="Notas"><textarea className="textarea-field" value={form.notas || ''} onChange={e => setForm({ ...form, notas: e.target.value })} /></FormField>
          <div className="flex justify-between mt-4">
            {modal === 'edit' && <button onClick={() => { setConfirm({ open: true, col: 'objeciones', id: form.id }); setModal(null); }} className="text-sm text-danger hover:underline">Eliminar</button>}
            <div className="flex gap-2 ml-auto"><button onClick={() => setModal(null)} className="btn-secondary">Cancelar</button><button onClick={() => handleSave('objeciones')} className="btn-primary">Guardar</button></div>
          </div>
        </Modal>
        <ConfirmDialog isOpen={confirm.open} message="¿Eliminar?" onConfirm={doDelete} onCancel={() => setConfirm({ open: false, col: '', id: '' })} />
      </div>
    );
  }

  // CIERRES
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Ventas</h1>
      <TabBar tabs={tabsList} active={tab} onChange={setTab} />
      <div className="flex justify-end mb-4">
        <button onClick={() => { setForm({ estadoPago: 'Pendiente', responsable: 'Amaru', fechaCompra: new Date().toISOString().split('T')[0] }); setModal('new'); }} className="btn-primary"><Plus size={16} /> Nuevo cierre</button>
      </div>
      <div className="space-y-3">
        {(data.cierres || []).map(c => (
          <div key={c.id} className="bg-white rounded-xl border border-border-light p-4 flex justify-between cursor-pointer hover:shadow-md transition" onClick={() => { setForm({ ...c }); setModal('edit'); }}>
            <div>
              <h3 className="font-semibold text-sm">{c.cliente}</h3>
              <p className="text-xs text-text-muted">{c.producto} · {c.fechaCompra}</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-success">${(c.monto || 0).toLocaleString('es-AR')}</p>
              <StatusBadge status={c.estadoPago} />
            </div>
          </div>
        ))}
      </div>
      <Modal isOpen={!!modal} onClose={() => setModal(null)} title="Cierre de Venta">
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Cliente"><input className="input-field" value={form.cliente || ''} onChange={e => setForm({ ...form, cliente: e.target.value })} /></FormField>
          <FormField label="Producto"><input className="input-field" value={form.producto || ''} onChange={e => setForm({ ...form, producto: e.target.value })} /></FormField>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <FormField label="Fecha"><input className="input-field" type="date" value={form.fechaCompra || ''} onChange={e => setForm({ ...form, fechaCompra: e.target.value })} /></FormField>
          <FormField label="Monto"><input className="input-field" type="number" value={form.monto || ''} onChange={e => setForm({ ...form, monto: Number(e.target.value) })} /></FormField>
          <FormField label="Estado pago"><select className="select-field" value={form.estadoPago || ''} onChange={e => setForm({ ...form, estadoPago: e.target.value })}><option>Cobrado</option><option>Pendiente</option><option>Parcial</option></select></FormField>
        </div>
        <FormField label="Método de pago"><input className="input-field" value={form.metodoPago || ''} onChange={e => setForm({ ...form, metodoPago: e.target.value })} /></FormField>
        <FormField label="Origen"><input className="input-field" value={form.origen || ''} onChange={e => setForm({ ...form, origen: e.target.value })} /></FormField>
        <FormField label="Notas"><textarea className="textarea-field" value={form.notas || ''} onChange={e => setForm({ ...form, notas: e.target.value })} /></FormField>
        <div className="flex justify-between mt-4">
          {modal === 'edit' && <button onClick={() => { setConfirm({ open: true, col: 'cierres', id: form.id }); setModal(null); }} className="text-sm text-danger hover:underline">Eliminar</button>}
          <div className="flex gap-2 ml-auto"><button onClick={() => setModal(null)} className="btn-secondary">Cancelar</button><button onClick={() => handleSave('cierres')} className="btn-primary">Guardar</button></div>
        </div>
      </Modal>
      <ConfirmDialog isOpen={confirm.open} message="¿Eliminar?" onConfirm={doDelete} onCancel={() => setConfirm({ open: false, col: '', id: '' })} />
    </div>
  );
}
