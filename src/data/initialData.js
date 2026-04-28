import { generateId } from '../utils/storage';
import { createLabData } from './labData';

export function createInitialData() {
  const now = new Date().toISOString().split('T')[0];
  const lab = createLabData();
  return {
    role: 'amaru',
    ...lab,
    objetivos: [
      { id: generateId(), nombre: 'Validar oferta activa', tipo: 'Ventas', meta: 'Cerrar 5 ventas en 30 días', metrica: 'Ventas cerradas', fechaLimite: '2026-05-30', responsable: 'Amaru', estado: 'En proceso', notas: '' },
      { id: generateId(), nombre: 'Ordenar sistema de contenido', tipo: 'Marketing', meta: 'Pipeline de contenido activo', metrica: 'Piezas publicadas/semana', fechaLimite: '2026-05-15', responsable: 'Amaru', estado: 'En proceso', notas: '' },
      { id: generateId(), nombre: 'Aumentar conversaciones por Instagram', tipo: 'Marketing', meta: '20 DMs por semana', metrica: 'DMs recibidos', fechaLimite: '2026-06-01', responsable: 'Amaru', estado: 'Pendiente', notas: '' },
      { id: generateId(), nombre: 'Cerrar ventas desde WhatsApp', tipo: 'Ventas', meta: '3 ventas/mes desde WhatsApp', metrica: 'Ventas por WhatsApp', fechaLimite: '2026-06-01', responsable: 'Amaru', estado: 'Pendiente', notas: '' },
      { id: generateId(), nombre: 'Organizar finanzas', tipo: 'Finanzas', meta: 'Sistema de registro activo', metrica: 'Registros al día', fechaLimite: '2026-05-10', responsable: 'Amaru', estado: 'Pendiente', notas: '' },
      { id: generateId(), nombre: 'Crear biblioteca de mensajes', tipo: 'Operación', meta: 'Biblioteca con 20+ recursos', metrica: 'Recursos cargados', fechaLimite: '2026-05-20', responsable: 'Amaru', estado: 'Pendiente', notas: '' },
    ],
    proyectos: [
      { id: generateId(), nombre: 'Sistema de contenido orgánico', area: 'Marketing', objetivo: 'Publicar contenido consistente', prioridad: 'Alta', responsable: 'Amaru', fechaInicio: now, fechaLimite: '2026-05-30', estado: 'En proceso', resultadoEsperado: 'Pipeline activo', resultadoReal: '', notas: '' },
      { id: generateId(), nombre: 'Venta de oferta activa', area: 'Ventas', objetivo: 'Validar oferta principal', prioridad: 'Alta', responsable: 'Amaru', fechaInicio: now, fechaLimite: '2026-05-30', estado: 'En planificación', resultadoEsperado: '5 ventas', resultadoReal: '', notas: '' },
      { id: generateId(), nombre: 'Reactivación de leads', area: 'Ventas', objetivo: 'Recuperar leads fríos', prioridad: 'Media', responsable: 'Amaru', fechaInicio: now, fechaLimite: '2026-06-15', estado: 'Idea', resultadoEsperado: '10 conversaciones', resultadoReal: '', notas: '' },
      { id: generateId(), nombre: 'Seguimiento de compradores', area: 'Operación', objetivo: 'Retener y pedir feedback', prioridad: 'Media', responsable: 'Amaru', fechaInicio: now, fechaLimite: '2026-06-01', estado: 'Idea', resultadoEsperado: 'Sistema de seguimiento', resultadoReal: '', notas: '' },
      { id: generateId(), nombre: 'Creación de página de venta', area: 'Marketing', objetivo: 'Landing para oferta activa', prioridad: 'Alta', responsable: 'Amaru', fechaInicio: now, fechaLimite: '2026-05-20', estado: 'En planificación', resultadoEsperado: 'Landing publicada', resultadoReal: '', notas: '' },
      { id: generateId(), nombre: 'Organización financiera', area: 'Finanzas', objetivo: 'Controlar ingresos y gastos', prioridad: 'Media', responsable: 'Amaru', fechaInicio: now, fechaLimite: '2026-05-15', estado: 'Idea', resultadoEsperado: 'Dashboard financiero', resultadoReal: '', notas: '' },
    ],
    ideas: [
      { id: generateId(), idea: 'No es falta de deseo, es exceso de presión', dolor: 'Presión por rendir', avatar: 'Hombre 30-45 en pareja', formato: 'Reel', prioridad: 'Alta', estado: 'Nueva', deseo: 'Volver a disfrutar', categoria: 'Dolor', etapaEmbudo: 'Atracción', fuente: 'Consulta', notas: '' },
      { id: generateId(), idea: 'El sexo deja de disfrutarse cuando se convierte en examen', dolor: 'Ansiedad de rendimiento', avatar: 'Hombre 25-40', formato: 'Carrusel', prioridad: 'Alta', estado: 'Nueva', deseo: 'Conexión sin presión', categoria: 'Reencuadre', etapaEmbudo: 'Atracción', fuente: 'Experiencia clínica', notas: '' },
      { id: generateId(), idea: 'Muchos hombres no fallan por falta de ganas, fallan porque están observándose', dolor: 'Auto-observación', avatar: 'Hombre 30-50', formato: 'Reel', prioridad: 'Media', estado: 'Nueva', deseo: 'Estar presente', categoria: 'Autoridad', etapaEmbudo: 'Atracción', fuente: 'Teoría', notas: '' },
      { id: generateId(), idea: 'No necesitás demostrar más, necesitás volver a sentirte seguro', dolor: 'Inseguridad sexual', avatar: 'Hombre 28-45', formato: 'Historia', prioridad: 'Media', estado: 'Nueva', deseo: 'Seguridad', categoria: 'Deseo', etapaEmbudo: 'Consideración', fuente: 'Consulta', notas: '' },
      { id: generateId(), idea: 'El cuerpo no responde igual cuando siente exigencia', dolor: 'Disfunción por estrés', avatar: 'Hombre 30-50', formato: 'Reel', prioridad: 'Alta', estado: 'Nueva', deseo: 'Respuesta natural', categoria: 'Dolor', etapaEmbudo: 'Atracción', fuente: 'Consulta', notas: '' },
    ],
    laboratorio: [
      { id: generateId(), ideaBase: 'No es falta de deseo, es presión', angulo: 'El cuerpo se apaga cuando siente exigencia', hook: 'A veces no perdiste el deseo. Solo estás cansado de sentir que tenés que rendir.', mensajeCentral: 'El deseo puede bloquearse cuando el sexo se vive como obligación', emocion: 'Alivio', formatoFinal: 'Carrusel', cta: 'Si esto te pasa, no lo vivas solo', nivelVenta: 'Venta suave', estado: 'En desarrollo', notas: '' },
    ],
    produccion: [
      { id: generateId(), nombre: 'Reel - Presión sexual', formato: 'Reel', campaña: 'Atracción orgánica', estado: 'Guion listo', briefPatricio: 'Hablar a cámara sobre la presión de rendir', guion: 'Hook + desarrollo + CTA', copyPublicacion: '', cta: 'Escribime si te pasa', responsable: 'Amaru', fechaLimite: '2026-05-05', observaciones: '' },
      { id: generateId(), nombre: 'Carrusel - Deseo bloqueado', formato: 'Carrusel', campaña: 'Atracción orgánica', estado: 'Esperando a Patricio', briefPatricio: 'Revisar textos del carrusel', guion: '', copyPublicacion: '', cta: 'Link en bio', responsable: 'Amaru', fechaLimite: '2026-05-07', observaciones: '' },
    ],
    calendario: [],
    tareas: [
      { id: generateId(), nombre: 'Crear guion reel presión sexual', area: 'Contenido', proyecto: 'Sistema de contenido orgánico', responsable: 'Amaru', prioridad: 'Alta', importancia: 'Alta', urgencia: 'Alta', estado: 'En proceso', fechaLimite: '2026-05-03', proximoPaso: 'Terminar guion', notas: '' },
      { id: generateId(), nombre: 'Diseñar carrusel deseo bloqueado', area: 'Contenido', proyecto: 'Sistema de contenido orgánico', responsable: 'Amaru', prioridad: 'Alta', importancia: 'Alta', urgencia: 'Media', estado: 'Pendiente', fechaLimite: '2026-05-05', proximoPaso: 'Armar slides', notas: '' },
      { id: generateId(), nombre: 'Configurar seguimiento de leads', area: 'Ventas', proyecto: 'Venta de oferta activa', responsable: 'Amaru', prioridad: 'Media', importancia: 'Alta', urgencia: 'Media', estado: 'Pendiente', fechaLimite: '2026-05-08', proximoPaso: 'Definir plantilla de mensajes', notas: '' },
    ],
    tareasPatricio: [
      { id: generateId(), tarea: 'Grabar reel sobre presión sexual', instruccion: 'Hablar a cámara 60 seg, tono empático', tipo: 'Grabar video', tiempoEstimado: '15 min', fechaLimite: '2026-05-05', estado: 'Pendiente', link: '', comentario: '' },
      { id: generateId(), tarea: 'Revisar copy carrusel', instruccion: 'Leer y aprobar textos del carrusel', tipo: 'Revisar copy', tiempoEstimado: '10 min', fechaLimite: '2026-05-04', estado: 'Pendiente', link: '', comentario: '' },
      { id: generateId(), tarea: 'Grabar historia sobre caso real', instruccion: 'Contar experiencia de paciente sin datos personales', tipo: 'Grabar historia', tiempoEstimado: '5 min', fechaLimite: '2026-05-06', estado: 'Pendiente', link: '', comentario: '' },
    ],
    leads: [
      { id: generateId(), nombre: 'Carlos M.', contacto: '+54 11 2345-6789', canal: 'Instagram', fechaEntrada: '2026-04-20', dolor: 'Ansiedad de rendimiento', deseo: 'Recuperar confianza', temperatura: 'Caliente', estado: 'Interesado', ofertaInteres: 'Programa principal', ultimoMensaje: 'Me interesa saber más', proximoPaso: 'Enviar oferta', fechaSeguimiento: '2026-04-28', responsable: 'Amaru', notas: '' },
      { id: generateId(), nombre: 'Diego R.', contacto: '+54 11 3456-7890', canal: 'WhatsApp', fechaEntrada: '2026-04-22', dolor: 'Eyaculación precoz', deseo: 'Durar más', temperatura: 'Muy caliente', estado: 'Oferta enviada', ofertaInteres: 'Programa principal', ultimoMensaje: 'Cuánto sale?', proximoPaso: 'Seguimiento de pago', fechaSeguimiento: '2026-04-29', responsable: 'Amaru', notas: '' },
      { id: generateId(), nombre: 'Martín L.', contacto: '+54 11 4567-8901', canal: 'Instagram', fechaEntrada: '2026-04-25', dolor: 'Disfunción eréctil', deseo: 'Solución sin pastillas', temperatura: 'Tibio', estado: 'Respondió', ofertaInteres: '', ultimoMensaje: 'Hola, vi tu reel', proximoPaso: 'Preguntar dolor principal', fechaSeguimiento: '2026-04-30', responsable: 'Amaru', notas: '' },
    ],
    seguimientos: [
      { id: generateId(), lead: 'Diego R.', motivo: 'Pendiente de pago', fecha: '2026-04-29', mensajeSugerido: 'Hola Diego, te quería preguntar si pudiste ver la propuesta', estado: 'Pendiente', resultado: '', notas: '' },
    ],
    objeciones: [
      { id: generateId(), objecion: 'No tengo plata', significado: 'No percibe el valor suficiente o tiene miedo de invertir', respuesta: 'Entiendo. ¿Cuánto te está costando no resolver esto? A veces la inversión más cara es seguir igual.', oferta: 'Programa principal', estado: 'Activa', notas: '' },
      { id: generateId(), objecion: 'No sé si es para mí', significado: 'No se identifica con el avatar o tiene vergüenza', respuesta: 'Es normal sentir eso. El 90% de mis pacientes pensó lo mismo antes de empezar.', oferta: 'Todas', estado: 'Activa', notas: '' },
      { id: generateId(), objecion: 'Me da vergüenza', significado: 'Barrera emocional fuerte', respuesta: 'Es completamente confidencial. Y justamente trabajamos eso: soltar la vergüenza es parte del proceso.', oferta: 'Todas', estado: 'Activa', notas: '' },
      { id: generateId(), objecion: 'Lo tengo que pensar', significado: 'Necesita más confianza o tiene otra objeción oculta', respuesta: 'Claro. ¿Hay algo específico que te genera duda? Así te puedo ayudar mejor.', oferta: 'Todas', estado: 'Activa', notas: '' },
      { id: generateId(), objecion: 'No tengo tiempo', significado: 'No lo prioriza o no entiende el formato', respuesta: 'Son sesiones de 45 min semanales, y el cambio empieza desde la primera.', oferta: 'Programa principal', estado: 'Activa', notas: '' },
    ],
    cierres: [
      { id: generateId(), cliente: 'Roberto S.', producto: 'Programa principal', fechaCompra: '2026-04-15', monto: 150000, metodoPago: 'Transferencia', estadoPago: 'Cobrado', responsable: 'Amaru', origen: 'Instagram', notas: '' },
    ],
    clientes: [
      { id: generateId(), nombre: 'Roberto S.', contacto: '+54 11 5678-9012', producto: 'Programa principal', fechaCompra: '2026-04-15', dolor: 'Ansiedad de rendimiento', estado: 'Activo', participacion: 'Alta', feedback: 'Muy conforme con la primera sesión', resultadoPercibido: 'Positivo', potencialNuevaOferta: 'Alto', proximoPaso: 'Pedir testimonio', notas: '' },
    ],
    ofertas: [
      { id: generateId(), nombre: 'Programa Respuesta Sexual', tipo: 'Oferta principal', estado: 'Activa', promesa: 'Recuperar confianza y control sexual en 8 semanas', avatar: 'Hombre 28-50 con dificultades sexuales', problema: 'Ansiedad, disfunción, eyaculación precoz', precio: 150000, entrega: 'Sesiones semanales + material', duracion: '8 semanas', bonos: 'Guía de ejercicios, acceso a grupo', cta: 'Escribime para más info', link: '', notas: '' },
      { id: generateId(), nombre: 'Sesión diagnóstico gratuita', tipo: 'Gratis', estado: 'Activa', promesa: 'Entender tu situación y ver si puedo ayudarte', avatar: 'Lead calificado', problema: 'Cualquier dificultad sexual', precio: 0, entrega: 'Videollamada 30 min', duracion: '30 min', bonos: '', cta: 'Agendá tu sesión gratis', link: '', notas: '' },
    ],
    estructura: [],
    bonos: [],
    feedbackProducto: [],
    embudo: [
      { id: 'e1', etapa: 'Contenido', objetivo: 'Atraer y generar identificación', activos: 'Reels, historias, carruseles', metrica: 'Respuestas, comentarios, DMs', estado: 'Activo', problemaActual: '', proximoAjuste: '', links: '' },
      { id: 'e2', etapa: 'Interacción', objetivo: 'Generar conversación y confianza', activos: 'Historias interactivas, encuestas', metrica: 'Respuestas a historias', estado: 'En desarrollo', problemaActual: '', proximoAjuste: '', links: '' },
      { id: 'e3', etapa: 'Lead', objetivo: 'Capturar datos del interesado', activos: 'DM, formulario, lead magnet', metrica: 'Leads nuevos/semana', estado: 'Activo', problemaActual: '', proximoAjuste: '', links: '' },
      { id: 'e4', etapa: 'Conversación', objetivo: 'Calificar y conectar', activos: 'WhatsApp, DM', metrica: 'Conversaciones activas', estado: 'Activo', problemaActual: '', proximoAjuste: '', links: '' },
      { id: 'e5', etapa: 'Oferta', objetivo: 'Presentar solución', activos: 'Mensaje de venta, landing', metrica: 'Ofertas enviadas', estado: 'En desarrollo', problemaActual: '', proximoAjuste: '', links: '' },
      { id: 'e6', etapa: 'Venta', objetivo: 'Cerrar', activos: 'Seguimiento, cierre', metrica: 'Tasa de cierre', estado: 'Activo', problemaActual: '', proximoAjuste: '', links: '' },
      { id: 'e7', etapa: 'Cliente', objetivo: 'Entregar y retener', activos: 'Sesiones, material, grupo', metrica: 'Satisfacción', estado: 'Activo', problemaActual: '', proximoAjuste: '', links: '' },
      { id: 'e8', etapa: 'Feedback', objetivo: 'Mejorar y obtener testimonios', activos: 'Encuesta, llamada', metrica: 'NPS, testimonios', estado: 'Pendiente', problemaActual: '', proximoAjuste: '', links: '' },
      { id: 'e9', etapa: 'Nueva oportunidad', objetivo: 'Upsell o referidos', activos: 'Nueva oferta, programa avanzado', metrica: 'Recompra', estado: 'Pendiente', problemaActual: '', proximoAjuste: '', links: '' },
    ],
    ecosistema: [
      { id: generateId(), canal: 'Instagram', rol: 'Atracción, autoridad y conversación', estado: 'Activo', frecuencia: 'Reels, historias y carruseles semanales', responsable: 'Amaru', activos: 'Cuenta de Patricio', metrica: 'Respuestas, DMs y alcance', proximoAjuste: '', notas: '' },
      { id: generateId(), canal: 'WhatsApp', rol: 'Conversión y seguimiento', estado: 'Activo', frecuencia: 'Diario según leads', responsable: 'Amaru', activos: 'WhatsApp Business', metrica: 'Conversaciones y cierres', proximoAjuste: '', notas: '' },
      { id: generateId(), canal: 'Email', rol: 'Nurturing y automatización', estado: 'Pendiente', frecuencia: 'Semanal', responsable: 'Amaru', activos: 'Por definir', metrica: 'Open rate, clicks', proximoAjuste: 'Configurar herramienta', notas: '' },
      { id: generateId(), canal: 'YouTube', rol: 'Autoridad y SEO', estado: 'Pendiente', frecuencia: 'Quincenal', responsable: 'Patricio', activos: 'Canal de YouTube', metrica: 'Vistas, suscriptores', proximoAjuste: '', notas: '' },
      { id: generateId(), canal: 'Web / Landing', rol: 'Conversión', estado: 'En desarrollo', frecuencia: 'Permanente', responsable: 'Amaru', activos: 'Landing page', metrica: 'Visitas, conversiones', proximoAjuste: 'Crear landing de oferta', notas: '' },
    ],
    ingresos: [
      { id: generateId(), fecha: '2026-04-15', cliente: 'Roberto S.', producto: 'Programa principal', montoBruto: 150000, metodoPago: 'Transferencia', comisiones: 0, montoNeto: 150000, estado: 'Cobrado', notas: '' },
    ],
    gastos: [
      { id: generateId(), fecha: '2026-04-01', categoria: 'Software', descripcion: 'Herramientas de diseño', monto: 5000, responsable: 'Amaru', recurrente: true, notas: '' },
      { id: generateId(), fecha: '2026-04-10', categoria: 'Edición', descripcion: 'Edición de 3 reels', monto: 15000, responsable: 'Amaru', recurrente: false, notas: '' },
    ],
    repartos: [
      { id: generateId(), venta: 'Roberto S. - Programa principal', montoNeto: 150000, porcAmaru: 50, porcPatricio: 50, montoAmaru: 75000, montoPatricio: 75000, estado: 'Pagado', fechaPago: '2026-04-20', notas: '' },
    ],
    proyecciones: [
      { id: generateId(), mes: 'Mayo 2026', objetivoFacturacion: 500000, ticketPromedio: 150000, ventasNecesarias: 4, leadsNecesarios: 20, conversionEsperada: 20, facturacionReal: 0, diferencia: -500000, notas: '' },
    ],
    materialCrudo: [
      { id: generateId(), titulo: 'Video sobre ansiedad de rendimiento', tipo: 'Reel en crudo', link: '', tema: 'Ansiedad sexual', formatoSugerido: 'Reel', objetivo: 'Conectar emocionalmente', observacionesPatricio: 'Hablé sobre cómo la presión afecta la respuesta sexual', fechaGrabacion: '2026-04-25', prioridad: 'Alta', estado: 'Pendiente de revisión', responsableSiguiente: 'Amaru', notasEdicion: '', vinculoProduccion: '' },
    ],
    biblioteca: [],
    sops: [
      { id: generateId(), nombre: 'Crear reel desde idea', area: 'Contenido', objetivo: 'Transformar idea en reel publicable', pasos: '1. Elegir idea del banco\n2. Definir ángulo y hook\n3. Escribir guion\n4. Crear brief para Patricio\n5. Asignar tarea a Patricio\n6. Editar material\n7. Programar publicación', responsable: 'Amaru', frecuencia: 'Semanal', estado: 'Activo', link: '', notas: '' },
      { id: generateId(), nombre: 'Responder leads', area: 'Ventas', objetivo: 'Calificar y avanzar leads', pasos: '1. Revisar DMs e inbox\n2. Responder con empatía\n3. Preguntar dolor principal\n4. Calificar temperatura\n5. Registrar en CRM\n6. Asignar seguimiento', responsable: 'Amaru', frecuencia: 'Diario', estado: 'Activo', link: '', notas: '' },
      { id: generateId(), nombre: 'Registrar venta', area: 'Ventas', objetivo: 'Documentar venta y activar postventa', pasos: '1. Crear cierre\n2. Crear cliente\n3. Registrar ingreso\n4. Calcular reparto\n5. Enviar bienvenida\n6. Agendar primera sesión', responsable: 'Amaru', frecuencia: 'Por evento', estado: 'Activo', link: '', notas: '' },
      { id: generateId(), nombre: 'Pedir grabación a Patricio', area: 'Contenido', objetivo: 'Obtener material de Patricio', pasos: '1. Preparar brief claro\n2. Incluir guion o puntos clave\n3. Crear tarea en sistema\n4. Avisar por WhatsApp\n5. Hacer seguimiento', responsable: 'Amaru', frecuencia: 'Semanal', estado: 'Activo', link: '', notas: '' },
    ],
    dashboardConfig: {
      ofertaActiva: 'Programa Respuesta Sexual',
      campañaActiva: 'Atracción orgánica Instagram',
      objetivoMes: 'Validar oferta y cerrar 5 ventas',
      prioridadSemana: 'Contenido + seguimiento de leads',
      proximoPaso: 'Terminar guiones y contactar leads calientes',
    },
  };
}
