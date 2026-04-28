import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Modal, FormField, SearchBar, ConfirmDialog } from '../components/UI';
import { Plus } from 'lucide-react';

const TIPOS = ['Guiones', 'Copies', 'Videos', 'Audios', 'Imágenes', 'Documentos', 'Testimonios', 'SOPs', 'Acuerdos', 'Investigación', 'Material de producto', 'Material de venta'];

export default function Biblioteca() {
  const { data, addItem, updateItem, deleteItem } = useApp();
  const [search, setSearch] = useState('');
  const [filterTipo, setFilterTipo] = useState('');
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [confirm, setConfirm] = useState(null);

  const items = (data.biblioteca || []).filter(b => {
    if (search && !b.nombre?.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterTipo && b.tipo !== filterTipo) return false;
    return true;
  });

  const handleSave = () => {
    if (modal === 'new') addItem('biblioteca', form);
    else updateItem('biblioteca', form.id, form);
    setModal(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Biblioteca</h1>
        <button onClick={() => { setForm({ tipo: 'Documentos', estado: 'Activo' }); setModal('new'); }} className="btn-primary"><Plus size={16} /> Nuevo recurso</button>
      </div>
      <div className="flex gap-3 mb-4 flex-wrap">
        <SearchBar value={search} onChange={setSearch} />
        <select className="select-field max-w-[200px]" value={filterTipo} onChange={e => setFilterTipo(e.target.value)}>
          <option value="">Todos los tipos</option>{TIPOS.map(t => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map(b => (
          <div key={b.id} className="bg-white rounded-xl border border-border-light p-4 cursor-pointer hover:shadow-md transition" onClick={() => { setForm({ ...b }); setModal('edit'); }}>
            <div className="flex justify-between mb-2">
              <span className="badge bg-info-light text-info">{b.tipo}</span>
              <span className="text-xs text-text-muted">{b.fecha}</span>
            </div>
            <h3 className="font-semibold text-sm">{b.nombre}</h3>
            {b.descripcion && <p className="text-xs text-text-muted mt-1">{b.descripcion}</p>}
          </div>
        ))}
      </div>
      {items.length === 0 && <p className="text-center text-text-muted py-12">No hay recursos. Agregá el primero.</p>}
      <Modal isOpen={!!modal} onClose={() => setModal(null)} title={modal === 'new' ? 'Nuevo Recurso' : 'Editar Recurso'}>
        <FormField label="Nombre"><input className="input-field" value={form.nombre || ''} onChange={e => setForm({ ...form, nombre: e.target.value })} /></FormField>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Tipo"><select className="select-field" value={form.tipo || ''} onChange={e => setForm({ ...form, tipo: e.target.value })}>{TIPOS.map(t => <option key={t}>{t}</option>)}</select></FormField>
          <FormField label="Categoría"><input className="input-field" value={form.categoria || ''} onChange={e => setForm({ ...form, categoria: e.target.value })} /></FormField>
        </div>
        <FormField label="Link / archivo"><input className="input-field" value={form.link || ''} onChange={e => setForm({ ...form, link: e.target.value })} /></FormField>
        <FormField label="Descripción"><textarea className="textarea-field" value={form.descripcion || ''} onChange={e => setForm({ ...form, descripcion: e.target.value })} /></FormField>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Fecha"><input className="input-field" type="date" value={form.fecha || ''} onChange={e => setForm({ ...form, fecha: e.target.value })} /></FormField>
          <FormField label="Responsable"><input className="input-field" value={form.responsable || ''} onChange={e => setForm({ ...form, responsable: e.target.value })} /></FormField>
        </div>
        <FormField label="Notas"><textarea className="textarea-field" value={form.notas || ''} onChange={e => setForm({ ...form, notas: e.target.value })} /></FormField>
        <div className="flex justify-between mt-4">
          {modal === 'edit' && <button onClick={() => { setConfirm(form.id); setModal(null); }} className="text-sm text-danger hover:underline">Eliminar</button>}
          <div className="flex gap-2 ml-auto"><button onClick={() => setModal(null)} className="btn-secondary">Cancelar</button><button onClick={handleSave} className="btn-primary">Guardar</button></div>
        </div>
      </Modal>
      <ConfirmDialog isOpen={!!confirm} message="¿Eliminar recurso?" onConfirm={() => { deleteItem('biblioteca', confirm); setConfirm(null); }} onCancel={() => setConfirm(null)} />
    </div>
  );
}
