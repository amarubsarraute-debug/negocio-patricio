import { useState } from 'react';
import { X } from 'lucide-react';

export function Modal({ isOpen, onClose, title, children, wide }) {
  if (!isOpen) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className={`modal-content ${wide ? 'max-w-4xl' : ''}`} onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button onClick={onClose} className="p-1 rounded hover:bg-gray-100"><X size={20} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function MetricCard({ label, value, color = 'brand', icon: Icon }) {
  const colors = {
    brand: 'text-brand border-l-brand',
    success: 'text-success border-l-success',
    warning: 'text-warning border-l-warning',
    danger: 'text-danger border-l-danger',
    info: 'text-info border-l-info',
  };
  return (
    <div className={`metric-card border-l-4 ${colors[color] || colors.brand}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-text-secondary uppercase tracking-wide">{label}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
        </div>
        {Icon && <Icon size={24} className="text-text-muted" />}
      </div>
    </div>
  );
}

export function StatusBadge({ status }) {
  const styles = {
    'Pendiente': 'bg-warning-light text-warning',
    'En proceso': 'bg-info-light text-info',
    'Logrado': 'bg-success-light text-success',
    'Pausado': 'bg-gray-100 text-gray-500',
    'Hecha': 'bg-success-light text-success',
    'Bloqueada': 'bg-danger-light text-danger',
    'Nueva': 'bg-info-light text-info',
    'Activa': 'bg-success-light text-success',
    'Activo': 'bg-success-light text-success',
    'En desarrollo': 'bg-info-light text-info',
    'Cobrado': 'bg-success-light text-success',
    'Parcial': 'bg-warning-light text-warning',
    'Reembolsado': 'bg-danger-light text-danger',
    'Publicado': 'bg-success-light text-success',
    'Guion listo': 'bg-info-light text-info',
    'Esperando a Patricio': 'bg-warning-light text-warning',
    'Grabado': 'bg-info-light text-info',
    'En edición': 'bg-info-light text-info',
    'Listo para publicar': 'bg-success-light text-success',
    'Idea': 'bg-gray-100 text-gray-600',
    'En planificación': 'bg-info-light text-info',
    'Finalizado': 'bg-success-light text-success',
    'En diseño': 'bg-info-light text-info',
    'Compró': 'bg-success-light text-success',
    'Caliente': 'bg-danger-light text-danger',
    'Muy caliente': 'bg-danger-light text-red-700',
    'Tibio': 'bg-warning-light text-warning',
    'Frío': 'bg-blue-50 text-blue-500',
    'Interesado': 'bg-warning-light text-warning',
    'Oferta enviada': 'bg-info-light text-info',
    'Pendiente de pago': 'bg-warning-light text-warning',
    'Respondió': 'bg-info-light text-info',
    'Calificado': 'bg-info-light text-info',
    'Nuevo': 'bg-gray-100 text-gray-600',
    'Perdido': 'bg-danger-light text-danger',
    'No respondió': 'bg-gray-100 text-gray-500',
    'Recontactar después': 'bg-warning-light text-warning',
    'Contó su problema': 'bg-info-light text-info',
    'Pagado': 'bg-success-light text-success',
    'Alta': 'bg-danger-light text-danger',
    'Media': 'bg-warning-light text-warning',
    'Baja': 'bg-gray-100 text-gray-500',
    'Alto': 'bg-success-light text-success',
    'Muy alto': 'bg-success-light text-green-700',
    'Bajo': 'bg-gray-100 text-gray-500',
    'Medio': 'bg-warning-light text-warning',
    'Lista para producir': 'bg-success-light text-success',
    'Descartada': 'bg-gray-100 text-gray-400',
    'Reciclar': 'bg-warning-light text-warning',
  };
  const s = styles[status] || 'bg-gray-100 text-gray-600';
  return <span className={`badge ${s}`}>{status}</span>;
}

export function FormField({ label, children }) {
  return (
    <div className="mb-3">
      <label className="block text-sm font-medium text-text-secondary mb-1">{label}</label>
      {children}
    </div>
  );
}

export function KanbanBoard({ columns, renderCard, onCardMove }) {
  const handleDrop = (e, targetCol) => {
    e.preventDefault();
    const cardId = e.dataTransfer.getData('cardId');
    const sourceCol = e.dataTransfer.getData('sourceCol');
    if (sourceCol !== targetCol && onCardMove) {
      onCardMove(cardId, sourceCol, targetCol);
    }
  };
  const handleDragOver = (e) => e.preventDefault();
  const handleDragStart = (e, cardId, colKey) => {
    e.dataTransfer.setData('cardId', cardId);
    e.dataTransfer.setData('sourceCol', colKey);
  };

  return (
    <div className="flex gap-4 overflow-x-auto pb-4" style={{ minHeight: '400px' }}>
      {columns.map(col => (
        <div key={col.key} className="kanban-column"
          onDrop={e => handleDrop(e, col.key)} onDragOver={handleDragOver}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-text-secondary">{col.title}</h3>
            <span className="text-xs bg-white px-2 py-0.5 rounded-full text-text-muted">{col.items.length}</span>
          </div>
          <div className="space-y-2">
            {col.items.map(item => (
              <div key={item.id} draggable onDragStart={e => handleDragStart(e, item.id, col.key)}>
                {renderCard(item)}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function TabBar({ tabs, active, onChange }) {
  return (
    <div className="flex border-b border-border mb-4">
      {tabs.map(t => (
        <button key={t.key} onClick={() => onChange(t.key)}
          className={`px-4 py-2.5 text-sm font-medium transition-colors ${active === t.key ? 'tab-active' : 'text-text-secondary hover:text-text-primary'}`}>
          {t.label}
        </button>
      ))}
    </div>
  );
}

export function SearchBar({ value, onChange, placeholder = 'Buscar...' }) {
  return (
    <input type="text" value={value} onChange={e => onChange(e.target.value)}
      placeholder={placeholder} className="input-field max-w-xs" />
  );
}

export function EmptyState({ message = 'No hay registros', action, onAction }) {
  return (
    <div className="text-center py-12 text-text-muted">
      <p className="text-lg">{message}</p>
      {action && <button onClick={onAction} className="btn-primary mt-4">{action}</button>}
    </div>
  );
}

export function ConfirmDialog({ isOpen, message, onConfirm, onCancel }) {
  if (!isOpen) return null;
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="bg-white rounded-xl p-6 max-w-sm" onClick={e => e.stopPropagation()}>
        <p className="text-sm mb-4">{message}</p>
        <div className="flex gap-2 justify-end">
          <button onClick={onCancel} className="btn-secondary">Cancelar</button>
          <button onClick={onConfirm} className="btn-primary bg-danger hover:bg-red-700">Eliminar</button>
        </div>
      </div>
    </div>
  );
}
