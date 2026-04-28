import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TabBar, Modal, FormField, StatusBadge, SearchBar, ConfirmDialog } from '../components/UI';
import { Plus } from 'lucide-react';
import { LAB_FORMATOS, LAB_AVATARES, LAB_OBJETIVOS, LAB_FASES, LAB_ESTADOS, LAB_RESULTADOS, LAB_DECISIONES, LAB_PLATAFORMAS, RESULTADO_COLORS } from '../data/labData';

function ResultBadge({ result }) {
  const c = RESULTADO_COLORS[result] || 'bg-gray-100 text-gray-600';
  return <span className={`badge ${c}`}>{result}</span>;
}

function DynForm({ fields, form, setForm }) {
  return fields.map(f => (
    <FormField key={f.key} label={f.label}>
      {f.type === 'select' ? (
        <select className="select-field" value={form[f.key] || ''} onChange={e => setForm({ ...form, [f.key]: e.target.value })}>
          <option value="">Seleccionar</option>{f.options.map(o => <option key={o}>{o}</option>)}
        </select>
      ) : f.type === 'textarea' ? (
        <textarea className="textarea-field" value={form[f.key] || ''} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
      ) : f.type === 'number' ? (
        <input className="input-field" type="number" value={form[f.key] || ''} onChange={e => setForm({ ...form, [f.key]: Number(e.target.value) })} />
      ) : (
        <input className="input-field" type={f.type || 'text'} value={form[f.key] || ''} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
      )}
    </FormField>
  ));
}

function CrudSection({ collection, items, cardRender, fields, defaults, title }) {
  const { addItem, updateItem, deleteItem } = useApp();
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [search, setSearch] = useState('');
  const [confirm, setConfirm] = useState(null);

  const filtered = items.filter(i => {
    if (!search) return true;
    return JSON.stringify(i).toLowerCase().includes(search.toLowerCase());
  });

  const handleSave = () => {
    if (modal === 'new') addItem(collection, form);
    else updateItem(collection, form.id, form);
    setModal(null);
  };

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <SearchBar value={search} onChange={setSearch} />
        <button onClick={() => { setForm(defaults); setModal('new'); }} className="btn-primary"><Plus size={16} /> Agregar</button>
      </div>
      <div className="space-y-3">
        {filtered.map(item => (
          <div key={item.id} className="bg-white rounded-xl border border-border-light p-4 cursor-pointer hover:shadow-md transition" onClick={() => { setForm({ ...item }); setModal('edit'); }}>
            {cardRender(item)}
          </div>
        ))}
        {filtered.length === 0 && <p className="text-center text-text-muted py-8">No hay registros</p>}
      </div>
      <Modal isOpen={!!modal} onClose={() => setModal(null)} title={modal === 'new' ? `Agregar ${title}` : `Editar ${title}`} wide>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
          <DynForm fields={fields} form={form} setForm={setForm} />
        </div>
        <div className="flex justify-between mt-4">
          {modal === 'edit' && <button onClick={() => { setConfirm(form.id); setModal(null); }} className="text-sm text-danger hover:underline">Eliminar</button>}
          <div className="flex gap-2 ml-auto"><button onClick={() => setModal(null)} className="btn-secondary">Cancelar</button><button onClick={handleSave} className="btn-primary">Guardar</button></div>
        </div>
      </Modal>
      <ConfirmDialog isOpen={!!confirm} message="¿Eliminar?" onConfirm={() => { deleteItem(collection, confirm); setConfirm(null); }} onCancel={() => setConfirm(null)} />
    </>
  );
}

const IDEAS_FIELDS = [
  { key: 'idea', label: 'Idea', type: 'textarea' },
  { key: 'gancho', label: 'Gancho' },
  { key: 'formato', label: 'Formato', type: 'select', options: LAB_FORMATOS },
  { key: 'plataforma', label: 'Plataforma', type: 'select', options: LAB_PLATAFORMAS },
  { key: 'avatar', label: 'Avatar', type: 'select', options: LAB_AVATARES },
  { key: 'objetivo', label: 'Objetivo', type: 'select', options: LAB_OBJETIVOS },
  { key: 'fase', label: 'Fase del embudo', type: 'select', options: LAB_FASES },
  { key: 'prioridad', label: 'Prioridad', type: 'select', options: ['Baja', 'Media', 'Alta'] },
  { key: 'estado', label: 'Estado', type: 'select', options: LAB_ESTADOS },
  { key: 'responsable', label: 'Responsable', type: 'select', options: ['Amaru', 'Patricio'] },
  { key: 'fechaTentativa', label: 'Fecha tentativa', type: 'date' },
];

