import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Modal, FormField, StatusBadge, SearchBar, ConfirmDialog } from '../components/UI';
import { Plus, Edit2, Trash2 } from 'lucide-react';

const TIPOS = ['Marketing', 'Ventas', 'Producto', 'Finanzas', 'Operación'];
const ESTADOS = ['Pendiente', 'En proceso', 'Logrado', 'Pausado'];

export default function Objetivos() {
  const { data, addItem, updateItem, deleteItem } = useApp();
  const [search, setSearch] = useState('');
  const [filterEstado, setFilterEstado] = useState('');
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [confirm, setConfirm] = useState(null);

  const items = (data.objetivos || []).filter(o => {
    if (search && !o.nombre.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterEstado && o.estado !== filterEstado) return false;
    return true;
  });

  const openNew = () => { setForm({ tipo: 'Marketing', estado: 'Pendiente', responsable: 'Amaru' }); setModal('new'); };
  const openEdit = (item) => { setForm({ ...item }); setModal('edit'); };
  const handleSave = () => {
    if (modal === 'new') addItem('objetivos', form);
    else updateItem('objetivos', form.id, form);
    setModal(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Objetivos</h1>
        <button onClick={openNew} className="btn-primary"><Plus size={16} /> Nuevo objetivo</button>
      </div>
      <div className="flex gap-3 mb-4 flex-wrap">
        <SearchBar value={search} onChange={setSearch} />
        <select className="select-field max-w-[160px]" value={filterEstado} onChange={e => setFilterEstado(e.target.value)}>
          <option value="">Todos los estados</option>
          {ESTADOS.map(e => <option key={e}>{e}</option>)}
        </select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map(o => (
          <div key={o.id} className="bg-white rounded-xl border border-border-light p-4 hover:shadow-md transition-shadow cursor-pointer" onClick={() => openEdit(o)}>
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-sm">{o.nombre}</h3>
              <StatusBadge status={o.estado} />
            </div>
            <p className="text-xs text-text-muted mb-1">{o.tipo} · {o.responsable}</p>
            <p className="text-xs text-text-secondary">{o.meta}</p>
            {o.fechaLimite && <p className="text-xs text-text-muted mt-2">Fecha límite: {o.fechaLimite}</p>}
          </div>
        ))}
      </div>
      {items.length === 0 && <p className="text-center text-text-muted py-12">No hay objetivos</p>}

      <Modal isOpen={!!modal} onClose={() => setModal(null)} title={modal === 'new' ? 'Nuevo Objetivo' : 'Editar Objetivo'}>
        <FormField label="Nombre"><input className="input-field" value={form.nombre || ''} onChange={e => setForm({ ...form, nombre: e.target.value })} /></FormField>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Tipo"><select className="select-field" value={form.tipo || ''} onChange={e => setForm({ ...form, tipo: e.target.value })}>{TIPOS.map(t => <option key={t}>{t}</option>)}</select></FormField>
          <FormField label="Estado"><select className="select-field" value={form.estado || ''} onChange={e => setForm({ ...form, estado: e.target.value })}>{ESTADOS.map(e => <option key={e}>{e}</option>)}</select></FormField>
        </div>
        <FormField label="Meta concreta"><input className="input-field" value={form.meta || ''} onChange={e => setForm({ ...form, meta: e.target.value })} /></FormField>
        <FormField label="Métrica principal"><input className="input-field" value={form.metrica || ''} onChange={e => setForm({ ...form, metrica: e.target.value })} /></FormField>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Fecha límite"><input className="input-field" type="date" value={form.fechaLimite || ''} onChange={e => setForm({ ...form, fechaLimite: e.target.value })} /></FormField>
          <FormField label="Responsable"><input className="input-field" value={form.responsable || ''} onChange={e => setForm({ ...form, responsable: e.target.value })} /></FormField>
        </div>
        <FormField label="Notas"><textarea className="textarea-field" value={form.notas || ''} onChange={e => setForm({ ...form, notas: e.target.value })} /></FormField>
        <div className="flex justify-between mt-4">
          {modal === 'edit' && <button onClick={() => { setConfirm(form.id); setModal(null); }} className="text-sm text-danger hover:underline">Eliminar</button>}
          <div className="flex gap-2 ml-auto">
            <button onClick={() => setModal(null)} className="btn-secondary">Cancelar</button>
            <button onClick={handleSave} className="btn-primary">Guardar</button>
          </div>
        </div>
      </Modal>
      <ConfirmDialog isOpen={!!confirm} message="¿Eliminar este objetivo?" onConfirm={() => { deleteItem('objetivos', confirm); setConfirm(null); }} onCancel={() => setConfirm(null)} />
    </div>
  );
}
