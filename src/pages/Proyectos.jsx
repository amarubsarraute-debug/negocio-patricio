import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { KanbanBoard, Modal, FormField, StatusBadge, ConfirmDialog } from '../components/UI';
import { Plus, Trash2, CheckSquare, Square } from 'lucide-react';

const COLS = ['Idea', 'En planificación', 'En proceso', 'Bloqueado', 'Finalizado'];
const PRIORIDADES = ['Baja', 'Media', 'Alta'];

function ProgressBar({ value }) {
  const color = value >= 75 ? 'bg-success' : value >= 40 ? 'bg-warning' : 'bg-brand';
  return (
    <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
      <div className={`${color} h-2 rounded-full transition-all duration-300`} style={{ width: `${Math.min(value, 100)}%` }} />
    </div>
  );
}

export default function Proyectos() {
  const { data, addItem, updateItem, deleteItem } = useApp();
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [confirm, setConfirm] = useState(null);
  const [hitoInput, setHitoInput] = useState('');

  const calcProgress = (hitos) => {
    if (!hitos || hitos.length === 0) return 0;
    const done = hitos.filter(h => h.done).length;
    return Math.round((done / hitos.length) * 100);
  };

  const columns = COLS.map(c => ({
    key: c, title: c,
    items: (data.proyectos || []).map(p => ({ ...p, progreso: calcProgress(p.hitos) })).filter(p => p.estado === c),
  }));

  const openNew = () => { setForm({ estado: 'Idea', prioridad: 'Media', responsable: 'Amaru', fechaInicio: new Date().toISOString().split('T')[0], hitos: [] }); setHitoInput(''); setModal('new'); };
  const openEdit = (item) => { setForm({ ...item, hitos: item.hitos || [] }); setHitoInput(''); setModal('edit'); };

  const addHito = () => {
    if (!hitoInput.trim()) return;
    setForm({ ...form, hitos: [...(form.hitos || []), { text: hitoInput.trim(), done: false }] });
    setHitoInput('');
  };

  const toggleHito = (idx) => {
    const hitos = [...(form.hitos || [])];
    hitos[idx] = { ...hitos[idx], done: !hitos[idx].done };
    setForm({ ...form, hitos });
  };

  const removeHito = (idx) => {
    setForm({ ...form, hitos: (form.hitos || []).filter((_, i) => i !== idx) });
  };

  const handleSave = () => {
    if (modal === 'new') addItem('proyectos', form);
    else updateItem('proyectos', form.id, form);
    setModal(null);
  };

  const onCardMove = (cardId, _src, dest) => {
    updateItem('proyectos', cardId, { estado: dest });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Proyectos</h1>
        <button onClick={openNew} className="btn-primary"><Plus size={16} /> Nuevo proyecto</button>
      </div>
      <KanbanBoard columns={columns}
        onCardMove={onCardMove}
        renderCard={(item) => (
          <div className="kanban-card" onClick={() => openEdit(item)}>
            <h4 className="font-medium text-sm mb-1">{item.nombre}</h4>
            <p className="text-xs text-text-muted mb-2">{item.area}</p>
            <div className="flex items-center justify-between mb-2">
              <StatusBadge status={item.prioridad} />
              <span className="text-xs text-text-muted">{item.responsable}</span>
            </div>
            <div className="flex items-center gap-2">
              <ProgressBar value={item.progreso} />
              <span className="text-xs font-bold text-text-secondary whitespace-nowrap">{item.progreso}%</span>
            </div>
            {item.fechaLimite && <p className="text-xs text-text-muted mt-1.5">📅 {item.fechaLimite}</p>}
          </div>
        )}
      />
      <Modal isOpen={!!modal} onClose={() => setModal(null)} title={modal === 'new' ? 'Nuevo Proyecto' : 'Editar Proyecto'} wide>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <FormField label="Nombre"><input className="input-field" value={form.nombre || ''} onChange={e => setForm({ ...form, nombre: e.target.value })} /></FormField>
            <div className="grid grid-cols-2 gap-3">
              <FormField label="Área"><input className="input-field" value={form.area || ''} onChange={e => setForm({ ...form, area: e.target.value })} /></FormField>
              <FormField label="Estado"><select className="select-field" value={form.estado || ''} onChange={e => setForm({ ...form, estado: e.target.value })}>{COLS.map(c => <option key={c}>{c}</option>)}</select></FormField>
            </div>
            <FormField label="Objetivo principal"><textarea className="textarea-field" value={form.objetivo || ''} onChange={e => setForm({ ...form, objetivo: e.target.value })} /></FormField>
            <div className="grid grid-cols-3 gap-3">
              <FormField label="Prioridad"><select className="select-field" value={form.prioridad || ''} onChange={e => setForm({ ...form, prioridad: e.target.value })}>{PRIORIDADES.map(p => <option key={p}>{p}</option>)}</select></FormField>
              <FormField label="Fecha inicio"><input className="input-field" type="date" value={form.fechaInicio || ''} onChange={e => setForm({ ...form, fechaInicio: e.target.value })} /></FormField>
              <FormField label="Fecha límite"><input className="input-field" type="date" value={form.fechaLimite || ''} onChange={e => setForm({ ...form, fechaLimite: e.target.value })} /></FormField>
            </div>
            <FormField label="Responsable"><input className="input-field" value={form.responsable || ''} onChange={e => setForm({ ...form, responsable: e.target.value })} /></FormField>
            <FormField label="Resultado esperado"><input className="input-field" value={form.resultadoEsperado || ''} onChange={e => setForm({ ...form, resultadoEsperado: e.target.value })} /></FormField>
            <FormField label="Resultado real"><input className="input-field" value={form.resultadoReal || ''} onChange={e => setForm({ ...form, resultadoReal: e.target.value })} /></FormField>
            <FormField label="Notas"><textarea className="textarea-field" value={form.notas || ''} onChange={e => setForm({ ...form, notas: e.target.value })} /></FormField>
          </div>
          <div>
            {/* Hitos / Objetivos internos */}
            <div className="bg-surface-alt rounded-xl p-4">
              <h3 className="font-semibold text-sm mb-3">Objetivos / Hitos</h3>
              <div className="flex items-center gap-2 mb-3">
                <ProgressBar value={calcProgress(form.hitos)} />
                <span className="text-sm font-bold text-brand whitespace-nowrap">{calcProgress(form.hitos)}%</span>
              </div>
              <div className="flex gap-2 mb-3">
                <input className="input-field flex-1" placeholder="Agregar hito..." value={hitoInput} onChange={e => setHitoInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && addHito()} />
                <button onClick={addHito} className="btn-primary px-3"><Plus size={14} /></button>
              </div>
              <div className="space-y-1.5 max-h-[300px] overflow-y-auto">
                {(form.hitos || []).map((h, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-white rounded-lg px-3 py-2">
                    <button onClick={() => toggleHito(idx)} className="flex-shrink-0">
                      {h.done ? <CheckSquare size={18} className="text-success" /> : <Square size={18} className="text-text-muted" />}
                    </button>
                    <span className={`text-sm flex-1 ${h.done ? 'line-through text-text-muted' : ''}`}>{h.text}</span>
                    <button onClick={() => removeHito(idx)} className="text-text-muted hover:text-danger"><Trash2 size={14} /></button>
                  </div>
                ))}
                {(!form.hitos || form.hitos.length === 0) && <p className="text-xs text-text-muted text-center py-4">Sin hitos aún</p>}
              </div>
            </div>
            {/* Tareas relacionadas */}
            <div className="mt-4 bg-surface-alt rounded-xl p-4">
              <h3 className="font-semibold text-sm mb-2">Tareas relacionadas</h3>
              {(data.tareas || []).filter(t => t.proyecto === form.nombre).map(t => (
                <div key={t.id} className="flex items-center gap-2 py-1.5">
                  <StatusBadge status={t.estado} />
                  <span className="text-xs">{t.nombre}</span>
                </div>
              ))}
              {(data.tareas || []).filter(t => t.proyecto === form.nombre).length === 0 && <p className="text-xs text-text-muted">Sin tareas</p>}
            </div>
          </div>
        </div>
        <div className="flex justify-between mt-4 border-t border-border-light pt-4">
          {modal === 'edit' && <button onClick={() => { setConfirm(form.id); setModal(null); }} className="text-sm text-danger hover:underline">Eliminar</button>}
          <div className="flex gap-2 ml-auto"><button onClick={() => setModal(null)} className="btn-secondary">Cancelar</button><button onClick={handleSave} className="btn-primary">Guardar</button></div>
        </div>
      </Modal>
      <ConfirmDialog isOpen={!!confirm} message="¿Eliminar este proyecto?" onConfirm={() => { deleteItem('proyectos', confirm); setConfirm(null); }} onCancel={() => setConfirm(null)} />
    </div>
  );
}
