import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/common/button';
import Input from '../../../components/common/input';

const SUBMIT_WRAP  = { padding: '0 8vw 5rem' };
const SUBMIT_INNER = {
  maxWidth: '860px', margin: '0 auto', background: 'var(--app-surface)', borderRadius: '24px',
  padding: '2.5rem 2.8rem', boxShadow: '0 4px 24px rgba(0,0,0,0.07)',
  display: 'flex', flexDirection: 'column', gap: '2rem', border: '2px solid #d8f3dc',
};
const CONGRATS = {
  display: 'flex', alignItems: 'flex-start', gap: '1.1rem',
  background: 'linear-gradient(135deg, #d8f3dc, #b7e4c7)',
  borderRadius: '14px', padding: '1.4rem 1.6rem', border: '1.5px solid #52b788',
};
const CONGRATS_TTL = { fontSize: '1.15rem', fontWeight: 900, color: 'var(--app-text)', margin: '0 0 0.3rem' };
const CONGRATS_SUB = { fontSize: '0.85rem', color: 'var(--app-primary)', margin: 0, lineHeight: 1.6 };
const SUBMIT_HDR   = { display: 'flex', alignItems: 'flex-start', gap: '1.2rem' };
const SUBMIT_TTL   = { fontSize: '1.35rem', fontWeight: 900, color: 'var(--app-text)', margin: '0 0 0.35rem' };
const SUBMIT_SUB   = { fontSize: '0.87rem', color: 'var(--app-text-muted)', lineHeight: 1.65, margin: 0, maxWidth: '520px' };
const UPLOADS_ROW  = { display: 'flex', alignItems: 'center', gap: '1rem' };
const UPLOAD_CARD  = { flex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem' };
const UPLOAD_ZONE_BASE = {
  border: '2px dashed #d1d5db', borderRadius: '16px', padding: '2rem 1rem',
  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem',
  textAlign: 'center', fontSize: '2.2rem',
};
const UZ_BEFORE = { ...UPLOAD_ZONE_BASE, background: 'var(--app-bg-soft)', borderColor: 'var(--app-border)' };
const UZ_AFTER  = { ...UPLOAD_ZONE_BASE, background: '#f0fdf4', borderColor: '#52b788' };
const UZ_LABEL  = { fontSize: '0.9rem', fontWeight: 700, color: 'var(--app-text-muted)', margin: 0 };
const UZ_HINT   = { fontSize: '0.72rem', color: 'var(--app-text-muted)' };
const UPLOAD_ARROW = { fontSize: '1.6rem', color: 'var(--app-text-muted)', flexShrink: 0, paddingBottom: '2.5rem' };
const ECO_PREVIEW  = {
  display: 'flex', alignItems: 'center', gap: '1rem',
  background: '#f0fdf4', borderRadius: '14px', padding: '1rem 1.4rem', border: '1px solid #d8f3dc',
};
const ECO_LBL   = { display: 'block', fontSize: '0.72rem', color: 'var(--app-text-muted)', fontWeight: 500 };
const ECO_VAL   = { display: 'block', fontSize: '1.1rem', fontWeight: 900, color: 'var(--app-primary)' };
const ECO_BADGE = {
  marginLeft: 'auto', background: '#2d6a4f', color: '#fff',
  fontSize: '0.72rem', fontWeight: 700, padding: '0.3rem 0.8rem',
  borderRadius: '999px', letterSpacing: '0.04em',
};

export default function BlueprintSubmit({ blueprint, totalSteps, onBackToSteps }) {
  return (
    <section style={SUBMIT_WRAP}>
      <div style={SUBMIT_INNER}>
        <div style={CONGRATS}>
          <div>
            <h2 style={CONGRATS_TTL}>You did it! All steps complete.</h2>
            <p style={CONGRATS_SUB}>You just earned <strong>+{blueprint.ecoPoints} Eco-Points</strong> and the <strong>{blueprint.badge}</strong> badge. Now share your creation with the community!</p>
          </div>
        </div>

        <Button variant="ghost" onClick={onBackToSteps}>
          ← Back to steps
        </Button>

        <div style={SUBMIT_HDR}>
          <div>
            <h2 style={SUBMIT_TTL}>Share your build!</h2>
            <p style={SUBMIT_SUB}>Upload a before &amp; after photo and get your Eco-Points. Your creation will appear in the Community Gallery.</p>
          </div>
        </div>

        <div style={UPLOADS_ROW}>
          <div style={UPLOAD_CARD}>
            <div style={UZ_BEFORE}>
              <p style={UZ_LABEL}>Before Photo</p>
              <span style={UZ_HINT}>Your raw materials</span>
            </div>
            <Button variant="outline">Choose File</Button>
          </div>
          <div style={UPLOAD_ARROW}>→</div>
          <div style={UPLOAD_CARD}>
            <div style={UZ_AFTER}>
              <p style={UZ_LABEL}>After Photo</p>
              <span style={UZ_HINT}>Your finished creation</span>
            </div>
            <Button variant="outline">Choose File</Button>
          </div>
        </div>

        <Input
          multiline
          rows={3}
          label="Add a caption"
          placeholder="Tell the community about your build! What did you use? Any tips?"
          readOnly
        />

        <div style={ECO_PREVIEW}>
          <div>
            <span style={ECO_LBL}>You&apos;ll earn</span>
            <span style={ECO_VAL}>+{blueprint.ecoPoints} Eco-Points</span>
          </div>
          <span style={ECO_BADGE}>{blueprint.badge}</span>
        </div>

        <Button as={Link} to="/gallery" variant="orange" size="lg" full>
          Submit to Community Gallery
        </Button>
      </div>
    </section>
  );
}
