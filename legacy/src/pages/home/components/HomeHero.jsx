import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/common/button';

const HERO = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-start',
  gap: '2rem',
  padding: '5rem 6vw 4.5rem',
  minHeight: 'calc(100vh - 58px)',
  position: 'relative',
  overflow: 'hidden',
  backgroundColor: '#eaf3e7',
};
const HERO_BG = {
  position: 'absolute',
  inset: 0,
  overflow: 'hidden',
};
const HERO_IMAGE = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  display: 'block',
  transform: 'scale(1.02)',
};
const HERO_FADE = {
  position: 'absolute',
  inset: 0,
  background: 'linear-gradient(90deg, rgba(234, 243, 231, 0.96) 0%, rgba(234, 243, 231, 0.88) 34%, rgba(234, 243, 231, 0.58) 58%, rgba(234, 243, 231, 0.24) 100%)',
};
const HERO_CONTENT = {
  position: 'relative',
  zIndex: 1,
  flex: '0 0 520px',
  maxWidth: '560px',
  padding: '2rem 2.1rem',
  borderRadius: '28px',
  background: 'rgba(255, 255, 255, 0.58)',
  backdropFilter: 'blur(10px)',
  boxShadow: '0 22px 60px rgba(47, 83, 62, 0.12)',
  border: '1px solid rgba(53, 99, 69, 0.12)',
};
const HERO_TAG = { display: 'inline-block', background: '#d8f3dc', color: '#2d6a4f', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.3rem 0.9rem', borderRadius: '999px', marginBottom: '1.3rem' };
const HERO_TITLE = { fontSize: 'clamp(2.8rem, 5vw, 4.2rem)', fontWeight: 900, lineHeight: 1.06, color: 'var(--app-text)', margin: '0 0 1.15rem' };
const HERO_SUB = { fontSize: '0.98rem', lineHeight: 1.75, color: 'var(--app-text-muted)', margin: 0 };
const HERO_ACTIONS = { display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1.8rem' };

export default function HomeHero() {
  return (
    <section style={HERO}>
      <div style={HERO_BG}>
        <img src="/hero-recycled.jpg" alt="Recycled items arranged for upcycling" style={HERO_IMAGE} />
        <div style={HERO_FADE} />
      </div>
      <div style={HERO_CONTENT}>
        <span style={HERO_TAG}>DIY Alchemy &amp; Blueprint Hub</span>
        <h1 style={HERO_TITLE}>Turn Trash Into Treasure</h1>
        <p style={HERO_SUB}>
          Scan or type in your materials and get AI-curated,
          step-by-step upcycling blueprints — tailored to
          exactly what you have at home.
        </p>
        <div style={HERO_ACTIONS}>
          <Button as={Link} to="/scan" variant="orange" size="lg">Start Recrafting!</Button>
          <Button as={Link} to="/blueprints" variant="secondary" size="lg">Browse Blueprints</Button>
        </div>
      </div>
    </section>
  );
}