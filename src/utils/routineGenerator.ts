import type { Task } from '../types';
import type { DailyObjective, WeeklyObjective, MonthlyObjective } from '../types';
import { getWeekId, getMonthId } from './helpers';

interface GeneratedTask {
  titulo: string;
  descripcion: string;
  tiempoEstimado: number;
  prioridad: 'alta' | 'media' | 'baja';
  categoria: 'ventas' | 'producto' | 'marca' | 'operaciones';
}

const tareasPorDia: Record<number, GeneratedTask[]> = {
  0: [
    { titulo: 'Planificar semana de prospección', descripcion: 'Definir 50 empresas a contactar esta semana', tiempoEstimado: 30, prioridad: 'alta', categoria: 'ventas' },
    { titulo: 'Crear lista de leads para la semana', descripcion: 'Buscar 50 empresas en LinkedIn por sector', tiempoEstimado: 45, prioridad: 'alta', categoria: 'ventas' },
    { titulo: 'Publicar post de valor en LinkedIn', descripcion: 'Escribir y programar contenido educativo sobre IA', tiempoEstimado: 40, prioridad: 'media', categoria: 'marca' },
  ],
  1: [
    { titulo: 'Contactar 10 empresas por LinkedIn', descripcion: 'Enviar solicitudes de conexión con mensaje personalizado', tiempoEstimado: 45, prioridad: 'alta', categoria: 'ventas' },
    { titulo: 'Crear demo de automatización para clínicas', descripcion: 'Grabar demo de automatización de agendamiento', tiempoEstimado: 90, prioridad: 'alta', categoria: 'producto' },
    { titulo: 'Mejorar mensaje de prospección', descripcion: 'Ajustar copy basado en respuestas recibidas', tiempoEstimado: 30, prioridad: 'media', categoria: 'ventas' },
  ],
  2: [
    { titulo: 'Dar seguimiento a leads de ayer', descripcion: 'Enviar mensajes de seguimiento a quienes aceptaron conexión', tiempoEstimado: 30, prioridad: 'alta', categoria: 'ventas' },
    { titulo: 'Contactar 10 nuevas empresas', descripcion: 'Nuevas solicitudes de LinkedIn con mensaje personalizado', tiempoEstimado: 45, prioridad: 'alta', categoria: 'ventas' },
    { titulo: 'Crear plantilla reusable en Make/n8n', descripcion: 'Automatización de lead scoring o email marketing', tiempoEstimado: 90, prioridad: 'media', categoria: 'producto' },
  ],
  3: [
    { titulo: 'Contactar 10 empresas por LinkedIn', descripcion: 'Solicitudes de conexión con enfoque en nuevos sectores', tiempoEstimado: 45, prioridad: 'alta', categoria: 'ventas' },
    { titulo: 'Publicar post educativo en LinkedIn', descripcion: 'Contenido sobre cómo la IA ahorra tiempo a negocios', tiempoEstimado: 40, prioridad: 'alta', categoria: 'marca' },
    { titulo: 'Preparar guion para llamada de ventas', descripcion: 'Estructurar call de discovery', tiempoEstimado: 45, prioridad: 'media', categoria: 'ventas' },
  ],
  4: [
    { titulo: 'Contactar 10 empresas por LinkedIn', descripcion: 'Última ronda de prospección de la semana', tiempoEstimado: 45, prioridad: 'alta', categoria: 'ventas' },
    { titulo: 'Analizar respuesta de campañas', descripcion: 'Revisar métricas de conexiones y mensajes', tiempoEstimado: 30, prioridad: 'media', categoria: 'ventas' },
    { titulo: 'Agendar reuniones para próxima semana', descripcion: 'Coordinar llamadas con prospectos interesados', tiempoEstimado: 30, prioridad: 'alta', categoria: 'ventas' },
  ],
  5: [
    { titulo: 'Revisión semanal de objetivos', descripcion: 'Completar revisión semanal del sistema', tiempoEstimado: 30, prioridad: 'alta', categoria: 'operaciones' },
    { titulo: 'Organizar documentación y procesos', descripcion: 'Actualizar documentos de servicios y procesos', tiempoEstimado: 60, prioridad: 'media', categoria: 'operaciones' },
    { titulo: 'Crear contenido para redes sociales', descripcion: 'Preparar publicaciones para la próxima semana', tiempoEstimado: 60, prioridad: 'media', categoria: 'marca' },
  ],
  6: [
    { titulo: 'Actualizar CRM con contactos de la semana', descripcion: 'Revisar y actualizar estados de todos los contactos', tiempoEstimado: 30, prioridad: 'alta', categoria: 'ventas' },
    { titulo: 'Mejorar automatizaciones existentes', descripcion: 'Refinar plantillas y flujos de trabajo creados', tiempoEstimado: 90, prioridad: 'media', categoria: 'producto' },
    { titulo: 'Investigar sectores para la próxima semana', descripcion: 'Buscar nuevas industrias para prospectar', tiempoEstimado: 45, prioridad: 'baja', categoria: 'ventas' },
  ],
};