const PUB_FIELDS = [
  { key: 'fecha', label: 'Fecha', type: 'date' },
  { key: 'titulo', label: 'Título del contenido' },
  { key: 'formato', label: 'Formato', type: 'select', options: LAB_FORMATOS },
  { key: 'plataforma', label: 'Plataforma', type: 'select', options: LAB_PLATAFORMAS },
  { key: 'link', label: 'Link' },
  { key: 'avatar', label: 'Avatar', type: 'select', options: LAB_AVATARES },
  { key: 'objetivo', label: 'Objetivo', type: 'select', options: LAB_OBJETIVOS },
  { key: 'estructura', label: 'Estructura usada' },
  { key: 'ctaUsado', label: 'CTA usado' },
  { key: 'resultado', label: 'Resultado', type: 'select', options: LAB_RESULTADOS },
  { key: 'feedback', label: 'Feedback', type: 'textarea' },
  { key: 'decision', label: 'Decisión', type: 'select', options: LAB_DECISIONES },
];

const REELS_FIELDS = [
  { key: 'fecha', label: 'Fecha', type: 'date' }, { key: 'titulo', label: 'Título o gancho' },
  { key: 'link', label: 'Link' }, { key: 'objetivo', label: 'Objetivo' }, { key: 'tema', label: 'Tema' },
  { key: 'estructura', label: 'Estructura' }, { key: 'formato', label: 'Formato' },
  { key: 'visualizaciones', label: 'Visualizaciones', type: 'number' },
  { key: 'retencion', label: 'Retención %', type: 'number' },
  { key: 'seguidoresNuevos', label: 'Seguidores nuevos', type: 'number' },
  { key: 'respuestasCTA', label: 'Respuestas al CTA', type: 'number' },
  { key: 'guardados', label: 'Guardados', type: 'number' },
  { key: 'compartidos', label: 'Compartidos', type: 'number' },
  { key: 'leadsGenerados', label: 'Leads generados', type: 'number' },
  { key: 'ventasGeneradas', label: 'Ventas generadas', type: 'number' },
  { key: 'feedback', label: 'Feedback', type: 'textarea' },
  { key: 'decision', label: 'Decisión', type: 'select', options: LAB_DECISIONES },
];

const YT_FIELDS = [
  { key: 'fecha', label: 'Fecha', type: 'date' }, { key: 'titulo', label: 'Título del video' },
  { key: 'link', label: 'Link' }, { key: 'objetivo', label: 'Objetivo' }, { key: 'tema', label: 'Tema' },
  { key: 'estructura', label: 'Estructura' },
  { key: 'ctr', label: 'CTR %', type: 'number' },
  { key: 'retencion', label: 'Retención promedio %', type: 'number' },
  { key: 'comentarios', label: 'Comentarios', type: 'number' },
  { key: 'leadsGenerados', label: 'Leads generados', type: 'number' },
  { key: 'ventasGeneradas', label: 'Ventas generadas', type: 'number' },
  { key: 'feedback', label: 'Feedback', type: 'textarea' },
  { key: 'decision', label: 'Decisión', type: 'select', options: LAB_DECISIONES },
];

const HIST_FIELDS = [
  { key: 'fecha', label: 'Fecha', type: 'date' }, { key: 'tema', label: 'Tema de la secuencia' },
  { key: 'objetivo', label: 'Objetivo' }, { key: 'cantidadHistorias', label: 'Cantidad de historias', type: 'number' },
  { key: 'ctaUsado', label: 'CTA usado' },
  { key: 'vistasHistoria1', label: 'Vistas historia 1', type: 'number' },
  { key: 'vistasUltima', label: 'Vistas última historia', type: 'number' },
  { key: 'dropOff', label: 'Drop-off %', type: 'number' },
  { key: 'respuestas', label: 'Respuestas', type: 'number' },
  { key: 'clics', label: 'Clics', type: 'number' },
  { key: 'leadsGenerados', label: 'Leads generados', type: 'number' },
  { key: 'ventasGeneradas', label: 'Ventas generadas', type: 'number' },
  { key: 'feedback', label: 'Feedback', type: 'textarea' },
  { key: 'decision', label: 'Decisión', type: 'select', options: LAB_DECISIONES },
];

