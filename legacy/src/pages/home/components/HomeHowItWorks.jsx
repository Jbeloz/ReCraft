import React from 'react';
import SectionHeader from '../../../components/common/SectionHeader';
import FadeContent from '../../../components/reactbits/FadeContent';

const HOW = { padding: '5rem 8vw', background: 'var(--app-surface)' };
const STEPS_GRID = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' };
const STEP_CARD = { background: 'var(--app-bg-soft)', borderRadius: '20px', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' };
const STEP_NUM = { width: '30px', height: '30px', background: '#52b788', color: '#fff', borderRadius: '50%', fontSize: '0.82rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.25rem' };
const STEP_H3 = { fontSize: '1rem', fontWeight: 700, margin: 0, color: 'var(--app-text)' };
const STEP_P = { fontSize: '0.86rem', lineHeight: 1.65, color: 'var(--app-text-muted)', margin: 0 };
const BADGE_ROW = { display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.5rem' };
const BADGE_CHIP = { background: '#d8f3dc', color: '#2d6a4f', fontSize: '0.7rem', fontWeight: 600, padding: '0.22rem 0.6rem', borderRadius: '999px' };

export default function HomeHowItWorks() {
  return (
    <FadeContent duration={0.8} delay={0.05} threshold={0.08}>
      <section style={HOW} id="how-it-works">
        <SectionHeader label="Scan Now" title="3 steps to your next creation" subtitle="No experience needed — just the stuff in your house" />
        <div style={STEPS_GRID}>
          <div style={STEP_CARD}>
            <span style={STEP_NUM}>1</span>
            <h3 style={STEP_H3}>Scan your materials</h3>
            <p style={STEP_P}>Point your camera or type what you have. Our AI instantly identifies each item and its upcycling potential.</p>
          </div>
          <div style={STEP_CARD}>
            <span style={STEP_NUM}>2</span>
            <h3 style={STEP_H3}>Follow AI blueprints</h3>
            <p style={STEP_P}>Get step-by-step guides matched to exactly what you have. No store runs, no extra tools required.</p>
          </div>
          <div style={STEP_CARD}>
            <span style={STEP_NUM}>3</span>
            <h3 style={STEP_H3}>Earn badges &amp; Eco-Points</h3>
            <p style={STEP_P}>Every completed project earns you points and unlocks collector badges.</p>
            <div style={BADGE_ROW}>
              <span style={BADGE_CHIP}>Textile Tech</span>
              <span style={BADGE_CHIP}>Glass Guardian</span>
              <span style={BADGE_CHIP}>Wood Wizard</span>
            </div>
          </div>
        </div>
      </section>
    </FadeContent>
  );
}