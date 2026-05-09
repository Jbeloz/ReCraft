import React from 'react';

const OR_WRAP = { display: 'flex', alignItems: 'center', justifyContent: 'center', width: '56px', flexShrink: 0 };
const OR_PILL = {
  width: '42px', height: '42px', background: 'var(--app-surface)', borderRadius: '50%',
  border: '2px solid var(--app-border)', display: 'flex', alignItems: 'center',
  justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700,
  color: 'var(--app-text-muted)', boxShadow: '0 1px 4px rgba(0,0,0,0.07)',
};

export default function ScanOrDivider() {
  return (
    <div style={OR_WRAP}>
      <span style={OR_PILL}>OR</span>
    </div>
  );
}