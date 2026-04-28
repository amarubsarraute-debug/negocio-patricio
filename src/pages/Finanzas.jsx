import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TabBar, Modal, FormField, StatusBadge, MetricCard, ConfirmDialog } from '../components/UI';
import { Plus, DollarSign, TrendingDown, PieChart, Target } from 'lucide-react';

const ESTADOS_ING = ['Cobrado', 'Pendiente', 'Parcial', 'Reembolsado'];
const CATS_GASTO = ['Software', 'Diseño', 'Edición', 'Publicidad', 'Comisiones', 'Herramientas', 'Otros'];

export default function Finanzas() {
  const { data, addItem, updateItem, deleteItem } = useApp();
  const [tab, setTab] = useState('ingresos');
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [confirm, setConfirm] = useState({ open: false, col: '', id: '' });

  const tabs = [
    { key: 'ingresos', label: 'Ingresos' },
    { key: 'gastos', label: 'Gastos' },
    { key: 'reparto', label: 'Reparto' },
    { key: 'proyeccion', label: 'Proyección' },
  ];

  const handleSave = (col) => {
    if (modal === 'new') addItem(col, form);
    else updateItem(col, form.id, form);
    setModal(null);
  };
  const doDelete = () => { deleteItem(confirm.col, confirm.id); setConfirm({ open: false, col: '', id: '' }); };

  const totalIngresos = (data.ingresos || []).filter(i => i.estado === 'Cobrado').reduce((s, i) => s + (i.montoBruto || 0), 0);
  const totalGastos = (data.gastos || []).reduce((s, g) => s + (g.monto || 0), 0);
  const fmt = (n) => `$${(n || 0).toLocaleString('es-AR')}`;

  const renderList = (col, items, renderItem, newDefaults, fields) => (
    <>
      <div className="flex justify-end mb-4"><button onClick={() => { setForm(newDefaults); setModal('new'); }} className="btn-primary"><Plus size={16} /> Agregar</button></div>
      <div className="space-y-3">
        {items.map(item => (
          <div key={item.id} className="bg-white rounded-xl border border-border-light p-4 cursor-pointer hover:shadow-md transition" onClick={() => { setForm({ ...item }); setModal('edit'); }}>
            {renderItem(item)}
          </div>
        ))}
        {items.length === 0 && <p className="text-center text-text-muted py-8">No hay registros</p>}
      </div>
      <Modal isOpen={!!modal} onClose={() => setModal(null)} title={modal === 'new' ? 'Agregar' : 'Editar'}>
        {fields.map(f => (
          <FormField key={f.key} label={f.label}>
            {f.type === 'select' ? <select className="select-field" value={form[f.key] || ''} onChange={e => setForm({ ...form, [f.key]: e.target.value })}>{f.options.map(o => <option key={o}>{o}</option>)}</select>
            : f.type === 'textarea' ? <textarea className="textarea-field" value={form[f.key] || ''} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
            : f.type === 'number' ? <input className="input-field" type="number" value={form[f.key] || ''} onChange={e => setForm({ ...form, [f.key]: Number(e.target.value) })} />
            : f.type === 'checkbox' ? <input type="checkbox" checked={form[f.key] || false} onChange={e => setForm({ ...form, [f.key]: e.target.checked })} />
            : <input className="input-field" type={f.type || 'text'} value={form[f.key] || ''} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />}
          </FormField>
        ))}
        <div className="flex justify-between mt-4">
          {modal === 'edit' && <button onClick={() => { setConfirm({ open: true, col, id: form.id }); setModal(null); }} className="text-sm text-danger hover:underline">Eliminar</button>}
          <div className="flex gap-2 ml-auto"><button onClick={() => setModal(null)} className="btn-secondary">Cancelar</button><button onClick={() => handleSave(col)} className="btn-primary">Guardar</button></div>
        </div>
      </Modal>
      <ConfirmDialog isOpen={confirm.open} message="¿Eliminar?" onConfirm={doDelete} onCancel={() => setConfirm({ open: false, col: '', id: '' })} />
    </>
  );

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Finanzas</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <MetricCard label="Ingresos cobrados" value={fmt(totalIngresos)} color="success" icon={DollarSign} />
        <MetricCard label="Total gastos" value={fmt(totalGastos)} color="danger" icon={TrendingDown} />
        <MetricCard label="Resultado neto" value={fmt(totalIngresos - totalGastos)} color={totalIngresos - totalGastos >= 0 ? 'success' : 'danger'} icon={PieChart} />
        <MetricCard label="Repartos" value={(data.repartos || []).length} color="info" icon={Target} />
      </div>
      <TabBar tabs={tabs} active={tab} onChange={setTab} />

      {tab === 'ingresos' && renderList('ingresos', data.ingresos || [],
        (i) => (<div className="flex justify-between"><div><h3 className="font-semibold text-sm">{i.cliente}</h3><p className="text-xs text-text-muted">{i.producto} · {i.fecha} · {i.metodoPago}</p></div><div className="text-right"><p className="font-bold text-success">{fmt(i.montoBruto)}</p><StatusBadge status={i.estado} /></div></div>),
        { estado: 'Pendiente', fecha: new Date().toISOString().split('T')[0], metodoPago: 'Transferencia' },
        [{ key: 'fecha', label: 'Fecha', type: 'date' }, { key: 'cliente', label: 'Cliente' }, { key: 'producto', label: 'Producto' }, { key: 'montoBruto', label: 'Monto bruto', type: 'number' }, { key: 'metodoPago', label: 'Método de pago' }, { key: 'comisiones', label: 'Comisiones', type: 'number' }, { key: 'montoNeto', label: 'Monto neto', type: 'number' }, { key: 'estado', label: 'Estado', type: 'select', options: ESTADOS_ING }, { key: 'notas', label: 'Notas', type: 'textarea' }]
      )}

      {tab === 'gastos' && renderList('gastos', data.gastos || [],
        (g) => (<div className="flex justify-between"><div><h3 className="font-semibold text-sm">{g.descripcion}</h3><p className="text-xs text-text-muted">{g.categoria} · {g.fecha}{g.recurrente ? ' · Recurrente' : ''}</p></div><p className="font-bold text-danger">{fmt(g.monto)}</p></div>),
        { categoria: 'Software', fecha: new Date().toISOString().split('T')[0] },
        [{ key: 'fecha', label: 'Fecha', type: 'date' }, { key: 'categoria', label: 'Categoría', type: 'select', options: CATS_GASTO }, { key: 'descripcion', label: 'Descripción' }, { key: 'monto', label: 'Monto', type: 'number' }, { key: 'responsable', label: 'Responsable' }, { key: 'recurrente', label: 'Recurrente', type: 'checkbox' }, { key: 'notas', label: 'Notas', type: 'textarea' }]
      )}

      {tab === 'reparto' && renderList('repartos', data.repartos || [],
        (r) => (<div className="flex justify-between"><div><h3 className="font-semibold text-sm">{r.venta}</h3><p className="text-xs text-text-muted">Amaru: {fmt(r.montoAmaru)} ({r.porcAmaru}%) · Patricio: {fmt(r.montoPatricio)} ({r.porcPatricio}%)</p></div><div className="text-right"><p className="font-bold">{fmt(r.montoNeto)}</p><StatusBadge status={r.estado} /></div></div>),
        { porcAmaru: 50, porcPatricio: 50, estado: 'Pendiente' },
        [{ key: 'venta', label: 'Venta relacionada' }, { key: 'montoNeto', label: 'Monto neto', type: 'number' }, { key: 'porcAmaru', label: '% Amaru', type: 'number' }, { key: 'porcPatricio', label: '% Patricio', type: 'number' }, { key: 'montoAmaru', label: 'Monto Amaru', type: 'number' }, { key: 'montoPatricio', label: 'Monto Patricio', type: 'number' }, { key: 'estado', label: 'Estado', type: 'select', options: ['Pendiente', 'Pagado'] }, { key: 'fechaPago', label: 'Fecha pago', type: 'date' }, { key: 'notas', label: 'Notas', type: 'textarea' }]
      )}

      {tab === 'proyeccion' && renderList('proyecciones', data.proyecciones || [],
        (p) => (<div className="flex justify-between"><div><h3 className="font-semibold text-sm">{p.mes}</h3><p className="text-xs text-text-muted">Objetivo: {fmt(p.objetivoFacturacion)} · Real: {fmt(p.facturacionReal)}</p><p className="text-xs text-text-secondary">{p.ventasNecesarias} ventas × {fmt(p.ticketPromedio)} · Conv. {p.conversionEsperada}%</p></div><p className={`font-bold ${(p.diferencia || 0) >= 0 ? 'text-success' : 'text-danger'}`}>{fmt(p.diferencia)}</p></div>),
        { mes: '', conversionEsperada: 20 },
        [{ key: 'mes', label: 'Mes' }, { key: 'objetivoFacturacion', label: 'Objetivo facturación', type: 'number' }, { key: 'ticketPromedio', label: 'Ticket promedio', type: 'number' }, { key: 'ventasNecesarias', label: 'Ventas necesarias', type: 'number' }, { key: 'leadsNecesarios', label: 'Leads necesarios', type: 'number' }, { key: 'conversionEsperada', label: 'Conversión esperada %', type: 'number' }, { key: 'facturacionReal', label: 'Facturación real', type: 'number' }, { key: 'diferencia', label: 'Diferencia', type: 'number' }, { key: 'notas', label: 'Notas', type: 'textarea' }]
      )}
    </div>
  );
}
