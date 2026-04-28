import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TabBar, Modal, FormField, StatusBadge, ConfirmDialog } from '../components/UI';
import { Plus, ArrowLeft, Trash2, Pencil } from 'lucide-react';

const ESTADOS_OFERTA = ['Activa', 'Pausada', 'En construcción'];
const TIPOS_ENTREGABLE = ['Guía', 'Ejercicio', 'Audio', 'PDF', 'Checklist', 'Práctica corporal', 'Plantilla'];
const TIPOS_FEEDBACK = ['Mejora', 'Testimonio', 'Problema', 'Idea'];

function DynForm({ fields, form, setForm }) {
  return fields.map(f => (
    <FormField key={f.key} label={f.label}>
      {f.type === 'select' ? <select className="select-field" value={form[f.key] || ''} onChange={e => setForm({ ...form, [f.key]: e.target.value })}><option value="">-</option>{f.options.map(o => <option key={o}>{o}</option>)}</select>
      : f.type === 'textarea' ? <textarea className="textarea-field" value={form[f.key] || ''} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
      : f.type === 'number' ? <input className="input-field" type="number" value={form[f.key] || ''} onChange={e => setForm({ ...form, [f.key]: Number(e.target.value) })} />
      : <input className="input-field" type={f.type || 'text'} value={form[f.key] || ''} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />}
    </FormField>
  ));
}

function SubSection({ data: items, collection, fields, defaults, title, cardRender }) {
  const { addItem, updateItem, deleteItem } = useApp();
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [confirm, setConfirm] = useState(null);
  return (
    <>
      <div className="flex justify-end mb-3"><button onClick={() => { setForm(defaults); setModal('new'); }} className="btn-primary text-xs"><Plus size={14} /> Agregar</button></div>
      <div className="space-y-2">
        {items.map(i => <div key={i.id} className="bg-white rounded-lg border border-border-light p-3 cursor-pointer hover:shadow-sm transition" onClick={() => { setForm({ ...i }); setModal('edit'); }}>{cardRender(i)}</div>)}
        {items.length === 0 && <p className="text-center text-text-muted py-6 text-sm">No hay registros</p>}
      </div>
      <Modal isOpen={!!modal} onClose={() => setModal(null)} title={modal === 'new' ? `Agregar ${title}` : `Editar ${title}`}>
        <DynForm fields={fields} form={form} setForm={setForm} />
        <div className="flex justify-between mt-4">
          {modal === 'edit' && <button onClick={() => { setConfirm(form.id); setModal(null); }} className="text-sm text-danger hover:underline">Eliminar</button>}
          <div className="flex gap-2 ml-auto"><button onClick={() => setModal(null)} className="btn-secondary">Cancelar</button>
          <button onClick={() => { modal === 'new' ? addItem(collection, form) : updateItem(collection, form.id, form); setModal(null); }} className="btn-primary">Guardar</button></div>
        </div>
      </Modal>
      <ConfirmDialog isOpen={!!confirm} message="¿Eliminar?" onConfirm={() => { deleteItem(collection, confirm); setConfirm(null); }} onCancel={() => setConfirm(null)} />
    </>
  );
}

