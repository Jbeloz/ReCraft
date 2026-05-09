import React from 'react';
import CountUp from '../../../components/reactbits/CountUp';
import FadeContent from '../../../components/reactbits/FadeContent';

const PANEL = {
  flex: 1,
  background: 'linear-gradient(135deg, #1b4332 0%, #2d6a4f 50%, #52b788 100%)',
  display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem',
};

const PANEL_CONTENT = { color: '#fff', maxWidth: '360px' };

const PANEL_H2 = { fontSize: '1.6rem', fontWeight: 800, lineHeight: 1.25, margin: '0 0 1.5rem' };

const PANEL_UL = {
  listStyle: 'none', padding: 0, margin: 0,
  display: 'flex', flexDirection: 'column', gap: '0.85rem',
};

const PANEL_LI = { fontSize: '0.95rem', opacity: 0.9 };

export default function AuthPanel() {
  return (
    <div style={PANEL}>
      <FadeContent blur duration={0.9} delay={0.2} threshold={0.05}>
        <div style={PANEL_CONTENT}>
          <h2 style={PANEL_H2}>
            Join <CountUp to={12000} separator="," duration={2} style={{ fontWeight: 900 }} />+ crafters turning trash into treasure.
          </h2>
          <ul style={PANEL_UL}>
            <li style={PANEL_LI}>Scan materials and get instant blueprints</li>
            <li style={PANEL_LI}>Earn Eco-Points for every build</li>
            <li style={PANEL_LI}>Share your creations in the gallery</li>
            <li style={PANEL_LI}>Unlock badges as you level up</li>
          </ul>
        </div>
      </FadeContent>
    </div>
  );
}