const CARR_FIELDS = [
  { key: 'fecha', label: 'Fecha', type: 'date' }, { key: 'titulo', label: 'Título del carrusel' },
  { key: 'link', label: 'Link' }, { key: 'objetivo', label: 'Objetivo' }, { key: 'tema', label: 'Tema' },
  { key: 'avatar', label: 'Avatar', type: 'select', options: LAB_AVATARES },
  { key: 'estructura', label: 'Estructura' },
  { key: 'guardados', label: 'Guardados', type: 'number' },
  { key: 'compartidos', label: 'Compartidos', type: 'number' },
  { key: 'comentarios', label: 'Comentarios', type: 'number' },
  { key: 'clicsPerfil', label: 'Clics al perfil', type: 'number' },
  { key: 'respuestas', label: 'Respuestas', type: 'number' },
  { key: 'leadsGenerados', label: 'Leads generados', type: 'number' },
  { key: 'ventasGeneradas', label: 'Ventas generadas', type: 'number' },
  { key: 'feedback', label: 'Feedback', type: 'textarea' },
  { key: 'decision', label: 'Decisión', type: 'select', options: LAB_DECISIONES },
];

const WA_FIELDS = [
  { key: 'fecha', label: 'Fecha', type: 'date' }, { key: 'mensaje', label: 'Mensaje enviado', type: 'textarea' },
  { key: 'grupo', label: 'Grupo o lista' }, { key: 'objetivo', label: 'Objetivo' }, { key: 'tema', label: 'Tema' },
  { key: 'cta', label: 'CTA' },
  { key: 'cantidadPersonas', label: 'Cantidad personas en grupo', type: 'number' },
  { key: 'respuestas', label: 'Respuestas', type: 'number' },
  { key: 'interesados', label: 'Interesados', type: 'number' },
  { key: 'conversaciones', label: 'Conversaciones abiertas', type: 'number' },
  { key: 'ventasGeneradas', label: 'Ventas generadas', type: 'number' },
  { key: 'feedback', label: 'Feedback', type: 'textarea' },
  { key: 'decision', label: 'Decisión', type: 'select', options: LAB_DECISIONES },
];

const APREND_FIELDS = [
  { key: 'semana', label: 'Semana' },
  { key: 'mejorContenido', label: 'Mejor contenido de la semana' },
  { key: 'peorContenido', label: 'Peor contenido de la semana' },
  { key: 'queFunciono', label: 'Qué funcionó', type: 'textarea' },
  { key: 'queNoFunciono', label: 'Qué no funcionó', type: 'textarea' },
  { key: 'dolorRepetido', label: 'Dolor más repetido' },
  { key: 'deseoRepetido', label: 'Deseo más repetido' },
  { key: 'objecionDetectada', label: 'Objeción detectada' },
  { key: 'mejorFormato', label: 'Mejor formato' },
  { key: 'mejorGancho', label: 'Mejor gancho' },
  { key: 'mejorCTA', label: 'Mejor CTA' },
  { key: 'queRepetir', label: 'Qué vamos a repetir', type: 'textarea' },
  { key: 'queAjustar', label: 'Qué vamos a ajustar', type: 'textarea' },
  { key: 'queDescartar', label: 'Qué vamos a descartar', type: 'textarea' },
];

