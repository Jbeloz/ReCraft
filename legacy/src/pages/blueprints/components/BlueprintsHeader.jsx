import React from 'react';
import { Link } from 'react-router-dom';

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

const BREADCRUMB = {
  display: 'flex', alignItems: 'center', gap: '0.5rem',
  padding: '0.75rem 8vw', fontSize: '0.8rem',
  background: 'var(--app-surface)', borderBottom: '1px solid var(--app-border)',
};
const BC_LINK = { color: 'var(--app-primary)', textDecoration: 'none', fontWeight: 500 };
const BC_SEP  = { color: 'var(--app-text-muted)' };

const HEADER = {
  background: 'linear-gradient(150deg, #e8f5e9 0%, #f0f9f4 70%)',
  padding: '2.5rem 8vw 3rem',
  borderBottom: '1px solid rgba(0,0,0,0.06)',
};

const HEADER_LABEL = {
  display: 'inline-block', fontSize: '0.68rem', fontWeight: 700,
  letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--app-primary)', marginBottom: '0.5rem',
};

const HEADER_TITLE    = { fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 900, lineHeight: 1.12, color: 'var(--app-text)', margin: '0 0 0.5rem' };
const HEADER_SUBTITLE = { fontSize: '0.92rem', color: 'var(--app-text-muted)', margin: '0 0 2rem' };

const SEARCH_WRAP = { position: 'relative', maxWidth: '560px' };
const SEARCH_INPUT = {
  width: '100%', padding: '0.75rem 1rem 0.75rem 2.8rem',
  border: '1.5px solid var(--app-border)', borderRadius: '12px',
  fontSize: '0.92rem', background: 'var(--app-surface)', color: 'var(--app-text)',
  outline: 'none', boxSizing: 'border-box', fontFamily: FONT,
};

export default function BlueprintsHeader({ totalCount, query, onQueryChange }) {
  return (
    <>
      <nav style={BREADCRUMB}>
        <Link to="/" style={BC_LINK}>Home</Link>
        <span style={BC_SEP}>›</span>
        <span>Blueprints</span>
      </nav>

      <header style={HEADER}>
        <div style={{ marginBottom: '2rem' }}>
          <span style={HEADER_LABEL}>Blueprints</span>
          <h1 style={HEADER_TITLE}>Find Your Next Creation</h1>
          <p style={HEADER_SUBTITLE}>Browse {totalCount} upcycling blueprints. Filter by your materials or category.</p>
        </div>

        <div style={SEARCH_WRAP}>
          <input
            style={SEARCH_INPUT}
            type="text"
            placeholder="Search by project name or material..."
            value={query}
            onChange={e => onQueryChange(e.target.value)}
          />
        </div>
      </header>
    </>
  );
}
