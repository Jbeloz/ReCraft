import React from 'react';

const CARD_BOX = {
  background: 'var(--app-surface)', borderRadius: '18px', padding: '1.4rem 1.5rem',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
};
const CARD_TITLE = { fontSize: '0.88rem', fontWeight: 700, color: 'var(--app-text)', margin: '0 0 1rem' };
const MAT_LIST = { listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' };
const MAT_ITEM = { display: 'flex', alignItems: 'center', gap: '0.75rem' };
const MAT_ICON = {
  width: '36px', height: '36px', background: 'var(--app-bg-soft)', borderRadius: '8px',
  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', flexShrink: 0,
};
const MAT_NAME = { display: 'block', fontSize: '0.84rem', fontWeight: 600, color: 'var(--app-text)' };
const MAT_QTY  = { display: 'block', fontSize: '0.72rem', color: 'var(--app-text-muted)' };
const PROG_BAR  = { height: '8px', background: 'var(--app-border)', borderRadius: '999px', overflow: 'hidden', marginBottom: '0.55rem' };
const PROG_FILL = { height: '100%', background: 'linear-gradient(90deg, #52b788, #2d6a4f)', borderRadius: '999px', transition: 'width 0.4s ease' };
const PROG_LBL  = { fontSize: '0.78rem', color: 'var(--app-text-muted)', margin: 0 };
const TIPS_LIST = { margin: 0, paddingLeft: '1.1rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' };
const TIPS_LI   = { fontSize: '0.82rem', lineHeight: 1.6, color: 'var(--app-text-muted)' };

const ASIDE = {
  width: '280px', flexShrink: 0, display: 'flex', flexDirection: 'column',
  gap: '1.4rem', position: 'sticky', top: '1.5rem',
};

export default function BlueprintAside({ blueprint, currentStep, totalSteps, progressPct }) {
  return (
    <aside style={ASIDE}>
      <div style={CARD_BOX}>
        <h2 style={CARD_TITLE}>Materials</h2>
        <ul style={MAT_LIST}>
          {blueprint.materials.map(m => (
            <li key={m.name} style={MAT_ITEM}>
              <span style={MAT_ICON}>{m.icon}</span>
              <div>
                <span style={MAT_NAME}>{m.name}</span>
                <span style={MAT_QTY}>{m.qty}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div style={CARD_BOX}>
        <h2 style={CARD_TITLE}>Your Progress</h2>
        <div style={PROG_BAR}>
          <div style={{ ...PROG_FILL, width: `${progressPct}%` }} />
        </div>
        <p style={PROG_LBL}>Step {currentStep + 1} of {totalSteps} — {progressPct}%</p>
      </div>

      <div style={CARD_BOX}>
        <h2 style={CARD_TITLE}>Pro Tips</h2>
        <ul style={TIPS_LIST}>
          {blueprint.tips.map((t, i) => (
            <li key={i} style={TIPS_LI}>{t}</li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