const dailyObjectivesPorDia: Record<number, string[]> = {
  0: [
    'Planificar semana de prospeccion: definir 50 empresas objetivo',
    'Crear lista de leads segmentados por sector para la semana',
    'Publicar post de valor sobre automatizacion con IA en LinkedIn',
  ],
  1: [
    'Contactar 10 empresas por LinkedIn con mensaje personalizado',
    'Crear demo de automatizacion para sector clinicas/consultorios',
    'Optimizar mensaje de prospeccion basado en respuestas recibidas',
  ],
  2: [
    'Dar seguimiento a leads de los ultimos dias',
    'Contactar 10 nuevas empresas por LinkedIn',
    'Crear plantilla reusable en Make/n8n para lead scoring',
  ],
  3: [
    'Contactar 10 empresas de un nuevo sector por LinkedIn',
    'Publicar caso de estudio o post educativo sobre automatizacion',
    'Preparar guion para llamada de descubrimiento con prospectos',
  ],
  4: [
    'Ultima ronda de prospeccion semanal: contactar 10 empresas',
    'Analizar metricas de respuestas y conexiones de la semana',
    'Agendar reuniones para la proxima semana',
  ],
  5: [
    'Refinar automatizaciones demo existentes',
    'Programar contenido para redes de la proxima semana',
    'Actualizar documentacion de servicios y procesos',
  ],
  6: [
    'Revisar y actualizar estados en el CRM',
    'Investigar nuevos sectores para prospectar la proxima semana',
    'Planificar estrategia de la proxima semana',
  ],
};

export function generateDailyRoutine(fecha: string): Task[] {
  const dayOfWeek = new Date(fecha).getDay();
  const tasks = tareasPorDia[dayOfWeek] || tareasPorDia[1];
  return tasks.map((t, i) => ({
    id: `gen-${fecha}-${i}-${Date.now()}`,
    ...t,
    fecha,
    completada: false,
  }));
}

export function generateDailyObjectivesForDate(fecha: string): Omit<DailyObjective, 'id'>[] {
  const dayOfWeek = new Date(fecha).getDay();
  const titles = dailyObjectivesPorDia[dayOfWeek] || dailyObjectivesPorDia[1];
  return titles.map(titulo => ({ fecha, titulo, completado: false }));
}

export function generateWeeklyObjectivesList(): Omit<WeeklyObjective, 'id'>[] {
  const weekId = getWeekId();
  return [
    { semana: weekId, titulo: 'Contactar 50 empresas por LinkedIn', completado: false },
    { semana: weekId, titulo: 'Conseguir 2 llamadas de descubrimiento', completado: false },
    { semana: weekId, titulo: 'Crear 1 automatizacion demo', completado: false },
    { semana: weekId, titulo: 'Publicar 2 piezas de contenido en LinkedIn', completado: false },
    { semana: weekId, titulo: 'Enviar 5 propuestas comerciales', completado: false },
  ];
}

export function generateMonthlyObjectivesList(): Omit<MonthlyObjective, 'id'>[] {
  const monthId = getMonthId();
  return [
    { mes: monthId, titulo: 'Tener 3 automatizaciones demostrables', completado: false },
    { mes: monthId, titulo: 'Contactar 200 empresas acumuladas', completado: false },
    { mes: monthId, titulo: 'Conseguir 5 reuniones con prospectos', completado: false },
    { mes: monthId, titulo: 'Conseguir 2 clientes piloto', completado: false },
    { mes: monthId, titulo: 'Publicar 8 piezas de contenido en total', completado: false },
  ];
}

export function generateSuggestedWeeklyObjectives(): string[] {
  return [
    'Contactar 50 empresas por LinkedIn',
    'Conseguir 2 llamadas de descubrimiento',
    'Crear 1 automatización demo',
    'Publicar 2 piezas de contenido',
    'Enviar 5 propuestas comerciales',
  ];
}

export function generateSuggestedMonthlyObjectives(): string[] {
  return [
    'Tener 3 automatizaciones demostrables',
    'Contactar 200 empresas',
    'Conseguir 5 reuniones',
    'Conseguir 2 clientes piloto',
    'Publicar 8 piezas de contenido',
    'Crear landing page de servicios',
  ];
}
