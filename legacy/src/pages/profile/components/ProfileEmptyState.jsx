import React from 'react';
import { Link } from 'react-router-dom';

const EMPTY = { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', padding: '6rem 2rem', textAlign: 'center' };
const EMPTY_P = { color: 'var(--app-text-muted)' };
const SIGNIN_BTN = { padding: '0.65rem 1.5rem', background: '#2d6a4f', color: '#fff', borderRadius: '8px', textDecoration: 'none', fontWeight: 700, fontSize: '0.9rem' };

export default function ProfileEmptyState() {
  return (
    <div style={EMPTY}>
      <p style={EMPTY_P}>You need to be signed in to view your profile.</p>
      <Link to="/auth" style={SIGNIN_BTN}>Sign In</Link>
    </div>
  );
}