import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, ChevronRight, Plus, CheckCircle2, Circle, Clock, AlertTriangle, CalendarDays } from 'lucide-react';
import { getMonthDays, getMonthName, getDayNamesShort, isToday, generateId, getToday, toLocalDateString } from '../utils/helpers';
import type { Task, TaskCategory } from '../types';
import { TASK_CATEGORY_LABELS } from '../types';
import { theme, cardStyle, inputStyle, primaryButtonStyle, pagePadding, pageTitle, pageSubtitle } from '../utils/theme';

const CATEGORY_COLORS: Record<TaskCategory, string> = {
  ventas: '#4A8EFF',
  producto: '#8B5CF6',
  marca: '#EC4899',
  operaciones: '#22C55E',
};

const PRIORITY_COLORS = { alta: '#EF4444', media: '#EAB308', baja: '#52525B' };

export default function Calendar() {
  const { state, dispatch } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(getToday());
  const [showForm, setShowForm] = useState(false);
  const [filterCategory, setFilterCategory] = useState<TaskCategory | 'todas'>('todas');

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const days = getMonthDays(year, month);

  const tasksForSelectedDate = useMemo(() =>
    state.tasks.filter(t => t.fecha === selectedDate),
    [state.tasks, selectedDate]
  ).filter(t => filterCategory === 'todas' || t.categoria === filterCategory);

  const tasksByDate = useMemo(() => {
    const map: Record<string, Task[]> = {};
    state.tasks.forEach(t => {
      if (!map[t.fecha]) map[t.fecha] = [];
      map[t.fecha].push(t);
    });
    return map;
  }, [state.tasks]);

  const [newTask, setNewTask] = useState({ titulo: '', descripcion: '', tiempoEstimado: 30, prioridad: 'media' as Task['prioridad'], categoria: 'ventas' as TaskCategory });

  function handleAddTask() {
    if (!newTask.titulo.trim()) return;
    dispatch({
      type: 'ADD_TASK',
      payload: { ...newTask, id: generateId(), fecha: selectedDate, completada: false },
    });
    setNewTask({ titulo: '', descripcion: '', tiempoEstimado: 30, prioridad: 'media', categoria: 'ventas' });
    setShowForm(false);
  }

  return (
    <div style={{ ...pagePadding, animation: 'fadeIn 0.5s ease-out' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
        <div>
          <h1 style={pageTitle}>Calendario</h1>
          <p style={pageSubtitle}>Planifica tus dias con tareas concretas</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <select
            value={filterCategory}
            onChange={e => setFilterCategory(e.target.value as TaskCategory | 'todas')}
            style={{
              background: '#18181B', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10,
              color: '#A1A1AA', padding: '8px 14px', fontSize: 13, cursor: 'pointer', outline: 'none',
            }}
          >
            <option value="todas">Todas las categorias</option>
            <option value="ventas">Ventas</option>
            <option value="producto">Producto</option>
            <option value="marca">Marca</option>
            <option value="operaciones">Operaciones</option>
          </select>
          <button onClick={() => setShowForm(!showForm)} style={{
            ...primaryButtonStyle, padding: '8px 16px', fontSize: 13,
          }}>
            <Plus size={15} /> Nueva tarea
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div style={{ ...cardStyle, overflow: 'hidden', animation: 'fadeInUp 0.5s ease-out' }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '18px 22px', borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}>
            <button
              onClick={() => setCurrentDate(new Date(year, month - 1))}
              style={{ background: 'none', border: 'none', color: '#A1A1AA', cursor: 'pointer', padding: 4, borderRadius: 8, transition: 'all 0.25s ease' }}
            >
              <ChevronLeft size={18} />
            </button>
            <span style={{ fontSize: 15, fontWeight: 600, color: '#FFFFFF' }}>
              {getMonthName(month)} {year}
            </span>
            <button
              onClick={() => setCurrentDate(new Date(year, month + 1))}
              style={{ background: 'none', border: 'none', color: '#A1A1AA', cursor: 'pointer', padding: 4, borderRadius: 8, transition: 'all 0.25s ease' }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)' }}>
            {getDayNamesShort().map(d => (
              <div key={d} style={{
                padding: '10px 0', textAlign: 'center', fontSize: 12, fontWeight: 600,
                color: '#52525B', borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}>{d}</div>
            ))}
            {Array.from({ length: (days[0]?.getDay() || 0) }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {days.map(day => {
              const dateStr = toLocalDateString(day);
              const dayTasks = tasksByDate[dateStr] || [];
              const completed = dayTasks.filter(t => t.completada).length;
              const total = dayTasks.length;
              const selected = dateStr === selectedDate;
              const today = isToday(day);
              return (
                <button
                  key={dateStr}
                  onClick={() => setSelectedDate(dateStr)}
                  style={{
                    padding: '8px 4px',
                    textAlign: 'center',
                    cursor: 'pointer',
                    background: selected ? 'rgba(74,142,255,0.1)' : 'transparent',
                    border: selected ? '1px solid rgba(74,142,255,0.2)' : '1px solid transparent',
                    borderRadius: 0,
                    minHeight: 52,
                    position: 'relative',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <div style={{
                    fontSize: 13,
                    fontWeight: today ? 700 : 500,
                    color: today ? '#4A8EFF' : selected ? '#FFFFFF' : '#A1A1AA',
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto',
                    backgroundColor: today ? 'rgba(74,142,255,0.2)' : 'transparent',
                  }}>
                    {day.getDate()}
                  </div>
                  {total > 0 && (
                    <div style={{ marginTop: 2 }}>
                      <span style={{
                        fontSize: 10,
                        color: completed === total ? '#22C55E' : '#A1A1AA',
                      }}>
                        {completed}/{total}
                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ ...cardStyle, padding: 22, animation: 'fadeInUp 0.5s ease-out' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <CalendarDays size={18} color={theme.nexa.main} />
            <h3 style={{ fontSize: 16, fontWeight: 600, color: '#FFFFFF', margin: 0 }}>
              {new Date(selectedDate).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}
            </h3>
          </div>

          {showForm && (
            <div style={{
              marginBottom: 20, padding: 20, backgroundColor: '#18181B',
              border: '1px solid rgba(74,142,255,0.15)', borderRadius: 16,
              animation: 'scaleIn 0.25s ease-out',
            }}>
              <input
                placeholder="Titulo de la tarea"
                value={newTask.titulo}
                onChange={e => setNewTask({ ...newTask, titulo: e.target.value })}
                style={{ ...inputStyle, marginBottom: 10 }}
              />
              <input
                placeholder="Descripcion (opcional)"
                value={newTask.descripcion}
                onChange={e => setNewTask({ ...newTask, descripcion: e.target.value })}
                style={{ ...inputStyle, marginBottom: 10 }}
              />
              <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                <select
                  value={newTask.prioridad}
                  onChange={e => setNewTask({ ...newTask, prioridad: e.target.value as Task['prioridad'] })}
                  style={{ ...inputStyle, width: 'auto', flex: 1, padding: '8px 10px', fontSize: 12 }}
                >
                  <option value="alta">Alta prioridad</option>
                  <option value="media">Media prioridad</option>
                  <option value="baja">Baja prioridad</option>
                </select>
                <select
                  value={newTask.categoria}
                  onChange={e => setNewTask({ ...newTask, categoria: e.target.value as TaskCategory })}
                  style={{ ...inputStyle, width: 'auto', flex: 1, padding: '8px 10px', fontSize: 12 }}
                >
                  <option value="ventas">Ventas</option>
                  <option value="producto">Producto</option>
                  <option value="marca">Marca</option>
                  <option value="operaciones">Operaciones</option>
                </select>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  backgroundColor: '#18181B', border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 10, padding: '0 12px',
                }}>
                  <Clock size={14} color="#52525B" />
                  <input
                    type="number"
                    value={newTask.tiempoEstimado}
                    onChange={e => setNewTask({ ...newTask, tiempoEstimado: Number(e.target.value) })}
                    style={{ width: 50, padding: '8px 4px', background: 'none', border: 'none', color: '#A1A1AA', fontSize: 12, outline: 'none' }}
                  />
                  <span style={{ fontSize: 12, color: '#52525B' }}>min</span>
                </div>
              </div>
              <button onClick={handleAddTask} style={primaryButtonStyle}>
                <Plus size={15} /> Añadir tarea
              </button>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {tasksForSelectedDate.length === 0 ? (
              <div style={{ color: theme.text.muted, fontSize: 14, textAlign: 'center', padding: 40 }}>
                No hay tareas para este dia
              </div>
            ) : (
              tasksForSelectedDate.sort((a, b) => {
                const p = { alta: 0, media: 1, baja: 2 };
                return p[a.prioridad] - p[b.prioridad];
              }).map(task => (
                <div
                  key={task.id}
                  className="card-hover"
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '14px 16px', backgroundColor: '#18181B',
                    borderRadius: 14, border: '1px solid rgba(255,255,255,0.06)',
                    borderLeft: `3px solid ${CATEGORY_COLORS[task.categoria]}`,
                    opacity: task.completada ? 0.6 : 1,
                    transition: 'all 0.25s ease',
                  }}
                >
                  <button
                    onClick={() => dispatch({ type: 'TOGGLE_TASK', payload: task.id })}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: task.completada ? '#22C55E' : '#52525B' }}
                  >
                    {task.completada ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                  </button>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontSize: 14, fontWeight: 500,
                      color: task.completada ? '#52525B' : '#FFFFFF',
                      textDecoration: task.completada ? 'line-through' : 'none',
                    }}>{task.titulo}</div>
                    {task.descripcion && (
                      <div style={{ fontSize: 12, color: '#A1A1AA', marginTop: 3 }}>{task.descripcion}</div>
                    )}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{
                      fontSize: 11, fontWeight: 500, padding: '3px 10px', borderRadius: 6,
                      backgroundColor: `${CATEGORY_COLORS[task.categoria]}20`,
                      color: CATEGORY_COLORS[task.categoria],
                    }}>
                      {TASK_CATEGORY_LABELS[task.categoria]}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#52525B', fontSize: 12 }}>
                      <Clock size={12} /> {task.tiempoEstimado}min
                    </div>
                    <AlertTriangle size={14} color={PRIORITY_COLORS[task.prioridad]} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
