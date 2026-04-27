import React from 'react';
import { Link } from 'react-router-dom';
import TagChip from '../../../components/common/TagChip';

const NAV = {
  display: 'flex', alignItems: 'center', gap: '0.5rem',
  padding: '1rem 8vw', fontSize: '0.8rem',
  background: 'var(--app-surface)', borderBottom: '1px solid var(--app-border)',
};
const NAV_LINK = { color: 'var(--app-primary)', textDecoration: 'none', fontWeight: 500 };
const NAV_SEP  = { color: 'var(--app-text-muted)' };

const HEADER_BASE = {
  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  gap: '2rem', padding: '3.5rem 8vw', position: 'relative', overflow: 'hidden',
};
const HEADER_CONTENT = { flex: 1, maxWidth: '680px' };
const TITLE_H1 = { fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)', fontWeight: 900, lineHeight: 1.1, color: 'var(--app-text)', margin: '0 0 0.8rem' };
const DESC_P   = { fontSize: '0.95rem', lineHeight: 1.72, color: 'var(--app-text-muted)', margin: '0 0 1.4rem', maxWidth: '560px' };
const META_ROW = { display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' };
const META_ITEM = { fontSize: '0.82rem', color: 'var(--app-text-muted)', background: 'var(--app-bg-soft)', padding: '0.22rem 0.65rem', borderRadius: '8px', fontWeight: 500 };
const DIFF_BASE = { fontSize: '0.72rem', fontWeight: 700, padding: '0.22rem 0.65rem', borderRadius: '999px' };
const DIFF_VARIANTS = {
  easy:   { background: '#d8f3dc', color: '#2d6a4f' },
  medium: { background: '#ffe5cc', color: '#c05621' },
  hard:   { background: '#fee2e2', color: '#b91c1c' },
};
const HEADER_IMG = {
  position: 'relative', width: '340px', height: '260px', flexShrink: 0,
  borderRadius: '16px', overflow: 'hidden',
};
const HEADER_IMG_INNER = { width: '100%', height: '100%', objectFit: 'cover', display: 'block' };
const HEADER_FADE = { position: 'absolute', inset: 0, pointerEvents: 'none' };

export default function BlueprintHeader({ blueprint }) {
  return (
    <>
      <nav style={NAV}>
        <Link to="/" style={NAV_LINK}>Home</Link>
        <span style={NAV_SEP}>›</span>
        <Link to="/blueprints" style={NAV_LINK}>Blueprints</Link>
        <span style={NAV_SEP}>›</span>
        <span style={{ color: 'var(--app-text)', fontWeight: 600 }}>{blueprint.title}</span>
      </nav>

      <header style={{ ...HEADER_BASE, background: blueprint.bg }}>
        <div style={HEADER_CONTENT}>
          <TagChip label={blueprint.matTag} size="sm" />
          <h1 style={TITLE_H1}>{blueprint.title}</h1>
          <p style={DESC_P}>{blueprint.description}</p>
          <div style={META_ROW}>
            <span style={{ ...DIFF_BASE, ...DIFF_VARIANTS[blueprint.diff.toLowerCase()] }}>{blueprint.diff}</span>
            <span style={META_ITEM}>{blueprint.time}</span>
            <span style={META_ITEM}>{blueprint.builds} builds</span>
            <span style={META_ITEM}>{blueprint.category}</span>
          </div>
        </div>
        <div style={HEADER_IMG}>
          <img style={HEADER_IMG_INNER} src={blueprint.img} alt={blueprint.title} />
          <div style={{ ...HEADER_FADE, background: `linear-gradient(to right, ${blueprint.bg}, transparent)` }} />
        </div>
      </header>
    </>
  );
}