export default function Producto() {
  const { data, addItem, updateItem, deleteItem } = useApp();
  const [selectedOferta, setSelectedOferta] = useState(null);
  const [ofertaTab, setOfertaTab] = useState('resumen');
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [confirm, setConfirm] = useState(null);

  const ofertas = data.ofertas || [];
  const oferta = ofertas.find(o => o.id === selectedOferta);

  const ofertaTabs = [
    { key: 'resumen', label: 'Resumen' },
    { key: 'modulos', label: 'Módulos' },
    { key: 'rutas', label: 'Rutas' },
    { key: 'entregables', label: 'Entregables' },
    { key: 'bonos', label: 'Bonos' },
    { key: 'vivos', label: 'Encuentros' },
    { key: 'comunidad', label: 'Comunidad' },
    { key: 'sesiones', label: 'Sesiones 1:1' },
    { key: 'sops', label: 'SOPs' },
    { key: 'feedback', label: 'Feedback' },
  ];

  // --- LISTA DE OFERTAS ---
  if (!selectedOferta) {
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Producto</h1>
          <button onClick={() => { setForm({ estado: 'En construcción', tipo: 'Oferta principal' }); setModal('newOferta'); }} className="btn-primary"><Plus size={16} /> Nueva oferta</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ofertas.map(o => (
            <div key={o.id} className="bg-white rounded-xl border border-border-light p-5 hover:shadow-lg transition cursor-pointer" onClick={() => { setSelectedOferta(o.id); setOfertaTab('resumen'); }}>
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-bold text-base">{o.nombre}</h3>
                <StatusBadge status={o.estado} />
              </div>
              <p className="text-sm text-text-secondary mb-3">{o.promesa}</p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-brand">{o.precio ? `$${o.precio.toLocaleString('es-AR')}` : 'Gratis'}</span>
                <button className="text-xs text-brand font-medium hover:underline">Ver detalle →</button>
              </div>
            </div>
          ))}
        </div>
        <Modal isOpen={modal === 'newOferta'} onClose={() => setModal(null)} title="Nueva Oferta">
          <FormField label="Nombre"><input className="input-field" value={form.nombre || ''} onChange={e => setForm({ ...form, nombre: e.target.value })} /></FormField>
          <FormField label="Promesa"><textarea className="textarea-field" value={form.promesa || ''} onChange={e => setForm({ ...form, promesa: e.target.value })} /></FormField>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Precio"><input className="input-field" type="number" value={form.precio || ''} onChange={e => setForm({ ...form, precio: Number(e.target.value) })} /></FormField>
            <FormField label="Estado"><select className="select-field" value={form.estado || ''} onChange={e => setForm({ ...form, estado: e.target.value })}>{ESTADOS_OFERTA.map(e => <option key={e}>{e}</option>)}</select></FormField>
          </div>
          <div className="flex justify-end gap-2 mt-4"><button onClick={() => setModal(null)} className="btn-secondary">Cancelar</button><button onClick={() => { addItem('ofertas', form); setModal(null); }} className="btn-primary">Crear</button></div>
        </Modal>
      </div>
    );
  }

  // --- DETALLE DE OFERTA ---
  const oid = oferta?.id || '';
  const prefix = `oferta_${oid}_`;

  return (
    <div>
      <button onClick={() => setSelectedOferta(null)} className="btn-secondary text-sm mb-4"><ArrowLeft size={14} /> Volver a ofertas</button>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold">{oferta?.nombre}</h1>
          <p className="text-sm text-text-secondary">{oferta?.promesa}</p>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status={oferta?.estado} />
          <span className="text-lg font-bold text-brand">{oferta?.precio ? `$${oferta.precio.toLocaleString('es-AR')}` : 'Gratis'}</span>
        </div>
      </div>
      <TabBar tabs={ofertaTabs} active={ofertaTab} onChange={setOfertaTab} />

      {/* RESUMEN */}
      {ofertaTab === 'resumen' && (
        <div className="bg-white rounded-xl border border-border-light p-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[['Nombre', 'nombre'], ['Promesa', 'promesa'], ['Avatar', 'avatar'], ['Dolor que resuelve', 'problema'], ['Deseo que activa', 'deseo'], ['Precio', 'precio'], ['Duración', 'duracion'], ['Formato', 'formato'], ['Estado', 'estado'], ['Link de pago', 'linkPago'], ['Link página de venta', 'link']].map(([label, key]) => (
              <div key={key} className="bg-surface-alt rounded-lg p-3">
                <p className="text-xs text-text-muted">{label}</p>
                <p className="text-sm font-medium mt-1">{oferta?.[key] || '-'}</p>
              </div>
            ))}
          </div>
          <button onClick={() => { setForm({ ...oferta }); setModal('editOferta'); }} className="btn-secondary text-sm mt-4"><Pencil size={14} /> Editar resumen</button>
          <Modal isOpen={modal === 'editOferta'} onClose={() => setModal(null)} title="Editar Oferta">
            {['nombre', 'promesa', 'avatar', 'problema', 'deseo', 'duracion', 'formato', 'linkPago', 'link'].map(k => (
              <FormField key={k} label={k.charAt(0).toUpperCase() + k.slice(1)}>
                <input className="input-field" value={form[k] || ''} onChange={e => setForm({ ...form, [k]: e.target.value })} />
              </FormField>
            ))}
            <div className="grid grid-cols-2 gap-3">
              <FormField label="Precio"><input className="input-field" type="number" value={form.precio || ''} onChange={e => setForm({ ...form, precio: Number(e.target.value) })} /></FormField>
              <FormField label="Estado"><select className="select-field" value={form.estado || ''} onChange={e => setForm({ ...form, estado: e.target.value })}>{ESTADOS_OFERTA.map(e => <option key={e}>{e}</option>)}</select></FormField>
            </div>
            <div className="flex justify-end gap-2 mt-4"><button onClick={() => setModal(null)} className="btn-secondary">Cancelar</button><button onClick={() => { updateItem('ofertas', form.id, form); setModal(null); }} className="btn-primary">Guardar</button></div>
          </Modal>
        </div>
      )}

      {/* MÓDULOS */}
      {ofertaTab === 'modulos' && <SubSection collection={`${prefix}modulos`} data={data[`${prefix}modulos`] || []} title="Módulo" defaults={{ numero: '', estado: 'Pendiente' }}
        fields={[{ key: 'numero', label: 'Número' }, { key: 'titulo', label: 'Título' }, { key: 'objetivo', label: 'Objetivo' }, { key: 'descripcion', label: 'Descripción', type: 'textarea' }, { key: 'lecciones', label: 'Lecciones incluidas', type: 'textarea' }, { key: 'estado', label: 'Estado', type: 'select', options: ['Pendiente', 'En proceso', 'Listo'] }]}
        cardRender={i => <div className="flex justify-between"><div><span className="text-xs font-bold text-brand mr-2">#{i.numero}</span><span className="font-medium text-sm">{i.titulo}</span><p className="text-xs text-text-muted mt-1">{i.objetivo}</p></div><StatusBadge status={i.estado} /></div>}
      />}

      {/* RUTAS */}
      {ofertaTab === 'rutas' && <SubSection collection={`${prefix}rutas`} data={data[`${prefix}rutas`] || []} title="Ruta" defaults={{}}
        fields={[{ key: 'nombre', label: 'Nombre' }, { key: 'problema', label: 'Problema que trabaja' }, { key: 'paraQuien', label: 'Para quién es' }, { key: 'contenido', label: 'Contenido incluido', type: 'textarea' }, { key: 'resultadoEsperado', label: 'Resultado esperado', type: 'textarea' }]}
        cardRender={i => <div><h4 className="font-medium text-sm">{i.nombre}</h4><p className="text-xs text-text-muted">{i.problema} · {i.paraQuien}</p></div>}
      />}

      {/* ENTREGABLES */}
      {ofertaTab === 'entregables' && <SubSection collection={`${prefix}entregables`} data={data[`${prefix}entregables`] || []} title="Entregable" defaults={{ tipo: 'Guía', estado: 'Pendiente' }}
        fields={[{ key: 'nombre', label: 'Nombre' }, { key: 'tipo', label: 'Tipo', type: 'select', options: TIPOS_ENTREGABLE }, { key: 'descripcion', label: 'Descripción', type: 'textarea' }, { key: 'link', label: 'Link del archivo' }, { key: 'estado', label: 'Estado', type: 'select', options: ['Pendiente', 'En proceso', 'Listo'] }]}
        cardRender={i => <div className="flex justify-between"><div><h4 className="font-medium text-sm">{i.nombre}</h4><span className="badge bg-info-light text-info">{i.tipo}</span></div><StatusBadge status={i.estado} /></div>}
      />}

      {/* BONOS */}
      {ofertaTab === 'bonos' && <SubSection collection={`${prefix}bonos`} data={data[`${prefix}bonos`] || []} title="Bono" defaults={{ estado: 'Pendiente' }}
        fields={[{ key: 'nombre', label: 'Nombre' }, { key: 'valorPercibido', label: 'Valor percibido' }, { key: 'descripcion', label: 'Descripción', type: 'textarea' }, { key: 'link', label: 'Link o recurso' }, { key: 'estado', label: 'Estado', type: 'select', options: ['Pendiente', 'Listo'] }]}
        cardRender={i => <div className="flex justify-between"><div><h4 className="font-medium text-sm">{i.nombre}</h4><p className="text-xs text-text-muted">{i.valorPercibido}</p></div><StatusBadge status={i.estado} /></div>}
      />}

      {/* ENCUENTROS */}
      {ofertaTab === 'vivos' && <SubSection collection={`${prefix}vivos`} data={data[`${prefix}vivos`] || []} title="Encuentro" defaults={{ estado: 'Programado' }}
        fields={[{ key: 'fecha', label: 'Fecha', type: 'date' }, { key: 'titulo', label: 'Título' }, { key: 'objetivo', label: 'Objetivo' }, { key: 'linkZoom', label: 'Link Zoom' }, { key: 'replay', label: 'Replay' }, { key: 'estado', label: 'Estado', type: 'select', options: ['Programado', 'Realizado', 'Cancelado'] }]}
        cardRender={i => <div className="flex justify-between"><div><h4 className="font-medium text-sm">{i.titulo}</h4><p className="text-xs text-text-muted">{i.fecha} · {i.objetivo}</p></div><StatusBadge status={i.estado} /></div>}
      />}

      {/* COMUNIDAD */}
      {ofertaTab === 'comunidad' && <SubSection collection={`${prefix}comunidad`} data={data[`${prefix}comunidad`] || []} title="Comunidad" defaults={{}}
        fields={[{ key: 'link', label: 'Link de comunidad' }, { key: 'tipo', label: 'Tipo de acompañamiento' }, { key: 'reglas', label: 'Reglas del espacio', type: 'textarea' }, { key: 'queIncluye', label: 'Qué incluye', type: 'textarea' }, { key: 'queNoIncluye', label: 'Qué no incluye', type: 'textarea' }, { key: 'responsable', label: 'Responsable' }]}
        cardRender={i => <div><h4 className="font-medium text-sm">{i.tipo || 'Comunidad'}</h4><p className="text-xs text-text-muted">{i.responsable}</p></div>}
      />}

      {/* SESIONES 1:1 */}
      {ofertaTab === 'sesiones' && <SubSection collection={`${prefix}sesiones`} data={data[`${prefix}sesiones`] || []} title="Sesión" defaults={{ estado: 'Disponible' }}
        fields={[{ key: 'tipo', label: 'Tipo de sesión' }, { key: 'duracion', label: 'Duración' }, { key: 'cupos', label: 'Cupos disponibles', type: 'number' }, { key: 'linkAgenda', label: 'Link de agenda' }, { key: 'estado', label: 'Estado', type: 'select', options: ['Disponible', 'Lleno', 'Pausado'] }]}
        cardRender={i => <div className="flex justify-between"><div><h4 className="font-medium text-sm">{i.tipo}</h4><p className="text-xs text-text-muted">{i.duracion} · {i.cupos} cupos</p></div><StatusBadge status={i.estado} /></div>}
      />}

      {/* SOPS */}
      {ofertaTab === 'sops' && <SubSection collection={`${prefix}sops`} data={data[`${prefix}sops`] || []} title="SOP" defaults={{}}
        fields={[{ key: 'nombre', label: 'Nombre' }, { key: 'area', label: 'Área' }, { key: 'pasos', label: 'Paso a paso', type: 'textarea' }, { key: 'responsable', label: 'Responsable' }, { key: 'link', label: 'Link' }]}
        cardRender={i => <div><h4 className="font-medium text-sm">{i.nombre}</h4><p className="text-xs text-text-muted">{i.area} · {i.responsable}</p></div>}
      />}

      {/* FEEDBACK */}
      {ofertaTab === 'feedback' && <SubSection collection={`${prefix}feedback`} data={data[`${prefix}feedback`] || []} title="Feedback" defaults={{ tipo: 'Mejora', estado: 'Pendiente', fecha: new Date().toISOString().split('T')[0] }}
        fields={[{ key: 'fecha', label: 'Fecha', type: 'date' }, { key: 'fuente', label: 'Fuente del feedback' }, { key: 'comentario', label: 'Comentario', type: 'textarea' }, { key: 'tipo', label: 'Tipo', type: 'select', options: TIPOS_FEEDBACK }, { key: 'accion', label: 'Acción a tomar' }, { key: 'estado', label: 'Estado', type: 'select', options: ['Pendiente', 'En proceso', 'Resuelto', 'Descartado'] }]}
        cardRender={i => <div className="flex justify-between"><div><h4 className="font-medium text-sm">{i.comentario?.substring(0, 60)}</h4><p className="text-xs text-text-muted">{i.fecha} · {i.fuente}</p></div><div className="flex gap-1"><span className="badge bg-info-light text-info">{i.tipo}</span><StatusBadge status={i.estado} /></div></div>}
      />}
    </div>
  );
}

