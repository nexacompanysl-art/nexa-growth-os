export const theme = {
  bg: {
    primary: '#09090B',
    secondary: '#111113',
    surface: '#18181B',
    hover: '#202022',
    card: '#111113',
  },
  border: {
    default: 'rgba(255,255,255,0.08)',
    hover: 'rgba(255,255,255,0.12)',
    focus: 'rgba(74,142,255,0.4)',
  },
  nexa: {
    main: '#4A8EFF',
    hover: '#5A9EFF',
    muted: 'rgba(74,142,255,0.15)',
    glow: 'rgba(74,142,255,0.3)',
    gradient: 'linear-gradient(135deg, #4A8EFF, #6B5AFF)',
  },
  text: {
    primary: '#FFFFFF',
    secondary: '#A1A1AA',
    muted: '#52525B',
  },
  colors: {
    green: '#22C55E',
    greenMuted: 'rgba(34,197,94,0.15)',
    yellow: '#EAB308',
    yellowMuted: 'rgba(234,179,8,0.15)',
    red: '#EF4444',
    redMuted: 'rgba(239,68,68,0.15)',
    purple: '#8B5CF6',
    purpleMuted: 'rgba(139,92,246,0.15)',
    pink: '#EC4899',
    pinkMuted: 'rgba(236,72,153,0.15)',
    cyan: '#06B6D4',
    cyanMuted: 'rgba(6,182,212,0.15)',
  },
  radius: {
    card: '20px',
    button: '12px',
    input: '10px',
    small: '8px',
    full: '9999px',
  },
  transition: '0.25s ease',
} as const;

export const cardStyle: React.CSSProperties = {
  backgroundColor: '#111113',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '20px',
  transition: 'all 0.25s ease',
};

export const cardHoverStyle: React.CSSProperties = {
  transform: 'translateY(-2px)',
  borderColor: 'rgba(74,142,255,0.2)',
  boxShadow: '0 8px 30px rgba(0,0,0,0.4), 0 0 0 1px rgba(74,142,255,0.08)',
};

export const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 14px',
  backgroundColor: '#18181B',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '10px',
  color: '#FFFFFF',
  fontSize: 14,
  outline: 'none',
  transition: 'all 0.25s ease',
};

export const primaryButtonStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  padding: '10px 20px',
  background: 'linear-gradient(135deg, #4A8EFF, #6B5AFF)',
  border: 'none',
  borderRadius: '12px',
  color: '#FFFFFF',
  fontSize: 14,
  fontWeight: 600,
  cursor: 'pointer',
  transition: 'all 0.25s ease',
};

export const secondaryButtonStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  padding: '10px 20px',
  background: 'transparent',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '12px',
  color: '#A1A1AA',
  fontSize: 14,
  fontWeight: 500,
  cursor: 'pointer',
  transition: 'all 0.25s ease',
};

export const badgeStyle = (color: string, bgColor: string): React.CSSProperties => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  padding: '4px 12px',
  borderRadius: '9999px',
  fontSize: 12,
  fontWeight: 500,
  color,
  backgroundColor: bgColor,
});

export function withHover(_ref: React.RefObject<HTMLDivElement | null>, _styles: React.CSSProperties) {
}

export const sectionTitle: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 600,
  color: '#52525B',
  textTransform: 'uppercase' as const,
  letterSpacing: '0.08em',
  marginBottom: 16,
};

export const gridLayout = (cols: number): React.CSSProperties => ({
  display: 'grid',
  gridTemplateColumns: `repeat(${cols}, 1fr)`,
  gap: 16,
});

export const pagePadding: React.CSSProperties = {
  padding: '32px 40px',
  maxWidth: 1280,
};

export const pageTitle: React.CSSProperties = {
  fontSize: 28,
  fontWeight: 700,
  color: '#FFFFFF',
  margin: '0 0 4px',
};

export const pageSubtitle: React.CSSProperties = {
  fontSize: 14,
  color: '#A1A1AA',
  margin: '0 0 32px',
};
