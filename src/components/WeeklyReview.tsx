import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle, BarChart3, Target, TrendingUp, ClipboardCheck } from 'lucide-react';
import { getWeekId } from '../utils/helpers';
import type { WeeklyReview } from '../types';
import { theme, cardStyle, primaryButtonStyle, inputStyle, pagePadding, pageTitle, pageSubtitle } from '../utils/theme';

export default function WeeklyReview() {
  const { state, dispatch } = useApp();
  const weekId = getWeekId();

  const existingReview = state.weeklyReviews.find(r => r.semana === weekId);
  const [form, setForm] = useState({
    empresasContactadas: existingReview?.empresasContactadas || 0,
    respuestasRecibidas: existingReview?.respuestasRecibidas || 0,
    reunionesConseguidas: existingReview?.reunionesConseguidas || 0,
    aprendizaje: existingReview?.aprendizaje || '',
    cambios: existingReview?.cambios || '',
    prioridadSemana: existingReview?.prioridadSemana || '',
  });

  const weekTasks = useMemo(() => {
    const today = new Date();
    const start = new Date(today);
    start.setDate(today.getDate() - today.getDay() + 1);
    const end = new Date(today);
    end.setDate(start.getDate() + 6);
    return state.tasks.filter(t => {
      const d = new Date(t.fecha);
      return d >= start && d <= end;
    });
  }, [state.tasks]);

  const totalTasks = weekTasks.length;
  const completedTasks = weekTasks.filter(t => t.completada).length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  function handleSave() {
    const review: WeeklyReview = {
      id: weekId,
      semana: weekId,
      ...form,
      completada: true,
    };
    if (existingReview) {
      dispatch({ type: 'UPDATE_WEEKLY_REVIEW', payload: review });
    } else {
      dispatch({ type: 'ADD_WEEKLY_REVIEW', payload: review });
    }
  }

  const weekRange = () => {
    const today = new Date();
    const start = new Date(today);
    start.setDate(today.getDate() - today.getDay() + 1);
    const end = new Date(today);
    end.setDate(start.getDate() + 6);
    return `${start.toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })} — ${end.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}`;
  };

  return (
    <div style={{ ...pagePadding, maxWidth: 820, animation: 'fadeIn 0.5s ease-out' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
        <ClipboardCheck size={28} color={theme.nexa.main} />
        <h1 style={pageTitle}>Revision Semanal</h1>
      </div>
      <p style={pageSubtitle}>{weekRange()}</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 32 }}>
        <StatCard icon={BarChart3} label="Tareas completadas" value={`${completedTasks}/${totalTasks}`} sub={`${completionRate}%`} color={theme.nexa.main} />
        <StatCard icon={Target} label="Obj. semanales" value={`${state.weeklyObjectives.filter(o => o.completado).length}/${state.weeklyObjectives.length}`} sub="completados" color={theme.colors.purple} />
        <StatCard icon={TrendingUp} label="Clientes en pipeline" value={String(state.clients.length)} sub="registrados" color={theme.colors.green} />
        <StatCard icon={CheckCircle} label="Estado" value={existingReview?.completada ? 'Revisada' : 'Pendiente'} sub={existingReview?.completada ? 'Completada' : 'Sin revisar'} color={existingReview?.completada ? theme.colors.green : theme.colors.yellow} />
      </div>

      <div className="card-hover" style={{ ...cardStyle, padding: 28, animation: 'fadeInUp 0.5s ease-out' }}>
        <h3 style={{ fontSize: 18, fontWeight: 600, color: '#FFFFFF', margin: '0 0 24px' }}>Responde estas preguntas</h3>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 28 }}>
          <NumberField label="Empresas contactadas" value={form.empresasContactadas} onChange={v => setForm({ ...form, empresasContactadas: v })} />
          <NumberField label="Respuestas recibidas" value={form.respuestasRecibidas} onChange={v => setForm({ ...form, respuestasRecibidas: v })} />
          <NumberField label="Reuniones conseguidas" value={form.reunionesConseguidas} onChange={v => setForm({ ...form, reunionesConseguidas: v })} />
        </div>

        <div style={{ marginBottom: 24 }}>
          <label style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF', marginBottom: 8, display: 'block' }}>Que aprendiste esta semana?</label>
          <textarea
            value={form.aprendizaje}
            onChange={e => setForm({ ...form, aprendizaje: e.target.value })}
            placeholder="Escribe tus aprendizajes clave..."
            style={{ ...inputStyle, minHeight: 90, resize: 'vertical', fontFamily: 'inherit', padding: '12px 14px' }}
          />
        </div>

        <div style={{ marginBottom: 24 }}>
          <label style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF', marginBottom: 8, display: 'block' }}>Que debes cambiar?</label>
          <textarea
            value={form.cambios}
            onChange={e => setForm({ ...form, cambios: e.target.value })}
            placeholder="Que no funciono? Que vas a hacer diferente?"
            style={{ ...inputStyle, minHeight: 90, resize: 'vertical', fontFamily: 'inherit', padding: '12px 14px' }}
          />
        </div>

        <div style={{ marginBottom: 28 }}>
          <label style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF', marginBottom: 8, display: 'block' }}>Cual es la prioridad de la proxima semana?</label>
          <textarea
            value={form.prioridadSemana}
            onChange={e => setForm({ ...form, prioridadSemana: e.target.value })}
            placeholder="Define tu enfoque principal para la proxima semana..."
            style={{ ...inputStyle, minHeight: 90, resize: 'vertical', fontFamily: 'inherit', padding: '12px 14px' }}
          />
        </div>

        <button onClick={handleSave} style={primaryButtonStyle}>
          <CheckCircle size={18} />
          {existingReview?.completada ? 'Actualizar revision' : 'Completar revision semanal'}
        </button>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, sub, color }: {
  icon: any; label: string; value: string; sub: string; color: string;
}) {
  return (
    <div className="card-hover" style={{ ...cardStyle, padding: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Icon size={15} color={color} />
        <span style={{ fontSize: 12, color: '#A1A1AA' }}>{label}</span>
      </div>
      <div style={{ fontSize: 24, fontWeight: 700, color: '#FFFFFF', marginBottom: 2 }}>{value}</div>
      <div style={{ fontSize: 12, color: '#52525B' }}>{sub}</div>
    </div>
  );
}

function NumberField({ label, value, onChange }: {
  label: string; value: number; onChange: (v: number) => void;
}) {
  return (
    <div>
      <label style={{ fontSize: 13, color: '#A1A1AA', marginBottom: 6, display: 'block' }}>{label}</label>
      <input
        type="number"
        min={0}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        style={{ ...inputStyle, fontSize: 16, fontWeight: 600, padding: '12px 14px' }}
      />
    </div>
  );
}
