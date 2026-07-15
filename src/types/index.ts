export interface Client {
  id: string;
  empresa: string;
  contacto: string;
  estado: ClientStatus;
  fechaContacto: string;
  ultimaInteraccion: string;
  proximoPaso: string;
  notas: string;
}

export type ClientStatus =
  | 'prospecto'
  | 'contactado'
  | 'conversacion'
  | 'reunion'
  | 'propuesta'
  | 'ganado'
  | 'perdido';

export const CLIENT_STATUS_LABELS: Record<ClientStatus, string> = {
  prospecto: 'Prospecto encontrado',
  contactado: 'Contactado',
  conversacion: 'Conversación iniciada',
  reunion: 'Reunión agendada',
  propuesta: 'Propuesta enviada',
  ganado: 'Cliente ganado',
  perdido: 'Cliente perdido',
};

export const CLIENT_STATUS_COLORS: Record<ClientStatus, string> = {
  prospecto: '#64748b',
  contactado: '#f59e0b',
  conversacion: '#0ea5e9',
  reunion: '#8b5cf6',
  propuesta: '#f59e0b',
  ganado: '#10b981',
  perdido: '#ef4444',
};

export interface Task {
  id: string;
  titulo: string;
  descripcion: string;
  fecha: string;
  tiempoEstimado: number;
  prioridad: 'alta' | 'media' | 'baja';
  categoria: TaskCategory;
  completada: boolean;
}

export type TaskCategory = 'ventas' | 'producto' | 'marca' | 'operaciones';

export const TASK_CATEGORY_LABELS: Record<TaskCategory, string> = {
  ventas: 'Ventas',
  producto: 'Producto',
  marca: 'Marca',
  operaciones: 'Operaciones',
};

export interface DailyObjective {
  id: string;
  fecha: string;
  titulo: string;
  completado: boolean;
}

export interface WeeklyObjective {
  id: string;
  semana: string;
  titulo: string;
  completado: boolean;
  resultado?: string;
}

export interface MonthlyObjective {
  id: string;
  mes: string;
  titulo: string;
  completado: boolean;
  resultado?: string;
}

export interface FounderModeEntry {
  id: string;
  categoria: 'ventas' | 'producto' | 'marca' | 'operaciones';
  titulo: string;
  descripcion: string;
  completado: boolean;
  fecha: string;
}

export interface WeeklyReview {
  id: string;
  semana: string;
  empresasContactadas: number;
  respuestasRecibidas: number;
  reunionesConseguidas: number;
  aprendizaje: string;
  cambios: string;
  prioridadSemana: string;
  completada: boolean;
}

export interface Metrics {
  empresasContactadasSemana: number;
  reunionesRealizadas: number;
  propuestasEnviadas: number;
  clientesCerrados: number;
  automatizacionesCreadas: number;
  contenidoPublicado: number;
}

export interface AppState {
  clients: Client[];
  tasks: Task[];
  dailyObjectives: DailyObjective[];
  weeklyObjectives: WeeklyObjective[];
  monthlyObjectives: MonthlyObjective[];
  founderModeEntries: FounderModeEntry[];
  weeklyReviews: WeeklyReview[];
  metrics: Metrics;
  accionMasImportante: string;
}
