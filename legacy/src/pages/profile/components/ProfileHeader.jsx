import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

const BREADCRUMB = { display: 'flex', alignItems: 'center', gap: '0.45rem', padding: '0.85rem 8vw', fontSize: '0.78rem', color: 'var(--app-text-muted)', background: 'var(--app-surface)', borderBottom: '1px solid var(--app-border)' };
const BC_LINK = { color: 'var(--app-text-muted)', textDecoration: 'none' };
const BC_SEP = { color: 'var(--app-text-muted)' };

const HERO = { display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '2.5rem 8vw', background: 'var(--app-surface)', borderBottom: '1px solid var(--app-border)' };
const AVATAR = { width: '72px', height: '72px', borderRadius: '50%', background: 'linear-gradient(135deg, #2d6a4f, #52b788)', color: '#fff', fontSize: '1.5rem', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 };
const HERO_INFO = { flex: 1 };
const HERO_NAME = { fontSize: '1.35rem', fontWeight: 800, color: 'var(--app-text)', margin: '0 0 0.2rem' };
const HERO_EMAIL = { fontSize: '0.82rem', color: 'var(--app-text-muted)', margin: '0 0 0.55rem' };
const LEVEL_BADGE = { display: 'inline-block', fontSize: '0.72rem', fontWeight: 700, color: '#2d6a4f', background: '#d8f3dc', padding: '0.22rem 0.7rem', borderRadius: '999px' };
const LOGOUT_BASE = { padding: '0.55rem 1.1rem', background: 'none', border: '1.5px solid var(--app-border)', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600, color: 'var(--app-text-muted)', cursor: 'pointer', fontFamily: FONT };
const LOGOUT_HOV = { borderColor: '#2d6a4f', color: '#2d6a4f' };

export default function ProfileHeader({ user, level, onLogout }) {
  const [logoutHovered, setLogoutHovered] = useState(false);

  return (
    <>
      <nav style={BREADCRUMB}>
        <Link to="/" style={BC_LINK}>Home</Link>
        <span style={BC_SEP}>›</span>
        <span style={{ color: 'var(--app-text)' }}>Profile</span>
      </nav>

      <div style={HERO}>
        <div style={AVATAR}>{user.initials}</div>
        <div style={HERO_INFO}>
          <h1 style={HERO_NAME}>{user.name}</h1>
          <p style={HERO_EMAIL}>{user.email}</p>
          <div style={LEVEL_BADGE}>Level {level} Crafter</div>
        </div>
        <button
          style={{ ...LOGOUT_BASE, ...(logoutHovered ? LOGOUT_HOV : {}) }}
          onMouseEnter={() => setLogoutHovered(true)}
          onMouseLeave={() => setLogoutHovered(false)}
          onClick={onLogout}
        >
          → Sign Out
        </button>
      </div>
    </>
  );
}