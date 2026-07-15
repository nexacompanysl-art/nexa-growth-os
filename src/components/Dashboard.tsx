import { useApp } from '../context/AppContext';
import { Target, Users, CheckCircle, Building, FileText, Zap, MessageSquare, TrendingUp, ArrowUpRight, ArrowDownRight, Bot, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { CLIENT_STATUS_COLORS, CLIENT_STATUS_LABELS, type ClientStatus } from '../types';
import { theme, cardStyle, sectionTitle, pagePadding } from '../utils/theme';

export default function Dashboard() {
  const { state } = useApp();
  const { clients, metrics, accionMasImportante } = state;

  const clientesGanados = clients.filter(c => c.estado === 'ganado').length;

  const statusCounts = (['prospecto', 'contactado', 'conversacion', 'reunion', 'propuesta', 'ganado', 'perdido'] as ClientStatus[]).map(status => ({
    name: CLIENT_STATUS_LABELS[status].split(' ')[0],
    value: clients.filter(c => c.estado === status).length,
    color: CLIENT_STATUS_COLORS[status],
  }));

  const weeklyData = [
    { name: 'Lun', contactos: 4, reuniones: 1 },
    { name: 'Mar', contactos: 7, reuniones: 2 },
    { name: 'Mie', contactos: 5, reuniones: 0 },
    { name: 'Jue', contactos: 8, reuniones: 1 },
    { name: 'Vie', contactos: 6, reuniones: 2 },
    { name: 'Sab', contactos: 3, reuniones: 0 },
    { name: 'Dom', contactos: 0, reuniones: 0 },
  ];

  const areaData = [
    { name: 'Sem 1', valor: 3 },
    { name: 'Sem 2', valor: 5 },
    { name: 'Sem 3', valor: 4 },
    { name: 'Sem 4', valor: 7 },
    { name: 'Sem 5', valor: 6 },
    { name: 'Sem 6', valor: 8 },
  ];

  const cards = [
    { icon: Building, label: 'Empresas contactadas', value: metrics.empresasContactadasSemana, color: theme.nexa.main, bg: theme.nexa.muted, change: '+12%', trend: 'up' },
    { icon: MessageSquare, label: 'Reuniones realizadas', value: metrics.reunionesRealizadas, color: theme.colors.purple, bg: theme.colors.purpleMuted, change: metrics.reunionesRealizadas > 0 ? '+2' : '0', trend: metrics.reunionesRealizadas > 0 ? 'up' : 'neutral' },
    { icon: FileText, label: 'Propuestas enviadas', value: metrics.propuestasEnviadas, color: theme.colors.yellow, bg: theme.colors.yellowMuted, change: '-', trend: 'neutral' },
    { icon: CheckCircle, label: 'Clientes cerrados', value: clientesGanados, color: theme.colors.green, bg: theme.colors.greenMuted, change: '0', trend: 'neutral' },
    { icon: Zap, label: 'Automatizaciones', value: metrics.automatizacionesCreadas, color: theme.colors.cyan, bg: theme.colors.cyanMuted, change: '+1', trend: 'up' },
    { icon: Users, label: 'Contenido publicado', value: metrics.contenidoPublicado, color: theme.colors.pink, bg: theme.colors.pinkMuted, change: '-', trend: 'neutral' },
  ];

  return (
    <div style={{ ...pagePadding, animation: 'fadeIn 0.5s ease-out' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 36 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 700, margin: 0, color: '#FFFFFF', letterSpacing: -0.5 }}>Dashboard</h1>
          <p style={{ color: '#A1A1AA', fontSize: 14, marginTop: 6 }}>
            {new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '10px 20px',
            background: 'linear-gradient(135deg, #4A8EFF, #6B5AFF)',
            border: 'none', borderRadius: 12,
            color: '#FFFFFF', fontSize: 13, fontWeight: 600,
            cursor: 'pointer', transition: 'all 0.25s ease',
            boxShadow: '0 4px 20px rgba(74,142,255,0.25)',
          }}>
            <Activity size={16} /> Nueva prospeccion
          </button>
        </div>
      </div>

      <div style={{
        background: 'linear-gradient(135deg, rgba(74,142,255,0.08), rgba(107,90,255,0.06))',
        border: '1px solid rgba(74,142,255,0.12)',
        borderRadius: 22,
        padding: 28,
        marginBottom: 28,
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -60, right: -60, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(74,142,255,0.08), transparent)', pointerEvents: 'none' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
          <Target size={20} color={theme.nexa.main} />
          <span style={{ fontSize: 12, fontWeight: 600, color: theme.text.muted, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Objetivo Anual</span>
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF', marginBottom: 12, letterSpacing: -0.3 }}>
          Conseguir 10 clientes para finales de 2026
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ flex: 1 }}>
            <div style={{ height: 6, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 3, overflow: 'hidden' }}>
              <div style={{
                width: `${Math.min((clientesGanados / 10) * 100, 100)}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #4A8EFF, #6B5AFF)',
                borderRadius: 3,
                transition: 'width 0.8s ease',
              }} />
            </div>
          </div>
          <span style={{ fontSize: 15, fontWeight: 700, color: theme.nexa.main, whiteSpace: 'nowrap' }}>
            {clientesGanados} / 10
          </span>
        </div>
      </div>

      <div style={{ marginBottom: 28 }}>
        <div style={{ ...sectionTitle, marginBottom: 14 }}>Accion mas importante de hoy</div>
        <div style={{
          ...cardStyle,
          padding: '18px 22px',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          animation: 'fadeIn 0.4s ease-out',
        }}>
          <div style={{
            width: 42,
            height: 42,
            borderRadius: 12,
            backgroundColor: theme.nexa.muted,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <Bot size={20} color={theme.nexa.main} />
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#FFFFFF' }}>{accionMasImportante}</div>
            <div style={{ fontSize: 12, color: theme.text.secondary, marginTop: 2 }}>Prioridad del dia generada por Nexa OS</div>
          </div>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 16,
        marginBottom: 28,
      }}>
        {cards.map((card, i) => (
          <div
            key={card.label}
            className="card-hover animate-fade-in-up"
            style={{
              ...cardStyle,
              padding: 22,
              animationDelay: `${i * 60}ms`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
              <div style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: card.bg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <card.icon size={20} color={card.color} />
              </div>
              {card.change && card.trend !== 'neutral' && (
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 4,
                  fontSize: 12, fontWeight: 600,
                  color: card.trend === 'up' ? theme.colors.green : theme.colors.red,
                  padding: '2px 8px',
                  borderRadius: 6,
                  backgroundColor: card.trend === 'up' ? theme.colors.greenMuted : theme.colors.redMuted,
                }}>
                  {card.trend === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                  {card.change}
                </div>
              )}
            </div>
            <div style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF', marginBottom: 4, letterSpacing: -0.5 }}>{card.value}</div>
            <div style={{ fontSize: 13, color: theme.text.secondary }}>{card.label}</div>
            <div style={{ marginTop: 12, height: 32 }}>
              <ResponsiveContainer width="100%" height={32}>
                <AreaChart data={areaData}>
                  <defs>
                    <linearGradient id={`grad-${i}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={card.color} stopOpacity={0.3} />
                      <stop offset="100%" stopColor={card.color} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="valor" stroke={card.color} strokeWidth={1.5} fill={`url(#grad-${i})`} dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="card-hover animate-fade-in-up" style={{ ...cardStyle, padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <h3 style={{ fontSize: 15, fontWeight: 600, color: '#FFFFFF', margin: 0 }}>Actividad Semanal</h3>
            <TrendingUp size={16} color={theme.text.muted} />
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={weeklyData} barGap={6}>
              <defs>
                <linearGradient id="barContactos" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4A8EFF" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#4A8EFF" stopOpacity={0.4} />
                </linearGradient>
                <linearGradient id="barReuniones" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0.4} />
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="#52525B" fontSize={12} axisLine={false} tickLine={false} />
              <YAxis stroke="#52525B" fontSize={12} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#18181B',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 12,
                  boxShadow: '0 8px 30px rgba(0,0,0,0.4)',
                }}
                labelStyle={{ color: '#FFFFFF', fontSize: 13 }}
              />
              <Bar dataKey="contactos" fill="url(#barContactos)" radius={[6, 6, 0, 0]} name="Contactos" maxBarSize={32} />
              <Bar dataKey="reuniones" fill="url(#barReuniones)" radius={[6, 6, 0, 0]} name="Reuniones" maxBarSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card-hover animate-fade-in-up" style={{ ...cardStyle, padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <h3 style={{ fontSize: 15, fontWeight: 600, color: '#FFFFFF', margin: 0 }}>Pipeline de Clientes</h3>
            <Users size={16} color={theme.text.muted} />
          </div>
          {clients.length === 0 ? (
            <div style={{ color: theme.text.muted, fontSize: 14, textAlign: 'center', padding: '60px 0' }}>
              Aun no hay clientes registrados
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <defs>
                  {statusCounts.filter(d => d.value > 0).map((entry, i) => (
                    <linearGradient key={i} id={`pieGrad-${i}`} x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor={entry.color} stopOpacity={0.9} />
                      <stop offset="100%" stopColor={entry.color} stopOpacity={0.5} />
                    </linearGradient>
                  ))}
                </defs>
                <Pie
                  data={statusCounts.filter(d => d.value > 0)}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  innerRadius={50}
                  label={({ name, value: _v, percent: pct }) => pct ? `${name} ${(pct * 100).toFixed(0)}%` : name}
                  labelLine={false}
                >
                  {statusCounts.filter(d => d.value > 0).map((_entry, i) => (
                    <Cell key={i} fill={`url(#pieGrad-${i})`} stroke="none" />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#18181B',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 12,
                    boxShadow: '0 8px 30px rgba(0,0,0,0.4)',
                  }}
                  labelStyle={{ color: '#FFFFFF' }}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
