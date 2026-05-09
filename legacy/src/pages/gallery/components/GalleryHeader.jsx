import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/common/button';

const NAV = {
  display: 'flex', alignItems: 'center', gap: '0.5rem',
  padding: '1rem 8vw', fontSize: '0.8rem',
  background: '#fff', borderBottom: '1px solid rgba(0,0,0,0.06)',
};
const NAV_LINK = { color: '#2d6a4f', textDecoration: 'none', fontWeight: 500 };
const NAV_SEP = { color: '#9ca3af' };

const HERO = {
  textAlign: 'center', padding: '3.5rem 8vw 2.5rem',
  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.6rem',
};
const HERO_BADGE = {
  display: 'inline-block', fontSize: '0.7rem', fontWeight: 700,
  letterSpacing: '0.1em', textTransform: 'uppercase', color: '#2d6a4f',
  background: '#d8f3dc', padding: '0.3rem 0.9rem', borderRadius: '999px',
};
const HERO_TITLE = { fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, color: '#1a2e22', margin: 0 };
const HERO_SUB = { fontSize: '1rem', color: '#4b5563', maxWidth: '480px', lineHeight: 1.7, margin: '0 0 0.5rem' };

export default function GalleryHeader() {
  return (
    <>
      <nav style={NAV}>
        <Link to="/" style={NAV_LINK}>Home</Link>
        <span style={NAV_SEP}>›</span>
        <span>Community Gallery</span>
      </nav>

      <header style={HERO}>
        <span style={HERO_BADGE}>Community</span>
        <h1 style={HERO_TITLE}>Community Gallery</h1>
        <p style={HERO_SUB}>
          Real builds from real makers. Get inspired and share your own upcycled creations.
        </p>
        <Button as={Link} to="/scan" variant="orange">Share Your Build</Button>
      </header>
    </>
  );
}