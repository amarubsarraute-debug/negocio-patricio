import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Modal, FormField } from '../components/UI';
import { ArrowRight } from 'lucide-react';

const COLORES = [
  'bg-blue-100 text-blue-800 border-blue-300',
  'bg-purple-100 text-purple-800 border-purple-300',
  'bg-amber-100 text-amber-800 border-amber-300',
  'bg-green-100 text-green-800 border-green-300',
  'bg-red-100 text-red-800 border-red-300',
  'bg-indigo-100 text-indigo-800 border-indigo-300',
  'bg-teal-100 text-teal-800 border-teal-300',
  'bg-pink-100 text-pink-800 border-pink-300',
  'bg-orange-100 text-orange-800 border-orange-300',
];

export default function Embudo() {
  const { data, updateItem } = useApp();
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({});

  const etapas = data.embudo || [];

  const openEtapa = (e) => { setForm({ ...e }); setSelected(e.id); };
  const handleSave = () => { updateItem('embudo', form.id, form); setSelected(null); };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Embudo de Ventas</h1>
      <p className="text-sm text-text-secondary mb-6">Flujo visual del recorrido del cliente. Hacé click en cada etapa para ver y editar detalles.</p>

      {/* Visual funnel */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {etapas.map((e, i) => (
          <div key={e.id} className="flex items-center gap-2">
            <button onClick={() => openEtapa(e)}
              className={`px-4 py-3 rounded-xl border-2 font-medium text-sm transition-all hover:scale-105 hover:shadow-md ${COLORES[i % COLORES.length]}`}>
              {e.etapa}
            </button>
            {i < etapas.length - 1 && <ArrowRight size={20} className="text-text-muted flex-shrink-0" />}
          </div>
        ))}
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-4">
        {etapas.map((e, i) => (
          <div key={e.id} className={`rounded-xl border-2 p-4 cursor-pointer transition hover:shadow-md ${COLORES[i % COLORES.length]}`} onClick={() => openEtapa(e)}>
            <h3 className="font-semibold text-sm mb-2">{e.etapa}</h3>
            <p className="text-xs mb-1"><strong>Objetivo:</strong> {e.objetivo}</p>
            <p className="text-xs mb-1"><strong>Métrica:</strong> {e.metrica}</p>
            <p className="text-xs"><strong>Estado:</strong> {e.estado}</p>
          </div>
        ))}
      </div>

      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={`Etapa: ${form.etapa || ''}`}>
        <FormField label="Objetivo"><textarea className="textarea-field" value={form.objetivo || ''} onChange={e => setForm({ ...form, objetivo: e.target.value })} /></FormField>
        <FormField label="Activos necesarios"><textarea className="textarea-field" value={form.activos || ''} onChange={e => setForm({ ...form, activos: e.target.value })} /></FormField>
        <FormField label="Métrica principal"><input className="input-field" value={form.metrica || ''} onChange={e => setForm({ ...form, metrica: e.target.value })} /></FormField>
        <FormField label="Estado actual"><select className="select-field" value={form.estado || ''} onChange={e => setForm({ ...form, estado: e.target.value })}><option>Activo</option><option>En desarrollo</option><option>Pendiente</option><option>Bloqueado</option></select></FormField>
        <FormField label="Problema actual"><textarea className="textarea-field" value={form.problemaActual || ''} onChange={e => setForm({ ...form, problemaActual: e.target.value })} /></FormField>
        <FormField label="Próximo ajuste"><textarea className="textarea-field" value={form.proximoAjuste || ''} onChange={e => setForm({ ...form, proximoAjuste: e.target.value })} /></FormField>
        <FormField label="Links relacionados"><input className="input-field" value={form.links || ''} onChange={e => setForm({ ...form, links: e.target.value })} /></FormField>
        <div className="flex justify-end mt-4 gap-2">
          <button onClick={() => setSelected(null)} className="btn-secondary">Cancelar</button>
          <button onClick={handleSave} className="btn-primary">Guardar</button>
        </div>
      </Modal>
    </div>
  );
}
