import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { AppState, Client, Task, DailyObjective, WeeklyObjective, MonthlyObjective, FounderModeEntry, WeeklyReview, Metrics } from '../types';
import { getToday, getWeekId, getMonthId, generateId } from '../utils/helpers';
import { generateDailyObjectivesForDate, generateWeeklyObjectivesList, generateMonthlyObjectivesList } from '../utils/routineGenerator';

const STORAGE_KEY = 'nexa-growth-os';

function loadState(): AppState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const state = JSON.parse(saved) as AppState;
      const today = getToday();
      const weekId = getWeekId();
      const monthId = getMonthId();

      if (!state.dailyObjectives.some(o => o.fecha === today)) {
        const newObjs = generateDailyObjectivesForDate(today);
        state.dailyObjectives = [...state.dailyObjectives, ...newObjs.map(o => ({ ...o, id: generateId() }))];
      }
      if (!state.weeklyObjectives.some(o => o.semana === weekId)) {
        const newObjs = generateWeeklyObjectivesList();
        state.weeklyObjectives = [...state.weeklyObjectives, ...newObjs.map(o => ({ ...o, id: generateId() }))];
      }
      if (!state.monthlyObjectives.some(o => o.mes === monthId)) {
        const newObjs = generateMonthlyObjectivesList();
        state.monthlyObjectives = [...state.monthlyObjectives, ...newObjs.map(o => ({ ...o, id: generateId() }))];
      }
      return state;
    }
  } catch { /* ignore */ }
  return getDefaultState();
}

function getDefaultState(): AppState {
  const today = getToday();

  return {
    clients: [],
    tasks: [],
    dailyObjectives: generateDailyObjectivesForDate(today).map(o => ({ ...o, id: generateId() })),
    weeklyObjectives: generateWeeklyObjectivesList().map(o => ({ ...o, id: generateId() })),
    monthlyObjectives: generateMonthlyObjectivesList().map(o => ({ ...o, id: generateId() })),
    founderModeEntries: [],
    weeklyReviews: [],
    metrics: {
      empresasContactadasSemana: 0,
      reunionesRealizadas: 0,
      propuestasEnviadas: 0,
      clientesCerrados: 0,
      automatizacionesCreadas: 0,
      contenidoPublicado: 0,
    },
    accionMasImportante: getDefaultDailyAction(),
  };
}

function getDefaultDailyAction(): string {
  const dayOfWeek = new Date().getDay();
  const actions = [
    'Contactar 10 empresas por LinkedIn hoy',
    'Crear una automatizacion demo para un sector especifico',
    'Publicar un post educativo en LinkedIn',
    'Dar seguimiento a prospectos de esta semana',
    'Agendar reuniones con personas que respondieron',
    'Analizar metricas de la semana y ajustar estrategia',
    'Crear una plantilla reusable en Make/n8n',
  ];
  return actions[dayOfWeek];
}

type Action =
  | { type: 'ADD_CLIENT'; payload: Client }
  | { type: 'UPDATE_CLIENT'; payload: Client }
  | { type: 'DELETE_CLIENT'; payload: string }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'TOGGLE_TASK'; payload: string }
  | { type: 'ADD_DAILY_OBJECTIVE'; payload: DailyObjective }
  | { type: 'TOGGLE_DAILY_OBJECTIVE'; payload: string }
  | { type: 'ADD_WEEKLY_OBJECTIVE'; payload: WeeklyObjective }
  | { type: 'TOGGLE_WEEKLY_OBJECTIVE'; payload: string }
  | { type: 'ADD_MONTHLY_OBJECTIVE'; payload: MonthlyObjective }
  | { type: 'TOGGLE_MONTHLY_OBJECTIVE'; payload: string }
  | { type: 'ADD_FOUNDER_ENTRY'; payload: FounderModeEntry }
  | { type: 'TOGGLE_FOUNDER_ENTRY'; payload: string }
  | { type: 'DELETE_FOUNDER_ENTRY'; payload: string }
  | { type: 'ADD_WEEKLY_REVIEW'; payload: WeeklyReview }
  | { type: 'UPDATE_WEEKLY_REVIEW'; payload: WeeklyReview }
  | { type: 'UPDATE_METRICS'; payload: Partial<Metrics> }
  | { type: 'SET_ACCION_IMPORTANTE'; payload: string };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'ADD_CLIENT':
      return { ...state, clients: [...state.clients, action.payload] };
    case 'UPDATE_CLIENT':
      return { ...state, clients: state.clients.map(c => c.id === action.payload.id ? action.payload : c) };
    case 'DELETE_CLIENT':
      return { ...state, clients: state.clients.filter(c => c.id !== action.payload) };
    case 'ADD_TASK':
      return { ...state, tasks: [...state.tasks, action.payload] };
    case 'UPDATE_TASK':
      return { ...state, tasks: state.tasks.map(t => t.id === action.payload.id ? action.payload : t) };
    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter(t => t.id !== action.payload) };
    case 'TOGGLE_TASK':
      return { ...state, tasks: state.tasks.map(t => t.id === action.payload ? { ...t, completada: !t.completada } : t) };
    case 'ADD_DAILY_OBJECTIVE':
      return { ...state, dailyObjectives: [...state.dailyObjectives, action.payload] };
    case 'TOGGLE_DAILY_OBJECTIVE':
      return { ...state, dailyObjectives: state.dailyObjectives.map(o => o.id === action.payload ? { ...o, completado: !o.completado } : o) };
    case 'ADD_WEEKLY_OBJECTIVE':
      return { ...state, weeklyObjectives: [...state.weeklyObjectives, action.payload] };
    case 'TOGGLE_WEEKLY_OBJECTIVE':
      return { ...state, weeklyObjectives: state.weeklyObjectives.map(o => o.id === action.payload ? { ...o, completado: !o.completado } : o) };
    case 'ADD_MONTHLY_OBJECTIVE':
      return { ...state, monthlyObjectives: [...state.monthlyObjectives, action.payload] };
    case 'TOGGLE_MONTHLY_OBJECTIVE':
      return { ...state, monthlyObjectives: state.monthlyObjectives.map(o => o.id === action.payload ? { ...o, completado: !o.completado } : o) };
    case 'ADD_FOUNDER_ENTRY':
      return { ...state, founderModeEntries: [...state.founderModeEntries, action.payload] };
    case 'TOGGLE_FOUNDER_ENTRY':
      return { ...state, founderModeEntries: state.founderModeEntries.map(e => e.id === action.payload ? { ...e, completado: !e.completado } : e) };
    case 'DELETE_FOUNDER_ENTRY':
      return { ...state, founderModeEntries: state.founderModeEntries.filter(e => e.id !== action.payload) };
    case 'ADD_WEEKLY_REVIEW':
      return { ...state, weeklyReviews: [...state.weeklyReviews, action.payload] };
    case 'UPDATE_WEEKLY_REVIEW':
      return { ...state, weeklyReviews: state.weeklyReviews.map(r => r.id === action.payload.id ? action.payload : r) };
    case 'UPDATE_METRICS':
      return { ...state, metrics: { ...state.metrics, ...action.payload }, clients: action.payload.clientesCerrados !== undefined ? state.clients : state.clients };
    case 'SET_ACCION_IMPORTANTE':
      return { ...state, accionMasImportante: action.payload };
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<Action>;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
