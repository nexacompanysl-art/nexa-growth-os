import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, CheckCircle2, Circle, X, Phone, Wrench, Megaphone, Settings, Bot } from 'lucide-react';
import { generateId, getToday } from '../utils/helpers';
import type { FounderModeEntry as FounderEntry } from '../types';
import { theme, cardStyle, inputStyle, primaryButtonStyle, secondaryButtonStyle, pagePadding, pageTitle, pageSubtitle } from '../utils/theme';

const CATEGORIES = [
  { key: 'ventas' as const, label: 'Ventas', icon: Phone, color: '#4A8EFF', desc: 'Prospeccion, seguimientos, reuniones' },
  { key: 'producto' as const, label: 'Producto', icon: Wrench, color: '#8B5CF6', desc: 'Automatizaciones, servicios, plantillas' },
  { key: 'marca' as const, label: 'Marca', icon: Megaphone, color: '#EC4899', desc: 'Contenido, redes sociales, autoridad' },
  { key: 'operaciones' as const, label: 'Operaciones', icon: Settings, color: '#22C55E', desc: 'Organizacion, documentacion, procesos' },
];

export default function FounderMode() {
  const { state, dispatch } = useApp();
  const [activeCategory, setActiveCategory] = useState('ventas');
  const [showForm, setShowForm] = useState(false);
  const [newEntry, setNewEntry] = useState({ titulo: '', descripcion: '' });

  const filtered = useMemo(() =>
    state.founderModeEntries.filter(e => e.categoria === activeCategory),
    [state.founderModeEntries, activeCategory]
  );

  const activeCat = CATEGORIES.find(c => c.key === activeCategory)!;

  function handleAdd() {
    if (!newEntry.titulo.trim()) return;
    dispatch({
      type: 'ADD_FOUNDER_ENTRY',
      payload: {
        id: generateId(),
        categoria: activeCategory as FounderEntry['categoria'],
        titulo: newEntry.titulo,
        descripcion: newEntry.descripcion,
        completado: false,
        fecha: getToday(),
      },
    });
    setNewEntry({ titulo: '', descripcion: '' });
    setShowForm(false);
  }

  return (
    <div style={{ ...pagePadding, animation: 'fadeIn 0.5s ease-out' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
        <Bot size={28} color={theme.nexa.main} />
        <h1 style={pageTitle}>Founder Mode</h1>
      </div>
      <p style={pageSubtitle}>Organiza tu trabajo como fundador: Ventas · Producto · Marca · Operaciones</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 24 }}>
        {CATEGORIES.map(cat => {
          const count = state.founderModeEntries.filter(e => e.categoria === cat.key).length;
          const done = state.founderModeEntries.filter(e => e.categoria === cat.key && e.completado).length;
          const isActive = activeCategory === cat.key;
          return (
            <button
              key={cat.key}
              onClick={() => { setActiveCategory(cat.key); setShowForm(false); }}
              className="card-hover"
              style={{
                padding: 18, borderRadius: 16, cursor: 'pointer', textAlign: 'left',
                background: isActive ? `${cat.color}10` : '#111113',
                border: isActive ? `1px solid ${cat.color}30` : '1px solid rgba(255,255,255,0.06)',
                transition: 'all 0.25s ease',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 10,
                  backgroundColor: `${cat.color}18`, display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <cat.icon size={17} color={cat.color} />
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: isActive ? cat.color : '#FFFFFF' }}>{cat.label}</div>
                </div>
              </div>
              <div style={{ fontSize: 12, color: '#A1A1AA', lineHeight: 1.4 }}>{cat.desc}</div>
              {count > 0 && (
                <div style={{ marginTop: 10, fontSize: 12, color: '#A1A1AA' }}>
                  <span style={{ color: done === count ? theme.colors.green : cat.color }}>{done}</span>/{count} completadas
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="card-hover" style={{
        ...cardStyle, padding: 24,
        borderColor: `${activeCat.color}25`,
        animation: 'fadeInUp 0.4s ease-out',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, color: '#FFFFFF', margin: 0, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{
              width: 8, height: 8, borderRadius: '50%', backgroundColor: activeCat.color, display: 'inline-block',
            }} />
            {activeCat.label}
          </h3>
          <button onClick={() => setShowForm(!showForm)} style={primaryButtonStyle}>
            <Plus size={15} /> Añadir tarea
          </button>
        </div>

        {showForm && (
          <div style={{
            marginBottom: 20, padding: 20, backgroundColor: '#18181B',
            border: '1px solid rgba(74,142,255,0.15)', borderRadius: 16,
            animation: 'scaleIn 0.25s ease-out',
          }}>
            <input
              placeholder="Titulo de la tarea"
              value={newEntry.titulo}
              onChange={e => setNewEntry({ ...newEntry, titulo: e.target.value })}
              style={{ ...inputStyle, marginBottom: 10 }}
            />
            <input
              placeholder="Descripcion (opcional)"
              value={newEntry.descripcion}
              onChange={e => setNewEntry({ ...newEntry, descripcion: e.target.value })}
              style={{ ...inputStyle, marginBottom: 12 }}
            />
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={handleAdd} style={primaryButtonStyle}>
                <Plus size={15} /> Añadir
              </button>
              <button onClick={() => setShowForm(false)} style={secondaryButtonStyle}>
                <X size={15} /> Cancelar
              </button>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.length === 0 ? (
            <div style={{ color: theme.text.muted, fontSize: 14, textAlign: 'center', padding: 40 }}>
              No hay tareas en esta categoria. ¡Añade la primera!
            </div>
          ) : (
            filtered.map(entry => (
              <div key={entry.id} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 16px', backgroundColor: '#18181B', borderRadius: 12,
                border: '1px solid rgba(255,255,255,0.06)',
                opacity: entry.completado ? 0.5 : 1,
                transition: 'all 0.25s ease',
              }}>
                <button
                  onClick={() => dispatch({ type: 'TOGGLE_FOUNDER_ENTRY', payload: entry.id })}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: entry.completado ? '#22C55E' : '#52525B' }}
                >
                  {entry.completado ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                </button>
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontSize: 14, fontWeight: 500,
                    color: entry.completado ? '#52525B' : '#FFFFFF',
                    textDecoration: entry.completado ? 'line-through' : 'none',
                  }}>{entry.titulo}</div>
                  {entry.descripcion && (
                    <div style={{ fontSize: 12, color: '#A1A1AA', marginTop: 2 }}>{entry.descripcion}</div>
                  )}
                </div>
                <button
                  onClick={() => dispatch({ type: 'DELETE_FOUNDER_ENTRY', payload: entry.id })}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#52525B', padding: 4, opacity: 0.6 }}
                >
                  <X size={14} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
