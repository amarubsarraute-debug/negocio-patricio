import { useApp } from '../context/AppContext';
import { StatusBadge } from '../components/UI';
import { CheckCircle, Film, Clock, AlertTriangle } from 'lucide-react';

export default function VistaPatricio() {
  const { data } = useApp();

  const tareasP = (data.tareasPatricio || []).filter(t => t.estado !== 'Hecha');
  const esperando = (data.produccion || []).filter(p => p.estado === 'Esperando a Patricio');
  const tareasHechas = (data.tareasPatricio || []).filter(t => t.estado === 'Hecha');

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Hola Patricio 👋</h1>
        <p className="text-sm text-text-secondary mt-1">Acá tenés todo lo que necesitás hacer o revisar.</p>
      </div>

      {/* Resumen */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="metric-card border-l-4 border-l-warning">
          <p className="text-xs text-text-muted">Tareas pendientes</p>
          <p className="text-2xl font-bold text-warning">{tareasP.length}</p>
        </div>
        <div className="metric-card border-l-4 border-l-brand">
          <p className="text-xs text-text-muted">Contenido esperando</p>
          <p className="text-2xl font-bold text-brand">{esperando.length}</p>
        </div>
        <div className="metric-card border-l-4 border-l-success">
          <p className="text-xs text-text-muted">Tareas completadas</p>
          <p className="text-2xl font-bold text-success">{tareasHechas.length}</p>
        </div>
        <div className="metric-card border-l-4 border-l-info">
          <p className="text-xs text-text-muted">Oferta activa</p>
          <p className="text-sm font-bold text-info mt-1">{data.dashboardConfig?.ofertaActiva || '-'}</p>
        </div>
      </div>

      {/* Tareas pendientes */}
      <div className="bg-white rounded-xl border border-border-light p-5 mb-6">
        <h2 className="text-base font-semibold mb-4 flex items-center gap-2">
          <CheckCircle size={18} className="text-warning" /> Tus tareas pendientes
        </h2>
        {tareasP.length === 0 && <p className="text-sm text-text-muted">¡No tenés tareas pendientes! 🎉</p>}
        <div className="space-y-3">
          {tareasP.map(t => (
            <div key={t.id} className="bg-surface-alt rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium text-sm">{t.tarea}</h3>
                  <p className="text-xs text-text-secondary mt-1">{t.instruccion}</p>
                  <div className="flex gap-2 mt-2">
                    <span className="badge bg-info-light text-info">{t.tipo}</span>
                    <span className="text-xs text-text-muted">{t.tiempoEstimado}</span>
                  </div>
                </div>
                <div className="text-right">
                  <StatusBadge status={t.estado} />
                  {t.fechaLimite && <p className="text-xs text-text-muted mt-1">{t.fechaLimite}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contenido esperando */}
      {esperando.length > 0 && (
        <div className="bg-white rounded-xl border border-border-light p-5 mb-6">
          <h2 className="text-base font-semibold mb-4 flex items-center gap-2">
            <Film size={18} className="text-brand" /> Contenido que necesita tu atención
          </h2>
          <div className="space-y-3">
            {esperando.map(p => (
              <div key={p.id} className="bg-brand-50 rounded-lg p-4">
                <h3 className="font-medium text-sm text-brand">{p.nombre}</h3>
                <p className="text-xs text-text-secondary mt-1">{p.formato}</p>
                {p.briefPatricio && <p className="text-xs text-text-secondary mt-1"><strong>Brief:</strong> {p.briefPatricio}</p>}
                {p.fechaLimite && <p className="text-xs text-text-muted mt-1">Fecha límite: {p.fechaLimite}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Completadas recientes */}
      {tareasHechas.length > 0 && (
        <div className="bg-white rounded-xl border border-border-light p-5">
          <h2 className="text-base font-semibold mb-4 flex items-center gap-2 text-success">
            <CheckCircle size={18} /> Completadas recientemente
          </h2>
          <div className="space-y-2">
            {tareasHechas.slice(0, 5).map(t => (
              <div key={t.id} className="flex items-center gap-2 py-1">
                <span className="text-success">✓</span>
                <span className="text-sm text-text-muted line-through">{t.tarea}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
