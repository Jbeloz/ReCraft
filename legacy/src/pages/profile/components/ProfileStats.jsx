import React from 'react';

const STATS = { display: 'flex', gap: 0, background: 'var(--app-surface)', borderBottom: '1px solid var(--app-border)' };
const STAT_ITEM = last => ({ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '1.2rem 1rem', borderRight: last ? 'none' : '1px solid var(--app-border)' });
const STAT_VAL = { fontSize: '1.5rem', fontWeight: 800, color: '#2d6a4f' };
const STAT_LBL = { fontSize: '0.72rem', color: 'var(--app-text-muted)', marginTop: '0.15rem', fontWeight: 500 };

const XP_WRAP = { padding: '1.2rem 8vw', background: 'var(--app-surface)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '1px solid var(--app-border)' };
const XP_LBL = { fontSize: '0.78rem', fontWeight: 600, color: 'var(--app-text)', whiteSpace: 'nowrap' };
const XP_BAR = { flex: 1, height: '8px', background: 'var(--app-border)', borderRadius: '999px', overflow: 'hidden' };
const XP_FILL = { height: '100%', background: 'linear-gradient(to right, #2d6a4f, #52b788)', borderRadius: '999px', transition: 'width 0.4s ease' };
const XP_PTS = { fontSize: '0.75rem', color: 'var(--app-text-muted)', whiteSpace: 'nowrap' };

export default function ProfileStats({ ecoPoints, level, progress, buildsCount = 0, postsCount = 0 }) {
  return (
    <>
      <div style={STATS}>
        <div style={STAT_ITEM(false)}>
          <span style={STAT_VAL}>{ecoPoints}</span>
          <span style={STAT_LBL}>Eco-Points</span>
        </div>
        <div style={STAT_ITEM(false)}>
          <span style={STAT_VAL}>{buildsCount}</span>
          <span style={STAT_LBL}>Builds</span>
        </div>
        <div style={STAT_ITEM(false)}>
          <span style={STAT_VAL}>{postsCount}</span>
          <span style={STAT_LBL}>Gallery Posts</span>
        </div>
        <div style={STAT_ITEM(true)}>
          <span style={STAT_VAL}>{level}</span>
          <span style={STAT_LBL}>Level</span>
        </div>
      </div>

      <div style={XP_WRAP}>
        <span style={XP_LBL}>Progress to Level {level + 1}</span>
        <div style={XP_BAR}>
          <div style={{ ...XP_FILL, width: `${progress}%` }} />
        </div>
        <span style={XP_PTS}>{ecoPoints} / {level * 100} pts</span>
      </div>
    </>
  );
}