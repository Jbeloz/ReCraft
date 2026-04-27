import React, { useState } from 'react';

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

const BASE = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.45rem',
  borderRadius: '10px',
  fontWeight: 700,
  cursor: 'pointer',
  border: '1.5px solid transparent',
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  fontFamily: FONT,
  lineHeight: 1,
};

const SIZES = {
  sm: { padding: '0.4rem 0.9rem',  fontSize: '0.78rem', borderRadius: '8px'  },
  md: { padding: '0.65rem 1.5rem', fontSize: '0.9rem',  borderRadius: '10px' },
  lg: { padding: '0.75rem 2rem',   fontSize: '1rem',    borderRadius: '12px' },
  xl: { padding: '0.9rem 2.5rem',  fontSize: '1.05rem', borderRadius: '14px' },
};

const VARIANTS = {
  primary:   { background: 'var(--app-primary, #2d6a4f)',              color: 'var(--app-on-primary, #fff)',     borderColor: 'var(--app-primary, #2d6a4f)'                },
  secondary: { background: 'transparent',           color: 'var(--app-primary, #2d6a4f)',  borderColor: 'var(--app-primary, #2d6a4f)'                },
  orange:    { background: '#f4a261',              color: '#fff',     borderColor: '#f4a261'                },
  cta:       { background: 'transparent',           color: '#fff',     borderColor: 'rgba(255,255,255,0.35)' },
  ghost:     { background: 'var(--app-surface-soft, #f3f4f6)',              color: 'var(--app-muted, #6b7280)',  borderColor: 'transparent'            },
  outline:   { background: 'var(--app-surface, #fff)',                 color: 'var(--app-text, #374151)',  borderColor: 'var(--app-border, #d1d5db)'                },
  danger:    { background: 'transparent',           color: '#dc2626',  borderColor: '#fca5a5'                },
};

export default function Button({
  variant = 'primary',
  size = 'md',
  full = false,
  disabled = false,
  type = 'button',
  as: Tag = 'button',
  className = '',
  style: styleProp,
  children,
  ...rest
}) {
  const [hovered, setHovered] = useState(false);
  const [active,  setActive]  = useState(false);

  const style = {
    ...BASE,
    ...(SIZES[size]   || SIZES.md),
    ...(VARIANTS[variant] || VARIANTS.primary),
    ...(full     ? { width: '100%' }                                     : {}),
    ...(disabled ? { opacity: 0.35, cursor: 'default', pointerEvents: 'none' } : {}),
    ...(hovered && !disabled ? { opacity: 0.88 }                        : {}),
    ...(active  && !disabled ? { transform: 'scale(0.97)', opacity: 1 } : {}),
    ...styleProp,
  };

  // Only pass button-specific props when rendering as a native button
  const nativeProps = Tag === 'button' ? { type, disabled } : {};

  return (
    <Tag
      style={style}
      className={className}
      {...nativeProps}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setActive(false); }}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      {...rest}
    >
      {children}
    </Tag>
  );
}