export default function Laboratorio() {
  const { data } = useApp();
  const [tab, setTab] = useState('ideas');
  const [metricaTab, setMetricaTab] = useState('reels');

  const tabs = [
    { key: 'ideas', label: 'Ideas para probar' },
    { key: 'publicados', label: 'Contenidos publicados' },
    { key: 'metricas', label: 'Métricas por formato' },
    { key: 'aprendizajes', label: 'Aprendizajes' },
  ];

  const metricaTabs = [
    { key: 'reels', label: 'Reels' },
    { key: 'historias', label: 'Historias' },
    { key: 'carruseles', label: 'Carruseles' },
    { key: 'youtube', label: 'YouTube' },
    { key: 'whatsapp', label: 'WhatsApp' },
  ];

  return (
    <div>
      {/* Header */}
      <div className="bg-white rounded-xl border border-border-light p-5 mb-6">
        <h2 className="text-lg font-bold text-brand mb-2">🧪 Laboratorio de Contenido</h2>
        <p className="text-sm text-text-secondary leading-relaxed">
          El Laboratorio de Contenido es el espacio donde transformamos ideas en piezas reales, las publicamos, medimos su rendimiento y aprendemos qué repetir, qué ajustar y qué descartar.
        </p>
        <p className="text-sm text-text-secondary leading-relaxed mt-2">
          Acá no creamos contenido para ver qué pasa. Cada pieza tiene una intención concreta: atraer personas correctas, conectar emocionalmente, generar autoridad, abrir conversaciones, romper objeciones o vender.
        </p>
        <p className="text-sm text-text-secondary leading-relaxed mt-2 font-medium">
          Lo que funciona se replica. Lo que no funciona se ajusta o se descarta. Así convertimos el contenido en un sistema que aprende.
        </p>
      </div>

      <TabBar tabs={tabs} active={tab} onChange={setTab} />

      {/* IDEAS */}
      {tab === 'ideas' && (
        <CrudSection collection="labIdeas" items={data.labIdeas || []} title="Idea"
          defaults={{ formato: 'Reel', plataforma: 'Instagram', prioridad: 'Media', estado: 'Idea', responsable: 'Amaru' }}
          fields={IDEAS_FIELDS}
          cardRender={(i) => (
            <div>
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-medium text-sm flex-1 pr-4">{i.idea}</h3>
                <div className="flex gap-1 flex-shrink-0"><StatusBadge status={i.estado} /><StatusBadge status={i.prioridad} /></div>
              </div>
              <p className="text-xs text-brand font-medium mb-1">Gancho: {i.gancho}</p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="badge bg-info-light text-info">{i.formato}</span>
                <span className="badge bg-gray-100 text-gray-600">{i.plataforma}</span>
                <span className="badge bg-purple-50 text-purple-700">{i.fase}</span>
                <span className="text-xs text-text-muted ml-auto">{i.responsable}</span>
              </div>
            </div>
          )}
        />
      )}

      {/* PUBLICADOS */}
      {tab === 'publicados' && (
        <CrudSection collection="labPublicados" items={data.labPublicados || []} title="Contenido publicado"
          defaults={{ fecha: new Date().toISOString().split('T')[0], formato: 'Reel', plataforma: 'Instagram', resultado: 'Promedio' }}
          fields={PUB_FIELDS}
          cardRender={(i) => (
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="font-medium text-sm">{i.titulo}</h3>
                <p className="text-xs text-text-muted mt-1">{i.fecha} · {i.formato} · {i.plataforma}</p>
                <p className="text-xs text-text-secondary mt-1">{i.objetivo} · CTA: {i.ctaUsado}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                {i.resultado && <ResultBadge result={i.resultado} />}
                {i.decision && <span className="text-xs text-text-muted">{i.decision}</span>}
              </div>
            </div>
          )}
        />
      )}

      {/* MÉTRICAS */}
      {tab === 'metricas' && (
        <>
          <div className="flex gap-2 mb-4 flex-wrap">
            {metricaTabs.map(mt => (
              <button key={mt.key} onClick={() => setMetricaTab(mt.key)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${metricaTab === mt.key ? 'bg-brand text-white' : 'bg-white border border-border text-text-secondary hover:bg-surface-alt'}`}>
                {mt.label}
              </button>
            ))}
          </div>

          {metricaTab === 'reels' && (
            <CrudSection collection="metricasReels" items={data.metricasReels || []} title="Métrica Reel"
              defaults={{ fecha: new Date().toISOString().split('T')[0] }} fields={REELS_FIELDS}
              cardRender={(i) => (
                <div>
                  <div className="flex justify-between mb-2"><h3 className="font-medium text-sm">{i.titulo}</h3><span className="text-xs text-text-muted">{i.fecha}</span></div>
                  <div className="grid grid-cols-4 md:grid-cols-7 gap-2 mt-2">
                    {[['👁', i.visualizaciones], ['📌', i.guardados], ['🔁', i.compartidos], ['💬', i.respuestasCTA], ['👤+', i.seguidoresNuevos], ['🎯', i.leadsGenerados], ['💰', i.ventasGeneradas]].map(([icon, val], idx) => (
                      <div key={idx} className="text-center bg-surface-alt rounded-lg p-2"><span className="text-sm">{icon}</span><p className="text-sm font-bold">{val || 0}</p></div>
                    ))}
                  </div>
                  {i.decision && <p className="text-xs mt-2"><span className="font-medium">Decisión:</span> {i.decision}</p>}
                </div>
              )}
            />
          )}

          {metricaTab === 'youtube' && (
            <CrudSection collection="metricasYoutube" items={data.metricasYoutube || []} title="Métrica YouTube"
              defaults={{ fecha: new Date().toISOString().split('T')[0] }} fields={YT_FIELDS}
              cardRender={(i) => (
                <div><div className="flex justify-between"><h3 className="font-medium text-sm">{i.titulo}</h3><span className="text-xs text-text-muted">{i.fecha}</span></div>
                <p className="text-xs text-text-muted mt-1">CTR: {i.ctr}% · Retención: {i.retencion}% · Leads: {i.leadsGenerados} · Ventas: {i.ventasGeneradas}</p></div>
              )}
            />
          )}

          {metricaTab === 'historias' && (
            <CrudSection collection="metricasHistorias" items={data.metricasHistorias || []} title="Métrica Historia"
              defaults={{ fecha: new Date().toISOString().split('T')[0] }} fields={HIST_FIELDS}
              cardRender={(i) => (
                <div><div className="flex justify-between"><h3 className="font-medium text-sm">{i.tema}</h3><span className="text-xs text-text-muted">{i.fecha}</span></div>
                <p className="text-xs text-text-muted mt-1">Historias: {i.cantidadHistorias} · Vistas: {i.vistasHistoria1}→{i.vistasUltima} · Respuestas: {i.respuestas}</p></div>
              )}
            />
          )}

          {metricaTab === 'carruseles' && (
            <CrudSection collection="metricasCarruseles" items={data.metricasCarruseles || []} title="Métrica Carrusel"
              defaults={{ fecha: new Date().toISOString().split('T')[0] }} fields={CARR_FIELDS}
              cardRender={(i) => (
                <div><div className="flex justify-between"><h3 className="font-medium text-sm">{i.titulo}</h3><span className="text-xs text-text-muted">{i.fecha}</span></div>
                <p className="text-xs text-text-muted mt-1">Guardados: {i.guardados} · Compartidos: {i.compartidos} · Leads: {i.leadsGenerados}</p></div>
              )}
            />
          )}

          {metricaTab === 'whatsapp' && (
            <CrudSection collection="metricasWhatsapp" items={data.metricasWhatsapp || []} title="Métrica WhatsApp"
              defaults={{ fecha: new Date().toISOString().split('T')[0] }} fields={WA_FIELDS}
              cardRender={(i) => (
                <div><div className="flex justify-between"><h3 className="font-medium text-sm">{i.grupo}</h3><span className="text-xs text-text-muted">{i.fecha}</span></div>
                <p className="text-xs text-text-muted mt-1">Respuestas: {i.respuestas} · Interesados: {i.interesados} · Ventas: {i.ventasGeneradas}</p></div>
              )}
            />
          )}
        </>
      )}

      {/* APRENDIZAJES */}
      {tab === 'aprendizajes' && (
        <CrudSection collection="aprendizajes" items={data.aprendizajes || []} title="Aprendizaje semanal"
          defaults={{ semana: `Semana ${new Date().toLocaleDateString('es-AR')}` }} fields={APREND_FIELDS}
          cardRender={(i) => (
            <div>
              <h3 className="font-semibold text-sm text-brand mb-2">{i.semana}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                <div className="bg-success-bg rounded-lg p-3"><p className="text-xs font-medium text-success">✅ Mejor contenido</p><p className="text-xs mt-1">{i.mejorContenido}</p></div>
                <div className="bg-danger-bg rounded-lg p-3"><p className="text-xs font-medium text-danger">❌ Peor contenido</p><p className="text-xs mt-1">{i.peorContenido}</p></div>
                <div className="bg-info-bg rounded-lg p-3"><p className="text-xs font-medium text-info">🔁 Repetir</p><p className="text-xs mt-1">{i.queRepetir}</p></div>
                <div className="bg-warning-bg rounded-lg p-3"><p className="text-xs font-medium text-warning">🔧 Ajustar</p><p className="text-xs mt-1">{i.queAjustar}</p></div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="badge bg-gray-100 text-gray-600">Dolor: {i.dolorRepetido}</span>
                <span className="badge bg-gray-100 text-gray-600">Deseo: {i.deseoRepetido}</span>
                <span className="badge bg-gray-100 text-gray-600">Mejor formato: {i.mejorFormato}</span>
              </div>
            </div>
          )}
        />
      )}
    </div>
  );
}
