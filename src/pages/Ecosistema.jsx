import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Modal, FormField, StatusBadge } from '../components/UI';
import { Camera, MessageCircle, Mail, Video, Globe, Users } from 'lucide-react';

const ICONS = { Instagram: Camera, WhatsApp: MessageCircle, Email: Mail, YouTube: Video, 'Web / Landing': Globe, 'Grupo / Comunidad': Users };

export default function Ecosistema() {
  const { data, updateItem } = useApp();
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const canales = data.ecosistema || [];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Ecosistema Marketing</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {canales.map(c => {
          const Icon = ICONS[c.canal] || Globe;
          return (
            <div key={c.id} className="bg-white rounded-xl border border-border-light p-5 cursor-pointer hover:shadow-md transition" onClick={() => { setForm({ ...c }); setModal('edit'); }}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center"><Icon size={20} className="text-brand" /></div>
                <div><h3 className="font-semibold text-sm">{c.canal}</h3><StatusBadge status={c.estado} /></div>
              </div>
              <p className="text-xs text-text-secondary mb-1"><strong>Rol:</strong> {c.rol}</p>
              <p className="text-xs text-text-secondary mb-1"><strong>Frecuencia:</strong> {c.frecuencia}</p>
              <p className="text-xs text-text-secondary"><strong>Métrica:</strong> {c.metrica}</p>
            </div>
          );
        })}
      </div>
      <Modal isOpen={!!modal} onClose={() => setModal(null)} title={`Canal: ${form.canal || ''}`}>
        <FormField label="Rol del canal"><textarea className="textarea-field" value={form.rol || ''} onChange={e => setForm({ ...form, rol: e.target.value })} /></FormField>
        <FormField label="Estado"><select className="select-field" value={form.estado || ''} onChange={e => setForm({ ...form, estado: e.target.value })}><option>Activo</option><option>En desarrollo</option><option>Pendiente</option><option>Pausado</option></select></FormField>
        <FormField label="Frecuencia ideal"><input className="input-field" value={form.frecuencia || ''} onChange={e => setForm({ ...form, frecuencia: e.target.value })} /></FormField>
        <FormField label="Responsable"><input className="input-field" value={form.responsable || ''} onChange={e => setForm({ ...form, responsable: e.target.value })} /></FormField>
        <FormField label="Activos necesarios"><textarea className="textarea-field" value={form.activos || ''} onChange={e => setForm({ ...form, activos: e.target.value })} /></FormField>
        <FormField label="Métrica principal"><input className="input-field" value={form.metrica || ''} onChange={e => setForm({ ...form, metrica: e.target.value })} /></FormField>
        <FormField label="Próximo ajuste"><textarea className="textarea-field" value={form.proximoAjuste || ''} onChange={e => setForm({ ...form, proximoAjuste: e.target.value })} /></FormField>
        <FormField label="Notas"><textarea className="textarea-field" value={form.notas || ''} onChange={e => setForm({ ...form, notas: e.target.value })} /></FormField>
        <div className="flex justify-end mt-4 gap-2">
          <button onClick={() => setModal(null)} className="btn-secondary">Cancelar</button>
          <button onClick={() => { updateItem('ecosistema', form.id, form); setModal(null); }} className="btn-primary">Guardar</button>
        </div>
      </Modal>
    </div>
  );
}
