import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CalendarDays, Target, Briefcase, Users, RefreshCw, Sparkles } from 'lucide-react';

const links = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/calendario', icon: CalendarDays, label: 'Calendario' },
  { to: '/objetivos', icon: Target, label: 'Objetivos' },
  { to: '/fundador', icon: Briefcase, label: 'Founder Mode' },
  { to: '/clientes', icon: Users, label: 'Clientes' },
  { to: '/rutina', icon: Sparkles, label: 'Rutina Diaria' },
  { to: '/revision', icon: RefreshCw, label: 'Revision Semanal' },
];

export default function Sidebar() {
  return (
    <aside style={{
      width: 240,
      backgroundColor: '#111113',
      borderRight: '1px solid rgba(255,255,255,0.06)',
      display: 'flex',
      flexDirection: 'column',
      flexShrink: 0,
      zIndex: 40,
    }}>
      <div style={{
        padding: '20px 20px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: 'linear-gradient(135deg, #4A8EFF, #6B5AFF)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 18,
            fontWeight: 700,
            color: '#FFFFFF',
            letterSpacing: -0.5,
          }}>N</div>
          <div>
            <div style={{
              fontSize: 15,
              fontWeight: 600,
              color: '#FFFFFF',
              letterSpacing: -0.3,
            }}>Nexa</div>
            <div style={{
              fontSize: 11,
              color: '#52525B',
              fontWeight: 500,
            }}>Growth OS</div>
          </div>
        </div>
      </div>

      <nav style={{
        flex: 1,
        padding: '16px 12px',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
      }}>
        <div style={{
          fontSize: 11,
          fontWeight: 600,
          color: '#52525B',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          padding: '0 8px',
          marginBottom: 8,
        }}>Navegacion</div>
        {links.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 12px',
              borderRadius: 10,
              fontSize: 13,
              fontWeight: 500,
              color: isActive ? '#FFFFFF' : '#A1A1AA',
              backgroundColor: isActive ? 'rgba(74,142,255,0.12)' : 'transparent',
              border: isActive ? '1px solid rgba(74,142,255,0.15)' : '1px solid transparent',
              textDecoration: 'none',
              transition: 'all 0.25s ease',
              position: 'relative',
            })}
          >
            {({ isActive }) => (
              <>
                <link.icon size={17} style={{ opacity: 0.8 }} />
                <span>{link.label}</span>
                {isActive && (
                  <div style={{
                    position: 'absolute',
                    left: -13,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: 3,
                    height: 20,
                    borderRadius: '0 4px 4px 0',
                    backgroundColor: '#4A8EFF',
                  }} />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div style={{
        padding: '16px 20px',
        borderTop: '1px solid rgba(255,255,255,0.06)',
      }}>
        <div style={{
          padding: '12px 14px',
          backgroundColor: 'rgba(74,142,255,0.06)',
          border: '1px solid rgba(74,142,255,0.1)',
          borderRadius: 12,
        }}>
          <div style={{ fontSize: 12, color: '#A1A1AA', marginBottom: 4 }}>Progreso anual</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF' }}>0 / 10</div>
          <div style={{
            marginTop: 8,
            height: 4,
            backgroundColor: 'rgba(255,255,255,0.06)',
            borderRadius: 2,
            overflow: 'hidden',
          }}>
            <div style={{
              width: '0%',
              height: '100%',
              background: 'linear-gradient(90deg, #4A8EFF, #6B5AFF)',
              borderRadius: 2,
              transition: 'width 0.6s ease',
            }} />
          </div>
          <div style={{ fontSize: 11, color: '#52525B', marginTop: 4 }}>Clientes conseguidos</div>
        </div>
      </div>
    </aside>
  );
}
