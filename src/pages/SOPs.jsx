import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Modal, FormField, StatusBadge, SearchBar, ConfirmDialog } from '../components/UI';
import { Plus } from 'lucide-react';

export default function SOPs() {
  const { data, addItem, updateItem, deleteItem } = useApp();
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [confirm, setConfirm] = useState(null);
  const [expanded, setExpanded] = useState(null);

  const items = (data.sops || []).filter(s => !search || s.nombre.toLowerCase().includes(search.toLowerCase()));

  const handleSave = () => {
    if (modal === 'new') addItem('sops', form);
    else updateItem('sops', form.id, form);
    setModal(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">SOPs / Procesos</h1>
        <button onClick={() => { setForm({ area: 'Contenido', estado: 'Activo', responsable: 'Amaru', frecuencia: 'Semanal' }); setModal('new'); }} className="btn-primary"><Plus size={16} /> Nuevo SOP</button>
      </div>
      <SearchBar value={search} onChange={setSearch} />
      <div className="space-y-3 mt-4">
        {items.map(s => (
          <div key={s.id} className="bg-white rounded-xl border border-border-light overflow-hidden">
            <div className="p-4 flex justify-between items-center cursor-pointer" onClick={() => setExpanded(expanded === s.id ? null : s.id)}>
              <div>
                <h3 className="font-semibold text-sm">{s.nombre}</h3>
                <p className="text-xs text-text-muted mt-1">{s.area} · {s.frecuencia} · {s.responsable}</p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={s.estado} />
                <button onClick={e => { e.stopPropagation(); setForm({ ...s }); setModal('edit'); }} className="text-xs text-brand hover:underline">Editar</button>
              </div>
            </div>
            {expanded === s.id && (
              <div className="px-4 pb-4 border-t border-border-light pt-3">
                <p className="text-xs text-text-secondary mb-2"><strong>Objetivo:</strong> {s.objetivo}</p>
                <div className="bg-surface-alt rounded-lg p-3">
                  <p className="text-xs font-medium mb-1">Paso a paso:</p>
                  <pre className="text-xs text-text-secondary whitespace-pre-wrap">{s.pasos}</pre>
                </div>
                {s.notas && <p className="text-xs text-text-muted mt-2">{s.notas}</p>}
              </div>
            )}
          </div>
        ))}
      </div>
      <Modal isOpen={!!modal} onClose={() => setModal(null)} title={modal === 'new' ? 'Nuevo SOP' : 'Editar SOP'}>
        <FormField label="Nombre del proceso"><input className="input-field" value={form.nombre || ''} onChange={e => setForm({ ...form, nombre: e.target.value })} /></FormField>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Área"><input className="input-field" value={form.area || ''} onChange={e => setForm({ ...form, area: e.target.value })} /></FormField>
          <FormField label="Frecuencia"><input className="input-field" value={form.frecuencia || ''} onChange={e => setForm({ ...form, frecuencia: e.target.value })} /></FormField>
        </div>
        <FormField label="Objetivo"><input className="input-field" value={form.objetivo || ''} onChange={e => setForm({ ...form, objetivo: e.target.value })} /></FormField>
        <FormField label="Paso a paso"><textarea className="textarea-field" style={{ minHeight: '150px' }} value={form.pasos || ''} onChange={e => setForm({ ...form, pasos: e.target.value })} /></FormField>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Responsable"><input className="input-field" value={form.responsable || ''} onChange={e => setForm({ ...form, responsable: e.target.value })} /></FormField>
          <FormField label="Estado"><select className="select-field" value={form.estado || ''} onChange={e => setForm({ ...form, estado: e.target.value })}><option>Activo</option><option>En desarrollo</option><option>Pausado</option></select></FormField>
        </div>
        <FormField label="Link de referencia"><input className="input-field" value={form.link || ''} onChange={e => setForm({ ...form, link: e.target.value })} /></FormField>
        <FormField label="Notas"><textarea className="textarea-field" value={form.notas || ''} onChange={e => setForm({ ...form, notas: e.target.value })} /></FormField>
        <div className="flex justify-between mt-4">
          {modal === 'edit' && <button onClick={() => { setConfirm(form.id); setModal(null); }} className="text-sm text-danger hover:underline">Eliminar</button>}
          <div className="flex gap-2 ml-auto"><button onClick={() => setModal(null)} className="btn-secondary">Cancelar</button><button onClick={handleSave} className="btn-primary">Guardar</button></div>
        </div>
      </Modal>
      <ConfirmDialog isOpen={!!confirm} message="¿Eliminar SOP?" onConfirm={() => { deleteItem('sops', confirm); setConfirm(null); }} onCancel={() => setConfirm(null)} />
    </div>
  );
}
