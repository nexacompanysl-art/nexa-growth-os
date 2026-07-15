import { useApp } from '../context/AppContext';
import { CheckCircle2, Circle, Target, CalendarDays, ListChecks } from 'lucide-react';
import { getToday, getWeekId, getMonthId } from '../utils/helpers';
import { theme, cardStyle, pagePadding, pageTitle, pageSubtitle } from '../utils/theme';

export default function Objectives() {
  const { state, dispatch } = useApp();
  const today = getToday();
  const weekId = getWeekId();
  const monthId = getMonthId();

  const dailyObjs = state.dailyObjectives.filter(o => o.fecha === today);
  const weeklyObjs = state.weeklyObjectives.filter(o => o.semana === weekId);
  const monthlyObjs = state.monthlyObjectives.filter(o => o.mes === monthId);

  return (
    <div style={{ ...pagePadding, animation: 'fadeIn 0.5s ease-out' }}>
      <h1 style={pageTitle}>Objetivos</h1>
      <p style={pageSubtitle}>Diarios · Semanales · Mensuales — todo orientado a conseguir clientes</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
        <ObjectiveCard
          icon={Target}
          title="Hoy"
          subtitle={new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}
          count={dailyObjs.filter(o => o.completado).length}
          total={dailyObjs.length}
          color={theme.nexa.main}
          items={dailyObjs}
          onToggle={id => dispatch({ type: 'TOGGLE_DAILY_OBJECTIVE', payload: id })}
        />
        <ObjectiveCard
          icon={ListChecks}
          title="Esta Semana"
          subtitle={new Date().toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}
          count={weeklyObjs.filter(o => o.completado).length}
          total={weeklyObjs.length}
          color={theme.colors.purple}
          items={weeklyObjs}
          onToggle={id => dispatch({ type: 'TOGGLE_WEEKLY_OBJECTIVE', payload: id })}
        />
        <ObjectiveCard
          icon={CalendarDays}
          title="Este Mes"
          subtitle={new Date().toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}
          count={monthlyObjs.filter(o => o.completado).length}
          total={monthlyObjs.length}
          color={theme.colors.green}
          items={monthlyObjs}
          onToggle={id => dispatch({ type: 'TOGGLE_MONTHLY_OBJECTIVE', payload: id })}
        />
      </div>
    </div>
  );
}

function ObjectiveCard({ icon: Icon, title, subtitle, count, total, color, items, onToggle }: {
  icon: any; title: string; subtitle: string; count: number; total: number;
  color: string; items: { id: string; titulo: string; completado: boolean }[];
  onToggle: (id: string) => void;
}) {
  return (
    <div className="card-hover animate-fade-in-up" style={{ ...cardStyle, padding: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 12,
            backgroundColor: `${color}18`, display: 'flex',
            alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon size={18} color={color} />
          </div>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 600, color: '#FFFFFF', margin: 0 }}>{title}</h3>
            <p style={{ fontSize: 12, color: '#A1A1AA', margin: '2px 0 0' }}>{subtitle}</p>
          </div>
        </div>
        {total > 0 && (
          <div style={{
            width: 42, height: 42, borderRadius: '50%',
            backgroundColor: `${color}15`, color,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 15, fontWeight: 700,
          }}>
            {count}/{total}
          </div>
        )}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {items.map(item => (
          <div key={item.id} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '12px 14px', borderRadius: 12,
            backgroundColor: '#18181B',
            border: '1px solid rgba(255,255,255,0.06)',
            opacity: item.completado ? 0.5 : 1,
            transition: 'all 0.25s ease',
            cursor: 'pointer',
          }}
            onClick={() => onToggle(item.id)}
          >
            <div style={{ color: item.completado ? '#22C55E' : '#52525B', flexShrink: 0 }}>
              {item.completado ? <CheckCircle2 size={18} /> : <Circle size={18} />}
            </div>
            <span style={{
              fontSize: 13, fontWeight: 500, lineHeight: 1.4,
              color: item.completado ? '#52525B' : '#FFFFFF',
              textDecoration: item.completado ? 'line-through' : 'none',
            }}>{item.titulo}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
