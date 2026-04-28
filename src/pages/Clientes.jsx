import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Modal, FormField, StatusBadge, SearchBar, ConfirmDialog } from '../components/UI';
import { Plus } from 'lucide-react';

const POTENCIALES = ['Bajo', 'Medio', 'Alto', 'Muy alto'];
const FILTROS = ['Todos', 'Activo', 'Nuevo', 'Para feedback', 'Para testimonio', 'Potencial alto', 'Recontactar'];

export default function Clientes() {
  const { data, addItem, updateItem, deleteItem } = useApp();
  const [search, setSearch] = useState('');
  const [filtro, setFiltro] = useState('Todos');
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [confirm, setConfirm] = useState(null);

  let clientes = (data.clientes || []).filter(c => !search || c.nombre.toLowerCase().includes(search.toLowerCase()));
  if (filtro === 'Activo') clientes = clientes.filter(c => c.estado === 'Activo');
  if (filtro === 'Potencial alto') clientes = clientes.filter(c => c.potencialNuevaOferta === 'Alto' || c.potencialNuevaOferta === 'Muy alto');

  const handleSave = () => {
    if (modal === 'new') addItem('clientes', form);
    else updateItem('clientes', form.id, form);
    setModal(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Clientes</h1>
        <button onClick={() => { setForm({ estado: 'Activo', potencialNuevaOferta: 'Medio', fechaCompra: new Date().toISOString().split('T')[0] }); setModal('new'); }} className="btn-primary"><Plus size={16} /> Nuevo cliente</button>
      </div>
      <div className="flex gap-3 mb-4 flex-wrap">
        <SearchBar value={search} onChange={setSearch} />
        <select className="select-field max-w-[180px]" value={filtro} onChange={e => setFiltro(e.target.value)}>
          {FILTROS.map(f => <option key={f}>{f}</option>)}
        </select>
      </div>
      <div className="space-y-3">
        {clientes.map(c => (
          <div key={c.id} className="bg-white rounded-xl border border-border-light p-4 flex justify-between cursor-pointer hover:shadow-md transition" onClick={() => { setForm({ ...c }); setModal('edit'); }}>
            <div>
              <h3 className="font-semibold text-sm">{c.nombre}</h3>
              <p className="text-xs text-text-muted mt-1">{c.producto} · {c.fechaCompra}</p>
              <p className="text-xs text-text-secondary mt-1">{c.dolor}</p>
            </div>
            <div className="text-right flex flex-col gap-1 items-end">
              <StatusBadge status={c.estado} />
              <span className="text-xs text-text-muted">Potencial: <StatusBadge status={c.potencialNuevaOferta} /></span>
            </div>
          </div>
        ))}
      </div>
      <Modal isOpen={!!modal} onClose={() => setModal(null)} title={modal === 'new' ? 'Nuevo Cliente' : 'Editar Cliente'}>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Nombre"><input className="input-field" value={form.nombre || ''} onChange={e => setForm({ ...form, nombre: e.target.value })} /></FormField>
          <FormField label="Contacto"><input className="input-field" value={form.contacto || ''} onChange={e => setForm({ ...form, contacto: e.target.value })} /></FormField>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Producto comprado"><input className="input-field" value={form.producto || ''} onChange={e => setForm({ ...form, producto: e.target.value })} /></FormField>
          <FormField label="Fecha compra"><input className="input-field" type="date" value={form.fechaCompra || ''} onChange={e => setForm({ ...form, fechaCompra: e.target.value })} /></FormField>
        </div>
        <FormField label="Dolor principal"><input className="input-field" value={form.dolor || ''} onChange={e => setForm({ ...form, dolor: e.target.value })} /></FormField>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Estado"><select className="select-field" value={form.estado || ''} onChange={e => setForm({ ...form, estado: e.target.value })}><option>Activo</option><option>Finalizado</option><option>Pausado</option><option>Inactivo</option></select></FormField>
          <FormField label="Potencial nueva oferta"><select className="select-field" value={form.potencialNuevaOferta || ''} onChange={e => setForm({ ...form, potencialNuevaOferta: e.target.value })}>{POTENCIALES.map(p => <option key={p}>{p}</option>)}</select></FormField>
        </div>
        <FormField label="Feedback"><textarea className="textarea-field" value={form.feedback || ''} onChange={e => setForm({ ...form, feedback: e.target.value })} /></FormField>
        <FormField label="Resultado percibido"><input className="input-field" value={form.resultadoPercibido || ''} onChange={e => setForm({ ...form, resultadoPercibido: e.target.value })} /></FormField>
        <FormField label="Próximo paso"><input className="input-field" value={form.proximoPaso || ''} onChange={e => setForm({ ...form, proximoPaso: e.target.value })} /></FormField>
        <FormField label="Notas"><textarea className="textarea-field" value={form.notas || ''} onChange={e => setForm({ ...form, notas: e.target.value })} /></FormField>
        <div className="flex justify-between mt-4">
          {modal === 'edit' && <button onClick={() => { setConfirm(form.id); setModal(null); }} className="text-sm text-danger hover:underline">Eliminar</button>}
          <div className="flex gap-2 ml-auto"><button onClick={() => setModal(null)} className="btn-secondary">Cancelar</button><button onClick={handleSave} className="btn-primary">Guardar</button></div>
        </div>
      </Modal>
      <ConfirmDialog isOpen={!!confirm} message="¿Eliminar cliente?" onConfirm={() => { deleteItem('clientes', confirm); setConfirm(null); }} onCancel={() => setConfirm(null)} />
    </div>
  );
}
