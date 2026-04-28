import { generateId } from '../utils/storage';

export const LAB_FORMATOS = ['Reel', 'Historia', 'Carrusel', 'YouTube', 'WhatsApp', 'Email', 'Página de venta'];
export const LAB_AVATARES = [
  'Mauro: hombre joven con ansiedad sexual',
  'Carlos: hombre en pareja con frustración',
  'Lucía: mujer con deseo bloqueado',
  'Parejas: recuperar deseo y conexión',
];
export const LAB_OBJETIVOS = ['Atraer seguidores correctos', 'Generar respuestas al CTA', 'Crear autoridad', 'Conectar emocionalmente', 'Romper objeciones', 'Activar deseo', 'Llevar a WhatsApp', 'Vender'];
export const LAB_FASES = ['Atracción', 'Conexión', 'Autoridad', 'Deseo', 'Objeción', 'Venta', 'Cierre', 'Reactivación'];
export const LAB_ESTADOS = ['Idea', 'En desarrollo', 'Listo para grabar', 'Grabado', 'Editado', 'Publicado', 'Medido', 'Aprendizaje cargado'];
export const LAB_RESULTADOS = ['GOAT', 'Muy bueno', 'Promedio', 'No suma ni resta', 'Descartar'];
export const LAB_DECISIONES = ['Replicar', 'Ajustar gancho', 'Ajustar CTA', 'Cambiar formato', 'Convertir en carrusel', 'Convertir en reel', 'Convertir en historia', 'Descartar'];
export const LAB_PLATAFORMAS = ['Instagram', 'YouTube', 'WhatsApp', 'Email', 'Landing'];

export const RESULTADO_COLORS = {
  'GOAT': 'bg-green-100 text-green-800',
  'Muy bueno': 'bg-blue-100 text-blue-800',
  'Promedio': 'bg-yellow-100 text-yellow-800',
  'No suma ni resta': 'bg-gray-100 text-gray-600',
  'Descartar': 'bg-red-100 text-red-800',
};

export function createLabData() {
  return {
    labIdeas: [
      { id: generateId(), idea: 'A veces no perdiste el deseo. Solo estás cansado de sentir que tenés que rendir.', gancho: 'El deseo no se pierde, se bloquea', formato: 'Reel', plataforma: 'Instagram', avatar: 'Mauro: hombre joven con ansiedad sexual', objetivo: 'Conectar emocionalmente', fase: 'Atracción', prioridad: 'Alta', estado: 'Idea', responsable: 'Amaru', fechaTentativa: '2026-05-05' },
      { id: generateId(), idea: 'El sexo deja de disfrutarse cuando se convierte en examen', gancho: '¿Sentís que el sexo es un examen?', formato: 'Carrusel', plataforma: 'Instagram', avatar: 'Carlos: hombre en pareja con frustración', objetivo: 'Romper objeciones', fase: 'Objeción', prioridad: 'Alta', estado: 'En desarrollo', responsable: 'Amaru', fechaTentativa: '2026-05-07' },
      { id: generateId(), idea: 'Tu cuerpo no responde cuando siente exigencia', gancho: 'No es que no funcione. Es que está defendiéndose.', formato: 'Historia', plataforma: 'Instagram', avatar: 'Mauro: hombre joven con ansiedad sexual', objetivo: 'Crear autoridad', fase: 'Autoridad', prioridad: 'Media', estado: 'Idea', responsable: 'Patricio', fechaTentativa: '' },
    ],
    labPublicados: [
      { id: generateId(), fecha: '2026-04-20', titulo: 'El deseo no se pierde, se apaga', formato: 'Reel', plataforma: 'Instagram', link: '', avatar: 'Mauro: hombre joven con ansiedad sexual', objetivo: 'Atraer seguidores correctos', estructura: 'Hook + desarrollo + CTA', ctaUsado: 'Escribime si te pasa', resultado: 'Muy bueno', feedback: 'Muchas respuestas en DM', decision: 'Replicar' },
    ],
    metricasYoutube: [],
    metricasReels: [
      { id: generateId(), fecha: '2026-04-20', titulo: 'El deseo no se pierde, se apaga', link: '', objetivo: 'Atraer', tema: 'Deseo bloqueado', estructura: 'Hook + desarrollo + CTA', formato: 'Talking head', visualizaciones: 1200, retencion: 45, seguidoresNuevos: 15, respuestasCTA: 8, guardados: 22, compartidos: 5, leadsGenerados: 3, ventasGeneradas: 0, feedback: 'Buen hook', decision: 'Replicar' },
    ],
    metricasHistorias: [],
    metricasCarruseles: [],
    metricasWhatsapp: [],
    aprendizajes: [
      { id: generateId(), semana: 'Semana 21 Abril 2026', mejorContenido: 'Reel: El deseo no se pierde', peorContenido: '-', queFunciono: 'Hook emocional directo', queNoFunciono: 'CTA genérico', dolorRepetido: 'Miedo a fallar', deseoRepetido: 'Sentirse seguro', objecionDetectada: 'No sé si es para mí', mejorFormato: 'Reel', mejorGancho: 'El deseo no se pierde, se apaga', mejorCTA: 'Escribime si te pasa', queRepetir: 'Hooks emocionales directos', queAjustar: 'CTA más específico', queDescartar: 'Videos genéricos sin emoción' },
    ],
  };
}
