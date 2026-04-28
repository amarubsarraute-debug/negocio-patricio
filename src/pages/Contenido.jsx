import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TabBar, Modal, FormField, StatusBadge, KanbanBoard, SearchBar, ConfirmDialog } from '../components/UI';
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import Laboratorio from './Laboratorio';

const CATEGORIAS = ['Dolor', 'Deseo', 'Autoridad', 'Venta', 'Objeción', 'Caso', 'Historia', 'Reencuadre'];
const FORMATOS = ['Reel', 'Carrusel', 'Historia', 'Video largo', 'Audio', 'Texto', 'Email'];
const ESTADOS_PROD = ['Idea', 'Guion listo', 'Esperando a Patricio', 'Grabado', 'En edición', 'Listo para publicar', 'Programado', 'Publicado', 'Medido', 'Reciclar'];
const CANALES = ['Instagram', 'Reels', 'Historias', 'Carrusel', 'WhatsApp grupo', 'WhatsApp 1 a 1', 'Email', 'YouTube', 'Landing'];

export default function Contenido() {
  const { data, addItem, updateItem, deleteItem } = useApp();
  const [tab, setTab] = useState('ideas');
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [search, setSearch] = useState('');
  const [confirm, setConfirm] = useState({ open: false, col: '', id: '' });
  const [mesOffset, setMesOffset] = useState(0);
  const [calView, setCalView] = useState('mes');
  const [calFilterPlat, setCalFilterPlat] = useState('');
  const [calFilterFmt, setCalFilterFmt] = useState('');
  const [calFilterResp, setCalFilterResp] = useState('');
  const [calFilterEstado, setCalFilterEstado] = useState('');
  const [semanaOffset, setSemanaOffset] = useState(0);

  const tabs = [
    { key: 'ideas', label: 'Banco de Ideas' },
    { key: 'lab', label: 'Laboratorio' },
    { key: 'prod', label: 'Producción' },
    { key: 'cal', label: 'Calendario' },
  ];

  const handleSave = (collection) => {
    if (modal === 'new') addItem(collection, form);
    else updateItem(collection, form.id, form);
    setModal(null);
  };
  const doDelete = () => { deleteItem(confirm.col, confirm.id); setConfirm({ open: false, col: '', id: '' }); };

  // === IDEAS ===
  if (tab === 'ideas') {
    const ideas = (data.ideas || []).filter(i => !search || i.idea.toLowerCase().includes(search.toLowerCase()));
    return (
      <div>
        <h1 className="text-2xl font-bold mb-4">Contenido</h1>
        <TabBar tabs={tabs} active={tab} onChange={setTab} />
        <div className="flex items-center justify-between mb-4">
          <SearchBar value={search} onChange={setSearch} />
          <button onClick={() => { setForm({ prioridad: 'Media', estado: 'Nueva', categoria: 'Dolor', etapaEmbudo: 'Atracción' }); setModal('new'); }} className="btn-primary"><Plus size={16} /> Nueva idea</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ideas.map(i => (
            <div key={i.id} className="bg-white rounded-xl border border-border-light p-4 hover:shadow-md transition cursor-pointer" onClick={() => { setForm({ ...i }); setModal('edit'); }}>
              <h3 className="font-medium text-sm mb-2">{i.idea}</h3>
              <p className="text-xs text-text-muted mb-2">{i.dolor}</p>
              <div className="flex items-center gap-2"><StatusBadge status={i.prioridad} /><StatusBadge status={i.estado} /><span className="text-xs text-text-muted ml-auto">{i.formato}</span></div>
            </div>
          ))}
        </div>
        <Modal isOpen={!!modal} onClose={() => setModal(null)} title={modal === 'new' ? 'Nueva Idea' : 'Editar Idea'}>
          <FormField label="Idea"><textarea className="textarea-field" value={form.idea || ''} onChange={e => setForm({ ...form, idea: e.target.value })} /></FormField>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Dolor"><input className="input-field" value={form.dolor || ''} onChange={e => setForm({ ...form, dolor: e.target.value })} /></FormField>
            <FormField label="Deseo"><input className="input-field" value={form.deseo || ''} onChange={e => setForm({ ...form, deseo: e.target.value })} /></FormField>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Avatar"><input className="input-field" value={form.avatar || ''} onChange={e => setForm({ ...form, avatar: e.target.value })} /></FormField>
            <FormField label="Categoría"><select className="select-field" value={form.categoria || ''} onChange={e => setForm({ ...form, categoria: e.target.value })}>{CATEGORIAS.map(c => <option key={c}>{c}</option>)}</select></FormField>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <FormField label="Formato"><select className="select-field" value={form.formato || ''} onChange={e => setForm({ ...form, formato: e.target.value })}>{FORMATOS.map(f => <option key={f}>{f}</option>)}</select></FormField>
            <FormField label="Prioridad"><select className="select-field" value={form.prioridad || ''} onChange={e => setForm({ ...form, prioridad: e.target.value })}><option>Baja</option><option>Media</option><option>Alta</option></select></FormField>
            <FormField label="Estado"><select className="select-field" value={form.estado || ''} onChange={e => setForm({ ...form, estado: e.target.value })}><option>Nueva</option><option>En desarrollo</option><option>Usada</option><option>Descartada</option></select></FormField>
          </div>
          <FormField label="Notas"><textarea className="textarea-field" value={form.notas || ''} onChange={e => setForm({ ...form, notas: e.target.value })} /></FormField>
          <div className="flex justify-between mt-4">
            {modal === 'edit' && <button onClick={() => { setConfirm({ open: true, col: 'ideas', id: form.id }); setModal(null); }} className="text-sm text-danger hover:underline">Eliminar</button>}
            <div className="flex gap-2 ml-auto"><button onClick={() => setModal(null)} className="btn-secondary">Cancelar</button><button onClick={() => handleSave('ideas')} className="btn-primary">Guardar</button></div>
          </div>
        </Modal>
        <ConfirmDialog isOpen={confirm.open} message="¿Eliminar?" onConfirm={doDelete} onCancel={() => setConfirm({ open: false, col: '', id: '' })} />
      </div>
    );
  }

  // === LAB ===
  if (tab === 'lab') return (<div><h1 className="text-2xl font-bold mb-4">Contenido</h1><TabBar tabs={tabs} active={tab} onChange={setTab} /><Laboratorio /></div>);

  // === PRODUCCIÓN ===
  if (tab === 'prod') {
    const columns = ESTADOS_PROD.map(e => ({ key: e, title: e, items: (data.produccion || []).filter(p => p.estado === e) }));
    return (
      <div>
        <h1 className="text-2xl font-bold mb-4">Contenido</h1>
        <TabBar tabs={tabs} active={tab} onChange={setTab} />
        <div className="flex justify-end mb-4"><button onClick={() => { setForm({ estado: 'Idea', formato: 'Reel', responsable: 'Amaru' }); setModal('new'); }} className="btn-primary"><Plus size={16} /> Nueva pieza</button></div>
        <KanbanBoard columns={columns}
          onCardMove={(id, _s, d) => updateItem('produccion', id, { estado: d })}
          renderCard={(item) => (<div className="kanban-card" onClick={() => { setForm({ ...item }); setModal('edit'); }}><h4 className="font-medium text-sm mb-1">{item.nombre}</h4><p className="text-xs text-text-muted">{item.formato} · {item.responsable}</p></div>)}
        />
        <Modal isOpen={!!modal} onClose={() => setModal(null)} title={modal === 'new' ? 'Nueva Pieza' : 'Editar Pieza'}>
          <FormField label="Nombre"><input className="input-field" value={form.nombre || ''} onChange={e => setForm({ ...form, nombre: e.target.value })} /></FormField>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Formato"><select className="select-field" value={form.formato || ''} onChange={e => setForm({ ...form, formato: e.target.value })}>{FORMATOS.map(f => <option key={f}>{f}</option>)}</select></FormField>
            <FormField label="Estado"><select className="select-field" value={form.estado || ''} onChange={e => setForm({ ...form, estado: e.target.value })}>{ESTADOS_PROD.map(e => <option key={e}>{e}</option>)}</select></FormField>
          </div>
          <FormField label="Brief Patricio"><textarea className="textarea-field" value={form.briefPatricio || ''} onChange={e => setForm({ ...form, briefPatricio: e.target.value })} /></FormField>
          <FormField label="Guion"><textarea className="textarea-field" value={form.guion || ''} onChange={e => setForm({ ...form, guion: e.target.value })} /></FormField>
          <FormField label="CTA"><input className="input-field" value={form.cta || ''} onChange={e => setForm({ ...form, cta: e.target.value })} /></FormField>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Responsable"><input className="input-field" value={form.responsable || ''} onChange={e => setForm({ ...form, responsable: e.target.value })} /></FormField>
            <FormField label="Fecha límite"><input className="input-field" type="date" value={form.fechaLimite || ''} onChange={e => setForm({ ...form, fechaLimite: e.target.value })} /></FormField>
          </div>
          <FormField label="Observaciones"><textarea className="textarea-field" value={form.observaciones || ''} onChange={e => setForm({ ...form, observaciones: e.target.value })} /></FormField>
          <div className="flex justify-between mt-4">
            {modal === 'edit' && <button onClick={() => { setConfirm({ open: true, col: 'produccion', id: form.id }); setModal(null); }} className="text-sm text-danger hover:underline">Eliminar</button>}
            <div className="flex gap-2 ml-auto"><button onClick={() => setModal(null)} className="btn-secondary">Cancelar</button><button onClick={() => handleSave('produccion')} className="btn-primary">Guardar</button></div>
          </div>
        </Modal>
        <ConfirmDialog isOpen={confirm.open} message="¿Eliminar?" onConfirm={doDelete} onCancel={() => setConfirm({ open: false, col: '', id: '' })} />
      </div>
    );
  }

  // === CALENDARIO ===
  const dias = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
  const hoy = new Date();
  const mesActual = new Date(hoy.getFullYear(), hoy.getMonth() + mesOffset, 1);
  const primerDia = (mesActual.getDay() + 6) % 7;
  const diasEnMes = new Date(mesActual.getFullYear(), mesActual.getMonth() + 1, 0).getDate();
  const celdas = [];
  for (let i = 0; i < primerDia; i++) celdas.push(null);
  for (let d = 1; d <= diasEnMes; d++) celdas.push(d);

  let calItems = data.calendario || [];
  if (calFilterPlat) calItems = calItems.filter(c => c.canal === calFilterPlat);
  if (calFilterFmt) calItems = calItems.filter(c => c.formato === calFilterFmt);
  if (calFilterResp) calItems = calItems.filter(c => c.responsable === calFilterResp);
  if (calFilterEstado) calItems = calItems.filter(c => c.estado === calFilterEstado);

  const piezasListas = (data.produccion || []).filter(p => p.estado === 'Guion listo');
  const fmtDate = (d) => `${mesActual.getFullYear()}-${String(mesActual.getMonth() + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

  // Drag handlers
  const onDragStart = (e, pieza) => { e.dataTransfer.setData('pieza', JSON.stringify(pieza)); };
  const onDrop = (e, dia) => {
    e.preventDefault();
    try {
      const pieza = JSON.parse(e.dataTransfer.getData('pieza'));
      const dateStr = fmtDate(dia);
      addItem('calendario', { fecha: dateStr, pieza: pieza.nombre, canal: 'Instagram', formato: pieza.formato || 'Reel', estado: 'Programado', objetivo: '', cta: '', responsable: pieza.responsable || 'Amaru' });
      updateItem('produccion', pieza.id, { estado: 'Programado' });
    } catch (_) {}
  };
  const onDragOver = (e) => e.preventDefault();

  // Week view
  const getWeekDays = () => {
    const start = new Date();
    start.setDate(start.getDate() + semanaOffset * 7 - start.getDay() + 1);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start);
      d.setDate(d.getDate() + i);
      return d;
    });
  };
  const weekDays = getWeekDays();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Contenido</h1>
      <TabBar tabs={tabs} active={tab} onChange={setTab} />

      {/* Controls */}
      <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <button onClick={() => setCalView('sem')} className={`px-3 py-1 rounded-lg text-xs font-medium ${calView === 'sem' ? 'bg-brand text-white' : 'bg-white border border-border text-text-secondary'}`}>Semana</button>
            <button onClick={() => setCalView('mes')} className={`px-3 py-1 rounded-lg text-xs font-medium ${calView === 'mes' ? 'bg-brand text-white' : 'bg-white border border-border text-text-secondary'}`}>Mes</button>
          </div>
          {calView === 'mes' ? (
            <div className="flex items-center gap-2">
              <button onClick={() => setMesOffset(mesOffset - 1)} className="btn-secondary p-1"><ChevronLeft size={16} /></button>
              <span className="font-semibold text-sm capitalize">{mesActual.toLocaleString('es-AR', { month: 'long', year: 'numeric' })}</span>
              <button onClick={() => setMesOffset(mesOffset + 1)} className="btn-secondary p-1"><ChevronRight size={16} /></button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button onClick={() => setSemanaOffset(semanaOffset - 1)} className="btn-secondary p-1"><ChevronLeft size={16} /></button>
              <span className="font-semibold text-sm">{weekDays[0].toLocaleDateString('es-AR', { day: 'numeric', month: 'short' })} - {weekDays[6].toLocaleDateString('es-AR', { day: 'numeric', month: 'short' })}</span>
              <button onClick={() => setSemanaOffset(semanaOffset + 1)} className="btn-secondary p-1"><ChevronRight size={16} /></button>
            </div>
          )}
        </div>
        <button onClick={() => { setForm({ fecha: '', canal: 'Instagram', formato: 'Reel', estado: 'Programado', responsable: 'Amaru' }); setModal('new'); }} className="btn-primary text-sm"><Plus size={14} /> Programar</button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-4 flex-wrap">
        <select className="select-field max-w-[130px] text-xs" value={calFilterPlat} onChange={e => setCalFilterPlat(e.target.value)}><option value="">Plataforma</option>{CANALES.map(c => <option key={c}>{c}</option>)}</select>
        <select className="select-field max-w-[120px] text-xs" value={calFilterFmt} onChange={e => setCalFilterFmt(e.target.value)}><option value="">Formato</option>{FORMATOS.map(f => <option key={f}>{f}</option>)}</select>
        <select className="select-field max-w-[120px] text-xs" value={calFilterResp} onChange={e => setCalFilterResp(e.target.value)}><option value="">Responsable</option><option>Amaru</option><option>Patricio</option></select>
        <select className="select-field max-w-[120px] text-xs" value={calFilterEstado} onChange={e => setCalFilterEstado(e.target.value)}><option value="">Estado</option><option>Programado</option><option>Publicado</option><option>Cancelado</option></select>
      </div>

      <div className="flex gap-4">
        {/* Calendar */}
        <div className="flex-1">
          {calView === 'mes' ? (
            <div className="bg-white rounded-xl border border-border-light overflow-hidden">
              <div className="grid grid-cols-7">
                {dias.map(d => <div key={d} className="text-center text-xs font-semibold text-text-muted py-2 border-b border-border-light bg-surface-alt">{d}</div>)}
                {celdas.map((d, i) => {
                  const dateStr = d ? fmtDate(d) : '';
                  const events = calItems.filter(c => c.fecha === dateStr);
                  const isToday = d && dateStr === hoy.toISOString().split('T')[0];
                  return (
                    <div key={i} className={`min-h-[80px] border-b border-r border-border-light p-1 ${d ? 'cursor-pointer hover:bg-blue-50/50' : 'bg-gray-50'} ${isToday ? 'bg-brand-50' : ''}`}
                      onDrop={d ? (e) => onDrop(e, d) : undefined} onDragOver={d ? onDragOver : undefined}
                      onClick={() => d && (() => { setForm({ fecha: fmtDate(d), canal: 'Instagram', formato: 'Reel', estado: 'Programado', responsable: 'Amaru' }); setModal('new'); })()}>
                      {d && <span className={`text-xs ${isToday ? 'font-bold text-brand bg-brand-100 rounded-full px-1.5 py-0.5' : 'text-text-muted'}`}>{d}</span>}
                      {events.map(ev => (
                        <div key={ev.id} className={`mt-0.5 text-xs rounded px-1 py-0.5 truncate cursor-pointer ${ev.estado === 'Publicado' ? 'bg-green-100 text-green-800' : ev.estado === 'Cancelado' ? 'bg-red-100 text-red-800' : 'bg-brand-50 text-brand'}`}
                          onClick={e => { e.stopPropagation(); setForm({ ...ev }); setModal('edit'); }}>
                          {ev.pieza || ev.canal}
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Week view */
            <div className="bg-white rounded-xl border border-border-light overflow-hidden">
              <div className="grid grid-cols-7">
                {weekDays.map(wd => {
                  const dateStr = wd.toISOString().split('T')[0];
                  const events = calItems.filter(c => c.fecha === dateStr);
                  const isToday = dateStr === hoy.toISOString().split('T')[0];
                  return (
                    <div key={dateStr} className={`min-h-[200px] border-r border-border-light p-2 ${isToday ? 'bg-brand-50' : ''}`}
                      onDrop={(e) => { e.preventDefault(); try { const p = JSON.parse(e.dataTransfer.getData('pieza')); addItem('calendario', { fecha: dateStr, pieza: p.nombre, canal: 'Instagram', formato: p.formato || 'Reel', estado: 'Programado', responsable: p.responsable || 'Amaru' }); updateItem('produccion', p.id, { estado: 'Programado' }); } catch(_){} }}
                      onDragOver={onDragOver}>
                      <p className={`text-xs font-semibold mb-2 ${isToday ? 'text-brand' : 'text-text-muted'}`}>
                        {wd.toLocaleDateString('es-AR', { weekday: 'short', day: 'numeric' })}
                      </p>
                      {events.map(ev => (
                        <div key={ev.id} className="text-xs bg-brand-50 text-brand rounded px-1.5 py-1 mb-1 cursor-pointer"
                          onClick={() => { setForm({ ...ev }); setModal('edit'); }}>
                          {ev.pieza || ev.canal} <span className="opacity-60">{ev.formato}</span>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Bandeja de piezas listas */}
        <div className="w-64 flex-shrink-0">
          <div className="bg-white rounded-xl border-2 border-dashed border-brand/30 p-3 sticky top-6">
            <h3 className="font-semibold text-sm text-brand mb-3">📋 Piezas listas para calendarizar</h3>
            <p className="text-xs text-text-muted mb-3">Arrastrá una pieza al calendario</p>
            <div className="space-y-2">
              {piezasListas.map(p => (
                <div key={p.id} draggable onDragStart={(e) => onDragStart(e, p)}
                  className="bg-brand-50 rounded-lg p-3 cursor-grab active:cursor-grabbing border border-brand/20 hover:shadow-md transition">
                  <h4 className="font-medium text-xs text-brand">{p.nombre}</h4>
                  <p className="text-xs text-text-muted mt-1">{p.formato}</p>
                  <p className="text-xs text-text-muted">{p.responsable}</p>
                </div>
              ))}
              {piezasListas.length === 0 && <p className="text-xs text-text-muted text-center py-4">Sin piezas con guion listo</p>}
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      <Modal isOpen={!!modal} onClose={() => setModal(null)} title={modal === 'new' ? 'Programar Contenido' : 'Editar Contenido'}>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Fecha"><input className="input-field" type="date" value={form.fecha || ''} onChange={e => setForm({ ...form, fecha: e.target.value })} /></FormField>
          <FormField label="Canal"><select className="select-field" value={form.canal || ''} onChange={e => setForm({ ...form, canal: e.target.value })}>{CANALES.map(c => <option key={c}>{c}</option>)}</select></FormField>
        </div>
        <FormField label="Pieza">
          <select className="select-field" value={form.pieza || ''} onChange={e => setForm({ ...form, pieza: e.target.value })}>
            <option value="">Seleccionar...</option>
            {(data.produccion || []).map(p => <option key={p.id}>{p.nombre}</option>)}
          </select>
        </FormField>
        <div className="grid grid-cols-3 gap-3">
          <FormField label="Formato"><select className="select-field" value={form.formato || ''} onChange={e => setForm({ ...form, formato: e.target.value })}>{FORMATOS.map(f => <option key={f}>{f}</option>)}</select></FormField>
          <FormField label="Estado"><select className="select-field" value={form.estado || ''} onChange={e => setForm({ ...form, estado: e.target.value })}><option>Programado</option><option>Publicado</option><option>Cancelado</option></select></FormField>
          <FormField label="Responsable"><select className="select-field" value={form.responsable || ''} onChange={e => setForm({ ...form, responsable: e.target.value })}><option>Amaru</option><option>Patricio</option></select></FormField>
        </div>
        <FormField label="Hora de publicación"><input className="input-field" type="time" value={form.hora || ''} onChange={e => setForm({ ...form, hora: e.target.value })} /></FormField>
        <FormField label="Objetivo"><input className="input-field" value={form.objetivo || ''} onChange={e => setForm({ ...form, objetivo: e.target.value })} /></FormField>
        <FormField label="CTA"><input className="input-field" value={form.cta || ''} onChange={e => setForm({ ...form, cta: e.target.value })} /></FormField>
        <FormField label="Resultado"><textarea className="textarea-field" value={form.resultado || ''} onChange={e => setForm({ ...form, resultado: e.target.value })} /></FormField>
        <div className="flex justify-between mt-4">
          {modal === 'edit' && <button onClick={() => { setConfirm({ open: true, col: 'calendario', id: form.id }); setModal(null); }} className="text-sm text-danger hover:underline">Eliminar</button>}
          <div className="flex gap-2 ml-auto"><button onClick={() => setModal(null)} className="btn-secondary">Cancelar</button><button onClick={() => handleSave('calendario')} className="btn-primary">Guardar</button></div>
        </div>
      </Modal>
      <ConfirmDialog isOpen={confirm.open} message="¿Eliminar?" onConfirm={doDelete} onCancel={() => setConfirm({ open: false, col: '', id: '' })} />
    </div>
  );
}
