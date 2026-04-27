import React from 'react';
import { Link } from 'react-router-dom';

const NAV = {
  display: 'flex', alignItems: 'center', gap: '0.5rem',
  padding: '1rem 8vw', fontSize: '0.8rem',
  background: 'var(--app-surface)', borderBottom: '1px solid var(--app-border)',
};
const NAV_LINK = { color: 'var(--app-primary)', textDecoration: 'none', fontWeight: 500 };
const NAV_SEP = { color: 'var(--app-text-muted)' };
const NAV_CUR = { color: 'var(--app-text)', fontWeight: 600 };

export default function GalleryPostBreadcrumb({ title }) {
  return (
    <nav style={NAV}>
      <Link to="/" style={NAV_LINK}>Home</Link>
      <span style={NAV_SEP}>›</span>
      <Link to="/gallery" style={NAV_LINK}>Gallery</Link>
      <span style={NAV_SEP}>›</span>
      <span style={NAV_CUR}>{title}</span>
    </nav>
  );
}