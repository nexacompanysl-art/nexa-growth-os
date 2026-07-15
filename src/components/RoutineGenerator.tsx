import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, Circle, Clock, RefreshCw, Phone, Wrench, Megaphone, Settings, AlertTriangle, Bot, ArrowRight } from 'lucide-react';
import { generateDailyRoutine } from '../utils/routineGenerator';
import { getToday, generateId } from '../utils/helpers';
import type { TaskCategory } from '../types';
import { theme, cardStyle, primaryButtonStyle, pagePadding, pageTitle, pageSubtitle } from '../utils/theme';

const CATEGORY_COLORS: Record<TaskCategory, string> = {
  ventas: '#4A8EFF',
  producto: '#8B5CF6',
  marca: '#EC4899',
  operaciones: '#22C55E',
};

const PRIORITY_LABELS = { alta: 'Alta', media: 'Media', baja: 'Baja' };
const PRIORITY_COLORS = { alta: '#EF4444', media: '#EAB308', baja: '#52525B' };

export default function RoutineGenerator() {
  const { state, dispatch } = useApp();
  const today = getToday();

  const todayTasks = state.tasks.filter(t => t.fecha === today);
  const completedCount = todayTasks.filter(t => t.completada).length;
  const totalCount = todayTasks.length;

  const suggested = useMemo(() => generateDailyRoutine(today), []);

  function generateNewDay() {
    suggested.forEach(task => {
      const exists = todayTasks.some(t => t.titulo === task.titulo);
      if (!exists) {
        dispatch({ type: 'ADD_TASK', payload: { ...task, id: generateId() } });
      }
    });
  }

  const routineOrder = [
    { key: 'ventas' as const, label: 'Conseguir clientes', icon: Phone, desc: 'Prioridad maxima — Acciones de venta directa', number: '01' },
    { key: 'producto' as const, label: 'Crear activos de venta', icon: Wrench, desc: 'Automatizaciones demo, plantillas, casos de uso', number: '02' },
    { key: 'marca' as const, label: 'Crear marca', icon: Megaphone, desc: 'Contenido, autoridad, presencia digital', number: '03' },
    { key: 'operaciones' as const, label: 'Operaciones', icon: Settings, desc: 'Organizacion, procesos, documentacion', number: '04' },
  ];

  const tasksByCategory = (cat: TaskCategory) =>
    todayTasks.filter(t => t.categoria === cat).sort((a, b) => {
      const p = { alta: 0, media: 1, baja: 2 };
      return p[a.prioridad] - p[b.prioridad];
    });

  return (
    <div style={{ ...pagePadding, animation: 'fadeIn 0.5s ease-out' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
        <Bot size={28} color={theme.nexa.main} />
        <h1 style={pageTitle}>Rutina Diaria</h1>
      </div>
      <p style={pageSubtitle}>Tu dia generado automaticamente. Siempre priorizando conseguir clientes.</p>

      <div className="card-hover" style={{
        ...cardStyle, padding: 24, marginBottom: 28,
        background: 'linear-gradient(135deg, rgba(74,142,255,0.06), rgba(107,90,255,0.04))',
        borderColor: 'rgba(74,142,255,0.12)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -40, right: -40, width: 160, height: 160, borderRadius: '50%', background: 'radial-gradient(circle, rgba(74,142,255,0.06), transparent)', pointerEvents: 'none' }} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: 18, fontWeight: 600, color: '#FFFFFF', margin: 0 }}>
              {new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}
            </h3>
            {totalCount > 0 && (
              <p style={{ fontSize: 13, color: '#A1A1AA', margin: '6px 0 0' }}>
                {completedCount}/{totalCount} tareas completadas
              </p>
            )}
          </div>
          <button onClick={generateNewDay} style={primaryButtonStyle}>
            <RefreshCw size={16} /> Generar mi dia
          </button>
        </div>
        {totalCount === 0 && (
          <p style={{ color: '#52525B', fontSize: 14, marginTop: 16 }}>
            Presiona "Generar mi dia" para crear tu rutina optimizada
          </p>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {routineOrder.map(({ key, label, icon: Icon, desc, number }, sectionIdx) => {
          const tasks = tasksByCategory(key);
          const done = tasks.filter(t => t.completada).length;
          const color = CATEGORY_COLORS[key];

          return (
            <div
              key={key}
              className="card-hover animate-fade-in-up"
              style={{
                ...cardStyle,
                borderLeft: `3px solid ${color}`,
                overflow: 'hidden',
                animationDelay: `${sectionIdx * 80}ms`,
                opacity: key === 'ventas' ? 1 : 0.85,
              }}
            >
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '16px 20px', backgroundColor: '#18181B',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10,
                    backgroundColor: `${color}18`, display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={17} color={color} />
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: color, fontVariantNumeric: 'tabular-nums' }}>{number}</span>
                      <span style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF' }}>{label}</span>
                    </div>
                    <div style={{ fontSize: 12, color: '#A1A1AA', marginTop: 2 }}>{desc}</div>
                  </div>
                </div>
                {tasks.length > 0 && (
                  <span style={{ fontSize: 12, color: '#A1A1AA' }}>
                    <span style={{ color: done === tasks.length ? theme.colors.green : color }}>{done}</span>/{tasks.length}
                  </span>
                )}
              </div>
              <div style={{ padding: '8px 20px' }}>
                {tasks.length === 0 ? (
                  <div style={{ color: '#52525B', fontSize: 13, padding: '16px 0', textAlign: 'center' }}>
                    Sin tareas en esta area
                  </div>
                ) : (
                  tasks.map(task => (
                    <div key={task.id} style={{
                      display: 'flex', alignItems: 'center', gap: 12,
                      padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.04)',
                      opacity: task.completada ? 0.5 : 1,
                    }}>
                      <button
                        onClick={() => dispatch({ type: 'TOGGLE_TASK', payload: task.id })}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: task.completada ? '#22C55E' : '#52525B' }}
                      >
                        {task.completada ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                      </button>
                      <div style={{ flex: 1 }}>
                        <div style={{
                          fontSize: 14, fontWeight: 500,
                          color: task.completada ? '#52525B' : '#FFFFFF',
                          textDecoration: task.completada ? 'line-through' : 'none',
                        }}>{task.titulo}</div>
                        {task.descripcion && (
                          <div style={{ fontSize: 12, color: '#A1A1AA', marginTop: 2 }}>{task.descripcion}</div>
                        )}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#52525B', fontSize: 12 }}>
                          <Clock size={12} />
                          {task.tiempoEstimado}min
                        </div>
                        <div style={{
                          display: 'flex', alignItems: 'center', gap: 4,
                          fontSize: 11, fontWeight: 500, padding: '2px 8px', borderRadius: 6,
                          backgroundColor: `${PRIORITY_COLORS[task.prioridad]}15`,
                          color: PRIORITY_COLORS[task.prioridad],
                        }}>
                          <AlertTriangle size={10} />
                          {PRIORITY_LABELS[task.prioridad]}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{
        marginTop: 24, padding: 20, borderRadius: 16, textAlign: 'center',
        background: 'linear-gradient(135deg, rgba(74,142,255,0.04), rgba(107,90,255,0.02))',
        border: '1px solid rgba(74,142,255,0.08)',
      }}>
        <div style={{ fontSize: 13, color: '#A1A1AA', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <ArrowRight size={14} color={theme.nexa.main} />
          Las tareas de ventas siempre tienen prioridad sobre las demas
        </div>
      </div>
    </div>
  );
}
