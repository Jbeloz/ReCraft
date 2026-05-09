import React from 'react';
import { Link } from 'react-router-dom';

const NAV = {
  display: 'flex', alignItems: 'center', gap: '0.5rem',
  padding: '1rem 8vw', fontSize: '0.8rem',
  background: 'var(--app-surface)', borderBottom: '1px solid var(--app-border)',
};

const NAV_LINK = { color: '#2d6a4f', textDecoration: 'none', fontWeight: 500 };
const NAV_SEP = { color: 'var(--app-text-muted)' };
const NAV_CURR = { color: 'var(--app-text)', fontWeight: 600 };

const HERO = { textAlign: 'center', padding: '3.5rem 8vw 2rem' };
const HERO_BADGE = {
  display: 'inline-block', fontSize: '0.7rem', fontWeight: 700,
  letterSpacing: '0.1em', textTransform: 'uppercase',
  color: '#2d6a4f', background: '#d8f3dc',
  padding: '0.3rem 0.9rem', borderRadius: '999px', marginBottom: '1rem',
};
const HERO_TITLE = { fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, color: 'var(--app-text)', margin: '0 0 0.75rem' };
const HERO_SUB = { fontSize: '1rem', color: 'var(--app-text-muted)', maxWidth: '520px', margin: '0 auto', lineHeight: 1.7 };

export default function ScanHeader() {
  return (
    <>
      <nav style={NAV}>
        <Link to="/" style={NAV_LINK}>Home</Link>
        <span style={NAV_SEP}>›</span>
        <span style={NAV_CURR}>Scan Materials</span>
      </nav>

      <header style={HERO}>
        <span style={HERO_BADGE}>AI-Powered</span>
        <h1 style={HERO_TITLE}>What do you have?</h1>
        <p style={HERO_SUB}>
          Tell us what materials you have lying around and we&apos;ll find the perfect upcycling blueprints for you.
        </p>
      </header>
    </>
  );
}