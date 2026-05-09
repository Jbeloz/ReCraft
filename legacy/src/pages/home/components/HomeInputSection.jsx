import React from 'react';
import Button from '../../../components/common/button';

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

const INPUT_SEC = { padding: '5rem 8vw', background: 'var(--app-surface)', textAlign: 'center' };
const INPUT_TTL = { fontSize: '2rem', fontWeight: 800, color: '#2d6a4f', margin: '0 0 0.35rem' };
const INPUT_SUB = { fontSize: '0.92rem', color: 'var(--app-text-muted)', margin: '0 0 2.5rem' };
const INPUT_OPTS = { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, flexWrap: 'wrap', maxWidth: '860px', margin: '0 auto' };
const INPUT_CARD = { flex: 1, minWidth: '280px', background: 'var(--app-bg-soft)', borderRadius: '20px', padding: '2.2rem 2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.55rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' };
const INPUT_H3 = { fontSize: '1rem', fontWeight: 700, margin: 0, color: 'var(--app-text)' };
const INPUT_P = { fontSize: '0.85rem', color: 'var(--app-text-muted)', margin: '0 0 0.6rem', textAlign: 'center' };
const INPUT_DIV = { padding: '0 2rem', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--app-text-muted)' };
const SEARCH_BAR = { display: 'flex', gap: '0.5rem', width: '100%', flexWrap: 'wrap' };
const SEARCH_INPUT = { flex: 1, minWidth: 0, padding: '0.6rem 1rem', border: '1.5px solid var(--app-border)', borderRadius: '14px', fontSize: '0.88rem', outline: 'none', background: 'var(--app-surface)', color: 'var(--app-text)', fontFamily: FONT };

export default function HomeInputSection() {
  return (
    <section style={INPUT_SEC}>
      <h2 style={INPUT_TTL}>What do you have?</h2>
      <p style={INPUT_SUB}>Add your materials and we'll find the perfect project for you.</p>
      <div style={INPUT_OPTS}>
        <div style={INPUT_CARD}>
          <h3 style={INPUT_H3}>Type it in</h3>
          <p style={INPUT_P}>Manually enter materials like "old jeans" or "glass jar"</p>
          <div style={SEARCH_BAR}>
            <input style={SEARCH_INPUT} type="text" placeholder="e.g. Old denim jeans, glass jar..." />
            <Button variant="orange">Find Projects</Button>
          </div>
        </div>
        <div style={INPUT_DIV}>OR</div>
        <div style={INPUT_CARD}>
          <h3 style={INPUT_H3}>Scan an image</h3>
          <p style={INPUT_P}>Take a photo of your materials and let AI identify them for you</p>
          <Button variant="primary">Open Scanner</Button>
        </div>
      </div>
    </section>
  );
}