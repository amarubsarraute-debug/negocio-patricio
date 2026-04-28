import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Modal, FormField, StatusBadge, SearchBar, ConfirmDialog } from '../components/UI';
import { Plus, Upload } from 'lucide-react';

const TIPOS = ['Reel en crudo', 'Historia en crudo', 'Video largo', 'Audio', 'Testimonio', 'Clase', 'Idea hablada', 'Material de producto'];
const ESTADOS = ['Pendiente de revisión', 'En edición', 'Editado', 'Listo para publicar', 'Publicado', 'Descartado'];
const PRIORIDADES = ['Baja', 'Media', 'Alta', 'Urgente'];

export default function MaterialCrudo() {
  const { data, addItem, updateItem, deleteItem, currentRole } = useApp();
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [search, setSearch] = useState('');
  const [filterTipo, setFilterTipo] = useState('');
  const [filterEstado, setFilterEstado] = useState('');
  const [filterPrioridad, setFilterPrioridad] = useState('');
  const [confirm, setConfirm] = useState(null);

  const items = (data.materialCrudo || []).filter(m => {
    if (search && !m.titulo?.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterTipo && m.tipo !== filterTipo) return false;
    if (filterEstado && m.estado !== filterEstado) return false;
    if (filterPrioridad && m.prioridad !== filterPrioridad) return false;
    return true;
  });

  const handleSave = () => {
    const item = { ...form };
    if (currentRole === 'patricio' && modal === 'new') {
      item.estado = 'Pendiente de revisión';
      item.responsableSiguiente = 'Amaru';
    }
    if (modal === 'new') addItem('materialCrudo', item);
    else updateItem('materialCrudo', form.id, item);
    setModal(null);
  };

  const openNew = () => {
    setForm({
      tipo: 'Reel en crudo',
      prioridad: 'Media',
      estado: 'Pendiente de revisión',
      responsableSiguiente: 'Amaru',
      fechaGrabacion: new Date().toISOString().split('T')[0],
    });
    setModal('new');
  };

  const pendientes = items.filter(m => m.estado === 'Pendiente de revisión').length;

  // --- Vista simple para Patricio ---
  if (currentRole === 'patricio') {
    return (
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Bandeja de Material</h1>
          <p className="text-sm text-text-secondary mt-1">Subí tu material en crudo para que Amaru lo revise y edite.</p>
        </div>

        <button onClick={openNew} className="w-full bg-brand text-white rounded-xl p-6 text-center hover:bg-brand-dark transition mb-6 flex flex-col items-center gap-2">
          <Upload size={32} />
          <span className="text-lg font-bold">Subir material</span>
          <span className="text-sm opacity-80">Videos, audios, ideas, testimonios...</span>
        </button>

        <div className="space-y-3">
          {(data.materialCrudo || []).map(m => (
            <div key={m.id} className="bg-white rounded-xl border border-border-light p-4" onClick={() => { setForm({ ...m }); setModal('view'); }}>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-sm">{m.titulo}</h3>
                  <p className="text-xs text-text-muted mt-1">{m.tipo} · {m.fechaGrabacion}</p>
                  {m.observacionesPatricio && <p className="text-xs text-text-secondary mt-1">"{m.observacionesPatricio}"</p>}
                </div>
                <StatusBadge status={m.estado} />
              </div>
            </div>
          ))}
        </div>

        <Modal isOpen={modal === 'new'} onClose={() => setModal(null)} title="Subir material">
          <FormField label="Título"><input className="input-field" value={form.titulo || ''} onChange={e => setForm({ ...form, titulo: e.target.value })} placeholder="Ej: Video sobre ansiedad sexual" /></FormField>
          <FormField label="Tipo de material"><select className="select-field" value={form.tipo || ''} onChange={e => setForm({ ...form, tipo: e.target.value })}>{TIPOS.map(t => <option key={t}>{t}</option>)}</select></FormField>
          <FormField label="Archivo o link"><input className="input-field" value={form.link || ''} onChange={e => setForm({ ...form, link: e.target.value })} placeholder="Pegar link de Drive, Dropbox, etc." /></FormField>
          <FormField label="Observaciones"><textarea className="textarea-field" value={form.observacionesPatricio || ''} onChange={e => setForm({ ...form, observacionesPatricio: e.target.value })} placeholder="Notas sobre qué grabaste, para qué, etc." /></FormField>
          <div className="flex justify-end gap-2 mt-4">
            <button onClick={() => setModal(null)} className="btn-secondary">Cancelar</button>
            <button onClick={handleSave} className="btn-primary">📤 Enviar a Amaru</button>
          </div>
        </Modal>

        <Modal isOpen={modal === 'view'} onClose={() => setModal(null)} title={form.titulo || 'Material'}>
          <div className="space-y-3">
            <div className="bg-surface-alt rounded-lg p-3"><p className="text-xs text-text-muted">Tipo</p><p className="text-sm">{form.tipo}</p></div>
            <div className="bg-surface-alt rounded-lg p-3"><p className="text-xs text-text-muted">Estado</p><StatusBadge status={form.estado} /></div>
            {form.link && <div className="bg-surface-alt rounded-lg p-3"><p className="text-xs text-text-muted">Link</p><a href={form.link} target="_blank" className="text-sm text-brand hover:underline">{form.link}</a></div>}
            {form.observacionesPatricio && <div className="bg-surface-alt rounded-lg p-3"><p className="text-xs text-text-muted">Tus observaciones</p><p className="text-sm">{form.observacionesPatricio}</p></div>}
            {form.notasEdicion && <div className="bg-surface-alt rounded-lg p-3"><p className="text-xs text-text-muted">Notas de edición (Amaru)</p><p className="text-sm">{form.notasEdicion}</p></div>}
          </div>
        </Modal>
      </div>
    );
  }

  // --- Vista completa para Amaru ---
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Bandeja de Material en Crudo</h1>
          {pendientes > 0 && <p className="text-sm text-danger mt-1">⚠️ {pendientes} material(es) pendiente(s) de revisión</p>}
        </div>
        <button onClick={openNew} className="btn-primary"><Plus size={16} /> Agregar material</button>
      </div>

      <div className="flex gap-3 mb-4 flex-wrap">
        <SearchBar value={search} onChange={setSearch} />
        <select className="select-field max-w-[160px]" value={filterTipo} onChange={e => setFilterTipo(e.target.value)}>
          <option value="">Todos tipos</option>{TIPOS.map(t => <option key={t}>{t}</option>)}
        </select>
        <select className="select-field max-w-[180px]" value={filterEstado} onChange={e => setFilterEstado(e.target.value)}>
          <option value="">Todos estados</option>{ESTADOS.map(e => <option key={e}>{e}</option>)}
        </select>
        <select className="select-field max-w-[140px]" value={filterPrioridad} onChange={e => setFilterPrioridad(e.target.value)}>
          <option value="">Prioridad</option>{PRIORIDADES.map(p => <option key={p}>{p}</option>)}
        </select>
      </div>

      <div className="space-y-3">
        {items.map(m => (
          <div key={m.id} className={`bg-white rounded-xl border p-4 cursor-pointer hover:shadow-md transition ${m.estado === 'Pendiente de revisión' ? 'border-warning border-2' : 'border-border-light'}`}
            onClick={() => { setForm({ ...m }); setModal('edit'); }}>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-sm">{m.titulo}</h3>
                <p className="text-xs text-text-muted mt-1">{m.tipo} · {m.fechaGrabacion} · {m.prioridad}</p>
                {m.observacionesPatricio && <p className="text-xs text-text-secondary mt-1 italic">"{m.observacionesPatricio}"</p>}
                {m.formatoSugerido && <span className="badge bg-info-light text-info mt-1">{m.formatoSugerido}</span>}
              </div>
              <div className="flex flex-col items-end gap-1">
                <StatusBadge status={m.estado} />
                <span className="text-xs text-text-muted">{m.responsableSiguiente}</span>
              </div>
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-center text-text-muted py-12">No hay material</p>}
      </div>

      <Modal isOpen={!!modal && modal !== 'view'} onClose={() => setModal(null)} title={modal === 'new' ? 'Agregar Material' : 'Editar Material'}>
        <FormField label="Título"><input className="input-field" value={form.titulo || ''} onChange={e => setForm({ ...form, titulo: e.target.value })} /></FormField>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Tipo"><select className="select-field" value={form.tipo || ''} onChange={e => setForm({ ...form, tipo: e.target.value })}>{TIPOS.map(t => <option key={t}>{t}</option>)}</select></FormField>
          <FormField label="Formato sugerido"><input className="input-field" value={form.formatoSugerido || ''} onChange={e => setForm({ ...form, formatoSugerido: e.target.value })} /></FormField>
        </div>
        <FormField label="Archivo o link"><input className="input-field" value={form.link || ''} onChange={e => setForm({ ...form, link: e.target.value })} /></FormField>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Tema"><input className="input-field" value={form.tema || ''} onChange={e => setForm({ ...form, tema: e.target.value })} /></FormField>
          <FormField label="Objetivo"><input className="input-field" value={form.objetivo || ''} onChange={e => setForm({ ...form, objetivo: e.target.value })} /></FormField>
        </div>
        <FormField label="Observaciones de Patricio"><textarea className="textarea-field" value={form.observacionesPatricio || ''} onChange={e => setForm({ ...form, observacionesPatricio: e.target.value })} /></FormField>
        <div className="grid grid-cols-3 gap-3">
          <FormField label="Fecha grabación"><input className="input-field" type="date" value={form.fechaGrabacion || ''} onChange={e => setForm({ ...form, fechaGrabacion: e.target.value })} /></FormField>
          <FormField label="Prioridad"><select className="select-field" value={form.prioridad || ''} onChange={e => setForm({ ...form, prioridad: e.target.value })}>{PRIORIDADES.map(p => <option key={p}>{p}</option>)}</select></FormField>
          <FormField label="Estado"><select className="select-field" value={form.estado || ''} onChange={e => setForm({ ...form, estado: e.target.value })}>{ESTADOS.map(e => <option key={e}>{e}</option>)}</select></FormField>
        </div>
        <FormField label="Responsable siguiente"><select className="select-field" value={form.responsableSiguiente || ''} onChange={e => setForm({ ...form, responsableSiguiente: e.target.value })}><option>Amaru</option><option>Patricio</option></select></FormField>
        <FormField label="Notas de edición (Amaru)"><textarea className="textarea-field" value={form.notasEdicion || ''} onChange={e => setForm({ ...form, notasEdicion: e.target.value })} /></FormField>
        <FormField label="Vincular a pieza de producción">
          <select className="select-field" value={form.vinculoProduccion || ''} onChange={e => setForm({ ...form, vinculoProduccion: e.target.value })}>
            <option value="">Sin vincular</option>
            {(data.produccion || []).map(p => <option key={p.id} value={p.nombre}>{p.nombre}</option>)}
          </select>
        </FormField>
        <div className="flex justify-between mt-4">
          {modal === 'edit' && <button onClick={() => { setConfirm(form.id); setModal(null); }} className="text-sm text-danger hover:underline">Eliminar</button>}
          <div className="flex gap-2 ml-auto"><button onClick={() => setModal(null)} className="btn-secondary">Cancelar</button><button onClick={handleSave} className="btn-primary">Guardar</button></div>
        </div>
      </Modal>
      <ConfirmDialog isOpen={!!confirm} message="¿Eliminar material?" onConfirm={() => { deleteItem('materialCrudo', confirm); setConfirm(null); }} onCancel={() => setConfirm(null)} />
    </div>
  );
}
