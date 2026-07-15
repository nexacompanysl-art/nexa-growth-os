import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Search, Phone, Mail, Calendar, Building, User, Trash2, Edit2, Filter } from 'lucide-react';
import { generateId, getToday } from '../utils/helpers';
import type { Client, ClientStatus } from '../types';
import { CLIENT_STATUS_LABELS, CLIENT_STATUS_COLORS } from '../types';
import { theme, cardStyle, inputStyle, primaryButtonStyle, secondaryButtonStyle, pagePadding, pageTitle, pageSubtitle } from '../utils/theme';

const STATUSES: ClientStatus[] = ['prospecto', 'contactado', 'conversacion', 'reunion', 'propuesta', 'ganado', 'perdido'];

export default function CRM() {
  const { state, dispatch } = useApp();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<ClientStatus | 'todas'>('todas');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Client | null>(null);
  const [form, setForm] = useState({ empresa: '', contacto: '', estado: 'prospecto' as ClientStatus, fechaContacto: getToday(), ultimaInteraccion: getToday(), proximoPaso: '', notas: '' });

  const filtered = state.clients
    .filter(c => filterStatus === 'todas' || c.estado === filterStatus)
    .filter(c => c.empresa.toLowerCase().includes(search.toLowerCase()) || c.contacto.toLowerCase().includes(search.toLowerCase()));

  function handleSubmit() {
    if (!form.empresa.trim() || !form.contacto.trim()) return;
    if (editing) {
      dispatch({ type: 'UPDATE_CLIENT', payload: { ...editing, ...form } });
    } else {
      dispatch({ type: 'ADD_CLIENT', payload: { ...form, id: generateId() } });
    }
    setForm({ empresa: '', contacto: '', estado: 'prospecto', fechaContacto: getToday(), ultimaInteraccion: getToday(), proximoPaso: '', notas: '' });
    setShowForm(false);
    setEditing(null);
  }

  return (
    <div style={{ ...pagePadding, animation: 'fadeIn 0.5s ease-out' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
        <div>
          <h1 style={pageTitle}>CRM · Clientes</h1>
          <p style={pageSubtitle}>{state.clients.length} clientes registrados</p>
        </div>
        <button onClick={() => { setShowForm(!showForm); setEditing(null); }} style={primaryButtonStyle}>
          <Plus size={16} /> Nuevo Cliente
        </button>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: 14, top: 12, color: '#52525B' }} />
          <input
            placeholder="Buscar empresa o contacto..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ ...inputStyle, padding: '10px 14px 10px 40px' }}
          />
        </div>
        <div style={{ position: 'relative' }}>
          <Filter size={16} style={{ position: 'absolute', left: 12, top: 11, color: '#52525B', zIndex: 1 }} />
          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value as ClientStatus | 'todas')}
            style={{ ...inputStyle, padding: '10px 14px 10px 36px', width: 200 }}
          >
            <option value="todas">Todos los estados</option>
            {STATUSES.map(s => <option key={s} value={s}>{CLIENT_STATUS_LABELS[s]}</option>)}
          </select>
        </div>
      </div>

      {showForm && (
        <div style={{
          ...cardStyle, padding: 24, marginBottom: 24,
          borderColor: 'rgba(74,142,255,0.2)',
          animation: 'scaleIn 0.25s ease-out',
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, color: '#FFFFFF', margin: '0 0 20px' }}>
            {editing ? 'Editar cliente' : 'Nuevo cliente'}
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <FormField label="Empresa" value={form.empresa} onChange={v => setForm({ ...form, empresa: v })} placeholder="Nombre de la empresa" />
            <FormField label="Contacto" value={form.contacto} onChange={v => setForm({ ...form, contacto: v })} placeholder="Nombre del contacto" />
            <FormSelect label="Estado" value={form.estado} onChange={v => setForm({ ...form, estado: v as ClientStatus })} options={STATUSES.map(s => ({ value: s, label: CLIENT_STATUS_LABELS[s] }))} />
            <FormField label="Fecha de contacto" value={form.fechaContacto} onChange={v => setForm({ ...form, fechaContacto: v })} type="date" />
            <FormField label="Ultima interaccion" value={form.ultimaInteraccion} onChange={v => setForm({ ...form, ultimaInteraccion: v })} type="date" />
            <FormField label="Proximo paso" value={form.proximoPaso} onChange={v => setForm({ ...form, proximoPaso: v })} placeholder="Ej: Enviar propuesta" />
          </div>
          <textarea
            placeholder="Notas adicionales"
            value={form.notas}
            onChange={e => setForm({ ...form, notas: e.target.value })}
            style={{ ...inputStyle, marginTop: 14, minHeight: 70, resize: 'vertical', fontFamily: 'inherit' }}
          />
          <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
            <button onClick={handleSubmit} style={primaryButtonStyle}>
              {editing ? 'Guardar cambios' : 'Añadir cliente'}
            </button>
            <button onClick={() => { setShowForm(false); setEditing(null); }} style={secondaryButtonStyle}>
              Cancelar
            </button>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 14 }}>
        {filtered.length === 0 ? (
          <div style={{ color: theme.text.muted, fontSize: 14, gridColumn: '1 / -1', textAlign: 'center', padding: 80 }}>
            No se encontraron clientes. ¡Comienza a prospectar!
          </div>
        ) : (
          filtered.map((c, i) => (
            <div
              key={c.id}
              className="card-hover animate-fade-in-up"
              style={{ ...cardStyle, padding: 20, animationDelay: `${i * 50}ms` }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 12,
                    backgroundColor: `${CLIENT_STATUS_COLORS[c.estado]}18`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Building size={18} color={CLIENT_STATUS_COLORS[c.estado]} />
                  </div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: '#FFFFFF' }}>{c.empresa}</div>
                    <div style={{ fontSize: 12, color: '#A1A1AA', display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                      <User size={12} /> {c.contacto}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 4 }}>
                  <button onClick={() => { setForm(c); setEditing(c); setShowForm(true); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#52525B', padding: 4 }}>
                    <Edit2 size={14} />
                  </button>
                  <button onClick={() => dispatch({ type: 'DELETE_CLIENT', payload: c.id })} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#52525B', padding: 4 }}>
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 500,
                backgroundColor: `${CLIENT_STATUS_COLORS[c.estado]}15`,
                color: CLIENT_STATUS_COLORS[c.estado], marginBottom: 14,
              }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: CLIENT_STATUS_COLORS[c.estado] }} />
                {CLIENT_STATUS_LABELS[c.estado]}
              </div>

              <div style={{ fontSize: 12, color: '#A1A1AA', display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Calendar size={13} color="#52525B" /> Contactado: {new Date(c.fechaContacto).toLocaleDateString('es-ES')}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Mail size={13} color="#52525B" /> Ultima: {new Date(c.ultimaInteraccion).toLocaleDateString('es-ES')}
                </div>
                {c.proximoPaso && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: theme.colors.yellow }}>
                    <Phone size={13} /> Proximo: {c.proximoPaso}
                  </div>
                )}
              </div>
              {c.notas && (
                <div style={{ fontSize: 12, color: '#52525B', marginTop: 12, paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  {c.notas}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <div style={{ marginTop: 32 }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: '#FFFFFF', margin: '0 0 16px' }}>Pipeline</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 10 }}>
          {STATUSES.map(status => {
            const clients = state.clients.filter(c => c.estado === status);
            return (
              <div key={status} className="card-hover" style={{ ...cardStyle, padding: 14 }}>
                <div style={{
                  fontSize: 11, fontWeight: 600, color: CLIENT_STATUS_COLORS[status],
                  textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 10, textAlign: 'center',
                }}>
                  {CLIENT_STATUS_LABELS[status].split(' ')[0]}
                </div>
                <div style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF', textAlign: 'center', marginBottom: 6 }}>{clients.length}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {clients.slice(0, 3).map(c => (
                    <div key={c.id} style={{
                      fontSize: 11, color: '#A1A1AA', padding: '3px 8px',
                      backgroundColor: '#18181B', borderRadius: 6, textAlign: 'center',
                      overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                    }}>
                      {c.empresa}
                    </div>
                  ))}
                  {clients.length > 3 && (
                    <div style={{ fontSize: 10, color: '#52525B', textAlign: 'center' }}>
                      +{clients.length - 3} mas
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function FormField({ label, value, onChange, placeholder, type }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string;
}) {
  return (
    <div>
      <label style={{ fontSize: 12, color: '#A1A1AA', marginBottom: 6, display: 'block' }}>{label}</label>
      <input
        type={type || 'text'}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={inputStyle}
      />
    </div>
  );
}

function FormSelect({ label, value, onChange, options }: {
  label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[];
}) {
  return (
    <div>
      <label style={{ fontSize: 12, color: '#A1A1AA', marginBottom: 6, display: 'block' }}>{label}</label>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{ ...inputStyle, cursor: 'pointer' }}
      >
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}
