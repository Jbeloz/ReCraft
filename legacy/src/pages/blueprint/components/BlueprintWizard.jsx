import React from 'react';
import Button from '../../../components/common/button';

const WIZARD = {
  flex: 1, minWidth: 0, background: 'var(--app-surface)', borderRadius: '20px',
  boxShadow: '0 2px 12px rgba(0,0,0,0.06)', overflow: 'hidden',
  display: 'flex', flexDirection: 'column',
};
const WIZ_IMG    = { position: 'relative', width: '100%', height: '280px', overflow: 'hidden', flexShrink: 0 };
const WIZ_IMG_EL = { width: '100%', height: '100%', objectFit: 'cover', display: 'block' };
const WIZ_CHIP   = {
  position: 'absolute', top: '14px', left: '14px',
  background: 'rgba(0,0,0,0.55)', color: '#fff', fontSize: '0.72rem',
  fontWeight: 700, padding: '0.3rem 0.75rem', borderRadius: '999px', letterSpacing: '0.04em',
};
const WIZ_DOTS   = { display: 'flex', justifyContent: 'center', gap: '0.5rem', padding: '1.2rem 1.6rem 0' };
const DOT_BASE   = { width: '8px', height: '8px', borderRadius: '50%', border: 'none', background: 'var(--app-border)', cursor: 'pointer', padding: 0 };
const DOT_ACTIVE = { background: 'var(--app-primary)', width: '22px', borderRadius: '999px' };
const DOT_DONE   = { background: 'var(--app-primary)' };
const WIZ_CONTENT = { padding: '1.4rem 2rem 0.8rem', flex: 1 };
const WIZ_TITLE   = { fontSize: '1.2rem', fontWeight: 800, color: 'var(--app-text)', margin: '0 0 0.7rem' };
const WIZ_DESC    = { fontSize: '0.92rem', lineHeight: 1.75, color: 'var(--app-text-muted)', margin: 0 };
const WIZ_NAV     = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.2rem 2rem 1.8rem', gap: '1rem' };

export default function BlueprintWizard({ blueprint, step, currentStep, totalSteps, onSetStep, onBack, onNext }) {
  return (
    <section style={WIZARD}>
      <div style={WIZ_IMG}>
        <img style={WIZ_IMG_EL} src={blueprint.img} alt={step.title} />
        <div style={WIZ_CHIP}>Step {currentStep + 1} of {totalSteps}</div>
      </div>

      <div style={WIZ_DOTS}>
        {blueprint.steps.map((_, i) => (
          <button
            key={i}
            style={{ ...DOT_BASE, ...(i === currentStep ? DOT_ACTIVE : i < currentStep ? DOT_DONE : {}) }}
            onClick={() => onSetStep(i)}
            aria-label={`Go to step ${i + 1}`}
          />
        ))}
      </div>

      <div style={WIZ_CONTENT}>
        <h2 style={WIZ_TITLE}>{step.title}</h2>
        <p style={WIZ_DESC}>{step.desc}</p>
      </div>

      <div style={WIZ_NAV}>
        <Button variant="ghost" onClick={onBack} disabled={currentStep === 0}>
          ← Back
        </Button>
        <Button onClick={onNext}>
          {currentStep === totalSteps - 1 ? '✓ Finish' : 'Next →'}
        </Button>
      </div>
    </section>
  );
}
