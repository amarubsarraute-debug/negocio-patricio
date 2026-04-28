import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TabBar, KanbanBoard, Modal, FormField, StatusBadge, ConfirmDialog } from '../components/UI';
import { Plus } from 'lucide-react';

const ESTADOS_TAREA = ['Pendiente', 'En proceso', 'Bloqueada', 'Hecha'];
const TIPOS_PAT = ['Grabar video', 'Grabar audio', 'Revisar copy', 'Aprobar idea', 'Decidir algo', 'Mandar experiencia', 'Grabar historia'];

export default function Tareas() {
  const { data, addItem, updateItem, deleteItem } = useApp();
  const [tab, setTab] = useState('negocio');
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [confirm, setConfirm] = useState({ open: false, col: '', id: '' });

  const tabs = [{ key: 'negocio', label: 'Tareas del negocio' }, { key: 'patricio', label: 'Tareas de Patricio' }];

  const handleSave = (col) => {
    if (modal === 'new') addItem(col, form);
    else updateItem(col, form.id, form);
    setModal(null);
  };

  if (tab === 'negocio') {
    const columns = ESTADOS_TAREA.map(e => ({ key: e, title: e, items: (data.tareas || []).filter(t => t.estado === e) }));
    return (
      <div>
        <h1 className="text-2xl font-bold mb-4">Tareas</h1>
        <TabBar tabs={tabs} active={tab} onChange={setTab} />
        <div className="flex justify-end mb-4">
          <button onClick={() => { setForm({ estado: 'Pendiente', prioridad: 'Media', responsable: 'Amaru', importancia: 'Media', urgencia: 'Media' }); setModal('new'); }} className="btn-primary"><Plus size={16} /> Nueva tarea</button>
        </div>
        <KanbanBoard columns={columns}
          onCardMove={(id, _s, d) => updateItem('tareas', id, { estado: d })}
          renderCard={(item) => (
            <div className="kanban-card" onClick={() => { setForm({ ...item }); setModal('edit'); }}>
              <h4 className="font-medium text-sm mb-1">{item.nombre}</h4>
              <p className="text-xs text-text-muted mb-1">{item.area} · {item.responsable}</p>
              <div className="flex gap-1"><StatusBadge status={item.prioridad} /></div>
              {item.fechaLimite && <p className="text-xs text-text-muted mt-1">{item.fechaLimite}</p>}
            </div>
          )}
        />
        <Modal isOpen={!!modal} onClose={() => setModal(null)} title={modal === 'new' ? 'Nueva Tarea' : 'Editar Tarea'}>
          <FormField label="Nombre"><input className="input-field" value={form.nombre || ''} onChange={e => setForm({ ...form, nombre: e.target.value })} /></FormField>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Área"><input className="input-field" value={form.area || ''} onChange={e => setForm({ ...form, area: e.target.value })} /></FormField>
            <FormField label="Proyecto"><input className="input-field" value={form.proyecto || ''} onChange={e => setForm({ ...form, proyecto: e.target.value })} /></FormField>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <FormField label="Prioridad"><select className="select-field" value={form.prioridad || ''} onChange={e => setForm({ ...form, prioridad: e.target.value })}><option>Baja</option><option>Media</option><option>Alta</option></select></FormField>
            <FormField label="Estado"><select className="select-field" value={form.estado || ''} onChange={e => setForm({ ...form, estado: e.target.value })}>{ESTADOS_TAREA.map(e => <option key={e}>{e}</option>)}</select></FormField>
            <FormField label="Fecha límite"><input className="input-field" type="date" value={form.fechaLimite || ''} onChange={e => setForm({ ...form, fechaLimite: e.target.value })} /></FormField>
          </div>
          <FormField label="Responsable"><input className="input-field" value={form.responsable || ''} onChange={e => setForm({ ...form, responsable: e.target.value })} /></FormField>
          <FormField label="Próximo paso"><input className="input-field" value={form.proximoPaso || ''} onChange={e => setForm({ ...form, proximoPaso: e.target.value })} /></FormField>
          <FormField label="Notas"><textarea className="textarea-field" value={form.notas || ''} onChange={e => setForm({ ...form, notas: e.target.value })} /></FormField>
          <div className="flex justify-between mt-4">
            {modal === 'edit' && <button onClick={() => { setConfirm({ open: true, col: 'tareas', id: form.id }); setModal(null); }} className="text-sm text-danger hover:underline">Eliminar</button>}
            <div className="flex gap-2 ml-auto"><button onClick={() => setModal(null)} className="btn-secondary">Cancelar</button><button onClick={() => handleSave('tareas')} className="btn-primary">Guardar</button></div>
          </div>
        </Modal>
        <ConfirmDialog isOpen={confirm.open} message="¿Eliminar?" onConfirm={() => { deleteItem(confirm.col, confirm.id); setConfirm({ open: false, col: '', id: '' }); }} onCancel={() => setConfirm({ open: false, col: '', id: '' })} />
      </div>
    );
  }

  // Tareas de Patricio
  const tareasP = data.tareasPatricio || [];
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Tareas</h1>
      <TabBar tabs={tabs} active={tab} onChange={setTab} />
      <div className="flex justify-end mb-4">
        <button onClick={() => { setForm({ tipo: 'Grabar video', estado: 'Pendiente' }); setModal('new'); }} className="btn-primary"><Plus size={16} /> Nueva tarea para Patricio</button>
      </div>
      <div className="space-y-3">
        {tareasP.map(t => (
          <div key={t.id} className="bg-white rounded-xl border border-border-light p-4 flex items-center justify-between cursor-pointer hover:shadow-md transition" onClick={() => { setForm({ ...t }); setModal('edit'); }}>
            <div>
              <h3 className="font-medium text-sm">{t.tarea}</h3>
              <p className="text-xs text-text-muted mt-1">{t.tipo} · {t.tiempoEstimado} · {t.fechaLimite}</p>
            </div>
            <StatusBadge status={t.estado} />
          </div>
        ))}
      </div>
      <Modal isOpen={!!modal} onClose={() => setModal(null)} title={modal === 'new' ? 'Nueva Tarea Patricio' : 'Editar Tarea'}>
        <FormField label="Tarea"><input className="input-field" value={form.tarea || ''} onChange={e => setForm({ ...form, tarea: e.target.value })} /></FormField>
        <FormField label="Instrucción"><textarea className="textarea-field" value={form.instruccion || ''} onChange={e => setForm({ ...form, instruccion: e.target.value })} /></FormField>
        <div className="grid grid-cols-3 gap-3">
          <FormField label="Tipo"><select className="select-field" value={form.tipo || ''} onChange={e => setForm({ ...form, tipo: e.target.value })}>{TIPOS_PAT.map(t => <option key={t}>{t}</option>)}</select></FormField>
          <FormField label="Tiempo estimado"><input className="input-field" value={form.tiempoEstimado || ''} onChange={e => setForm({ ...form, tiempoEstimado: e.target.value })} /></FormField>
          <FormField label="Fecha límite"><input className="input-field" type="date" value={form.fechaLimite || ''} onChange={e => setForm({ ...form, fechaLimite: e.target.value })} /></FormField>
        </div>
        <FormField label="Estado"><select className="select-field" value={form.estado || ''} onChange={e => setForm({ ...form, estado: e.target.value })}><option>Pendiente</option><option>En proceso</option><option>Hecha</option></select></FormField>
        <FormField label="Link de referencia"><input className="input-field" value={form.link || ''} onChange={e => setForm({ ...form, link: e.target.value })} /></FormField>
        <FormField label="Comentario de Patricio"><textarea className="textarea-field" value={form.comentario || ''} onChange={e => setForm({ ...form, comentario: e.target.value })} /></FormField>
        <div className="flex justify-between mt-4">
          {modal === 'edit' && <button onClick={() => { setConfirm({ open: true, col: 'tareasPatricio', id: form.id }); setModal(null); }} className="text-sm text-danger hover:underline">Eliminar</button>}
          <div className="flex gap-2 ml-auto"><button onClick={() => setModal(null)} className="btn-secondary">Cancelar</button><button onClick={() => handleSave('tareasPatricio')} className="btn-primary">Guardar</button></div>
        </div>
      </Modal>
      <ConfirmDialog isOpen={confirm.open} message="¿Eliminar?" onConfirm={() => { deleteItem(confirm.col, confirm.id); setConfirm({ open: false, col: '', id: '' }); }} onCancel={() => setConfirm({ open: false, col: '', id: '' })} />
    </div>
  );
}
