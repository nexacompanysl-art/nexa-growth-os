import { Search, Bell, Command } from 'lucide-react';

export default function Header() {
  return (
    <header className="glass-header" style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 32px',
      height: 56,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          backgroundColor: '#18181B',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '10px',
          padding: '6px 14px',
          width: 280,
          transition: 'all 0.25s ease',
        }}>
          <Search size={16} color="#52525B" />
          <input
            placeholder="Buscar..."
            style={{
              background: 'none',
              border: 'none',
              color: '#FFFFFF',
              fontSize: 13,
              outline: 'none',
              width: '100%',
            }}
          />
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            padding: '2px 6px',
            backgroundColor: 'rgba(255,255,255,0.06)',
            borderRadius: 6,
            fontSize: 11,
            color: '#52525B',
          }}>
            <Command size={12} />K
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          border: '1px solid rgba(255,255,255,0.08)',
          background: 'transparent',
          color: '#A1A1AA',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.25s ease',
          position: 'relative',
        }}>
          <Bell size={16} />
          <span style={{
            position: 'absolute',
            top: 6,
            right: 6,
            width: 6,
            height: 6,
            borderRadius: '50%',
            backgroundColor: '#4A8EFF',
          }} />
        </button>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '4px 4px 4px 12px',
          borderRadius: 10,
          cursor: 'pointer',
          transition: 'all 0.25s ease',
        }}>
          <span style={{ fontSize: 13, color: '#A1A1AA' }}>Nexa Founder</span>
          <div style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: 'linear-gradient(135deg, #4A8EFF, #6B5AFF)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 14,
            fontWeight: 600,
            color: '#FFFFFF',
          }}>
            N
          </div>
        </div>
      </div>
    </header>
  );
}
