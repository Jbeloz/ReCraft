import React from 'react';

const SECTION = { padding: '2rem 8vw' };
const SEC_TTL = { fontSize: '1.1rem', fontWeight: 800, color: 'var(--app-text)', margin: '0 0 1.2rem' };
const BADGES_WRAP = { display: 'flex', flexWrap: 'wrap', gap: '1rem' };
const BADGE_BASE = { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem', padding: '1rem 1.2rem', background: 'var(--app-surface)', border: '1.5px solid #d1fae5', borderRadius: '12px', minWidth: '90px', position: 'relative' };
const BADGE_LOCKED = { opacity: 0.45, borderColor: 'var(--app-border)', filter: 'grayscale(1)' };
const BADGE_ICON = { fontSize: '0.95rem', fontWeight: 800, color: '#2d6a4f' };
const BADGE_LBL = { fontSize: '0.72rem', fontWeight: 600, color: 'var(--app-text)', textAlign: 'center' };
const BADGE_LOCK = { position: 'absolute', top: '4px', right: '6px', fontSize: '0.65rem' };

const BADGES = [
  { icon: 'F', label: 'First Build', earned: true },
  { icon: 'R', label: 'Recycler', earned: true },
  { icon: 'T', label: 'Top Crafter', earned: false },
  { icon: 'S', label: '5-Day Streak', earned: false },
  { icon: 'C', label: 'Community Star', earned: false },
  { icon: 'A', label: 'Artist', earned: false },
];

export default function ProfileBadges() {
  return (
    <section style={SECTION}>
      <h2 style={SEC_TTL}>Badges</h2>
      <div style={BADGES_WRAP}>
        {BADGES.map(badge => (
          <div key={badge.label} style={{ ...BADGE_BASE, ...(badge.earned ? {} : BADGE_LOCKED) }}>
            <span style={BADGE_ICON}>{badge.icon}</span>
            <span style={BADGE_LBL}>{badge.label}</span>
            {!badge.earned && <span style={BADGE_LOCK}>Locked</span>}
          </div>
        ))}
      </div>
    </section>
  );
}